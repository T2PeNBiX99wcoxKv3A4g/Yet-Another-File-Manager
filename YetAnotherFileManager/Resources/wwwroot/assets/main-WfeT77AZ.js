const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-DSfifiut.js","assets/dist-CYaT4qoF.js","assets/ConfirmDialog-Bp1zr4I2.js","assets/theme-C11daZyH.js","assets/theme--y6MTsAR.css","assets/dialog-DB2lpIyg.js","assets/textSearch-18i90iGX.js","assets/operations-AvbcYj-a.js","assets/SettingsView-B0pdyvq-.js","assets/GalleryView-Bn7xAIqB.js","assets/RecycleView-Cwzf5QN5.js","assets/HistoryView-D3hdJDRs.js","assets/PickerWindow-Ds5aaGtE.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,g as v,h as y,j as b,k as x,l as S,m as C,o as w,p as T,r as E,u as D,v as O,w as ee,x as k}from"./theme-C11daZyH.js";import{A,C as te,D as ne,E as j,P as re,S as M,_ as N,b as ie,g as P,i as ae,j as oe,k as se,m as ce,p as le,r as ue,u as de,v as fe,y as pe}from"./dist-CYaT4qoF.js";import{$ as me,A as F,B as he,C as I,D as ge,F as _e,G as ve,I as ye,J as be,K as xe,M as Se,O as Ce,T as we,V as L,Y as R,Z as Te,_ as Ee,_t as De,a as Oe,at as ke,b as Ae,ct as je,dt as Me,ft as Ne,h as Pe,ht as Fe,i as Ie,lt as Le,m as Re,mt as ze,n as Be,o as Ve,ot as He,p as Ue,pt as We,r as Ge,rt as Ke,st as z,t as qe,tt as Je,u as Ye,ut as Xe,v as Ze,w as Qe,x as $e,y as et,z as tt}from"./ConfirmDialog-Bp1zr4I2.js";import{A as nt,C as rt,D as it,E as at,F as ot,I as st,M as ct,N as lt,O as ut,P as dt,S as ft,T as pt,_ as mt,a as ht,b as gt,c as _t,d as vt,f as yt,g as bt,h as xt,i as St,j as B,k as Ct,l as wt,m as Tt,n as Et,o as Dt,p as Ot,r as kt,s as At,t as jt,u as Mt,v as Nt,w as Pt,x as Ft,y as It}from"./operations-AvbcYj-a.js";import{$ as V,A as Lt,At as Rt,B as zt,Bt,C as H,Ct as Vt,D as Ht,Dt as Ut,E as Wt,Et as Gt,F as Kt,Ft as qt,G as Jt,Gt as Yt,H as Xt,Ht as Zt,I as Qt,It as $t,J as en,K as tn,L as nn,Lt as rn,M as an,Mt as on,N as sn,Nt as cn,O as ln,Ot as un,P as dn,Pt as fn,Q as pn,R as mn,Rt as hn,S as gn,St as _n,T as vn,Tt as yn,U as bn,V as U,Vt as xn,W as Sn,Wt as Cn,X as wn,Z as Tn,_ as En,_t as Dn,at as On,b as kn,bt as An,c as jn,ct as Mn,d as Nn,dt as Pn,et as W,f as Fn,g as In,gt as Ln,h as Rn,ht as zn,i as Bn,it as Vn,j as Hn,jt as Un,k as Wn,kt as Gn,lt as Kn,m as qn,mt as Jn,n as Yn,nt as Xn,o as Zn,ot as Qn,p as $n,pt as er,q as tr,r as nr,rt as G,s as rr,st as ir,t as ar,tt as or,u as sr,v as cr,vt as lr,w as ur,wt as dr,x as fr,xt as pr,y as mr,yt as hr,z as gr}from"./dialog-DB2lpIyg.js";var K=re(oe(),1),_r=a();function vr(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function yr(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?vr(y(e.name),y(t.name)):vr(e.name,t.name);return i===0&&n!==`name`&&(i=vr(e.name,t.name)),r?-i:i}function br(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;yr(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function xr(e,t){return[...e].sort((e,n)=>yr(e,n,t.sort,t.sortDescending))}var Sr=new Map,Cr=new Map,wr=new Set,Tr=new Set,Er=new Map;async function Dr(e){if(j.available){if(wr.has(e))Tr.add(e);else{wr.add(e);try{let t=Cr.get(e)??0,n=await j.request(`app.ping.pending`,{type:e,since:t});Cr.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Sr.get(e)??[]])try{t(n)}catch{}}}catch{}finally{wr.delete(e),Tr.delete(e)&&Dr(e)}}}}function Or(e,t){let n=Sr.get(e);n||(n=new Set,Sr.set(e,n));let r=e=>t(e);return n.add(r),!Er.has(e)&&j.available&&Er.set(e,j.on(t=>{t.type===e&&Dr(e)})),n.size===1&&Dr(e),()=>{n.delete(r),n.size>0||(Sr.delete(e),Er.get(e)?.(),Er.delete(e))}}var kr={managed:0,private:0,workingSet:0,available:0};async function q(){return j.available?await j.request(`app.memory`):kr}async function J(){return j.available?await j.request(`app.memory.trim`):kr}async function Ar(){return j.available?(await j.request(`app.memory.webview`)).ok===!0:!1}async function jr(){j.available&&await j.request(`app.openCrashDumps`)}var Mr={registered:!1,pathMatches:!1,registeredPath:null};async function Nr(){return j.available?await j.request(`app.scheme`):Mr}async function Pr(e){return j.available?await j.request(`app.scheme.set`,{enabled:e}):Mr}var Fr={supported:!1,mode:`none`,active:!1,error:null};async function Ir(){return j.available?await j.request(`app.startup`):Fr}async function Lr(e){return j.available?await j.request(`app.startup.set`,{mode:e}):Fr}async function Rr(){return j.available?(await j.request(`app.tasks`)).tasks:[]}async function zr(){j.available&&await j.request(`app.tasks.clear`)}async function Br(e){return j.available?(await j.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Vr(e,t){return j.available?(await j.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Hr(e,t=null){j.available&&e&&await j.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Ur(){return j.available?Wr((await j.request(`fs.busy`)).entries??[]):{}}function Wr(e){let t={};for(let n of e)t[f(n.path)]=n.kind;return t}function Gr(e,t){let n=f(t);for(;n.length>0;){let t=e[n];if(t)return t;let i=r(n);if(i===null)return null;n=f(i)}return null}var Kr={};function qr(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Yr(r);Kr=t,ei=$r(Kr,`openInNewTab`)}function Jr(){return{...Kr}}function Yr(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Xr(e){return e.join(`|`)}function Zr(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Xr(r);return t}function Qr(e){let t={...Kr};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Yr(r));return t}function Y(e,t,n){return e[t]?.includes(n)??!1}function $r(e,t){return e[t]?.[0]??``}var ei=``;function ti(e){ei=e.trim()}function ni(e){let t=ei.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function ri(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function ii(e){return e.split(`+`).filter(Boolean).map(e=>oi[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function ai(e){return(e??[]).filter(Boolean).map(ii).join(` / `)}var oi={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function si(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var ci={open:!1,query:``,mode:`dim`,matchCase:!1,regex:!1},li={query:``,mode:`dim`,matchCase:!1,regex:!1,currentPath:null};function ui(e,t){if(t.query.length===0)return[];if(!t.regex){let n=t.matchCase?e:e.toLowerCase(),r=pi(t),i=[],a=0;for(;;){let e=n.indexOf(r,a);if(e<0)break;i.push([e,e+r.length]),a=e+Math.max(r.length,1)}return i.length>0?i:null}let n=gi(t);if(n===null)return null;let r=[];for(let t of e.matchAll(n))t[0].length!==0&&t.index!==void 0&&r.push([t.index,t.index+t[0].length]);return r.length>0?r:null}var di=`\0`,fi=``;function pi(e){return e.query!==di&&(di=e.query,fi=e.query.toLowerCase()),fi}var mi=`\0`,hi=null;function gi(e){let t=`${e.matchCase?`1`:`0`}\0${e.query}`;if(t===mi)return hi;mi=t;try{hi=new RegExp(e.query,e.matchCase?`g`:`gi`)}catch{hi=null}return hi}function _i(e,t){return ui(e,t)!==null}var vi=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],yi={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function bi(e){let t=y(e);for(let{kind:e}of vi)if(yi[e].has(t))return e;return null}function xi(e){return bi(e)!==null}var Si=(0,K.createContext)({places:{},useIcons:!1}),Ci=Si.Provider;function wi(){return(0,K.useContext)(Si)}function Ti(e,t){return e.places[f(t)]}function Ei(e,t,n){return Ti(e,t)?.name||n}var X=te(),Di={file:V,folder:W,text:xn,code:mn,image:Pn,video:Cn,audio:ln,archive:ur,pdf:Vt,executable:wn,font:or,database:bn,config:gr,spreadsheet:qt,presentation:Gn,document:Jt},Oi={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Z(e){return Oi[y(e)]??`file`}function ki({name:e,size:t}){let n=Di[e??`file`]??V;return(0,X.jsx)(n,{size:t})}var Ai={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ji(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=y(e),o=r(Ai[Z(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Q=Date.now(),Mi=new Set,Ni=null,Pi=()=>{Q=Date.now();for(let e of Mi)e()};function Fi(e){return Mi.add(e),Ni===null&&(Ni=window.setInterval(Pi,1e3)),()=>{Mi.delete(e),Mi.size===0&&Ni!==null&&(window.clearInterval(Ni),Ni=null)}}function Ii(){return Q}function Li({value:e}){let t=(0,K.useSyncExternalStore)(Fi,Ii);return(0,X.jsx)(X.Fragment,{children:h(e,t)})}var Ri=new Map,zi=new Map,Bi=0;function $(){try{let e=new URLSearchParams(window.location.search).get(`state`);if(!e)return;let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),r=JSON.parse(new TextDecoder().decode(n));for(let[e,t]of Object.entries(r))typeof t==`string`&&Ri.set(e,t)}catch{}}function Vi(e){return j.available?Ri.get(e)??null:localStorage.getItem(e)}function Hi(e,t){j.available?(Ri.set(e,t),zi.set(e,t),window.clearTimeout(Bi),Bi=window.setTimeout(Ui,200)):localStorage.setItem(e,t)}function Ui(){if(Bi=0,zi.size===0)return;let e=Object.fromEntries(zi);zi.clear(),j.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Wi(){if(zi.size===0)return;let e=Object.fromEntries(zi);zi.clear(),j.request(`ui.state.set`,{entries:e}).catch(()=>void 0)}function Gi(e,t){let n=Vi(e);if(n===null||n===``)return t;let r=Number(n);return Number.isFinite(r)?r:t}function Ki(e,t){Hi(e,String(t))}function qi(e){try{return JSON.parse(Vi(e)??`null`)}catch{return null}}function Ji(e,t){Hi(e,JSON.stringify(t))}async function Yi(e,t,n){return j.available?(await j.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function Xi(e){return Yi(`folder`,[],e??``)}function Zi(e){return Yi(`file`,e??[],``)}async function Qi(e,t){if(!j.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await j.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:C(e)}}}async function $i(e,t=0,n=50){if(!j.available)throw Error(`Git is unavailable in the browser preview.`);return await j.request(`git.log`,{path:e,skip:t,limit:n})}var ea=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}];async function ta(e){await navigator.clipboard.writeText(e).catch(()=>void 0)}var na=null,ra=0,ia=new Set;function aa(){ra+=1;for(let e of ia)e()}function oa(e){return ia.add(e),()=>ia.delete(e)}function sa(){return ra}function ca(e){na=e,aa()}function la(){return(0,K.useSyncExternalStore)(oa,sa,sa),na}var ua=o();function da(e,t,{enabled:n=!0,keep:r=[],escape:i=!1,scroll:a=!1,resize:o=!1,capture:s=!1}={}){let c=(0,K.useRef)(t);(0,K.useEffect)(()=>{c.current=t},[t]);let l=r.join(` `);(0,K.useEffect)(()=>{if(!n)return;let t=t=>{if(!(t instanceof Node)||e?.current?.contains(t))return!1;let n=t instanceof Element?t:t.parentElement;return!l.split(` `).some(e=>e.length>0&&n?.closest(e))},r=()=>c.current(),u=e=>{t(e.target)&&r()},d=e=>{e.key===`Escape`&&r()},f=e=>{t(e.target)&&r()};return window.addEventListener(`pointerdown`,u,s),window.addEventListener(`blur`,r),i&&window.addEventListener(`keydown`,d,s),a&&window.addEventListener(`scroll`,f,!0),o&&window.addEventListener(`resize`,r),()=>{window.removeEventListener(`pointerdown`,u,s),window.removeEventListener(`blur`,r),window.removeEventListener(`keydown`,d,s),window.removeEventListener(`scroll`,f,!0),window.removeEventListener(`resize`,r)}},[n,l,i,a,o,s,e])}var fa=ne`
    to {
        transform: rotate(360deg);
    }
`,pa=A.span`
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border: ${({$width:e})=>e}px solid ${({$track:e})=>e};
    border-top-color: ${({$head:e})=>e};
    border-radius: 50%;
    animation: ${fa} ${({$duration:e})=>e}ms linear infinite;
`;function ma({size:e,width:t,track:n,head:r,duration:i,className:a,...o}){return(0,X.jsx)(pa,{$duration:i,$head:r,$size:e,$track:n,$width:t,className:a,...o})}var ha=A.span`
    display: block;
    width: ${({$width:e})=>e??`100%`};
    height: ${({$height:e})=>e??3}px;
    border-radius: ${({$radius:e})=>e??2}px;
    overflow: hidden;
    background: ${({$track:e})=>e??`rgba(148, 163, 184, 0.18)`};
`,ga=A.span`
    display: block;
    width: ${({$ratio:e,$floor:t})=>{let n=Math.min(Math.max(e,0),1)*100;return t?`max(${n}%, ${t}px)`:`${n}%`}};
    height: 100%;
    border-radius: ${({$radius:e})=>e??2}px;
    background: ${({$tone:e})=>e};
    /* A refreshed figure slides to its new length instead of snapping, so the bar reads as the
       same bar getting longer or shorter rather than a different one being drawn. */
    transition: ${({$duration:e})=>e?`width ${e}ms ease`:`none`};
`;function _a({ratio:e,tone:t,height:n,radius:r,track:i,width:a,duration:o,floor:s,className:c,...l}){return(0,X.jsx)(ha,{$height:n,$radius:r,$track:i,$width:a,className:c,...l,children:(0,X.jsx)(ga,{$duration:o,$floor:s,$radius:r,$ratio:e,$tone:t})})}var va={accent:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.14)`,ink:`var(--accent-primary)`},amber:{border:`rgba(251, 191, 36, 0.5)`,tint:`rgba(251, 191, 36, 0.15)`,ink:`#fbbf24`},danger:{border:`rgba(248, 113, 113, 0.5)`,tint:`rgba(248, 113, 113, 0.16)`,ink:`#f87171`},violet:{border:`rgba(167, 139, 250, 0.5)`,tint:`rgba(167, 139, 250, 0.15)`,ink:`#a78bfa`}},ya=A.span`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap:e})=>e??3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone:e})=>va[e].border};
    border-radius: 999px;
    background: ${({$tone:e})=>va[e].tint};
    color: ${({$tone:e})=>va[e].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;function ba({tone:e,gap:t,className:n,...r}){return(0,X.jsx)(ya,{$gap:t,$tone:e,className:n,...r})}var xa={muted:{border:`rgba(148, 163, 184, 0.4)`,tint:`rgba(148, 163, 184, 0.12)`,ink:`var(--text-muted)`},amber:{border:`rgba(251, 191, 36, 0.35)`,tint:`rgba(251, 191, 36, 0.12)`,ink:`#fcd34d`},count:{border:`rgba(var(--accent-rgb), 0.4)`,tint:`rgba(var(--accent-rgb), 0.16)`,ink:`var(--text-secondary)`}},Sa=A.span`
    flex-shrink: 0;
    padding: ${({$padding:e})=>e??`1px 6px`};
    border: ${({$filled:e,$tone:t})=>e?`0`:`1px solid ${xa[t??`muted`].border}`};
    border-radius: 999px;
    background: ${({$filled:e,$tone:t})=>e?xa[t??`muted`].tint:`transparent`};
    color: ${({$tone:e})=>xa[e??`muted`].ink};
    font-family: var(--font-mono);
    font-size: ${({$size:e})=>e??9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;function Ca({tone:e,filled:t,size:n,padding:r,className:i,...a}){return(0,X.jsx)(Sa,{$filled:t,$padding:r,$size:n,$tone:e,className:i,...a})}var wa=se`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`;A.span`${wa}`;var Ta=A.p`
    padding: ${({$padding:e})=>e??`8px 10px`};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size:e})=>e??12}px;
    line-height: ${({$lineHeight:e})=>e??`inherit`};
    color: #fcd34d;
`;function Ea({padding:e,size:t,lineHeight:n,className:r,...i}){return(0,X.jsx)(Ta,{$lineHeight:n,$padding:e,$size:t,className:r,...i})}function Da({x:e,y:t,items:n,quick:r=[],onClose:i}){let[a,o]=(0,K.useState)([]),s=(0,K.useRef)(void 0);if(da(null,i,{escape:!0,keep:[`[data-yafm-menu]`],resize:!0,scroll:!0,capture:!0}),(0,K.useEffect)(()=>()=>window.clearTimeout(s.current),[]),n.length===0&&r.length===0)return null;let c=Math.max(8,Math.min(e,window.innerWidth-280)),l=Math.max(8,Math.min(t,window.innerHeight-(n.length*32+76))),u=()=>window.clearTimeout(s.current),d=e=>{u(),s.current=window.setTimeout(()=>o(t=>t.slice(0,e)),180)},f=(e,t,n)=>{u();let r=e.currentTarget.getBoundingClientRect(),i=r.right+248>window.innerWidth?Math.max(8,r.left-248):r.right+4,a=Math.min(320,t.length*30+16),s=Math.max(8,Math.min(r.top,window.innerHeight-a-8));o(e=>[...e.slice(0,n),{items:t,left:i,top:s}])},p=e=>{i(),e.onSelect()},m=(e,t)=>{let n=[],r;return e.forEach((e,i)=>{e.group&&e.group!==r&&(n.length>0&&n.push((0,X.jsx)(La,{},`group-rule-${i}`)),n.push((0,X.jsx)(Ia,{children:e.group},`group-${i}`)),r=e.group),e.separatorBefore&&n.length>0&&n.push((0,X.jsx)(La,{},`rule-${i}`));let a=(e.children?.length??0)>0;n.push((0,X.jsxs)(Na,{$danger:e.danger,$depth:e.depth,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:n=>{a?f(n,e.children,t):p(e)},onPointerEnter:a?n=>f(n,e.children,t):void 0,onPointerLeave:a?()=>d(t):void 0,role:`menuitem`,title:e.tooltip??e.label,type:`button`,children:[(0,X.jsx)(Pa,{children:e.loading?(0,X.jsx)(ma,{duration:700,head:`var(--accent-primary)`,size:10,track:`var(--border-color-hover)`,width:1}):e.icon}),(0,X.jsx)(Fa,{children:e.label}),a?(0,X.jsx)(dn,{size:12}):e.checked&&(0,X.jsx)(sn,{size:12})]},`${e.label}-${i}`))}),n};return(0,ua.createPortal)((0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Oa,{"data-yafm-menu":!0,onContextMenu:e=>e.preventDefault(),onPointerLeave:()=>d(0),role:`menu`,style:{left:c,top:l,maxHeight:Math.max(160,window.innerHeight-l-8)},children:[r.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ka,{children:r.map((e,t)=>(0,X.jsxs)(Aa,{$danger:e.danger,"data-shortcut":e.shortcut,disabled:e.disabled,onClick:()=>p(e),title:e.label,type:`button`,children:[(0,X.jsx)(ja,{children:e.icon}),(0,X.jsx)(Ma,{children:e.label})]},`${e.label}-${t}`))}),(0,X.jsx)(La,{})]}),m(n,0)]}),a.map((e,t)=>(0,X.jsx)(Oa,{"data-yafm-menu":!0,onPointerEnter:u,onPointerLeave:()=>d(t),role:`menu`,style:{left:e.left,minWidth:240,top:e.top,maxHeight:Math.max(160,window.innerHeight-e.top-8)},children:m(e.items,t+1)},`${t}-${e.left}-${e.top}`))]}),document.body)}var Oa=A.div`
    position: fixed;
    z-index: 5000;
    display: flex;
    flex-direction: column;
    min-width: 280px;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 6px;
    ${$n}
    ${En}
    transform-origin: top left;
`,ka=A.div`
    display: flex;
    gap: 2px;
    padding: 3px;
`,Aa=A.button`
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
`,ja=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
`,Ma=A.span`
    max-width: 66px;
    overflow: hidden;
    font-size: 10px;
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Na=A.button`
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
`,Pa=A.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Fa=A.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ia=A.div`
    padding: 7px 10px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,La=A.span`
    display: block;
    height: 1px;
    margin: 4px 8px;
    background: var(--border-color);
`;function Ra({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:p,onDelete:m,onCopy:h,onPaste:g,onCreateFolder:v,onCreateFile:y,creationOnly:b=!1,onRefresh:x,onAddToTray:S,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:ne,gitEntries:j,onGitChanged:re}){let N=M(),ie=la(),P=k(t),ae=A===`windows`,[oe,se]=(0,K.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,K.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,K.useState)(null),fe=(0,K.useRef)(0),pe=(0,K.useRef)(0),me=e?.paths.length===1,F=e?.background?t?[t]:[]:e?.paths??[],he=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,K.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++fe.current;se({verbs:[],safe:!0,loading:ae&&F.length>0&&!P}),ae&&F.length>0&&!P&&Ot(F).then(e=>{fe.current===t&&se({...e,loading:!1})},()=>{fe.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!P&&me&&n&&ae?(le({recommended:[],other:[],loading:!0}),yt(n.path).then(e=>{pe.current===r&&le({...e,loading:!1})},()=>{pe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,F.length,P]),(0,K.useEffect)(()=>{if(!e||P||!he){de(null);return}let t=!0;return vt(he).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,he,P]),!e)return null;let I=[],ge=[],_e=new Set((T??[]).map(f)),ve=e.background?t?[t]:[]:e.paths,ye=ve.length>0&&ve.every(e=>_e.has(f(e))),be=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&d(e.path)).map(e=>e.path),xe=()=>n?Se(n.path,n.isDirectory):`Archive`,Se=(e,t)=>{let n=_(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Ce=async(e,n=xe())=>{let r=await Et(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Ve(r.error??N(`could_not_create_the_archive`)))},we=e=>ta(e.join(`
`)),L=new Map(Object.entries(j??{}).map(([e,t])=>[e.toLowerCase(),t])),R=e=>L.get(_(e).toLowerCase())??null,Te=async(e,t)=>{let n=await Qi(e,t);n.ok?re?.():Ve(n.error??N(`git_index_change_failed`))},Ee=async()=>{if(!he||ue===null)return;let e=await ft(he,!ue);e.ok?(de(e.enabled),x?.()):Ve(e.error??N(`could_not_change_the_case_sensitivity`))},De=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await St(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await St(e,t,`${a}\\${Ba(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Ve(o.error??N(`could_not_create_the_link`))},Oe=async e=>{if(!n)return;let r=await Xi(t);r&&await De(e,n.path,r,_(n.path),e.endsWith(`-copy`))},ke=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=f(a)===f(t);await De(n,r.path,t,_(r.path),i&&!o)}},Ae=async e=>{let t=null;for(let n of e)t??=(await ht(n)).error;t?Ve(t):x?.()},je=async e=>{let n=e===`file`?await Zi():await Xi();if(!n)return;let r=await ht(n,t);r.ok?x?.():Ve(r.error??N(`could_not_create_the_shortcut`))},Me=async()=>{let t=(await wt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&ca({paths:t})},Ne=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:N(`cancel_selected_link`),icon:(0,X.jsx)(U,{size:14}),onSelect:()=>ca(null)},...t?[{label:N(`hard_link`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard`)}]:[],{label:N(`symbolic_link`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!t,onSelect:()=>void ke(`symbolic-file`)},...n?[...ae?[{label:N(`directory_junction`),icon:(0,X.jsx)(W,{size:14}),onSelect:()=>void ke(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,X.jsx)(zt,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void ke(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void ke(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,X.jsx)(zt,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void ke(`symbolic-copy`)}]:[]]};if(e.background){if(v&&ge.push({label:N(`new_folder`),icon:(0,X.jsx)(un,{size:16}),shortcut:ai(i.newFolder),onSelect:v}),y||v){let e=[];v&&(e.push({label:N(`folder`),icon:(0,X.jsx)(W,{size:14}),onSelect:()=>v(!1)}),!P&&ae&&e.push({label:N(`case_sensitive_folder`),icon:(0,X.jsx)(an,{size:14}),onSelect:()=>v(!0)})),y&&e.push(...ea.map((e,t)=>({label:`${N(e.label)} (${e.extension})`,icon:(0,X.jsx)(V,{size:14}),separatorBefore:t===0,onSelect:()=>y(e.extension)}))),!P&&ae&&e.push({label:N(`shortcut_to_a_file`),icon:(0,X.jsx)(cn,{size:14}),separatorBefore:!0,onSelect:()=>void je(`file`)},{label:N(`shortcut_to_a_folder`),icon:(0,X.jsx)(W,{size:14}),onSelect:()=>void je(`folder`)}),I.push({label:N(`new`),icon:(0,X.jsx)(un,{size:14}),children:e,onSelect:()=>void 0})}if(P||I.push({label:N(`create_link`),icon:(0,X.jsx)(cn,{size:14}),disabled:!ie,children:Ne(),onSelect:()=>void 0}),b)return(0,X.jsx)(Da,{items:I,onClose:o,quick:ge,x:e.x,y:e.y});!P&&s&&I.push({label:N(`open_in_new_tab`),icon:(0,X.jsx)(un,{size:14}),onSelect:()=>s(t,!0)}),I.push({label:N(`copy_as_path`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void we([t])}),S&&I.push({label:N(`add_to_file_tray`),icon:(0,X.jsx)(hr,{size:14}),onSelect:()=>S([t])}),!P&&(ye?w:C)&&I.push({label:N(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,X.jsx)(Mn,{size:14}):(0,X.jsx)(ir,{size:14}),onSelect:()=>ye?w?.([t]):C?.([t])}),!P&&ue!==null&&I.push({label:N(`case_sensitive_names`),icon:(0,X.jsx)(an,{size:14}),checked:ue,onSelect:()=>void Ee()}),!P&&ee&&(I.push({label:N(`open_in_terminal`),icon:(0,X.jsx)(Bt,{size:14}),onSelect:()=>void bt(t)}),I.push({label:N(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,X.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Pt(t)})),g&&ge.push({label:N(`paste`),icon:(0,X.jsx)(_n,{size:16}),disabled:!a,shortcut:ai(i.paste),onSelect:()=>g(t)}),P||ge.push({label:N(`properties`),icon:(0,X.jsx)(G,{size:16}),shortcut:ai(i.properties),onSelect:()=>void pt([t])})}else{if(l&&I.push({label:N(`choose`),icon:(0,X.jsx)(sn,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&I.push({label:N(`open`),icon:(0,X.jsx)(Wt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&I.push({label:N(`open_in_new_tab`),icon:(0,X.jsx)(un,{size:14}),onSelect:()=>s(n.path,!0)}),g&&I.push({label:N(`paste_into_folder`),icon:(0,X.jsx)(_n,{size:14}),disabled:!a,onSelect:()=>g(n.path)}),P||I.push({label:N(`open_in_terminal`),icon:(0,X.jsx)(Bt,{size:14}),onSelect:()=>void bt(n.path)})),!P&&me&&n&&!n.isDirectory&&D&&I.push({label:N(`open_as_archive`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>D(n.path)}),!P&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=R(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:N(`git_stage`),icon:(0,X.jsx)(Vn,{size:14}),onSelect:()=>void Te(n,!1)}),t.length>0&&r.push({label:N(`git_unstage`),icon:(0,X.jsx)(Vn,{size:14}),onSelect:()=>void Te(t,!0)}),r.length>0&&I.push({label:N(`git`),icon:(0,X.jsx)(Vn,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!P&&be.length>0&&E&&I.push({label:N(`extract_archive`),icon:(0,X.jsx)(ur,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>E(be,`here`)},{label:N(`extract_to_a_folder_named_after_the_archive`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>E(be,`named`)},{label:N(`auto_extract_to_the_current_folder`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>E(be,`auto`)},{label:N(`extract_here_and_delete`),icon:(0,X.jsx)(ur,{size:14}),separatorBefore:!0,onSelect:()=>E(be,`here-delete`)},{label:N(`extract_to_a_folder_and_delete_archive`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>E(be,`named-delete`)},{label:N(`auto_extract_and_delete_archive`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>E(be,`auto-delete`)},{label:N(`extract_to`),icon:(0,X.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>E(be,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!P&&me&&n&&O&&I.push({label:N(`add_to_start_menu`),icon:(0,X.jsx)($t,{size:14}),separatorBefore:!0,children:[{label:N(`add_to_user_start_menu`),icon:(0,X.jsx)($t,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:N(`pin_to_user_start_menu`),icon:(0,X.jsx)(Gt,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:N(`add_to_global_start_menu`),icon:(0,X.jsx)(On,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:N(`pin_to_global_start_menu`),icon:(0,X.jsx)(Gt,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!P&&ae&&me&&n){let e=[];if(ce.loading)e.push({label:N(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:N(`suggested_apps`),icon:t.icon?(0,X.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,X.jsx)(wn,{size:14}),onSelect:()=>void Nt(n.path,t.path).then(e=>{e||mt(n.path)})});for(let t of ce.other)e.push({label:t.name,group:N(`other_apps`),icon:t.icon?(0,X.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,X.jsx)(wn,{size:14}),onSelect:()=>void Nt(n.path,t.path).then(e=>{e||mt(n.path)})})}e.push({label:N(`choose_another_app`),icon:(0,X.jsx)(wn,{size:14}),separatorBefore:!0,onSelect:()=>void mt(n.path)}),I.push({label:N(`open_with_2`),icon:(0,X.jsx)(wn,{size:14}),children:e,onSelect:()=>void mt(n.path)})}if(!P&&A===`windows`&&e.paths.length>0&&I.push({label:N(`share`),icon:(0,X.jsx)(cn,{size:14}),separatorBefore:!0,onSelect:()=>void rt(e.paths).then(e=>{e.ok||Ve(e.error??N(`could_not_open_the_share_sheet`))})}),P||I.push({label:N(`compress`),icon:(0,X.jsx)(ur,{size:14}),separatorBefore:!0,children:[{label:N(`compress_to_zip`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>void Ce(e.paths)},{label:N(`compress_to`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>te?.(e.paths,xe())}],onSelect:()=>void 0}),!P&&(e?.paths.length??0)>0){let e=[{label:N(`select_link_source`),icon:(0,X.jsx)(cn,{size:14}),onSelect:()=>void Me()},...ie?[{label:N(`cancel_selected_link`),icon:(0,X.jsx)(U,{size:14}),onSelect:()=>ca(null)}]:[],...me&&n?n.isDirectory?[{label:N(`symbolic_link`),icon:(0,X.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-folder`)},...ae?[{label:N(`directory_junction`),icon:(0,X.jsx)(W,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,X.jsx)(zt,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,X.jsx)(zt,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[{label:N(`symbolic_link`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-file`)},{label:N(`hard_link`),icon:(0,X.jsx)(V,{size:14}),onSelect:()=>void Oe(`hard`)}]:[]];I.push({label:N(`create_link`),icon:(0,X.jsx)(cn,{size:14}),children:e,onSelect:()=>void 0})}!P&&ae&&e.paths.length>0&&I.push({label:N(`create_shortcut`),icon:(0,X.jsx)(cn,{size:14}),onSelect:()=>void Ae(e.paths)}),!P&&n?.isDirectory&&ue!==null&&I.push({label:N(`case_sensitive_names`),icon:(0,X.jsx)(an,{size:14}),checked:ue,onSelect:()=>void Ee()}),I.push({label:N(`copy_as_path`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>void we(e.paths)}),S&&I.push({label:N(`add_to_file_tray`),icon:(0,X.jsx)(hr,{size:14}),onSelect:()=>S(e.paths)}),!P&&(ye?w:C)&&I.push({label:N(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,X.jsx)(Mn,{size:14}):(0,X.jsx)(ir,{size:14}),onSelect:()=>ye?w?.(ve):C?.(ve)}),P||I.push({label:N(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,X.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Pt(ve[0])}),h&&ge.push({label:N(`cut`),icon:(0,X.jsx)(Xt,{size:16}),shortcut:ai(i.cut),onSelect:()=>h(e.paths,!0)},{label:N(`copy`),icon:(0,X.jsx)(zt,{size:16}),shortcut:ai(i.copy),onSelect:()=>h(e.paths,!1)}),me&&n&&p&&ge.push({label:N(`rename`),icon:(0,X.jsx)(dr,{size:16}),shortcut:ai(i.rename),onSelect:()=>p(n.path)}),m&&ge.push({label:N(`delete`),icon:(0,X.jsx)(Zt,{size:16}),danger:!0,shortcut:ai(i.delete),onSelect:()=>m(e.paths)}),P||ge.push({label:N(`properties`),icon:(0,X.jsx)(G,{size:16}),shortcut:ai(i.properties),onSelect:()=>void pt(e.paths)})}if(oe.loading)I.push({label:N(`more_actions`),icon:(0,X.jsx)(wn,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,X.jsx)(za,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Mt(F,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,X.jsx)(za,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];I.push({label:N(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,X.jsx)(wn,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,X.jsx)(Da,{items:I,onClose:o,quick:ge,x:e.x,y:e.y})}function za({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,X.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,X.jsx)(Wt,{size:14});case`document`:return(0,X.jsx)(Jt,{size:14});case`cut`:return(0,X.jsx)(Xt,{size:14});case`copy`:return(0,X.jsx)(zt,{size:14});case`paste`:return(0,X.jsx)(_n,{size:14});case`trash`:return(0,X.jsx)(Zt,{size:14});case`pencil`:return(0,X.jsx)(dr,{size:14});case`gear`:return(0,X.jsx)(G,{size:14});case`star`:return(0,X.jsx)($t,{size:14});case`pin`:return(0,X.jsx)(Gt,{size:14});case`executable`:return(0,X.jsx)(wn,{size:14});case`share`:return(0,X.jsx)(cn,{size:14});case`arrow`:return(0,X.jsx)(Wt,{size:14});default:return(0,X.jsx)(H,{size:14})}}function Ba(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Va=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),Ha=A.input`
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
`,Ua=se`
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,Wa=A.input`
    ${Ua}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Ga=A.input`
    ${Ua}
`,Ka=A.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
    }
`,qa=A.button`
    display: grid;
    place-items: center;
    width: ${({$size:e})=>e??22}px;
    height: ${({$size:e})=>e??22}px;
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
`;function Ja({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=M(),[l,u]=(0,K.useState)(null),d=(0,K.useRef)(null),f=t.find(t=>t.value===e)??t[0];return da(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Ya,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,X.jsx)(Xa,{children:f?.label??``}):(0,X.jsx)(Za,{children:a}),a===void 0&&(0,X.jsx)(Qa,{children:(0,X.jsx)(dn,{size:11})})]}),l&&(0,ua.createPortal)((0,X.jsx)($a,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,X.jsxs)(eo,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,X.jsx)(to,{children:t.label}),t.value===e&&(0,X.jsx)(sn,{size:11})]},t.value))}),document.body)]})}var Ya=A.button`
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
`,Xa=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Za=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Qa=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,$a=A.div`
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
    ${En}
`,eo=A.button`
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
`,to=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,no=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ro=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ao=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],oo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function so({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=M(),a=(0,K.useRef)(null),[o,s]=(0,K.useState)(e),[c,l]=(0,K.useState)(t),[u,d]=(0,K.useState)(`zip`),[f,p]=(0,K.useState)(`5`),[m,h]=(0,K.useState)(`default`),[g,_]=(0,K.useState)(`none`),[v,y]=(0,K.useState)(``),[b,x]=(0,K.useState)(`0`),[S,C]=(0,K.useState)(!1);Be({onCancel:n,initialFocus:a}),(0,K.useEffect)(()=>{a.current?.select()},[]);let w=no.find(e=>e.value===u)??no[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,O=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});n(),await e};return(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,X.jsxs)(co,{"aria-modal":`true`,role:`dialog`,children:[(0,X.jsx)(lo,{children:i(`compress_to`)}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`archive_name`)}),(0,X.jsx)(po,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,X.jsx)(mo,{children:w.extension})]}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`format`)}),(0,X.jsx)(Ja,{onChange:e=>d(e),options:no.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`method`)}),(0,X.jsx)(Ja,{disabled:!T,onChange:h,options:ro.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`encryption`)}),(0,X.jsx)(Ja,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:io.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`password`)}),(0,X.jsx)(po,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`split_volumes`)}),(0,X.jsx)(Ja,{disabled:!O,onChange:x,options:ao.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,X.jsxs)(uo,{children:[(0,X.jsx)(fo,{children:i(`compression_level`)}),(0,X.jsx)(Ja,{disabled:!w.level,onChange:p,options:oo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,X.jsxs)(uo,{$stack:!0,children:[(0,X.jsx)(fo,{children:i(`destination`)}),(0,X.jsxs)(ho,{children:[(0,X.jsx)(go,{title:o,children:o}),(0,X.jsx)(vo,{disabled:S,onClick:()=>void Xi(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,X.jsxs)(_o,{children:[(0,X.jsx)(vo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,X.jsx)(yo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var co=A(Yn)`
    width: min(490px, 100%);
    padding: 18px;
`,lo=A(Bn)`
    margin: 0 0 18px;
`,uo=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,fo=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,po=A(Ga)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mo=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ho=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,go=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=A(ar)`
    margin-top: 20px;
`,vo=A(Nn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yo=A(jn)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=M(),o=(0,K.useRef)(null);return Be({onCancel:r,initialFocus:o}),(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,X.jsxs)(So,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(Bn,{children:a(`the_program_is_running`)}),(0,X.jsx)(Co,{children:t}),(0,X.jsx)(wo,{children:e.map(e=>(0,X.jsx)(xo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,X.jsxs)(ar,{children:[(0,X.jsx)(Nn,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,X.jsx)(Zn,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function xo({program:e,title:t}){let n=z(e.path,!1,!0);return(0,X.jsxs)(To,{title:e.path,children:[(0,X.jsx)(Eo,{children:n?(0,X.jsx)(Do,{alt:``,src:n}):(0,X.jsx)(Oo,{})}),(0,X.jsxs)(ko,{children:[(0,X.jsx)(Ao,{children:e.name}),(0,X.jsx)(jo,{children:t})]})]})}var So=A(Yn)`
    width: min(520px, 100%);
`,Co=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,wo=A.div`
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
`,To=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Eo=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Do=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Oo=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ko=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Ao=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jo=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Mo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),No=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Po=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Fo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Io=new Set([...Po,...Fo]),Lo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Ro({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=M(),[l,u]=(0,K.useState)(!1),[d,f]=(0,K.useState)(!1),[p,m]=(0,K.useState)(!1),[h,g]=(0,K.useState)(0),[_,v]=(0,K.useState)(0),[y,b]=(0,K.useState)(null),[x,S]=(0,K.useState)(!1),[C,w]=(0,K.useState)(!1),T=(0,K.useRef)(null),E=(0,K.useRef)(null),D=(0,K.useRef)(null),O=(0,K.useRef)(null),[ee,k]=(0,K.useState)(()=>{let e=Gi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,te=He(A),ne=e?zo(e.name):``,j=!!e&&!e.isDirectory&&Mo.has(ne),re=!!e&&!e.isDirectory&&No.has(ne),N=!!e&&!e.isDirectory&&Io.has(ne),ie=!!e&&!e.isDirectory&&Lo.has(ne),P=!!e&&!e.isDirectory&&ne===`pdf`,ae=Me(j?te:null,512,e?.modified??0),oe=N&&Po.has(ne),se=Me(N&&!oe?te:null,1024,e?.modified??0),ce=Le(oe?te:null,e?.modified??0,ne),le=Le(j||re?te:null,e?.modified??0,ne),ue=Xe(P?te:null,e?.modified??0),de=z(!j&&!re&&!N&&!ie&&!P?te:null,e?.isDirectory??!1);if((0,K.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,K.useEffect)(()=>{if(!te||!ie){b(null),S(!1);return}let e=!0;return S(!0),b(null),Ce(te).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[te,ie]),!e&&!s)return null;let fe=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},pe=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},F=e=>{O.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),Ki(`yafm.preview.media.height`,n)},I=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,X.jsxs)(Vo,{$open:r,children:[r&&(0,X.jsx)(Ho,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsx)(Uo,{$open:r,ref:E,style:{width:r?t:0},children:(0,X.jsxs)(Wo,{children:[(0,X.jsx)(W,{size:56}),(0,X.jsx)(`span`,{children:s})]})})]});let ge=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,X.jsxs)(Vo,{$open:r,children:[r&&(0,X.jsx)(Ho,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(Uo,{$open:r,ref:E,style:{width:r?t:0},children:[(0,X.jsx)(Go,{style:{height:ee},children:j&&le&&!l?(0,X.jsxs)(Jo,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,X.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:ge,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ae??void 0,preload:`metadata`,ref:T,src:le}),(0,X.jsx)(Yo,{$visible:!d,onClick:ge,title:c(`play`),type:`button`,children:(0,X.jsx)(Ut,{size:28})}),(0,X.jsxs)(Xo,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,X.jsxs)(Zo,{children:[(0,X.jsx)(`span`,{children:Bo(_)}),(0,X.jsx)(`span`,{children:Bo(h)})]}),(0,X.jsx)(Ha,{$fill:Va(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):re&&le?(0,X.jsx)(`audio`,{controls:!0,src:le}):N&&(ce??se)?(0,X.jsx)(Ko,{children:(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ce??se})}):P&&ue&&!C?(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:ue}):P?(0,X.jsx)(V,{size:64}):ie?(0,X.jsx)(Qo,{children:x||!y?(0,X.jsx)(es,{children:c(`loading`)}):y.error?(0,X.jsx)(es,{children:y.error}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)($o,{children:y.text}),y.truncated&&(0,X.jsx)(es,{children:c(`showing_the_first_256_kb`)})]})}):j&&ae?(0,X.jsx)(`img`,{alt:``,src:ae}):de?(0,X.jsx)(`img`,{alt:``,src:de}):e.isDirectory?(0,X.jsx)(W,{size:64}):(0,X.jsx)(V,{size:64})}),(0,X.jsx)(qo,{onDoubleClick:()=>{k(210),Ki(`yafm.preview.media.height`,210)},onPointerDown:F,onPointerMove:he,onPointerUp:I,title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(ts,{children:[(0,X.jsx)(ns,{title:e.path,children:e.name}),o&&(0,X.jsx)(rs,{children:o}),(0,X.jsx)(is,{children:e.fields.map(e=>(0,X.jsxs)(as,{children:[(0,X.jsx)(os,{children:e.label}),(0,X.jsx)(ss,{title:e.value,children:e.time===void 0?e.value:(0,X.jsx)(Li,{value:e.time})})]},e.label))})]})]})]})}function zo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Bo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Vo=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ho=A.div`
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
`,Uo=A.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${qn}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Wo=A.div`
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
`,Go=A.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);

    /* Only a direct picture is fitted to the box. A picture inside the scrolling layer below is not
       one of these, and keeps its natural size on purpose. */
    > img,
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
`,Ko=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    overflow: auto;

    img {
        flex: 0 0 auto;
        margin: auto;
    }
`,qo=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Jo=A.div`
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
`,Yo=A.button`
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
`,Xo=A.div`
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
`,Zo=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Qo=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,$o=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,es=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,ts=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,ns=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,rs=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,is=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,as=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,os=A.span`
    color: var(--text-muted);
`,ss=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,cs=A.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,ls=A.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,us=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px 0;
    margin-bottom: 5px;
    flex-shrink: 0;
    ${wa}
`,ds=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,fs=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,ps=A.section`
    & + & {
        margin-top: 22px;
    }
`,ms=A.h3`
    ${wa}
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    /* A section heading over a grid is one step louder than the caption over a strip. */
    font-size: 11px;
`,hs=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,gs=A.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,_s=A.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,vs=A.div`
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
`,ys=A.div`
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
`,bs=A.span`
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
`,xs=A.div`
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
`,Ss=A.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cs=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;function ws(e){return Math.max(24,Math.min(e-56,160))}var Ts=A.button`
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
`,Es=A.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Ds=A.div`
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
`,Os=A.button`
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
`,ks=[`quick`,`frequent`,`recent`,`drives`,`share`,`favorites`],As=[...ks],js=`home`,Ms={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`drives`,share:`shared`,favorites:`favorites`},Ns={folder:e=>(0,X.jsx)(W,{size:e}),home:e=>(0,X.jsx)(Kn,{size:e}),desktop:e=>(0,X.jsx)(Sn,{size:e}),documents:e=>(0,X.jsx)(tn,{size:e}),downloads:e=>(0,X.jsx)(tr,{size:e}),pictures:e=>(0,X.jsx)(yn,{size:e}),music:e=>(0,X.jsx)(Dn,{size:e}),videos:e=>(0,X.jsx)(Yt,{size:e}),drive:e=>(0,X.jsx)(en,{size:e}),image:e=>(0,X.jsx)(Pn,{size:e}),video:e=>(0,X.jsx)(Cn,{size:e}),audio:e=>(0,X.jsx)(ln,{size:e}),text:e=>(0,X.jsx)(xn,{size:e}),code:e=>(0,X.jsx)(mn,{size:e}),clock:e=>(0,X.jsx)(Kt,{size:e}),star:e=>(0,X.jsx)($t,{size:e}),file:e=>(0,X.jsx)(V,{size:e}),archive:e=>(0,X.jsx)(ur,{size:e}),pdf:e=>(0,X.jsx)(Vt,{size:e}),executable:e=>(0,X.jsx)(wn,{size:e}),font:e=>(0,X.jsx)(or,{size:e}),database:e=>(0,X.jsx)(bn,{size:e}),config:e=>(0,X.jsx)(gr,{size:e}),spreadsheet:e=>(0,X.jsx)(qt,{size:e}),presentation:e=>(0,X.jsx)(Gn,{size:e}),document:e=>(0,X.jsx)(Jt,{size:e}),app:e=>(0,X.jsx)(H,{size:e}),gear:e=>(0,X.jsx)(G,{size:e}),pin:e=>(0,X.jsx)(Gt,{size:e}),trash:e=>(0,X.jsx)(Zt,{size:e}),overview:e=>(0,X.jsx)(lr,{size:e}),book:e=>(0,X.jsx)(Wn,{size:e}),briefcase:e=>(0,X.jsx)(Lt,{size:e}),cloud:e=>(0,X.jsx)(nn,{size:e}),gamepad:e=>(0,X.jsx)(Xn,{size:e}),camera:e=>(0,X.jsx)(Hn,{size:e}),terminal:e=>(0,X.jsx)(Bt,{size:e}),server:e=>(0,X.jsx)(on,{size:e}),package:e=>(0,X.jsx)(hr,{size:e}),globe:e=>(0,X.jsx)(On,{size:e}),heart:e=>(0,X.jsx)(ir,{size:e}),share:e=>(0,X.jsx)(on,{size:e}),favorites:e=>(0,X.jsx)(ir,{size:e})};function Ps(e){return e.split(`:`)[0]===js}function Fs(e){return e.startsWith(`folder:`)||Ps(e)?`folder`:e.split(`:`)[0]}function Is(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=[...new Set(n??ks)].filter(e=>!r.includes(e)&&(e.startsWith(`folder:`)||Ps(e)||As.some(t=>e===t||e.startsWith(`${t}:`)))),a=e?.overviewTitles??{},o=e?.overviewViews??{},s=e?.overviewIcons??{},c=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return i.map(n=>{let r=Fs(n);return{id:n,kind:r,path:r===`folder`?Ps(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:a[n]??Ls(n,r),view:o[n]===`grid`?`grid`:o[n]===`list`?`list`:r===`quick`?`grid`:`list`,icon:s[n],pinned:c.includes(n)}})}function Ls(e,t){return Ps(e)?`home`:t===`folder`?_(e.slice(7))||e:`${Ms[t]??t}${Rs(e)}`}function Rs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function zs(t,n,r){return t.id===`quick`?n:(t.places??[]).map(t=>{let i=n.find(n=>e(n.path,t));return{name:r?.placeNames?.[t]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??r?.placeIcons?.[t]??null}})}function Bs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=je(n);if(r)return(0,X.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ns[e.icon]:void 0;if(i)return(0,X.jsx)(X.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,X.jsx)(W,{size:t});case`recent`:return(0,X.jsx)(Kt,{size:t});case`frequent`:return(0,X.jsx)($t,{size:t});case`drives`:return(0,X.jsx)(en,{size:t});case`share`:return(0,X.jsx)(on,{size:t});case`favorites`:return(0,X.jsx)(ir,{size:t});default:return(0,X.jsx)(W,{size:t})}}function Vs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=je(n);return r?(0,X.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ns[e.icon]?(0,X.jsx)(X.Fragment,{children:Ns[e.icon](t)}):(0,X.jsx)(W,{size:t})}var Hs=`yafm.colors.saved`,Us=`yafm.colors.history`,Ws=24,Gs=16,Ks=0,qs=new Set;function Js(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Ys(e,t){let n=qi(e),r=new Set,i=[];for(let e of n??[]){let n=Js(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Xs(){return Ys(Hs,Ws)}function Zs(){return Ys(Us,Gs)}function Qs(){Ks+=1;for(let e of qs)e()}function $s(e){let t=Js(e);t&&(Ji(Us,[t,...Zs().filter(e=>e!==t)].slice(0,Gs)),Qs())}function ec(e){let t=Js(e);t&&(Ji(Hs,[t,...Xs().filter(e=>e!==t)].slice(0,Ws)),Qs())}function tc(e){let t=Js(e);t&&(Ji(Hs,Xs().filter(e=>e!==t)),Qs())}function nc(e){return qs.add(e),()=>{qs.delete(e)}}function rc(){let e=(0,K.useSyncExternalStore)(nc,()=>Ks);return(0,K.useMemo)(()=>({saved:Xs(),history:Zs()}),[e])}function ic(e){let t=Js(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ac({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function oc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function sc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function cc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=M(),s=(0,K.useRef)(null),c=(0,K.useRef)(null),l=(0,K.useRef)(null),u=(0,K.useRef)(!1),d=(0,K.useRef)(!1),[f,p]=(0,K.useState)(!1),[m,h]=(0,K.useState)(null),g=ic(e)??{r:0,g:0,b:0},[_,v]=(0,K.useState)(()=>oc(g)),[y,b]=(0,K.useState)(e),{saved:x,history:S}=rc(),C=ac(sc(_)),w=sc(_),[T,E]=(0,K.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,K.useRef)(C);D.current=C;let O=(0,K.useCallback)(()=>{p(!1),d.current&&=($s(D.current),!1)},[]),ee=e=>{v(e);let n=ac(sc(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(oc({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,K.useEffect)(()=>{if(f)return;let t=ic(e);t&&(v(oc(t)),b(e))},[e,f]),(0,K.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,K.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,K.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let te=()=>{if(n)return;if(f){O();return}let t=ic(e);t&&(v(oc(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},j=e=>{let n=ic(e);n&&(v(oc(n)),b(e),D.current=e,d.current=!1,t(e),$s(e),p(!1))},re=Js(e)??C;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(lc,{$variant:a,"aria-label":i??r,disabled:n,onClick:te,ref:s,title:r,type:`button`,children:(0,X.jsx)(uc,{$color:re})}),f&&m&&(0,ua.createPortal)((0,X.jsxs)(dc,{ref:c,style:{top:m.top,left:m.left},children:[(0,X.jsx)(fc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,X.jsx)(pc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:re}})}),(0,X.jsx)(mc,{$fill:Va(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,X.jsxs)(hc,{children:[(0,X.jsx)(gc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Js(n),i=r?ic(r):null;i&&(v(oc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,X.jsx)(xc,{onClick:()=>ec(C),title:o(`save_color`),type:`button`,children:(0,X.jsx)(un,{size:11})})]}),(0,X.jsx)(_c,{children:[`r`,`g`,`b`].map(e=>(0,X.jsxs)(vc,{children:[(0,X.jsx)(yc,{children:e.toUpperCase()}),(0,X.jsx)(bc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,X.jsxs)(Sc,{children:[(0,X.jsx)(Cc,{children:o(`saved_colors`)}),(0,X.jsx)(wc,{children:x.map(e=>(0,X.jsxs)(Tc,{children:[(0,X.jsx)(Ec,{$color:e,onClick:()=>j(e),title:e,type:`button`}),(0,X.jsx)(Dc,{onClick:t=>{t.stopPropagation(),tc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,X.jsx)(U,{size:8})})]},e))})]}),S.length>0&&(0,X.jsxs)(Sc,{children:[(0,X.jsx)(Cc,{children:o(`color_history`)}),(0,X.jsx)(wc,{children:S.map(e=>(0,X.jsx)(Ec,{$color:e,onClick:()=>j(e),title:e,type:`button`},e))})]})]}),document.body)]})}var lc=A.button`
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
`,uc=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,dc=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${$n}
    ${kn}
`,fc=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,pc=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,mc=A(Ha)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,hc=A.div`
    display: flex;
    gap: 5px;
`,gc=A(Ga)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,_c=A.div`
    display: flex;
    gap: 5px;
`,vc=A.label`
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
`,yc=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,bc=A.input`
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
`,xc=A.button`    display: grid;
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
`,Sc=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Cc=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,wc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Tc=A.div`
    position: relative;
`,Ec=A.button`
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
`,Dc=A.button`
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

    ${Tc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Oc=`#64748b`;function kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ac({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=M(),[c,l]=(0,K.useState)(``),[u,d]=(0,K.useState)(`#2dd4bf`),f=(0,K.useRef)(null);da(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,ua.createPortal)((0,X.jsxs)(jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,X.jsxs)(Mc,{children:[(0,X.jsx)(`span`,{children:s(`tags`)}),(0,X.jsx)(Nc,{onClick:o,title:s(`close`),type:`button`,children:(0,X.jsx)(U,{size:11})})]}),(0,X.jsxs)(Pc,{children:[p.length===0&&(0,X.jsx)(Lc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,X.jsxs)(Fc,{children:[(0,X.jsx)(cc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,X.jsxs)(Ic,{$color:t,$ink:kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,X.jsx)(sn,{size:11}),(0,X.jsx)(`span`,{children:e})]})]},e)})]}),(0,X.jsxs)(Rc,{children:[(0,X.jsx)(cc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,X.jsx)(zc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,X.jsx)(Bc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var jc=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${kn}
`,Mc=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Nc=A.button`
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
`,Pc=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Fc=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Ic=A.button`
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
`,Lc=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,Rc=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,zc=A(Ga)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Bc=A.button`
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
`;function Vc({path:e,name:t,isDirectory:n,size:r=18}){let i=z(e,n);return i?(0,X.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,X.jsx)(W,{size:r}):(0,X.jsx)(ki,{name:Z(t),size:r})}var Hc=`application/x-yafm-paths`,Uc=[Hc,`text/uri-list`];function Wc(e){return e?.types.some(e=>Uc.includes(e.toLowerCase()))??!1}function Gc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Hc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(qc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Kc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function qc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Kc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Jc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Yc(e,t,n=!0){e.dataTransfer.setData(Hc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Jc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Xc({items:e,clipboardItems:t,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=M(),[h,g]=(0,K.useState)(()=>new Set),[_,v]=(0,K.useState)(!1),y=(0,K.useRef)(null),b=(0,K.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),x=(0,K.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),S=(0,K.useRef)(null);if((0,K.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Wc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Gc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},j=(e,t)=>{let r=h.has(e.path);return(0,X.jsxs)(sl,{$checked:r,draggable:!0,onClick:()=>E(e.path),onDragStart:n=>{Yc(n,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,X.jsx)(cl,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:r&&(0,X.jsx)(sn,{size:8})}),(0,X.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,X.jsxs)(ll,{children:[(0,X.jsx)(ul,{children:e.name}),(0,X.jsx)(dl,{children:n(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},re=e=>{Wc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,X.jsxs)(Zc,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:re,onDragOver:re,onDrop:e=>{let{paths:t}=Gc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,X.jsxs)(Qc,{onPointerDown:O,onPointerMove:ee,onPointerUp:k,children:[(0,X.jsxs)($c,{children:[(0,X.jsx)(hr,{size:12}),m(`tray`),(0,X.jsx)(Ca,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,X.jsxs)(el,{onPointerDown:e=>e.stopPropagation(),children:[(0,X.jsx)(tl,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,X.jsx)(tl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,X.jsx)(nl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,X.jsx)(U,{size:10})})]})]}),(0,X.jsxs)(rl,{children:[(0,X.jsxs)(al,{children:[m(`in_this_app`),(0,X.jsx)(Ca,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,X.jsx)(il,{children:m(`drag_files_or_folders_here`)}),e.map(e=>j(e,!0)),t.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(al,{$clipboard:!0,children:[m(`clipboard`),(0,X.jsx)(Ca,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),r&&(0,X.jsx)(ol,{children:m(`cut`)})]}),t.map(e=>j(e,r))]})]}),(0,X.jsxs)(fl,{children:[(0,X.jsx)(pl,{$plain:!0,disabled:b.length===0,onClick:te,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,X.jsx)(pl,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,X.jsx)(pl,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var Zc=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${$n}
    ${kn}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Qc=A.div`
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
`,$c=A.span`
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
`,el=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,tl=A.button`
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
`,nl=A.button`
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
`,rl=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,il=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,al=A.div`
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
`,ol=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,sl=A.div`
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
`,cl=A.button`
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
`,ll=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ul=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dl=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fl=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,pl=A.button`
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
`,ml={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function hl(){return j.available?await j.request(`share.list`):ml}async function gl(e,t){return j.available?await j.request(`share.add`,{path:e,mode:t}):ml}async function _l(e){return j.available?await j.request(`share.remove`,{id:e}):ml}async function vl(e,t){return j.available?await j.request(`share.mode`,{id:e,mode:t}):ml}async function yl(){return j.available?(await j.request(`share.peers`)).peers??[]:[]}async function bl(){return j.available?(await j.request(`share.peers.refresh`)).peers??[]:[]}async function xl(e,t){j.available&&await j.request(`share.pair.start`,{host:e,port:t})}async function Sl(e,t){j.available&&await j.request(`share.pair.respond`,{requestId:e,accept:t})}async function Cl(e,t){j.available&&await j.request(`share.port`,{mode:t,port:e})}async function wl(e,t=0){let n=c(e);if(!n||!j.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await j.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:u(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:u(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Tl(e){let t=c(e);if(!t||!j.available)throw Error(`This shared file is only available in the desktop app.`);let n=await j.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function El(e){await ge(await Tl(e))}async function Dl(){return j.available?await j.request(`share.certificate`):null}async function Ol(e,t){return await j.request(`share.certificate.import`,{path:e,password:t})}async function kl(){return await j.request(`share.certificate.reset`)}async function Al(){return j.available?(await j.request(`share.devices.clear`)).devices??[]:[]}async function jl(){return j.available?(await j.request(`share.devices.list`)).devices??[]:[]}async function Ml(e,t,n){return j.available?(await j.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Nl(e){return j.available?(await j.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Pl(){return j.available?(await j.request(`share.access.status`)).hasPassword:!1}async function Fl(e){return j.available?(await j.request(`share.access.password`,{password:e})).hasPassword:!1}var Il=new Map,Ll=new Set,Rl=0;function zl(){Rl+=1;for(let e of Ll)e()}function Bl(e,t){t?Il.set(e,t):Il.delete(e),zl()}function Vl(e){return Il.has(e)}function Hl(e,t,n){Il.get(e)?.(t,n)}function Ul(e){return Ll.add(e),()=>Ll.delete(e)}function Wl(){return Rl}function Gl(e){return(0,K.useSyncExternalStore)(Ul,Wl,Wl),{available:Vl(e),open:(t,n)=>Hl(e,t,n)}}function Kl(e){return[...Il.keys()].filter(t=>t===e||t.startsWith(`${e}:`))}function ql(e){return(0,K.useSyncExternalStore)(Ul,Wl,Wl),{available:Kl(e).length>0,open:(t,n)=>{let r=Kl(e).at(-1);r&&Hl(r,t,n)}}}var Jl=vi.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&bi(t.name)===e})),Yl=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},...Jl.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function Xl(e,t,n){let r=t.map(e=>({id:e.id,label:e.label,items:[]}));for(let i of e){let e=n(i),a=t.findIndex(t=>t.match(e));a>=0&&r[a].items.push(i)}return r.filter(e=>e.items.length>0)}function Zl({axis:e,inverted:t=!1,min:n,max:r,value:i,onChange:a,onCommit:o}){let s=(0,K.useRef)(null),c=t=>{s.current={start:e===`x`?t.clientX:t.clientY,value:i,reached:i},t.currentTarget.setPointerCapture(t.pointerId)},l=i=>{let o=s.current;if(!o)return;let c=(e===`x`?i.clientX:i.clientY)-o.start,l=Math.min(r,Math.max(n,o.value+(t?-c:c)));o.reached=l,a(l)},u=(e,t)=>{let n=s.current;n&&(s.current=null,e.currentTarget.releasePointerCapture(e.pointerId),t&&n.reached!==n.value&&o?.(n.reached))};return{onPointerDown:c,onPointerMove:l,onPointerUp:e=>u(e,!0),onPointerCancel:e=>u(e,!1)}}function Ql(e,t){let[n,r]=(0,K.useState)(e);(0,K.useEffect)(()=>{r(e)},[e]);let i=Zl({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var $l=200,eu=3e3,tu=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],nu=new Set,ru={},iu=`yafm.columnWidths`,au=`yafm.reset-column-widths`,ou=64,su=720,cu=160;function lu({listing:t,loading:n,error:r,find:i=li,view:a,showImages:o,imageStripHeight:c=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=Jr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=nu,onTransfer:ee,onAddToTray:k,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onPaste:P,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:F=!1,onSelectionChange:he,onSelectionCountChange:I,selectionMenuRequest:ge,selectionMenuId:_e,singleSelect:ve=!1,pendingRename:ye=null,pendingRenameToken:be=0,selectMatchesToken:xe=0,onLoadMore:Se,onLoadRest:Ce,onEnsureComplete:we,busyPaths:L=ru}){let R=M(),Te=wi(),Ee=(0,K.useRef)(null),De=(0,K.useRef)(null),Oe=(0,K.useRef)(null),ke=(0,K.useRef)(0),Ae=(0,K.useRef)(null),je=(0,K.useRef)(null),Me=(0,K.useRef)(0),Ne=(0,K.useRef)(null),[Pe,Fe]=(0,K.useState)({top:0,height:640}),Ie=(0,K.useRef)(null),Le=(0,K.useRef)(!1),Re=(0,K.useRef)(!1),ze=(0,K.useRef)(null),Be=(0,K.useRef)(null),[He,Ue]=(0,K.useState)(null),We=Ql(c,u),[Ge,Ke]=(0,K.useState)($l),[z,Je]=(0,K.useState)(()=>new Set),[Ye,Xe]=(0,K.useState)(()=>qi(iu)??{}),Ze=(0,K.useRef)(z),Qe=(0,K.useRef)([]);Ze.current=z,(0,K.useEffect)(()=>he?.([...z]),[z,he]),(0,K.useEffect)(()=>I?.(z.size),[z,I]),(0,K.useEffect)(()=>{let e=ge;if(!e||e.token===tt.current)return;tt.current=e.token;let t=[...Ze.current].filter(e=>!Gr(L,e));t.length!==0&&(et({x:e.x,y:e.y,paths:t,background:!1}),_t().then(vt,()=>vt(!1)))},[L,ge]);let[$e,et]=(0,K.useState)(null),tt=(0,K.useRef)(0),[nt,rt]=(0,K.useState)(null),[at,ot]=(0,K.useState)(null),[st,ct]=(0,K.useState)(null),lt=(0,K.useRef)(st);lt.current=st;let ut=(0,K.useRef)(0),dt=(0,K.useRef)(ue);dt.current=ue;let[ft,mt]=(0,K.useState)(()=>{let e=Gi(`yafm.preview.width`,320);return e>=220?e:320}),ht=(0,K.useCallback)(e=>{mt(e),Ki(`yafm.preview.width`,e)},[]),[gt,vt]=(0,K.useState)(!1),yt=(0,K.useCallback)((e,t)=>{let n=[...Ze.current];n.length!==0&&(et({x:e,y:t,paths:n,background:!1}),_t().then(vt,()=>vt(!1)))},[]);(0,K.useEffect)(()=>{if(_e)return Bl(_e,z.size>0?yt:null),()=>Bl(_e,null)},[_e,z,yt]),(0,K.useEffect)(()=>{Je(new Set),ct(null),et(null),Ie.current=null},[t?.path]),(0,K.useEffect)(()=>{Je(new Set),ct(null),Ie.current=null},[C]);let St=i.query.length>0,B=(0,K.useMemo)(()=>tu.filter(e=>a.columns?.includes(e.id)),[a.columns]),Ct=a.columns?.includes(`linkTarget`)??!1,wt=(0,K.useCallback)(e=>Math.min(su,Math.max(ou,Ye[e.id]??e.width)),[Ye]),Ot=(0,K.useMemo)(()=>`minmax(160px, 1fr) ${B.map(e=>`${wt(e)}px`).join(` `)}`.trim(),[B,wt]),At=(0,K.useRef)(null),jt=(0,K.useRef)(null),Mt=()=>Math.floor(jt.current?.getBoundingClientRect().width??cu),Nt=e=>{let t=B[0];t&&(e.preventDefault(),e.stopPropagation(),At.current={left:{id:t.id,start:wt(t)},startX:e.clientX,nameStart:Mt()})},Pt=(e,t)=>{let n=B[t],r=B[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),At.current={left:{id:n.id,start:wt(n)},right:{id:r.id,start:wt(r)},startX:e.clientX,nameStart:0})},V=e=>Xe(t=>{let n={...t};return delete n[e],Ji(iu,n),n});(0,K.useEffect)(()=>{let e=e=>{let t=At.current;if(!t)return;let n=e.clientX-t.startX;Xe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-cu),i=Math.min(Math.min(su,t.left.start+r),Math.max(ou,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(su,Math.max(ou,t.left.start+n)),a=Math.min(Math.min(su,r-ou),Math.max(Math.max(ou,r-su),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{At.current&&(At.current=null,Xe(e=>(Ji(iu,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,K.useEffect)(()=>{let e=()=>Xe(()=>(Ji(iu,{}),{}));return window.addEventListener(au,e),()=>window.removeEventListener(au,e)},[]);let Lt=(0,K.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Rt=i?.mode??`dim`,zt=(0,K.useDeferredValue)(Lt),Bt=(0,K.useRef)(null),H=(0,K.useMemo)(()=>{if(!t)return[];let e=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=t.repositories?new Set(t.repositories):null,r=[t.path,t.signature,t.ordered??!1,t.tags,t.git,t.repositories,a.sort===`size`||a.sort===`items`?t.folderSizes:null,a.sort===`size`||a.sort===`items`?t.counts:null,St,zt,Rt,Te,a.sort,a.sortDescending,R,D],i=r=>{let i=r.isDirectory?Ti(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:St?ui(a,zt):null,tags:t.tags[r.name]??[],git:e?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Bt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=t.entries.length&&(o.entries.length===0||o.entries[0]===t.entries[0]&&o.entries[o.entries.length-1]===t.entries[o.entries.length-1]),l=t.ordered&&(a.sort===`modified`||a.sort===`created`),u=gu(a,t,R),d;if(c&&o!==null){let e=[];for(let n=o.entries.length;n<t.entries.length;n++){let r=i(t.entries[n]);St&&Rt!==`dim`&&r.ranges===null||e.push(r)}d=l?e.length===0?o.rows:[...o.rows,...e]:e.length>4e3?_u([...o.rows,...e],a,t,R):vu(o.rows,e,u)}else{let e=t.entries.map(i).filter(e=>!St||Rt===`dim`||e.ranges!==null);d=l?e:_u(e,a,t,R)}return Bt.current={shape:r,entries:t.entries,rows:d},d},[t?.entries,t?.tags,t?.path,t?.signature,t?.ordered,t?.git,a.sort===`size`||a.sort===`items`?t?.folderSizes:null,a.sort===`size`||a.sort===`items`?t?.counts:null,St,zt,Rt,Te,a.sort,a.sortDescending,R,D]);Qe.current=H,(0,K.useEffect)(()=>{xe!==0&&Je(new Set(Qe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[xe]);let Vt=Math.max(40,a.iconSize+20),Ht=(Se!==void 0||Ce!==void 0)&&!St?Math.max(H.length,t?.total??0):H.length,Ut=Math.min(Math.max(0,Math.floor(Pe.top/Vt)-4),Ht),Wt=Math.min(Ht,Ut+Math.ceil(Pe.height/Vt)+10),Gt=Math.min(Wt,H.length),Kt=(0,K.useMemo)(()=>H.slice(Math.min(Ut,H.length),Gt),[H,Ut,Gt]),qt=Math.max(0,Wt-Math.max(Ut,H.length));(0,K.useEffect)(()=>{H.length===0||Ht<=H.length||(Ut>=H.length?Ce?Ce():Se?.():Wt>=H.length&&Se?.())},[Se,Ce,H.length,Ht,Ut,Wt]),(0,K.useEffect)(()=>{let e=je.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Fe({top:0,height:e.clientHeight});let t=()=>Fe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,K.useEffect)(()=>{Fe(e=>({...e,top:0})),je.current&&(je.current.scrollTop=0)},[t?.path]),(0,K.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=je.current;if(e<0||!t)return;let n=e*Vt;(n<t.scrollTop||n+Vt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Vt]);let[Jt,Yt]=(0,K.useState)({section:0,line:0}),[Xt,Zt]=(0,K.useState)({columns:0,header:44,gap:10,margin:22}),Qt=(0,K.useRef)(null),$t=a.mode===`grid`,en=(0,K.useMemo)(()=>{if(!$t)return[];if(!de)return Xl(H,Yl,e=>e.entry);let e=[];for(let t of H){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[H,$t,de]);(0,K.useLayoutEffect)(()=>{let e=ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Xt.margin;Zt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,tn]=(0,K.useState)(0);(0,K.useEffect)(()=>{let e=ze.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let nn=(0,K.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Xt.columns),{header:n,gap:r,margin:i}=Xt,o=0;return{items:en.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===en.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[en,Xt,a.gridSize]),rn=(0,K.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=nn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Jt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Jt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[nn,Jt]),an=(0,K.useRef)(null);(0,K.useLayoutEffect)(()=>{let e=ze.current,t=Qt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Au(nn,Math.max(0,r-e.clientHeight/2));Yt(e=>e.section===i.section&&e.line===i.line?e:i)},[nn.columns,nn.tile,nn.header,nn.gap,nn.margin]),(0,K.useLayoutEffect)(()=>{let e=an.current,t=ze.current,n=Qt.current;if(an.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Jt]);let on=(0,K.useRef)(0),cn=(0,K.useCallback)(e=>{on.current===0&&(on.current=requestAnimationFrame(()=>{on.current=0;let t=Qt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=rn;if(r<a-2||r+i*1.5>a+o){let e=Au(nn,Math.max(0,r-i));Yt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Se?.()}))},[nn,rn,Se]);(0,K.useEffect)(()=>()=>{Me.current!==0&&cancelAnimationFrame(Me.current),on.current!==0&&cancelAnimationFrame(on.current)},[]);let ln=(0,K.useCallback)(t=>{for(let n=0;n<nn.items.length;n++){let r=nn.items[n].section.items.findIndex(n=>e(n.entry.fullPath,t));if(r<0)continue;let i=Math.floor(r/nn.columns),a=nn.items[n].start+(i>0?nn.header+i*(nn.tile+nn.gap):0);return an.current={top:a},Yt({section:n,line:i}),!0}return!1},[nn]);(0,K.useEffect)(()=>{let t=De.current;if(!t||t.length===0)return;let n=t.filter(t=>H.some(n=>e(n.entry.fullPath,t)));if(n.length===0)return;De.current=null;let r=n[0],i=H.findIndex(t=>e(t.entry.fullPath,r));Je(new Set(n)),Ie.current=r,a.mode===`list`&&je.current&&i>=0?je.current.scrollTop=Math.max(0,i*Vt-je.current.clientHeight/2):ln(r)},[H,Vt,a.mode,ln]),(0,K.useEffect)(()=>{an.current=null,Yt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0)},[t?.path]),(0,K.useEffect)(()=>{Jt.section<en.length||(an.current=null,Yt({section:0,line:0}),ze.current&&(ze.current.scrollTop=0))},[en.length,Jt.section]),(0,K.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&ln(i.currentPath)},[i.currentPath,ln,a.mode]);let un=(0,K.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&xi(e.entry.name)):[],[H,o]),dn=un.length,fn=(0,K.useMemo)(()=>un.map(e=>e.entry.fullPath),[un]),pn=(0,K.useMemo)(()=>un.slice(0,Ge),[un,Ge]),mn=(0,K.useMemo)(()=>o?Xl(pn,Jl,e=>e.entry):[],[pn,o]),hn=(0,K.useMemo)(()=>mn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[mn]),gn=fn.filter(e=>z.has(e)).length,_n=fn.length>0&&gn===fn.length,vn=gn>0&&!_n;(0,K.useEffect)(()=>{Ke($l),Oe.current=null,window.clearTimeout(ke.current)},[t?.path]),(0,K.useEffect)(()=>{o&&a.mode===`list`||(Le.current=!1)},[o,a.mode]);let yn=(0,K.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),bn=(0,K.useMemo)(()=>$t?en.flatMap(e=>e.items.map(e=>e.entry.fullPath)):yn,[yn,$t,en]),U=H.length>0&&z.size>=H.length,xn=z.size>0&&!U,Sn=!we||St||(t?.entries.length??0)>=(t?.total??0),Cn=e=>{if(ve)return;if(!Sn){Oe.current=e,we?.(),window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>{Oe.current&&(Oe.current=null,Je(new Set(Qe.current.map(e=>e.entry.fullPath))))},eu);return}let t=e===`rows`?yn:fn;window.clearTimeout(ke.current),Oe.current=null,Je(new Set(t)),Ie.current=t[0]??null};(0,K.useEffect)(()=>{let e=Oe.current;if(!e||!Sn)return;window.clearTimeout(ke.current),Oe.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):fn;Je(new Set(t)),Ie.current=t[0]??null},[fn,H,Sn]);let wn=()=>{ve||(U?jn():Cn(`rows`))},Tn=(0,K.useCallback)((e,t)=>{ve||e.length===0||(Je(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ie.current=e[0]??null))},[ve]),En=t?.path??``,Dn=(0,K.useCallback)((e,t)=>{if(ve){Ie.current=t,Je(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Je(r=>{if(e.shiftKey&&Ie.current!==null){let e=yn.indexOf(Ie.current),i=yn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(yn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ie.current=t,e}return Ie.current=t,new Set([t])})},[yn,ve]),On=(0,K.useCallback)((e,t)=>{Re.current=!1,Dn(e,t)},[Dn]),kn=(0,K.useCallback)((e,t)=>{Re.current=!0,Dn(e,t)},[Dn]),An=(0,K.useCallback)(e=>{ve?(Ie.current=e,Je(new Set([e]))):(Ie.current=e,Je(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ve]),jn=(0,K.useCallback)(()=>{Ie.current=null,Re.current=!1,Oe.current=null,window.clearTimeout(ke.current),Je(new Set)},[]);(0,K.useEffect)(()=>{if(be===0||!ye||ut.current===be||!t?.entries.some(e=>e.fullPath===ye))return;ut.current=be,Ie.current=ye,Je(new Set([ye])),ct({path:ye,value:_(ye)});let e=H.findIndex(e=>e.entry.fullPath===ye),n=je.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Vt;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ye)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,t,ye,be,Vt,H,a.mode]),(0,K.useEffect)(()=>{if(!st)return;let e=H.findIndex(e=>e.entry.fullPath===st.path),t=je.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Vt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(st.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[je,st,Vt,H,a.mode]);let Mn=(0,K.useCallback)(()=>et(null),[]),Nn=(0,K.useCallback)((e,t)=>{Gr(L,e.fullPath)||(e.isDirectory?p(e.fullPath,ni(t)):m?.(e.fullPath,ni(t)))},[L,p,m]),Pn=(0,K.useCallback)((e,t,n)=>{Gr(L,e.fullPath)||Ue({entry:e,x:t,y:n})},[L]),W=(0,K.useRef)(null),Fn=(0,K.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=z.has(n)?[...z]:[n];r.some(e=>Gr(L,e))?e.preventDefault():Yc(e,r)},[L,z]),In=(0,K.useCallback)(e=>{if(!Wc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);W.current=t?.dataset.directory===`true`?t.dataset.path??En:En,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[En]),Ln=(0,K.useCallback)(e=>{if(F)return;let{paths:t,move:n}=Gc(e),r=W.current??En;W.current=null,t.length!==0&&ee&&(e.preventDefault(),ee(t,r,!e.ctrlKey&&n))},[En,ee,F]),Rn=(0,K.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||Gr(L,t??En)||!t&&!me||t&&Gr(L,t))return;let n=Ze.current;t&&!n.has(t)&&Je(new Set([t])),t&&(Ie.current=t);let r=t?n.has(t)?[...n]:[t]:[];et({x:e.clientX,y:e.clientY,paths:r,background:!t}),_t().then(vt,()=>vt(!1))},[me,L,En]),zn=(0,K.useCallback)(()=>w?.(),[w]),Bn=(e,t)=>{Ie.current=e,Je(new Set([e])),t&&ct({path:e,value:_(e)}),zn()},Vn=nt&&(0,X.jsx)(so,{initialDirectory:En,initialName:nt.name,onCancel:()=>rt(null),onCompress:async e=>{let t=await Et(nt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ve(t.error??R(`could_not_create_the_archive`)),!1):(Bn(t.path,!1),!0)}}),Hn=async(e,t=!1)=>{let n=e.filter(e=>!Gr(L,e));if(n.length===0)return;let r=t;if(e.some(s)){let t=[];for(let n of e)if(!s(n))t.push(n);else{if(Qe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ve(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Tl(n))}catch(e){Ve(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await kt(n,r)&&(vt(!0),E?.())},Un=async e=>{if(!e||Gr(L,e))return;let t=await It(e);t.cancelled||(t.ok?(De.current=t.created,zn(),P?.()):Ve(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},Wn=async(e,t=!1)=>{if(!En)return;let n=e===null?await xt(En,t):await Tt(En,e);!n.ok||n.path===null?Ve(n.error??R(`could_not_create_the_item`)):(Ie.current=n.path,Je(new Set([n.path])),ct({path:n.path,value:_(n.path)}),zn())},Gn=e=>{Gr(L,e.fullPath)||(Je(new Set([e.fullPath])),Ie.current=e.fullPath,ct({path:e.fullPath,value:e.name}))},Kn=(0,K.useCallback)(e=>ct(t=>t&&{...t,value:e}),[]),qn=(0,K.useCallback)(()=>ct(null),[]),Jn=(0,K.useCallback)(async()=>{let e=lt.current;if(ct(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Qe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Gr(L,e.path))return;let r=await Ft(e.path,t);r.ok?(jn(),r.path&&T?.(e.path,r.path),zn(),window.setTimeout(()=>zn(),250)):Ve(r.error??R(`could_not_rename_the_entry`))},[L,jn,T,zn,R]),Yn=async(e,t=!1)=>{let n=e.filter(e=>!Gr(L,e));if(n.length===0||(t||ae)&&!await Xn(n,t))return;let r=t,i=await Dt(n,r);if(!i.ok&&i.needsPermanent){if(!await Xn(n,!0))return;r=!0,i=await Dt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Zn(n,r,i.running??[],!1))return;i=await Dt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Zn(n,r,i.running??[],!0);else if(i.ok)jn(),zn();else{if(i.cancelled){zn();return}Ve(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Xn=(0,K.useCallback)((e,t)=>new Promise(n=>ot({paths:e,permanent:t,resolve:n})),[]),Zn=(0,K.useCallback)((e,t,n,r)=>new Promise(i=>ot({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Qn=(0,K.useCallback)(e=>{ot(t=>(t?.resolve(e),null))},[]),$n=(0,K.useCallback)(()=>Re.current&&Be.current!==null,[]),er=(0,K.useCallback)(()=>$n()?hn:bn,[$n,hn,bn]),tr=(0,K.useCallback)(e=>{let t=$n(),n=t?Be.current:a.mode===`grid`?ze.current:je.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=er();if(r.length===0)return;let i=Ie.current&&r.includes(Ie.current)?Ie.current:z.size===1?[...z][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:du(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Je(new Set([u])),Ie.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[er,z,$n,a.mode]);(0,K.useEffect)(()=>{if(!S||$e)return;let e=e=>{if(si(e.target))return;dt.current?.();let t=ri(e),n=[...z],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),tr(t.slice(5));else if(t===`home`||t===`end`){let n=er();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Je(new Set([r])),Ie.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Y(x,`copy`,t)&&i(()=>{n.length>0&&Hn(n)}),!F&&Y(x,`duplicate`,t)&&i(()=>{n.length!==0&&En&&it(n,En,!1).then(e=>{e.ok&&(e.created.length>0&&Je(new Set(e.created)),zn())})}),Y(x,`cut`,t)&&i(()=>{n.length>0&&Hn(n,!0)}),!F&&Y(x,`paste`,t)&&i(()=>void Un(En)),!F&&Y(x,`delete`,t)&&i(()=>{n.length>0&&Yn(n)}),!F&&Y(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Yn(n,!0)}),Y(x,`selectAll`,t)&&i(()=>{Cn(Le.current&&o&&fn.length>0?`previews`:`rows`)}),Y(x,`invertSelection`,t)&&i(()=>{Je(new Set(yn.filter(e=>!z.has(e)))),Ie.current=yn[0]??null}),!F&&Y(x,`rename`,t)&&r&&i(()=>void Gn(r)),Y(x,`open`,t)&&r&&!Gr(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!F&&Y(x,`newFolder`,t)&&i(()=>void Wn(null)),!F&&Y(x,`terminal`,t)&&i(()=>void bt(En)),!F&&Y(x,`properties`,t)&&i(()=>void pt(n.length>0?n:En?[En]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[yn,L,Hn,Wn,En,S,$e,p,m,er,Un,fn,F,Yn,Gn,H,z,x,o,tr]);let nr=at?.running?(0,X.jsx)(bo,{confirmLabel:at.permanent?R(`delete`):R(`move`),message:at.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:Mu(at.programs),target:at.paths.length===1?R(`this_item`):R(`count_items`,{count:at.paths.length})}):R(`programs_are_using_target_continue`,{programs:Mu(at.programs),target:at.paths.length===1?R(`this_item`):R(`count_items`,{count:at.paths.length})}),onCancel:()=>Qn(!1),onConfirm:at.blocked?void 0:()=>Qn(!0),programs:at.programs??[]}):at?(0,X.jsx)(qe,{confirmLabel:at.permanent?R(`delete`):R(`move`),danger:at.permanent,message:at.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:at.paths.length===1?R(`this_item`):R(`count_items`,{count:at.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:at.paths.length===1?R(`this_item`):R(`count_items`,{count:at.paths.length})}),onCancel:()=>Qn(!1),onConfirm:()=>Qn(!0),open:!0,title:at.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,G=(0,K.useMemo)(()=>{if(!t||z.size===0)return null;let e=yn.find(e=>z.has(e));return e?H.find(t=>t.entry.fullPath===e)?.entry??null:null},[yn,t,H,z]),rr=(0,K.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:_(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:t.parent??`—`},{label:R(`path`),value:t.path},{label:R(`size`),value:v(e)},{label:R(`items`),value:l(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[t,R]),ir=(0,K.useMemo)(()=>{if(!G||!t)return null;let e=G.isDirectory?t.folderSizes[G.name]:void 0,n=t.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:R(`type`),value:ji(G.name,G.isDirectory,G.linkTarget,R)},...G.isDirectory&&t.repositories?.includes(G.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...G.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:G.isDirectory?`—`:i},{label:R(`location`),value:t.path},{label:R(`full_path`),value:G.fullPath},{label:R(`size`),value:G.isDirectory?e===void 0?`—`:v(e):v(G.size)},...G.isDirectory?[{label:R(`items`),value:`${t.counts[G.name]??`—`}`}]:[],{label:R(`modified`),value:O(G.modified),time:G.modified},{label:R(`created`),value:O(G.created),time:G.created},{label:R(`link_status`),value:G.linkTarget==null?G.linkCount>1?R(`hard_link`):`—`:G.linkValid?`ok`:R(`broken`)},...G.linkTarget?[{label:R(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:R(`links`),value:String(G.linkCount)}]:[],{label:R(`attributes`),value:[G.isHidden?R(`hidden`):``,G.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[t,G,R]),ar=$e?.paths.length===1?$e.paths[0]:null,or=ar?H.find(e=>e.entry.fullPath===ar)?.entry:void 0,sr=or?{path:or.fullPath,isDirectory:or.isDirectory}:null,cr=(0,K.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return($e?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[$e,H]),lr=ir??rr,ur=(0,K.useRef)(le);ur.current=le,(0,K.useEffect)(()=>{ur.current?.(lr)},[le,lr]);let dr=ce&&lr&&(0,X.jsx)(Ro,{info:lr,onWidth:ht,selectionNote:z.size>1?l(R,z.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:ft});return r&&!t?(0,X.jsx)(Td,{children:(0,X.jsx)(Dd,{children:r})}):!t&&!n?(0,X.jsx)(Td,{children:(0,X.jsx)(Ed,{children:R(`nothing_selected`)})}):a.mode===`grid`?(0,X.jsxs)(Ju,{onPointerDown:ue,children:[(0,X.jsxs)(Yu,{children:[(0,X.jsxs)(fs,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||jn()},onContextMenu:e=>Rn(e),onDragOver:In,onDragStart:Fn,onDrop:Ln,onScroll:e=>{let t=e.currentTarget;fe?.(t),cn(t)},children:[y&&H.length>0&&(0,X.jsxs)(Ds,{children:[(0,X.jsx)(Ts,{$checked:!ve&&U,$partial:!ve&&xn,"aria-label":R(U?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),wn()},title:R(U?`select_none`:`select_all`),type:`button`,children:U?(0,X.jsx)(sn,{size:10}):xn?(0,X.jsx)(Es,{}):null}),(0,X.jsx)(`span`,{children:R(U?`select_none`:`select_all`)})]}),n&&!t?(0,X.jsx)(_s,{$size:a.gridSize,children:(0,X.jsx)(Lu,{size:a.gridSize})}):(0,X.jsxs)(`div`,{ref:Qt,children:[(0,X.jsx)($u,{"aria-hidden":`true`,style:{height:rn.top}}),(0,X.jsx)(zu,{busyPaths:L,counts:t?.counts,currentPath:St?i.currentPath:null,groups:rn.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:Rn,onOpen:p,onOpenFile:m,onRenameCancel:qn,onRenameChange:Kn,onRenameCommit:Jn,onSelect:On,onToggle:An,onTogglePaths:ve?void 0:Tn,openOnSingleClick:b,renaming:st,searching:St,selected:z,showCheckboxes:y,showTarget:Ct}),(0,X.jsx)($u,{"aria-hidden":`true`,style:{height:Math.max(0,rn.total-rn.top-rn.height)}})]}),!n&&t&&H.length===0&&(0,X.jsx)(wd,{children:(0,X.jsx)(Ed,{children:r??(St&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})}),pe]}),$e&&(0,X.jsx)(Ra,{canPaste:gt,directory:En,platform:A,allowCompression:!0,menu:$e,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:Bn,gitEntries:t?.git?.entries,onGitChanged:zn,onClose:Mn,onCompressTo:(e,t)=>rt({paths:e,name:t}),onCopy:Hn,onCreateFile:e=>void Wn(e),onCreateFolder:e=>void Wn(null,e),onDelete:Yn,onOpen:p,onOpenFile:m,onPaste:Un,onRefresh:zn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Gn(t)},shortcuts:x,target:sr,targets:cr}),Vn,nr]}),dr]}):(0,X.jsxs)(Ju,{onPointerDown:ue,children:[(0,X.jsxs)(Yu,{children:[(0,X.jsxs)(Xu,{onScroll:e=>{je.current&&je.current.scrollLeft!==e.currentTarget.scrollLeft&&(je.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ae,style:{gridTemplateColumns:Ot},children:[(0,X.jsxs)(Wu,{ref:jt,children:[y&&(0,X.jsx)(Ts,{$checked:!ve&&U,$partial:!ve&&xn,"aria-label":R(U?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),wn()},title:R(U?`select_none`:`select_all`),type:`button`,children:U?(0,X.jsx)(sn,{size:10}):xn?(0,X.jsx)(Es,{}):null}),(0,X.jsxs)(Zu,{onClick:()=>d(`name`),type:`button`,children:[R(`name`),uu(a,`name`)]}),(0,X.jsx)(Ku,{"aria-label":R(`resize_column`),onDoubleClick:()=>B[0]&&V(B[0].id),onPointerDown:Nt,role:`separator`})]}),B.map((e,t)=>(0,X.jsxs)(Gu,{children:[(0,X.jsxs)(Zu,{onClick:()=>d(e.id),type:`button`,children:[R(e.label),uu(a,e.id)]}),t<B.length-1&&(0,X.jsx)(Ku,{"aria-label":R(`resize_column`),onDoubleClick:()=>V(e.id),onPointerDown:e=>Pt(e,t),role:`separator`})]},e.id))]}),(0,X.jsxs)(Qu,{onClick:e=>{e.target===e.currentTarget&&jn()},onContextMenu:e=>Rn(e),onDragOver:In,onDragStart:Fn,onDrop:Ln,onScroll:e=>{let t=e.currentTarget;Ae.current&&Ae.current.scrollLeft!==t.scrollLeft&&(Ae.current.scrollLeft=t.scrollLeft),Ne.current=t,Me.current===0&&(Me.current=requestAnimationFrame(()=>{Me.current=0;let e=Ne.current;e&&Fe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:je,children:[n&&!t?(0,X.jsx)(Fu,{template:Ot,columns:B.length}):(0,X.jsxs)(X.Fragment,{children:[Ut>0&&(0,X.jsx)(`div`,{style:{height:Ut*Vt}}),Kt.map(e=>{let n=e.entry.fullPath;return(0,X.jsx)(Vu,{busy:Gr(L,n),current:St&&n===i.currentPath,dim:St&&e.ranges===null,height:Vt,iconSize:a.iconSize,innerRef:Ee,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:Rn,onOpen:Nn,onRenameCancel:qn,onRenameChange:Kn,onRenameCommit:Jn,onSelect:On,onTagEdit:Pn,onToggle:An,openOnSingleClick:b,renaming:st?.path===n?{value:st.value}:null,row:e,selected:z.has(n),showCheckboxes:y,showTarget:Ct,template:Ot,visible:B},n)}),qt>0&&Array.from({length:qt},(e,t)=>(0,X.jsx)(Iu,{height:Vt},`pending-${t}`)),Wt<Ht&&(0,X.jsx)(`div`,{style:{height:(Ht-Wt)*Vt}})]}),!n&&t&&H.length===0&&(0,X.jsx)(Td,{children:(0,X.jsx)(Ed,{children:r??(St&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})})]}),o&&un.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(cs,{onDoubleClick:We.reset,onPointerDown:We.onPointerDown,onPointerMove:We.onPointerMove,onPointerUp:We.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(ls,{onPointerEnter:()=>{Le.current=!0},onPointerLeave:()=>{Le.current=!1},style:{height:We.height},children:[(0,X.jsxs)(us,{children:[y&&!ve&&fn.length>0&&(0,X.jsx)(Ts,{$checked:_n,$partial:vn,"aria-label":R(_n?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),_n?(Oe.current=null,Tn(fn,!1)):Cn(`previews`)},title:R(_n?`select_none`:`select_all`),type:`button`,children:_n?(0,X.jsx)(sn,{size:10}):vn?(0,X.jsx)(Es,{}):null}),R(`preview`),(0,X.jsx)(ds,{children:dn>Ge?`${pn.length} / ${dn}`:dn})]}),(0,X.jsx)(fs,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||jn()},onContextMenu:e=>Rn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ke(e=>e<dn?Math.min(dn,e+$l):e)},children:(0,X.jsx)(zu,{busyPaths:L,counts:t?.counts,currentPath:St?i.currentPath:null,groups:mn,gridSize:a.gridSize,onContextMenu:Rn,onOpen:p,onOpenFile:m,onSelect:kn,onToggle:An,onTogglePaths:ve?void 0:Tn,openOnSingleClick:b,searching:St,selected:z,showCheckboxes:y,showTarget:Ct})})]})]}),He&&t&&(0,X.jsx)(Ac,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>f?.(He.entry.name,e,t),onClose:()=>Ue(null),tags:t.tags[He.entry.name]??[],x:He.x,y:He.y}),$e&&(0,X.jsx)(Ra,{canPaste:gt,directory:En,platform:A,allowCompression:!0,menu:$e,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:Bn,gitEntries:t?.git?.entries,onGitChanged:zn,onClose:Mn,onCompressTo:(e,t)=>rt({paths:e,name:t}),onCopy:Hn,onCreateFile:e=>void Wn(e),onCreateFolder:e=>void Wn(null,e),onDelete:Yn,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:Un,onRefresh:zn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Gn(t)},shortcuts:x,target:sr,targets:cr}),Vn,nr]}),dr]})}function uu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function du(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var fu=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function pu(e,t,n,r){switch(t.sort){case`type`:return ji(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function mu(e,t){return e(t===`move`?`moving`:`deleting`)}function hu(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function gu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=pu(r.entry,e,t,n),o=pu(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:fu.compare(String(a),String(o));return e.sortDescending?-s:s}}function _u(e,t,n,r){let i=new Map(e.map(e=>[e,pu(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:fu.compare(String(r),String(a));return t.sortDescending?-o:o})}function vu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function yu(e,t,n,r,i){switch(e){case`type`:return ji(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Nu(t,n);case`modified`:return O(t.modified);case`created`:return O(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function bu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function xu(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(bu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Su(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Cu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function wu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(bu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Cu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Cu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Tu(e,t){return`${e(`git_changes_inside`)}\n${wu(e,t)}`}function Eu({name:e,ranges:t}){if(!t||t.length===0)return(0,X.jsx)(X.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,X.jsx)(Cd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,X.jsx)(X.Fragment,{children:n})}var Du=new WeakMap,Ou=new Map;function ku(e){let t=Ou.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Du.get(n.target);Du.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Ou.set(e,t)),t}function Au(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ju(e,t,n){let r=ku(n);return Du.set(e,t),r.observe(e),()=>{Du.delete(e),r.unobserve(e)}}function Mu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Nu(e,t){if(!e.isDirectory)return v(e.size);let n=t[e.name];return n===void 0?`—`:v(n)}function Pu({entry:e,size:t=18}){let n=M(),r=(0,K.useRef)(null),[i,a]=(0,K.useState)(!1);(0,K.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ju(e,()=>a(!0),`250px`)}},[i]);let o=z(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=je(s);return(0,X.jsxs)(Hu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,X.jsx)(ki,{name:e.iconSource.slice(5),size:t}):c?(0,X.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,X.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,X.jsx)(W,{size:t}):(0,X.jsx)(ki,{name:Z(e.name),size:t}),e.isEncrypted&&(0,X.jsx)(Uu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,X.jsx)(zn,{size:Math.max(8,Math.round(t*.52))})})]})}function Fu({template:e,columns:t}){return(0,X.jsx)(X.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,X.jsxs)(ed,{style:{gridTemplateColumns:e},children:[(0,X.jsxs)(id,{children:[(0,X.jsx)(nd,{style:{flexShrink:0,height:18,width:18}}),(0,X.jsx)(nd,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,X.jsx)(nd,{style:{width:t%2==0?44:92}},t))]},r))})}function Iu({height:e}){return(0,X.jsxs)(td,{style:{height:e},children:[(0,X.jsx)(nd,{style:{flexShrink:0,height:18,width:18}}),(0,X.jsx)(nd,{style:{width:`34%`}})]})}function Lu({size:e}){return(0,X.jsx)(X.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,X.jsxs)(vs,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,X.jsx)(ys,{children:(0,X.jsx)(nd,{style:{height:e,width:e}})}),(0,X.jsx)(xs,{children:(0,X.jsx)(nd,{style:{height:9,width:`${t}%`}})})]},n))})}var Ru=(0,K.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:h,onToggle:g,onContextMenu:_,onOpen:y,onOpenFile:b}){let x=M(),S=wi(),C=!e.entry.isDirectory&&xi(e.entry.name),w=(0,K.useRef)(null),[T,E]=(0,K.useState)(!1);(0,K.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return ju(e,()=>E(!0),`400px`)}},[C,T]);let D=Me(C&&T?e.entry.fullPath:null,192,e.entry.modified),[O,ee]=(0,K.useState)(!1),k=C&&D!==null&&!O,A=e.entry.fullPath,te=n=>{t||(e.entry.isDirectory?y(A,ni(n)):b?.(A,ni(n)))};return(0,X.jsxs)(vs,{$busy:t!==null,$current:n,$dim:r,$image:k,$selected:c,onClick:e=>{h(e,A),u&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{u||te(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!d&&!t,children:[l&&(0,X.jsx)(qu,{$checked:c,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,X.jsx)(sn,{size:10})}),(0,X.jsxs)(ys,{children:[k?(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:D}):(0,X.jsx)(bs,{children:e.place&&S.useIcons?(0,X.jsx)(Vs,{place:e.place,size:i}):(0,X.jsx)(Pu,{entry:e.entry,size:i})}),e.git&&(0,X.jsx)(dd,{code:e.git,mark:!0,title:e.entry.isDirectory?Tu(x,e.git):wu(x,e.git)}),e.repository&&(0,X.jsx)(sd,{title:x(`git_repository`),children:(0,X.jsx)(Vn,{size:9})})]}),(0,X.jsxs)(xs,{children:[d?(0,X.jsx)(Bu,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,X.jsx)(Ss,{$broken:e.entry.linkValid===!1,children:(0,X.jsx)(Eu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,X.jsxs)(ba,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(zn,{size:9}),x(`encrypted`)]}),t&&(0,X.jsxs)(ba,{gap:4,tone:`danger`,title:hu(x,t),children:[(0,X.jsx)(od,{}),mu(x,t)]}),e.cut&&(0,X.jsxs)(hd,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,X.jsx)(Xt,{size:9}),x(`cut`)]}),(0,X.jsx)(Cs,{children:e.entry.isDirectory?a===void 0?ji(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:ji(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:ji(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:v(e.entry.size)})}),o&&e.entry.linkTarget&&(0,X.jsxs)(_d,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,X.jsx)(er,{size:9}),(0,X.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function zu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=M();return(0,X.jsx)(X.Fragment,{children:t.map(t=>{let S=t.items.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.items.length<t.total;return(0,X.jsxs)(ps,{children:[t.headerShown!==!1&&(0,X.jsxs)(ms,{children:[l&&m&&!E&&S.length>0&&(0,X.jsx)(Ts,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,X.jsx)(sn,{size:10}):T?(0,X.jsx)(Es,{}):null}),x(t.label),(0,X.jsx)(hs,{children:t.total??t.items.length}),(0,X.jsx)(gs,{})]}),(0,X.jsx)(_s,{$size:n,children:t.items.map(t=>(0,X.jsx)(Ru,{busy:Gr(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:ws(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function Bu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,X.jsx)(gd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Vu=(0,K.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=M(),E=wi(),D=e.entry.fullPath;return(0,X.jsxs)(rd,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,X.jsxs)(id,{children:[a&&(0,X.jsx)(Os,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,X.jsx)(sn,{size:10})}),e.place&&E.useIcons?(0,X.jsx)(Hu,{children:(0,X.jsx)(Vs,{place:e.place,size:c})}):(0,X.jsx)(Pu,{entry:e.entry,size:c}),g?(0,X.jsx)(Bu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,X.jsx)(ad,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,X.jsx)(Eu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,X.jsxs)(ba,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(zn,{size:9}),T(`encrypted`)]}),t&&(0,X.jsxs)(ba,{gap:4,tone:`danger`,title:hu(T,t),children:[(0,X.jsx)(od,{}),mu(T,t)]}),e.git&&(0,X.jsx)(dd,{code:e.git,title:e.entry.isDirectory?Tu(T,e.git):wu(T,e.git)}),e.repository&&(0,X.jsxs)(ba,{tone:`violet`,title:T(`git_repository`),children:[(0,X.jsx)(Vn,{size:9}),T(`git`)]}),e.cut&&(0,X.jsxs)(hd,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,X.jsx)(Xt,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,X.jsxs)(_d,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,X.jsx)(er,{size:9}),(0,X.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,X.jsx)(vd,{children:t.id===`tags`?(0,X.jsx)(yd,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,X.jsx)(bd,{$color:t,$ink:kc(t),children:e},e)}):(0,X.jsx)(xd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,X.jsx)(Sd,{children:T(`broken`)}):t.id===`modified`?(0,X.jsx)(Li,{value:e.entry.modified}):t.id===`created`?(0,X.jsx)(Li,{value:e.entry.created}):yu(t.id,e.entry,f,p,T)},t.id))]})}),Hu=A.span`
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
`,Uu=A.span`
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
`,Wu=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Gu=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Ku=A.span`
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
`,qu=A(Os)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Ju=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Yu=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Xu=A.div`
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
`,Zu=A.button`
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
`,Qu=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,$u=A.div`
    flex: none;
`,ed=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,td=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,nd=A.span`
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
`,rd=A.div`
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
`,id=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,ad=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function od(){return(0,X.jsx)(ma,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var sd=A.span`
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
`;function cd(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function ld(e){return`color-mix(in srgb, ${cd(e)} 62%, var(--text-primary))`}function ud(e,t){return`color-mix(in srgb, ${cd(e)} ${t}%, transparent)`}function dd({code:e,title:t,mark:n=!1}){let r=n?md:pd;return(0,X.jsx)(fd,{$mark:n,title:t,children:xu(e).map(t=>(0,X.jsx)(r,{$tone:Su(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var fd=A.span`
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
`,pd=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>ud(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>ud(e,12)};
    color: ${({$tone:e})=>ld(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,md=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>ud(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>ud(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>ld(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,hd=A(ba)`
    opacity: 0.85;
`,gd=A.input`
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
`,_d=A.span`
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
`,vd=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,yd=A.button`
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
`,bd=A.span`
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
`,xd=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Sd=A.span`
    color: #fca5a5;
`,Cd=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,wd=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Td=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Ed=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Dd=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Od=A.button`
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
`,kd=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${$n}
    ${mr}
`,Ad=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jd=A.span`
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
`,Md=A.button`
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
`,Nd=A.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,Pd=50,Fd=160;function Id({git:e}){let t=M(),n=(0,K.useRef)(null),r=(0,K.useRef)(null),i=(0,K.useRef)(0),a=(0,K.useRef)(!1),[o,s]=(0,K.useState)(!1),[c,u]=(0,K.useState)(null),[d,f]=(0,K.useState)([]),[p,m]=(0,K.useState)(!1),[h,g]=(0,K.useState)(!1),[_,v]=(0,K.useState)(null),y=Ld(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,K.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;g(!0),v(null);try{let t=await $i(e,n,Pd);if(o!==i.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,g(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),f([]),m(!1),a.current=!1,x(e.root,0,!0))},C=(0,K.useCallback)(()=>s(!1),[]),w=(0,K.useCallback)(()=>{p&&!a.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);da(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,K.useEffect)(()=>{s(!1)},[e.root]),(0,K.useEffect)(()=>{let e=r.current;o&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&w()},[o,d.length,p,h,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Wd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,X.jsx)(Vn,{size:11}),(0,X.jsx)(Gd,{children:b}),y===`synced`&&(0,X.jsx)(qd,{$state:`synced`,title:t(`git_synced`),children:(0,X.jsx)(sn,{size:9})}),y===`pending`&&(0,X.jsxs)(X.Fragment,{children:[e.ahead>0&&(0,X.jsxs)(qd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,X.jsxs)(qd,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,X.jsx)(Kd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,X.jsx)(Jd,{children:e.changed})]}),o&&c&&(0,ua.createPortal)((0,X.jsxs)(Yd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,X.jsxs)(Xd,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(Vn,{size:12}),t(`git`)]}),(0,X.jsx)(Md,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsx)(Zd,{title:e.root,children:e.root}),(0,X.jsxs)(Qd,{children:[(0,X.jsxs)($d,{title:b,children:[(0,X.jsx)(Vn,{size:10}),b]}),e.upstream&&(0,X.jsxs)(ef,{children:[`→ `,e.upstream]}),(0,X.jsxs)(tf,{$state:y,children:[y===`synced`&&(0,X.jsx)(sn,{size:9}),T]})]}),e.changed>0&&(0,X.jsxs)(nf,{children:[(0,X.jsx)(rf,{}),l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,X.jsxs)(af,{children:[t(`commits`),d.length>0&&(0,X.jsxs)(of,{children:[d.length,p?`+`:``]})]}),(0,X.jsxs)(sf,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Fd&&w()},ref:r,children:[d.length===0&&!_&&(0,X.jsx)(_f,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,X.jsx)(zd,{commit:e},e.hash)),h&&d.length>0&&(0,X.jsx)(bf,{children:t(`git_loading_commits`)}),_&&(0,X.jsxs)(vf,{children:[(0,X.jsx)(`span`,{children:_}),(0,X.jsx)(yf,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Ld(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Rd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function zd({commit:e}){let t=Rd(e),n=t.slice(0,2);return(0,X.jsxs)(cf,{children:[(0,X.jsxs)(lf,{children:[(0,X.jsx)(uf,{title:e.hash,children:e.short}),(0,X.jsx)(df,{title:e.subject,children:e.subject})]}),(0,X.jsxs)(ff,{children:[(0,X.jsx)(`span`,{children:e.author}),(0,X.jsx)(pf,{children:`·`}),(0,X.jsx)(Li,{value:Date.parse(e.date)}),n.length>0&&(0,X.jsxs)(mf,{children:[n.map(e=>(0,X.jsx)(hf,{title:e,children:e},e)),t.length>n.length&&(0,X.jsxs)(gf,{children:[`+`,t.length-n.length]})]})]})]})}function Bd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Vd(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Hd=`#58c982`,Ud=`#e7b341`,Wd=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Vd(Hd,50):Vd(Ud,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Vd(Hd,10):Vd(Ud,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Bd(e===`synced`?Hd:Ud)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Vd(Hd,70):Vd(Ud,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Gd=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kd=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Bd(Ud)};
`,qd=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Bd(e===`synced`?Hd:Ud)};
`,Jd=A.span`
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
`,Yd=A(kd)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Xd=A(Ad)`
    gap: 10px;
    padding: 10px 12px;
`,Zd=A.div`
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
`,Qd=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,$d=A.span`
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
`,ef=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tf=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Vd(Hd,50):Vd(Ud,55)};
    background: ${({$state:e})=>e===`synced`?Vd(Hd,10):Vd(Ud,12)};
    color: ${({$state:e})=>Bd(e===`synced`?Hd:Ud)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,nf=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,rf=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,af=A.div`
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
`,of=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,sf=A(Nd)`
    flex: 1;
    padding: 0 6px;
`,cf=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,lf=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,uf=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,df=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ff=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,pf=A.span`
    opacity: 0.6;
`,mf=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,hf=A.span`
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
`,gf=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,_f=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,vf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,yf=A.button`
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
`,bf=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,xf=1500,Sf=40;function Cf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function wf(){let e=M(),t=(0,K.useRef)(null),[n,r]=(0,K.useState)(null),[i,a]=(0,K.useState)(!1),[o,s]=(0,K.useState)(null);(0,K.useEffect)(()=>{let e=!0,t=()=>Ee().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,xf);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,K.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,K.useCallback)(()=>a(!1),[]);return da(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Of,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,X.jsx)(kf,{$busy:f.length>0,children:(0,X.jsx)(rn,{size:11})}),(0,X.jsx)(Af,{children:h>9?`9+`:h})]}),i&&o&&(0,ua.createPortal)((0,X.jsxs)(jf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,X.jsxs)(Mf,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(rn,{size:12}),e(`background_tasks`)]}),(0,X.jsx)(Nf,{children:h}),(0,X.jsx)(Md,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsxs)(Nd,{$gap:`8px`,$padding:`10px`,children:[(0,X.jsx)(Tf,{busy:!0,glyph:(0,X.jsx)(Rf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,X.jsx)(Tf,{glyph:(0,X.jsx)(W,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,X.jsx)(Tf,{glyph:(0,X.jsx)(W,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,X.jsx)(Tf,{glyph:(0,X.jsx)(rn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,X.jsx)(Tf,{glyph:(0,X.jsx)(Kt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,X.jsx)(Uf,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Tf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,X.jsxs)(Pf,{$tone:r,children:[(0,X.jsxs)(Ff,{$tone:r,children:[(0,X.jsx)(If,{$tone:r,children:n}),e,(0,X.jsx)(Lf,{$tone:r,children:t.length})]}),t.slice(0,Sf).map(e=>(0,X.jsx)(Ef,{busy:i,path:e},e)),t.length>Sf&&(0,X.jsxs)(Hf,{children:[`+`,t.length-Sf]})]})}function Ef({path:e,busy:t=!1}){let{name:n,parent:r}=Cf(e);return(0,X.jsxs)(zf,{$busy:t,title:e,children:[(0,X.jsx)(Bf,{children:n}),r&&(0,X.jsx)(Vf,{children:r})]})}var Df=ne`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Of=A.button`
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
`,kf=A.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Af=A.span`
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
`,jf=A(kd)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Mf=A(Ad)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,Nf=A.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,Pf=A.section`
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
`,Ff=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,If=A.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,Lf=A.span`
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
`,Rf=A.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Df} 1.35s ease-in-out infinite;
`,zf=A.div`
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
`,Bf=A.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=A.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hf=A.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Uf=A.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Wf={},Gf=!1,Kf=new Set;function qf(e){Wf=e;for(let e of Kf)e()}async function Jf(){let e=await yl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};qf(t)}function Yf(){Gf||(Gf=!0,Jf().catch(()=>void 0),j.on(e=>{e.type===`share.peers`&&Jf().catch(()=>void 0)}))}function Xf(e){return Yf(),Kf.add(e),()=>{Kf.delete(e)}}var Zf=()=>Wf;function Qf(){return(0,K.useSyncExternalStore)(Xf,Zf)}var $f={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},ep=`yafm://`,tp={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function np(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function rp(e){return`${ep}${e===`home`?`overview`:e}`}function ip(e){return np(e)?tp[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function ap(e){let t=e.trim();if(t.length===0)return null;if(!np(t))return t;let n=tp[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?rp(n):null}function op({location:e,size:t=13}){switch(ip(e)){case`home`:return(0,X.jsx)(Kn,{size:t});case`settings`:return(0,X.jsx)(G,{size:t});case`recycle`:return(0,X.jsx)(Zt,{size:t});case`gallery`:return(0,X.jsx)(W,{size:t});default:return k(e)?(0,X.jsx)(ur,{size:t}):(0,X.jsx)(W,{size:t})}}function sp(e){return _(e)}function cp(){let e=M(),t=Qf();return n=>{let r=ip(n);return r?e($f[r]):i(n,t)??sp(n)}}var lp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,up=`/assets/bloom-BpfZWiaG.mp4`,dp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,fp=`/assets/drift-BRBSQL2_.mp4`,pp=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,mp=`/assets/ember-CtSz0YxR.mp4`,hp=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],gp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],_p=[{id:`builtin:video:drift`,name:`drift`,url:fp,poster:dp},{id:`builtin:video:ember`,name:`ember`,url:mp,poster:pp},{id:`builtin:video:bloom`,name:`bloom`,url:up,poster:lp}],vp=gp.map(e=>({...e,variants:hp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:wp(Tp(e.id,t,!1)),lightUrl:wp(Tp(e.id,t,!0))}))})),yp=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>hp.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:wp(Ep(e.id,t,!1)),lightUrl:wp(Ep(e.id,t,!0))}))),bp=new Map([...vp.flatMap(e=>e.variants),...yp].map(e=>[e.id,e])),xp=new Map(_p.map(e=>[e.id,e]));function Sp(e,t=`dark`){if(xp.has(e))return xp.get(e).url;let n=bp.get(e)??bp.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Cp(e){return xp.has(e)}function wp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Tp(e,t,n){return e===`dunes`?Np(t,n):e===`tide`?Pp(t,n):Mp(t,n)}function Ep(e,t,n){return e===`skyline`?Op(t,n):e===`orbit`?kp(t,n):Dp(t,n)}function Dp({accent:e,secondary:t},n){let r=jp(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=jp(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=jp(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=jp(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=jp(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1450" cy="330" r="120" fill="${jp(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function Op({accent:e,secondary:t},n){let r=jp(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=jp(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=jp(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=jp(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <rect x="0" y="720" width="1920" height="360" fill="${jp(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function kp({accent:e,secondary:t},n){let r=jp(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=jp(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=jp(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${jp(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${jp(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${jp(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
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
    <circle cx="1450" cy="300" r="18" fill="${jp(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function Ap(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function jp(e,t,n){let[r,i,a]=Ap(e),[o,s,c]=Ap(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Mp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${jp(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${jp(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${jp(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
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
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${jp(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function Np({accent:e,secondary:t},n){let r=jp(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=jp(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=jp(e,t,.25),o=jp(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=jp(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=jp(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1480" cy="250" r="110" fill="${jp(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function Pp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${jp(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${jp(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${jp(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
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
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${jp(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var Fp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Ip(e){return Fp.test(e)}function Lp({settings:e,theme:n}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):t(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=Le(a),s=r?.startsWith(`builtin:`)?Sp(r,n):i??o,c=i===null?a===null?r!==null&&Cp(r):Ip(a):Ip(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=`blur(${e?.backgroundBlur??L().backgroundBlur}px) saturate(${e?.backgroundSaturation??L().backgroundSaturation}%) brightness(${e?.backgroundBrightness??L().backgroundBrightness}%)`;return(0,X.jsxs)(Rp,{"aria-hidden":!0,children:[c?(0,X.jsx)(Bp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s,style:{filter:l}}):(0,X.jsx)(zp,{src:s,style:{filter:l}}),(0,X.jsx)(Vp,{})]})}var Rp=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,zp=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Bp=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Vp=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Hp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=M(),s=(0,K.useRef)(null),[c,l]=(0,K.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Be({onCancel:i,initialFocus:s}),(0,K.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,X.jsxs)(Kp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(Bn,{children:o(`protected_folder`)}),(0,X.jsx)(qp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,X.jsx)(Jp,{children:t.map(e=>(0,X.jsxs)(Yp,{children:[(0,X.jsx)(Xp,{children:e.path}),(0,X.jsx)(Zp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,X.jsx)(Qp,{children:Up(o,u,r??!1)}),(0,X.jsx)($p,{children:Wp(o,u)}),(0,X.jsx)(em,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,X.jsxs)(ar,{children:[(0,X.jsx)(Nn,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,X.jsx)(tm,{disabled:c>0,onClick:a,type:`button`,children:c>0?Gp(o,u,c):Gp(o,u,0)})]})]})}),document.body)}function Up(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Wp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Gp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Kp=A(Yn)`
    width: min(560px, 100%);
`,qp=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Jp=A.div`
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
`,Yp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Xp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Zp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Qp=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,$p=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,em=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,tm=A(Zn)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function nm({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=M(),[c,l]=(0,K.useState)(t),[u,d]=(0,K.useState)(i??r?.[0]?.value),f=(0,K.useRef)(null);Be({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,K.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,X.jsxs)(rm,{"aria-modal":`true`,role:`dialog`,children:[(0,X.jsx)(im,{as:`h3`,children:e}),(0,X.jsx)(am,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,X.jsx)(om,{children:r.map(e=>(0,X.jsx)(sm,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,X.jsxs)(cm,{children:[(0,X.jsx)(rr,{onClick:a,type:`button`,children:s(`cancel`)}),(0,X.jsx)(lm,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var rm=A(Yn)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,im=A(Bn)`
    margin-bottom: 14px;
    font-size: 13px;
`,am=A(Wa)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,om=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,sm=A.button`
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
`,cm=A(ar)`
    margin-top: 18px;
`,lm=A(jn)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function um(){let e=M(),[t,n]=(0,K.useState)(null),r=(0,K.useRef)(null),i=(0,K.useRef)(null);(0,K.useEffect)(()=>(Ie(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ie(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Be({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,X.jsxs)(dm,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(Bn,{children:e(`notice`)}),(0,X.jsx)(fm,{children:t}),(0,X.jsx)(ar,{children:(0,X.jsx)(Nn,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var dm=A(Yn)`
    width: min(440px, 100%);
`,fm=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function pm({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=M(),a=(0,K.useRef)(null),o=(0,K.useRef)(null),[s,c]=(0,K.useState)(null);return(0,K.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,K.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,K.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,ua.createPortal)((0,X.jsxs)(mm,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ns).map(n=>(0,X.jsx)(hm,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ns[n](16)},n)),(0,X.jsx)(hm,{onClick:async()=>{let e=await Zi(w);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,X.jsx)(un,{size:13})}),r&&(0,X.jsx)(hm,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,X.jsx)(U,{size:12})})]}),document.body)]})}var mm=A.div`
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
    ${En}
    transform-origin: top left;
`,hm=A.button`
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
`,gm=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function _m({request:e}){let t=M(),n=(0,K.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,K.useState)(`general`),[s,c]=(0,K.useState)(e.items[0]),[l,u]=(0,K.useState)(s.name),[d,f]=(0,K.useState)(Om(s,`ReadOnly`)),[p,m]=(0,K.useState)(Om(s,`Hidden`)),[h,g]=(0,K.useState)(Om(s,`Archive`)),[y,b]=(0,K.useState)(s.unixModeValue??0),[x,S]=(0,K.useState)(!1),[C,w]=(0,K.useState)(null),[T,E]=(0,K.useState)(null),[D,O]=(0,K.useState)(!1),ee=(0,K.useRef)(!1),[k,A]=(0,K.useState)(null),[te,ne]=(0,K.useState)(0),[j,re]=(0,K.useState)(``),[N,ie]=(0,K.useState)([]),[P,ae]=(0,K.useState)({}),[oe,se]=(0,K.useState)(!1),[ce,le]=(0,K.useState)(!1),[ue,de]=(0,K.useState)(!1),fe=(0,K.useRef)(!1),pe=r&&!s.error,me=r&&!s.directory&&!s.error,F=pe&&l.trim()!==s.name,he=pe&&i&&(d!==Om(s,`ReadOnly`)||p!==Om(s,`Hidden`)||!s.directory&&h!==Om(s,`Archive`)),I=pe&&!i&&y!==(s.unixModeValue??0),ge=pe&&!i&&(I||oe&&s.directory),_e=k!==null&&!Cm(N,k.tags),ve=k!==null&&te!==k.rating,ye=k!==null&&j!==(k.comment??``),be=k!==null&&!wm(P,k.colors),xe=_e||ve||ye||be,Se=F||he||ge||xe,Ce=e=>{c(e),u(e.name),f(Om(e,`ReadOnly`)),m(Om(e,`Hidden`)),g(Om(e,`Archive`)),b(e.unixModeValue??0)},we=async()=>{if(!Se||x)return!0;S(!0),w(null);try{let e=s.path;if(F){let n=await Ft(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||ge){let n=await nt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?oe:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await ot({path:e,tags:_e?N:void 0,rating:ve?te:void 0,comment:ye?j:void 0,colors:be?P:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...N],rating:te,comment:j.length>0?j:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:P[e.name]??e.color})),colors:{...P}})}if(F&&!he&&!I){let t=await dt(e);t&&Ce(t)}return!0}finally{S(!1)}},L=()=>B(),R=async()=>{await we()&&L()};(0,K.useEffect)(()=>{a===`hashes`&&!ee.current&&me&&(ee.current=!0,O(!0),lt(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,me,s.path]),(0,K.useEffect)(()=>{a===`details`&&!fe.current&&r&&(fe.current=!0,ct(s.path).then(e=>{e&&(A(e),ne(e.rating),re(e.comment??``),ie(e.tags),ae(e.colors))},()=>void 0))},[a,r,s.path]);let Ee=async()=>{let e=await dt(s.path);e&&Ce(e)},De=async e=>{if(de(!1),!pe)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=_(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Te(n,r,i)?(c(e=>({...e,iconSource:i})),Ke()):w(t(`could_not_change_the_properties`))};return Be({onCancel:B,initialFocus:n}),(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&L()},children:(0,X.jsxs)(Am,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,X.jsx)(jm,{children:r?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Nm,{disabled:!pe,onClick:()=>de(e=>!e),title:pe?t(`change_icon`):void 0,type:`button`,children:(0,X.jsx)(Dm,{info:s})}),ue&&(0,X.jsx)(pm,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void De(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,X.jsxs)(Pm,{children:[(0,X.jsx)(Im,{"aria-label":t(`name`),disabled:!pe,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&R()},spellCheck:!1,value:l}),(0,X.jsx)(Lm,{children:ji(s.name,s.directory,s.linkTarget,t)})]})]}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Nm,{children:(0,X.jsx)(W,{size:30})}),(0,X.jsxs)(Pm,{children:[(0,X.jsx)(Fm,{children:t(`count_items`,{count:e.items.length})}),(0,X.jsx)(Lm,{children:t(`selection`)})]})]})}),(0,X.jsx)(Rm,{}),r&&(0,X.jsxs)(zm,{role:`tablist`,children:[(0,X.jsx)(Bm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,X.jsx)(Bm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,X.jsx)(Bm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,X.jsx)(Bm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,X.jsxs)(Vm,{children:[r?s.error?(0,X.jsx)(Mh,{children:s.error}):a===`general`?(0,X.jsx)(vm,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:pe,onRefresh:()=>void Ee(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,X.jsx)(ym,{info:s,editable:pe&&k!==null,allTags:k?.allTags??[],tags:N,colors:P,rating:te,comment:j,onTags:ie,onColors:ae,onRating:ne,onComment:re}):a===`hashes`?(0,X.jsx)(bm,{hashes:T,hashing:D}):(0,X.jsx)(xm,{info:s,mode:y,recursive:oe,advanced:ce,onAdvanced:le,onRecursive:se,onChange:b}):(0,X.jsx)(Oh,{children:e.items.map(e=>(0,X.jsxs)(kh,{children:[(0,X.jsx)(Ah,{title:e.path,children:e.name}),(0,X.jsx)(jh,{children:e.error?e.error:e.directory?t(`folder`):v(e.size)})]},e.path))}),C&&(0,X.jsx)(Mh,{children:C})]}),(0,X.jsx)(Rm,{}),(0,X.jsxs)(Nh,{children:[i&&(0,X.jsx)(Fh,{onClick:()=>void at(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,X.jsx)(Ph,{}),(0,X.jsx)(Ih,{disabled:x,onClick:()=>void R(),ref:n,type:`button`,children:t(`ok`)}),(0,X.jsx)(Ih,{disabled:x,onClick:L,type:`button`,children:t(`cancel`)}),(0,X.jsx)(Ih,{disabled:x||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function vm({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=M(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,X.jsxs)(Um,{children:[(0,X.jsxs)(Wm,{children:[(0,X.jsx)(Gm,{children:u(`general`)}),(0,X.jsx)(Km,{onClick:o,title:u(`refresh`),type:`button`,children:(0,X.jsx)(Rt,{size:12})})]}),(0,X.jsxs)(Hm,{children:[(0,X.jsx)(Tm,{label:u(`type`),value:ji(e.name,e.directory,e.linkTarget,u)}),(0,X.jsx)(Tm,{label:u(`location`),value:d,wrap:!0}),(0,X.jsx)(Tm,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:v(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,X.jsx)(Tm,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,X.jsx)(Tm,{label:u(`size_on_disk`),value:v(e.sizeOnDisk)}),e.fileSystem&&(0,X.jsx)(Tm,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,X.jsx)(Tm,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,X.jsx)(Tm,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,X.jsx)(Tm,{label:u(`attributes`),value:(0,X.jsxs)(_h,{children:[(0,X.jsx)(Em,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,X.jsx)(Em,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,X.jsx)(Em,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,X.jsx)(Tm,{label:u(`attributes`),value:e.attributes.map(e=>km(u,e)).join(`, `)||`—`}),(0,X.jsx)(Tm,{label:u(`created`),value:(0,X.jsx)(Sm,{value:e.created})}),(0,X.jsx)(Tm,{label:u(`modified`),value:(0,X.jsx)(Sm,{value:e.modified})}),(0,X.jsx)(Tm,{label:u(`accessed`),value:(0,X.jsx)(Sm,{value:e.accessed})})]}),e.volumeTotal>0&&(0,X.jsxs)(Jm,{children:[(0,X.jsxs)(Ym,{children:[(0,X.jsx)(`span`,{children:u(`free_space`)}),(0,X.jsxs)(`span`,{children:[v(e.volumeFree),` / `,v(e.volumeTotal)]})]}),(0,X.jsx)(_a,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:b(p),track:`var(--bg-input)`}),(0,X.jsxs)(Xm,{children:[Math.round((1-p)*100),`%`]})]})]})}function ym({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=M(),[f,p]=(0,K.useState)(``),[m,h]=(0,K.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,X.jsxs)(Um,{children:[(0,X.jsx)(Wm,{children:(0,X.jsx)(Gm,{children:d(`details`)})}),(0,X.jsxs)(Hm,{children:[(0,X.jsx)(Tm,{label:d(`type`),value:ji(e.name,e.directory,e.linkTarget,d)}),(0,X.jsx)(Tm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,X.jsx)(Tm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,X.jsx)(Tm,{label:d(`permissions`),value:(0,X.jsx)(yh,{children:e.unixMode})})]}),(0,X.jsxs)(Zm,{children:[(0,X.jsx)(Qm,{children:d(`tags`)}),_.length>0&&(0,X.jsx)(eh,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,X.jsxs)(th,{children:[(0,X.jsx)(cc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,X.jsxs)(nh,{$color:n,$ink:kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,X.jsx)(sn,{size:10}),(0,X.jsx)(`span`,{children:e})]})]},e)})}),(0,X.jsxs)($m,{children:[(0,X.jsx)(cc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,X.jsx)(rh,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,X.jsxs)(ih,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,X.jsx)(un,{size:11}),d(`add`)]})]})]}),(0,X.jsxs)(Zm,{children:[(0,X.jsx)(Qm,{children:d(`rating`)}),(0,X.jsx)(ah,{children:[1,2,3,4,5].map(e=>(0,X.jsx)(oh,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,X.jsx)($t,{size:16})},e))})]}),(0,X.jsxs)(Zm,{children:[(0,X.jsx)(Qm,{children:d(`comment`)}),(0,X.jsx)(sh,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function bm({hashes:e,hashing:t}){let n=M(),[r,i]=(0,K.useState)(``);if(t||!e)return(0,X.jsxs)(bh,{children:[n(`calculating`),`…`]});if(e.error)return(0,X.jsx)(Mh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,X.jsxs)(`div`,{children:[(0,X.jsx)(Hm,{children:a.map(e=>(0,X.jsx)(Tm,{label:e.name,value:(0,X.jsxs)(xh,{children:[(0,X.jsx)(Sh,{children:e.value}),(0,X.jsx)(Ch,{onClick:()=>void ta(e.value),title:n(`copy`),type:`button`,children:(0,X.jsx)(zt,{size:11})})]}),wrap:!0},e.name))}),(0,X.jsxs)(wh,{children:[(0,X.jsx)(Th,{children:n(`paste_a_hash_to_compare`)}),(0,X.jsx)(Eh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,X.jsx)(Dh,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function xm({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=M(),c=(0,K.useMemo)(()=>gm.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>gm.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=gm.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,X.jsxs)(Um,{children:[(0,X.jsx)(Wm,{children:(0,X.jsx)(Gm,{children:s(`permissions`)})}),(0,X.jsxs)(Hm,{children:[(0,X.jsx)(Tm,{label:s(`permissions`),value:(0,X.jsx)(yh,{children:c})}),e.owner&&(0,X.jsx)(Tm,{label:s(`owner`),value:e.owner}),e.group&&(0,X.jsx)(Tm,{label:s(`group`),value:e.group})]}),(0,X.jsxs)(Zm,{children:[(0,X.jsx)(Qm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,X.jsxs)(ch,{children:[(0,X.jsx)(lh,{children:s(e)}),(0,X.jsx)(uh,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,X.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,X.jsxs)(Zm,{children:[(0,X.jsxs)(dh,{onClick:()=>i(!r),type:`button`,children:[(0,X.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,X.jsxs)(fh,{children:[(0,X.jsx)(mh,{}),(0,X.jsx)(mh,{children:s(`read`)}),(0,X.jsx)(mh,{children:s(`write`)}),(0,X.jsx)(mh,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,X.jsxs)(ph,{children:[(0,X.jsx)(mh,{children:s(e)}),gm.filter(t=>t.group===e).map(e=>(0,X.jsx)(mh,{children:(0,X.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,X.jsx)(Zm,{children:(0,X.jsx)(Em,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Sm({value:e}){let t=(0,K.useSyncExternalStore)(Fi,Ii),n=O(e),r=h(e,t);return(0,X.jsxs)(`span`,{children:[n,r!==n&&(0,X.jsxs)(qm,{children:[` · `,r]})]})}function Cm(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function wm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Tm({label:e,value:t,wrap:n=!1}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(hh,{children:e}),(0,X.jsx)(gh,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Em({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,X.jsxs)(vh,{$disabled:t,children:[(0,X.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Dm({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=je(n),i=z(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,X.jsx)(ki,{name:t.slice(5),size:30}):r?(0,X.jsx)(Mm,{alt:``,src:r}):i?(0,X.jsx)(Mm,{alt:``,src:i}):e.directory?(0,X.jsx)(W,{size:30}):(0,X.jsx)(V,{size:30})}function Om(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function km(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Am=A(Yn)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,jm=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Mm=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Nm=A.button`    display: grid;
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
`,Pm=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Fm=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Im=A(Ga)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Lm=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rm=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,zm=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Bm=A.button`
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
`,Vm=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Hm=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Um=A.div`
    display: flex;
    flex-direction: column;
`,Wm=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Gm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Km=A.button`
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
`,qm=A.span`
    color: var(--text-muted);
`,Jm=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Ym=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Xm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Zm=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Qm=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,$m=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,eh=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,th=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,nh=A.button`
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
`,rh=A(Ga)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,ih=A(sr)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,ah=A.div`
    display: flex;
    gap: 2px;
`,oh=A.button`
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
`,sh=A.textarea`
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
`,ch=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,lh=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,uh=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,dh=A.button`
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
`,fh=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,ph=A.div`
    display: contents;
`,mh=A.div`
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
`,hh=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,gh=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,_h=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,vh=A.label`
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
`,yh=A.span`
    font-family: var(--font-mono);
`,bh=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,xh=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Sh=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Ch=A.button`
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
`,wh=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Th=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Eh=A(Ga)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Dh=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Oh=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,kh=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Ah=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Mh=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Nh=A(ar)`
    align-items: center;
    padding: 10px 14px;
`,Ph=A.div`
    flex: 1;
`,Fh=A.button`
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
`,Ih=A(Nn)`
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
`,Lh=`yafm.conflicts.last`;function Rh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function zh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=M(),c=(r?Rh(qi(Lh)):null)??Rh(n),[l,u]=(0,K.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,K.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Be({onCancel:()=>i(null),initialFocus:d}),(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,X.jsxs)(Vh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,X.jsxs)(Hh,{children:[(0,X.jsx)(Uh,{children:a??s(`copy_conflicts`)}),(0,X.jsx)(Wh,{children:o??(0,X.jsxs)(X.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,X.jsxs)(Xh,{children:[(0,X.jsx)(Zh,{children:s(`apply_to_all`)}),(0,X.jsx)(og,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,X.jsx)(og,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,X.jsx)(og,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,X.jsx)(Gh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,X.jsxs)(Kh,{children:[(0,X.jsxs)(qh,{children:[(0,X.jsxs)(Jh,{title:e.source,children:[(0,X.jsx)(Bh,{directory:e.directory,path:e.source}),(0,X.jsx)(Qh,{children:e.name})]}),(0,X.jsx)(Yh,{children:`→`}),(0,X.jsxs)(Jh,{title:e.destination,children:[(0,X.jsx)(Bh,{directory:e.directory,path:e.destination}),(0,X.jsx)(Qh,{children:e.name})]}),e.samePath?(0,X.jsx)(eg,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,X.jsx)($h,{$older:!1,$newer:!1}):(0,X.jsx)($h,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,X.jsxs)(tg,{children:[(0,X.jsx)(`span`,{}),(0,X.jsx)(ng,{children:s(`source`)}),(0,X.jsx)(ng,{children:s(`destination`)}),(0,X.jsxs)(rg,{children:[s(`modified`),n&&(0,X.jsxs)(X.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,X.jsx)(ig,{$new:a,children:O(e.sourceModified)}),(0,X.jsx)(ig,{$new:i,children:e.targetModified>0?O(e.targetModified):`—`}),(0,X.jsxs)(rg,{children:[s(`created`),r&&(0,X.jsxs)(X.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,X.jsx)(ig,{$new:o,children:O(e.sourceCreated)}),(0,X.jsx)(ig,{$new:c,children:e.targetCreated>0?O(e.targetCreated):`—`}),!e.directory&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(rg,{children:s(`size`)}),(0,X.jsx)(ig,{$new:e.sourceSize>e.targetSize,children:v(e.sourceSize)}),(0,X.jsx)(ig,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?v(e.targetSize):`—`})]})]}),(0,X.jsxs)(ag,{children:[(0,X.jsx)(og,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,X.jsx)(og,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,X.jsx)(og,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,X.jsxs)(sg,{children:[(0,X.jsx)(cg,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,X.jsx)(lg,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,X.jsx)(eg,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,X.jsxs)(ug,{children:[(0,X.jsx)(dg,{}),(0,X.jsx)(fg,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,X.jsx)(pg,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Ji(Lh,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Bh({path:e,directory:t}){let n=z(e??null,t);return n?(0,X.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,X.jsx)(W,{size:22}):(0,X.jsx)(V,{size:22})}var Vh=A(Yn)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Hh=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Uh=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Wh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Gh=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Kh=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,qh=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Jh=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Yh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Xh=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Zh=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Qh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$h=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,eg=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,tg=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,ng=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,rg=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,ig=A.span`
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
`,ag=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,og=A.button`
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
`,sg=A.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,cg=A(Ga)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,lg=A(sr)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,ug=A(ar)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,dg=A.div`
    flex: 1;
`,fg=A(Nn)`
    min-width: 74px;
    padding: 6px 14px;
    border-color: var(--border-color-hover);
    color: var(--text-primary);
    transition: background 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
    }
`,pg=A(fg)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function mg(){let e=M(),[t,n]=(0,K.useState)(null);(0,K.useEffect)(()=>Or(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&j.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,X.jsx)(qe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function hg(){let e=M(),[t,n]=(0,K.useState)(null),[r,i]=(0,K.useState)(``),a=(0,K.useRef)(null),o=(0,K.useRef)(null);(0,K.useEffect)(()=>(Oe((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Oe(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Be({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,X.jsxs)(gg,{role:`dialog`,"aria-modal":`true`,children:[(0,X.jsx)(Bn,{children:e(`archive_password`)}),(0,X.jsx)(_g,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,X.jsx)(vg,{title:t.archive,children:t.archive}),(0,X.jsx)(yg,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,X.jsxs)(bg,{children:[(0,X.jsx)(Nn,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,X.jsx)(jn,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var gg=A(Yn)`
    width: min(430px, 100%);
`,_g=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,vg=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=A(Wa)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,bg=A(ar)`
    margin-top: 16px;
`;function xg({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=M(),v=(0,K.useRef)(null),y=c??_(`search_this_folder`);(0,K.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,X.jsxs)(Sg,{children:[(0,X.jsx)(Un,{}),(0,X.jsx)(Cg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(wg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,X.jsx)(Tg,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,X.jsx)(sn,{size:12})}),(0,X.jsx)(Tg,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,X.jsx)(dn,{size:12})}),(0,X.jsx)(Tg,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,X.jsx)(dn,{size:12})})]}),(0,X.jsx)(Eg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,X.jsx)(Eg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,X.jsx)(Dg,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,X.jsx)(pn,{size:12}):(0,X.jsx)(Tn,{size:12})}),(0,X.jsx)(Tg,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,X.jsx)(U,{size:12})})]})}var Sg=A.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${$n}
    color: var(--text-muted);
    ${fr}
`,Cg=A.input`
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
`,wg=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Tg=A.button`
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
`,Eg=A.button`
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
`,Dg=A(Eg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Og({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=M(),s=wi(),[l,u]=(0,K.useState)(!1),[d,f]=(0,K.useState)(``),[p,m]=(0,K.useState)([]),[h,g]=(0,K.useState)(0),[_,v]=(0,K.useState)(null),[y,b]=(0,K.useState)(null),x=Qf(),S=(0,K.useRef)(null),C=(0,K.useRef)(null),w=(0,K.useRef)(0),T=c(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,K.useEffect)(()=>{l||f(e.replace(/\\/g,`/`))},[e,l]),(0,K.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),u(!0))},[r,e]),(0,K.useEffect)(()=>{l&&S.current?.select()},[l]),(0,K.useEffect)(()=>{if(!l)return;let e=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[l]);let D=()=>{f(e.replace(/\\/g,`/`)),u(!0)},O=t=>{let n=d.trim(),r=!!(t?.ctrlKey||t?.metaKey);u(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,K.useEffect)(()=>{if(!l){m([]);return}let e=Mg(d);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{Ze(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[d,l]);let ee=(e,t=!1)=>{u(!1),i(e.path,t)};if((0,K.useLayoutEffect)(()=>{if(!l){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[l]),l)return(0,X.jsxs)(Rg,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,X.jsxs)(Hg,{children:[(0,X.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?ee(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(p.length>0?m([]):u(!1))},ref:S,spellCheck:!1,value:d}),(0,X.jsx)(qa,{onClick:()=>u(!1),title:o(`cancel`),type:`button`,children:(0,X.jsx)(U,{size:12})}),(0,X.jsx)(qa,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,X.jsx)(sn,{size:14})})]}),p.length>0&&_&&(0,ua.createPortal)((0,X.jsx)(zg,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,X.jsxs)(Bg,{$active:t===h,onClick:t=>ee(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,X.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,X.jsx)(Vg,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:kg(e,E)??jg(e,s.places);return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Ng,{onClick:D,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,X.jsxs)(Pg,{$last:n===k.length-1,children:[n>0&&(0,X.jsx)(Ig,{children:(0,X.jsx)(dn,{size:9})}),(0,X.jsxs)(Lg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,X.jsx)(Fg,{children:(0,X.jsx)(Vs,{place:t.place,size:13})}):t.icon&&(0,X.jsx)(Fg,{children:t.icon}),t.label]})]},t.path))}),y&&(0,X.jsx)(Da,{items:[{label:o(`open`),icon:(0,X.jsx)(Wt,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,X.jsx)(un,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,X.jsx)(zt,{size:14}),separatorBefore:!0,onSelect:()=>void ta(y.path)},...np(y.path)?[{label:o(`open_with`),icon:(0,X.jsx)(wn,{size:14}),onSelect:()=>void mt(y.path)},{label:o(`properties`),icon:(0,X.jsx)(G,{size:14}),onSelect:()=>void pt([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function kg(e,t){let n=c(e);if(!n)return null;let r=u(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,X.jsx)(on,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Ag(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function jg(t,n){let r=Ag(t),i=-1,a=null;for(let t of Object.values(n)){if(t.name.trim().length===0)continue;let n=r.findIndex(n=>e(n.path,t.path));n>i&&(i=n,a=t)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function Mg(e){if(np(e)||s(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Ng=A.div`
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
`,Pg=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Fg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Ig=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Lg=A.button`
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
`,Rg=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,zg=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${$n}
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
`,Bg=A.button`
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
`,Vg=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hg=A(Ka)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 4px 0 10px;
    border-radius: var(--radius-md);
    gap: 4px;

    input {
        flex: 1;
        min-width: 0;
        font-family: var(--font-mono);
        font-size: 12px;
    }
`;function Ug({places:t,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:m}){let[h,g]=(0,K.useState)([]),_=M(),[y,x]=(0,K.useState)(null),S=wi();(0,K.useEffect)(()=>{xe().then(e=>{x(e),g(Is(e,s).filter(e=>e.pinned))},()=>{x(null),g([])})},[c,s]),(0,K.useEffect)(()=>{if(!j.available)return;let e=h.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return j.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>j.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[h,s]);let C=o===`files`;return(0,X.jsxs)(Zg,{ref:f,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,X.jsxs)(Qg,{children:[!u.includes(`home`)&&(0,X.jsxs)(r_,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>m(`home`,ni(e)),title:_(`overview`),type:`button`,children:[(0,X.jsx)(lr,{}),(0,X.jsx)(a_,{children:_(`overview`)})]}),!u.includes(`recycle`)&&(0,X.jsxs)(r_,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>m(`recycle`,ni(e)),title:_(`recycle_bin`),type:`button`,children:[(0,X.jsx)(Zt,{}),(0,X.jsx)(a_,{children:_(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,X.jsxs)(r_,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>m(`gallery`,ni(e)),title:_(`gallery`),type:`button`,children:[(0,X.jsx)(Pn,{}),(0,X.jsx)(a_,{children:_(`gallery`)})]}),!u.includes(`history`)&&(0,X.jsxs)(r_,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>m(`history`,ni(e)),title:_(`history`),type:`button`,children:[(0,X.jsx)(Kt,{}),(0,X.jsx)(a_,{children:_(`history`)})]})]}),h.filter(e=>!d.includes(e.kind)).map(o=>(0,X.jsxs)(e_,{children:[(0,X.jsxs)(r_,{as:`div`,$active:!1,children:[(0,X.jsx)(i_,{children:(0,X.jsx)(Bs,{panel:o,size:16})}),(0,X.jsx)(a_,{children:_(o.title)})]}),(0,X.jsx)(t_,{children:(0,X.jsxs)(n_,{children:[o.kind===`quick`&&zs(o,t,y).map(t=>(0,X.jsxs)(r_,{$active:C&&e(a,t.path),"data-sidebar-active":C&&e(a,t.path)?`true`:void 0,onClick:e=>p(t.path,ni(e)),title:t.path,type:`button`,children:[(0,X.jsx)(Vs,{place:t}),(0,X.jsx)(a_,{children:t.name})]},t.path)),o.kind===`recent`&&r.slice(0,i).map(t=>{let n=Ti(S,t.path);return(0,X.jsxs)(r_,{$active:C&&e(a,t.path),onClick:e=>t.isDirectory?p(t.path,ni(e)):void ge(t.path),title:t.path,type:`button`,children:[n&&S.useIcons?(0,X.jsx)(Vs,{place:n}):(0,X.jsx)(Vc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:18}),(0,X.jsx)(a_,{children:n?.name||t.name})]},t.path)}),o.kind===`frequent`&&(0,X.jsx)(Kg,{historyVersion:l,onNavigate:p}),o.kind===`drives`&&n.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0;return(0,X.jsxs)(r_,{$active:C&&e(a,t.name),onClick:e=>p(t.name,ni(e)),title:t.name,type:`button`,children:[(0,X.jsx)(en,{}),(0,X.jsxs)(a_,{children:[T(t),(0,X.jsxs)(o_,{children:[v(t.freeSpace),` free`]}),(0,X.jsx)(s_,{duration:130,ratio:n,tone:b(n)})]})]},t.name)}),o.kind===`favorites`&&(0,X.jsx)(Jg,{favorites:y?.favorites??[],onNavigate:p}),o.kind===`share`&&(0,X.jsx)(qg,{onNavigate:p}),o.kind===`folder`&&(0,X.jsx)(Yg,{onNavigate:p,path:o.path||s})]})})]},o.id)),!u.includes(`settings`)&&(0,X.jsx)($g,{children:(0,X.jsxs)(r_,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>m(`settings`,ni(e)),title:_(`settings`),type:`button`,children:[(0,X.jsx)(G,{}),(0,X.jsx)(a_,{children:_(`settings`)})]})})]})}var Wg=10,Gg=40;function Kg({historyVersion:e=0,onNavigate:t}){let n=M(),[r,i]=(0,K.useState)(null),a=wi();return(0,K.useEffect)(()=>{$e().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Ti(a,e.path);return(0,X.jsxs)(r_,{$active:!1,onClick:n=>t(e.path,ni(n)),title:l(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,X.jsx)(Vs,{place:r}):(0,X.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,X.jsx)(a_,{children:r?.name||e.name})]},e.path)})}function qg({onNavigate:e}){let t=M(),[n,r]=(0,K.useState)(null);(0,K.useEffect)(()=>{yl().then(r,()=>r([]))},[]),(0,K.useEffect)(()=>j.on(e=>{e.type===`share.peers`&&yl().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,X.jsx)(r_,{as:`div`,$active:!1,children:(0,X.jsx)(a_,{children:t(`nothing_is_shared_yet`)})}):(0,X.jsx)(X.Fragment,{children:i.map(({peer:t,share:n})=>(0,X.jsxs)(r_,{$active:!1,onClick:r=>e(u(t.id,n.id),ni(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,X.jsx)(on,{size:16}),(0,X.jsxs)(a_,{children:[n.name,(0,X.jsx)(o_,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Jg({favorites:e,onNavigate:t}){let n=M(),r=wi();return e.length===0?(0,X.jsx)(r_,{as:`div`,$active:!1,children:(0,X.jsx)(a_,{children:n(`no_favorites_yet`)})}):(0,X.jsx)(X.Fragment,{children:e.map(e=>{let n=Ti(r,e.path);return(0,X.jsxs)(r_,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ni(n)):void ge(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,X.jsx)(Vs,{place:n}):(0,X.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,X.jsx)(a_,{children:n?.name||e.name})]},e.path)})})}function Yg({path:t,onNavigate:n}){let[r,i]=(0,K.useState)(null);(0,K.useEffect)(()=>{t&&(i(null),Ze(t,!1).then(i,()=>i(null)))},[t]),(0,K.useEffect)(()=>{if(t&&j.available)return Or(`fs.changed`,n=>{typeof n?.path==`string`&&e(n.path,t)&&Ze(t,!1).then(i,()=>void 0)})},[t]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Wg),s=a.filter(e=>!e.isDirectory).slice(0,Gg);return(0,X.jsxs)(X.Fragment,{children:[o.map(e=>(0,X.jsx)(Xg,{entry:e,onNavigate:n},e.fullPath)),s.map(e=>(0,X.jsx)(Xg,{entry:e,onNavigate:n},e.fullPath))]})}function Xg({entry:e,onNavigate:t}){let n=wi(),r=Ti(n,e.fullPath);return(0,X.jsxs)(r_,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ni(n)):void ge(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,X.jsx)(Vs,{place:r}):(0,X.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,X.jsx)(a_,{children:r?.name||e.name})]})}var Zg=A.aside`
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

    &:not(:hover):not(:focus-within) ${()=>o_},
    &:not(:hover):not(:focus-within) ${()=>s_} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Qg=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,$g=A(Qg)`
    margin-top: auto;
`,e_=A.div`
    display: flex;
    flex-direction: column;
`,t_=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Zg}:hover ${e_}:hover > &,
    ${Zg}:focus-within ${e_}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,n_=A.div`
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
`,r_=A.button`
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
`,i_=A.span`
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
`,a_=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,o_=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,s_=A(_a)`
    margin-top: 1px;
`;function c_({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),o=cp(),s=(0,K.useRef)(null),c=r;return da(s,()=>c(!1),{enabled:n}),(0,X.jsxs)(l_,{ref:s,children:[(0,X.jsx)(Od,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,X.jsx)(Qt,{size:15})}),n&&(0,X.jsxs)(kd,{$maxHeight:`440px`,$width:`390px`,children:[(0,X.jsxs)(Ad,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(Qt,{size:12}),a(`recently_closed_tabs`)]}),(0,X.jsx)(Md,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),e.length===0?(0,X.jsx)(m_,{children:a(`no_recently_closed_tabs`)}):(0,X.jsx)(Nd,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=ip(n);return(0,X.jsxs)(u_,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,X.jsx)(op,{location:n}),(0,X.jsxs)(d_,{children:[(0,X.jsx)(f_,{children:o(n)}),(0,X.jsx)(p_,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var l_=A.div`
    position: relative;
    display: flex;
`,u_=A.button`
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
`,d_=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,f_=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,p_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,m_=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function h_({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=M(),u=(0,K.useRef)(null),d=s;return da(u,()=>d(!1),{enabled:o}),(0,X.jsxs)(__,{ref:u,children:[(0,X.jsx)(Od,{$active:o,onClick:()=>d(!o),title:c(`all_tabs`),type:`button`,children:(0,X.jsx)(hn,{size:15})}),o&&(0,X.jsxs)(kd,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,X.jsxs)(Ad,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(hn,{size:12}),c(`all_tabs`)]}),(0,X.jsx)(Md,{onClick:()=>d(!1),title:c(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsxs)(Nd,{children:[(0,X.jsx)(v_,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,X.jsxs)(y_,{onClick:()=>{d(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,X.jsx)(b_,{children:(0,X.jsx)(g_,{tab:e})}),(0,X.jsxs)(x_,{children:[(0,X.jsxs)(S_,{children:[e.pinned&&(0,X.jsx)(C_,{children:(0,X.jsx)(Gt,{size:9})}),e.title]}),(0,X.jsxs)(T_,{children:[n&&(0,X.jsxs)(E_,{children:[(0,X.jsx)(D_,{$color:n.color}),n.name]}),(0,X.jsx)(w_,{children:e.path})]})]})]},e.id)}),(0,X.jsx)(v_,{children:c(`saved_groups`)}),n.length===0?(0,X.jsx)(k_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,X.jsxs)(y_,{onClick:()=>{d(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,X.jsx)(b_,{children:(0,X.jsx)(O_,{$color:e.color})}),(0,X.jsxs)(x_,{children:[(0,X.jsx)(S_,{children:e.name}),(0,X.jsx)(w_,{children:l(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,X.jsxs)(A_,{onClick:e=>{d(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,X.jsx)(Kt,{size:14}),c(`history`)]})]})]})}function g_({tab:e}){switch(e.kind){case`home`:return(0,X.jsx)(Kn,{size:13});case`settings`:return(0,X.jsx)(G,{size:13});case`recycle`:return(0,X.jsx)(Zt,{size:13});case`gallery`:return(0,X.jsx)(Pn,{size:13});case`history`:return(0,X.jsx)(Kt,{size:13});default:return e.archive?(0,X.jsx)(ur,{size:13}):(0,X.jsx)(W,{size:13})}}var __=A.div`
    position: relative;
    display: flex;
`,v_=A.span`
    padding: 9px 12px 5px;
    ${wa}
    font-size: 9px;
`,y_=A.button`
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
`,b_=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,x_=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,S_=A.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,C_=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,w_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,T_=A.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,E_=A.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,D_=A.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,O_=A.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,k_=A.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,A_=A.button`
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
`,j_=A.span`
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
`;function M_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=M(),s=(0,K.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return da(s,()=>i(!1),{enabled:r}),(0,X.jsxs)(P_,{ref:s,children:[(0,X.jsxs)(F_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?l(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,X.jsx)(rn,{size:13}),u>0&&(0,X.jsx)(j_,{children:u>9?`9+`:u})]}),r&&(0,X.jsxs)(kd,{$maxHeight:`396px`,$width:`348px`,children:[(0,X.jsxs)(I_,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(rn,{size:12}),o(`status_center`)]}),(0,X.jsxs)(L_,{children:[(0,X.jsx)(R_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,X.jsx)(Md,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]})]}),e.length===0?(0,X.jsx)(z_,{children:o(`no_operations_yet`)}):(0,X.jsx)(Nd,{$padding:`4px`,children:e.map(e=>(0,X.jsx)(N_,{onCancel:n,task:e},e.id))})]})]})}function N_({task:e,onCancel:t}){let n=M(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,X.jsxs)(B_,{children:[(0,X.jsxs)(V_,{children:[(0,X.jsx)(H_,{$state:e.state,children:e.state===`done`?(0,X.jsx)(sn,{size:10}):e.state===`failed`?(0,X.jsx)(U,{size:10}):(0,X.jsx)(ma,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,X.jsx)(U_,{title:e.label,children:e.label}),s&&(0,X.jsx)(W_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,X.jsxs)(W_,{children:[v(e.bytesDone),` / `,v(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,X.jsxs)(W_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,X.jsx)(G_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,X.jsx)(U,{size:9})})]}),o&&(0,X.jsx)(K_,{children:(0,X.jsx)(q_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,X.jsx)(J_,{children:e.error})]})}var P_=A.div`
    position: relative;
    display: flex;
`,F_=A(Od)`
    position: relative;
`,I_=A(Ad)`
    gap: 10px;
`,L_=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,R_=A.button`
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
`,z_=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,B_=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${In}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,V_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,H_=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,U_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,W_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,G_=A.button`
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
`,K_=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,q_=A.div`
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
`,J_=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Y_(){if(!j.available)return[];try{return(await he.readBlock(`/history`)).rows.map(e=>{let t=Z_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await j.request(`fs.history.list`)).entries}}async function X_(e){return j.available?(await j.request(`fs.history.undoTo`,{id:e})).ok:!1}function Z_(e){return typeof e==`string`?e:``}function Q_({open:e,onOpenChange:t,shortcut:n=``}){let r=M(),[i,a]=(0,K.useState)([]),[o,s]=(0,K.useState)(!1),c=(0,K.useRef)(null),l=t,u=()=>void Y_().then(a,()=>a([]));(0,K.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),da(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await X_(e),u()}finally{s(!1)}};return(0,X.jsxs)(tv,{ref:c,children:[(0,X.jsx)(Od,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,X.jsx)(Kt,{size:14})}),e&&(0,X.jsxs)(kd,{$maxHeight:`440px`,$width:`390px`,children:[(0,X.jsxs)(Ad,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(Kt,{size:12}),r(`history`)]}),(0,X.jsx)(Md,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),i.length===0?(0,X.jsx)(lv,{children:r(`no_operations_yet`)}):(0,X.jsx)(Nd,{children:i.map(e=>(0,X.jsxs)(nv,{children:[(0,X.jsxs)(rv,{children:[(0,X.jsxs)(iv,{children:[(0,X.jsx)(ev,{label:e.label}),$_(r,e.label)]}),(0,X.jsx)(av,{children:p(e.at)})]}),e.paths.length>0&&(0,X.jsxs)(ov,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,X.jsx)(sv,{children:(0,X.jsx)(cv,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function $_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function ev({label:e}){return e.startsWith(`delete`)?(0,X.jsx)(Zt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,X.jsx)(zt,{size:13}):e.startsWith(`rename`)?(0,X.jsx)(dr,{size:13}):e.startsWith(`compress`)?(0,X.jsx)(ur,{size:13}):e.startsWith(`new`)?(0,X.jsx)(un,{size:13}):(0,X.jsx)(Wt,{size:13})}var tv=A.div`
    position: relative;
    display: flex;
`,nv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,rv=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,iv=A.span`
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
`,av=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ov=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sv=A.div`
    display: flex;
    justify-content: flex-end;
`,cv=A(sr)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,lv=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,uv=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(uv||{}),dv=[0,1],fv=[1,0],pv=[2,3],mv=[3,2],hv={L:dv,M:fv,Q:pv,H:mv},gv=/^\d*$/,_v=/^[A-Z0-9 $%*+./:-]*$/,vv=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,yv=1,bv=40,xv=3,Sv=3,Cv=40,wv=10,Tv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ev=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Dv=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<yv||e>bv)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,uv.Timing),this.setFunctionModule(e,6,e%2==0,uv.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,kv(r,e));this.setFunctionModule(8,7,kv(r,6)),this.setFunctionModule(8,8,kv(r,7)),this.setFunctionModule(7,8,kv(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,kv(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,kv(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,kv(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=kv(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,uv.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,uv.Alignment)}setFunctionModule(e,t,n,r=uv.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Wv(t,n))throw RangeError(`Invalid argument`);let r=Ev[n[0]][t],i=Tv[n[0]][t],a=Math.floor(Uv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Gv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Kv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Uv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=kv(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=xv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Cv),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Cv}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=xv:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Cv),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Cv}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Sv)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*wv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Ov(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function kv(e,t){return!!(e>>>t&1)}var Av=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},jv=[1,10,12,14],Mv=[2,9,11,13],Nv=[4,8,16,16];function Pv(e,t){return e[Math.floor((t+7)/17)+1]}function Fv(e){let t=[];for(let n of e)Ov(n,8,t);return new Av(Nv,e.length,t)}function Iv(e){if(!zv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Ov(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Av(jv,e.length,t)}function Lv(e){if(!Bv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=vv.indexOf(e.charAt(n))*45;r+=vv.indexOf(e.charAt(n+1)),Ov(r,11,t)}return n<e.length&&Ov(vv.indexOf(e.charAt(n)),6,t),new Av(Mv,e.length,t)}function Rv(e){return e===``?[]:zv(e)?[Iv(e)]:Bv(e)?[Lv(e)]:[Fv(Hv(e))]}function zv(e){return gv.test(e)}function Bv(e){return _v.test(e)}function Vv(e,t){let n=0;for(let r of e){let e=Pv(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Hv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Uv(e){if(e<yv||e>bv)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Wv(e,t){return Math.floor(Uv(e)/8)-Tv[t[0]][e]*Ev[t[0]][e]}function Gv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=qv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=qv(n,2)}return t}function Kv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=qv(t,e))}return n}function qv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Jv(e,t,n=1,r=40,i=-1,a=!0){if(!(yv<=n&&n<=r&&r<=bv)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Wv(o,t)*8,i=Vv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[fv,pv,mv])a&&s<=Wv(o,e)*8&&(t=e);let c=[];for(let t of e){Ov(t.mode[0],4,c),Ov(t.numChars,Pv(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Wv(o,t)*8;Ov(0,Math.min(4,l-c.length),c),Ov(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Ov(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Dv(o,t,u,i)}function Yv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Rv(e):Array.isArray(e)?[Fv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Jv(c,hv[n],i,a,o,r),u=Xv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Xv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=uv.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Zv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Qv(e,t={}){let n=Yv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Zv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Zv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function $v({currentFolder:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),[o,s]=(0,K.useState)(null),[c,l]=(0,K.useState)(!1),u=(0,K.useRef)(null),d=r;(0,K.useEffect)(()=>{if(!n)return;let e=()=>void hl().then(s,()=>void 0);e();let t=window.setInterval(e,2500);return()=>window.clearInterval(t)},[n]),da(u,()=>d(!1),{enabled:n}),(0,K.useEffect)(()=>{let e=()=>void hl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(n=>e(n.path,t))??!1;return(0,X.jsxs)(ey,{ref:u,children:[(0,X.jsxs)(ty,{$active:n,"data-shortcut":i||void 0,onClick:()=>d(!n),title:a(`share_folders`),type:`button`,children:[(0,X.jsx)(on,{size:15}),o&&o.shares.length>0&&(0,X.jsx)(j_,{children:o.shares.length>9?`9+`:o.shares.length})]}),n&&(0,X.jsxs)(kd,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,X.jsxs)(Ad,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(cn,{size:12}),a(`share`)]}),(0,X.jsx)(Md,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsxs)(Nd,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,X.jsxs)(ny,{children:[(0,X.jsx)(H,{size:15}),(0,X.jsxs)(`span`,{children:[(0,X.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,X.jsx)(sy,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,X.jsx)(cy,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,X.jsxs)(ly,{children:[(0,X.jsxs)(uy,{children:[(0,X.jsx)(dy,{title:e.path,children:e.name}),(0,X.jsx)(py,{disabled:c,onClick:()=>void f(()=>_l(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsx)(fy,{title:e.path,children:e.path}),(0,X.jsxs)(my,{children:[(0,X.jsxs)(hy,{$active:e.mode===`client`,onClick:()=>void f(()=>vl(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,X.jsx)(H,{size:11}),a(`app`)]}),(0,X.jsxs)(hy,{$active:e.mode===`web`,onClick:()=>void f(()=>vl(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,X.jsx)(On,{size:11}),a(`web`)]})]})]},e.id)),(0,X.jsxs)(gy,{disabled:c||t.length===0||p,onClick:()=>void f(()=>gl(t,`client`)),title:p?a(`this_folder_is_already_shared`):t,type:`button`,children:[(0,X.jsx)(un,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,X.jsxs)(_y,{children:[(0,X.jsxs)(vy,{children:[(0,X.jsx)(On,{size:12}),a(`browser_access`)]}),(0,X.jsxs)(iy,{children:[(0,X.jsx)(ay,{children:o.urls.map(e=>(0,X.jsx)(yy,{onClick:()=>void de(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,X.jsx)(ry,{value:o.preferredUrl})]}),(0,X.jsx)(sy,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var ey=A.div`
    position: relative;
    display: flex;
`,ty=A(Od)`
    position: relative;
`,ny=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Fn}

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
`;function ry({value:e}){let t=M(),n=(0,K.useMemo)(()=>Qv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,X.jsx)(oy,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var iy=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ay=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,oy=A.div`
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
`,sy=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,cy=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,ly=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Fn}
`,uy=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,dy=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fy=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,py=A.button`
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
`,my=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,hy=A.button`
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
`,gy=A.button`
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
`,_y=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,vy=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,yy=A.button`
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
`;function by(){let e=M();return(0,X.jsx)(Ca,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var xy=[...tu,{id:`linkTarget`,label:`link_target_after_the_name`}];function Sy({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=M(),[v,y]=(0,K.useState)(!1),b=m??v,x=h??y,S=(0,K.useRef)(null);da(S,()=>x(!1),{enabled:b,escape:!0}),(0,K.useEffect)(()=>{p&&x(!1)},[p]);let C=r??xy,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=Ye(),D=f?.iconSize??E.iconSize,O=f?.gridSize??E.gridSize,ee=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,X.jsxs)(Cy,{ref:S,children:[(0,X.jsx)(Od,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,X.jsx)(Qn,{size:14}):(0,X.jsx)(Jn,{size:14})}),b&&(0,X.jsxs)(kd,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,X.jsxs)(Ad,{children:[(0,X.jsxs)(jd,{children:[(0,X.jsx)(pr,{size:12}),_(`view`)]}),(0,X.jsx)(Md,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,X.jsx)(U,{size:10})})]}),(0,X.jsxs)(Nd,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,X.jsxs)(X.Fragment,{children:[u&&(0,X.jsxs)(Ty,{children:[(0,X.jsxs)(Ey,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,X.jsx)(Jn,{size:12}),` `,_(`list`)]}),(0,X.jsxs)(Ey,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,X.jsx)(Qn,{size:12}),` `,_(`grid`)]})]}),(0,X.jsxs)(wy,{children:[l&&(0,X.jsxs)(jy,{children:[(0,X.jsxs)(Ny,{children:[(0,X.jsx)(Jn,{size:11}),_(`list_icon_size`),(0,X.jsxs)(Py,{children:[e.iconSize,`px`]})]}),(0,X.jsxs)(My,{children:[(0,X.jsx)(Ha,{$fill:Va(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,X.jsx)(Ay,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,X.jsx)(Rt,{size:11})})]})]}),(0,X.jsxs)(jy,{children:[(0,X.jsxs)(Ny,{children:[(0,X.jsx)(Qn,{size:11}),_(`grid_size`),(0,X.jsxs)(Py,{children:[e.gridSize,`px`]})]}),(0,X.jsxs)(My,{children:[(0,X.jsx)(Ha,{$fill:Va(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,X.jsx)(Ay,{"aria-label":_(`reset`),disabled:e.gridSize===O,onClick:()=>t({gridSize:O}),title:_(`reset`),type:`button`,children:(0,X.jsx)(Rt,{size:11})})]})]})]})]}),d&&(0,X.jsxs)(wy,{children:[(0,X.jsxs)(Dy,{children:[(0,X.jsxs)(Oy,{children:[(0,X.jsx)(fn,{size:11}),_(`columns`)]}),s&&(0,X.jsx)(by,{}),c&&(0,X.jsx)(ky,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,X.jsx)(Fy,{children:C.map(e=>(0,X.jsxs)(Iy,{children:[(0,X.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>ee(e.id),type:`checkbox`}),(0,X.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,X.jsxs)(wy,{children:[(0,X.jsxs)(Dy,{children:[(0,X.jsxs)(Oy,{children:[(0,X.jsx)(Tn,{size:11}),_(`preview_panel`)]}),s&&(0,X.jsx)(by,{})]}),(0,X.jsxs)(Iy,{children:[(0,X.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,X.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var Cy=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,wy=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Fn}
`,Ty=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ey=A.button`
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
`,Dy=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,Oy=A.span`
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
`,ky=A.button`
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
`,Ay=A(ky)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,jy=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,My=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Ny=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Py=A.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,Fy=A.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,Iy=A.label`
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
`,Ly=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Ry=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),zy=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),By=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,X.jsx)(`path`,{d:`M2 5h6`})}),Vy=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,X.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Hy=e=>(0,X.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,X.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,X.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Uy({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:ee,onToggleGroup:k,onTabContextMenu:A,onGroupContextMenu:te,onTabSelect:ne,onReorderGroup:j,onReorderToEnd:re,onReorderGroupToEnd:ie,savedGroups:P=[],onRestoreSavedGroup:ae,onOpenHistory:oe}){let se=M(),ce=N(),le=pe(),[ue,de]=(0,K.useState)({left:!1,right:!1}),[fe,me]=(0,K.useState)(null),[F,he]=(0,K.useState)(null),[I,ge]=(0,K.useState)(null),[_e,ve]=(0,K.useState)(null),[ye,be]=(0,K.useState)(`before`),[xe,Se]=(0,K.useState)(null),[Ce,we]=(0,K.useState)(null),L=(0,K.useRef)(null),R=(0,K.useRef)(null),Te=(0,K.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,K.useCallback)(()=>{let e=R.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,K.useEffect)(()=>{Oe();let e=R.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,K.useEffect)(()=>()=>{L.current&&window.clearTimeout(L.current.timer)},[]),(0,K.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>R.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{L.current&&window.clearTimeout(L.current.timer),L.current=null,ve(null)},je=(0,K.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,ge(null)},Ne=()=>{xe||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>ge(null),160))},Pe=()=>{window.clearTimeout(je.current),je.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,K.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,K.useEffect)(()=>{I&&!O.find(e=>e.id===I.id)?.collapsed&&ge(null)},[O,I]);let Ie=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,X.jsxs)(ob,{$active:e.id===t,$dragging:fe===e.id,$dropTarget:_e===e.id,$dropAfter:ye===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Wc(t.dataTransfer)||!Wy(e)||(t.preventDefault(),L.current?.id===e.id))return;Ae(),ve(e.id);let n=window.setTimeout(()=>{i(e.id),L.current=null},500);L.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(L.current?.id===e.id||_e===e.id)&&Ae()},onDragEnd:()=>{me(null),Ae()},onDragOver:t=>{if(F||fe){if(e.id!==fe&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||ye!==r)&&(ve(e.id),be(r))}t.preventDefault()}else Wc(t.dataTransfer)&&Wy(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)j?.(F,e.id,r),he(null);else if(fe)s(fe,e.id,r,e.groupId??null);else if(Wy(e)&&Wc(t.dataTransfer)){let{paths:n,move:r}=Gc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),Ae()},onClick:t=>{ne?ne(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,X.jsx)(Gy,{tab:e}),!e.pinned&&(0,X.jsx)(sb,{children:e.title}),!e.pinned&&e.partner&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(cb,{children:`|`}),(0,X.jsx)(Ky,{place:e.partner.place}),(0,X.jsx)(sb,{children:e.partner.title})]}),!e.pinned&&(0,X.jsx)(lb,{"data-shortcut":ai(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:se(`close_tab`),children:(0,X.jsx)(zy,{})})]},e.id),Be={onDragOver:e=>{(fe||F)&&e.preventDefault()},onDrop:e=>{(fe||F)&&(e.preventDefault(),F?(ie?.(F),he(null)):fe&&(re?.(fe),me(null),Ae()))}};return(0,X.jsxs)(qy,{children:[(0,X.jsx)(Jy,{children:(0,X.jsx)(H,{size:19})}),(0,X.jsxs)(Yy,{children:[ue.left&&(0,X.jsx)(ab,{onClick:()=>ke(-180),title:se(`scroll_tabs_left`),type:`button`,children:(0,X.jsx)(Ly,{})}),(0,X.jsx)(Xy,{onScroll:Oe,onWheel:e=>{let t=R.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:R,children:Le.map(t=>t.kind===`group`?(0,X.jsxs)(Zy,{$color:t.group.color,children:[(0,X.jsxs)(Qy,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),k?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),te?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(F&&F!==t.group.id||fe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&j?.(F,o.id,a),he(null)}else fe&&!r.some(e=>e.id===fe)&&(n.preventDefault(),o&&s(fe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?se(`expand_group`):se(`collapse_group`),type:`button`,children:[(0,X.jsx)($y,{style:{background:t.group.color}}),(0,X.jsx)(eb,{children:t.group.name}),(0,X.jsx)(tb,{children:t.group.count}),(0,X.jsx)(nb,{$collapsed:t.group.collapsed,children:(0,X.jsx)(Ry,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),ue.right&&(0,X.jsx)(ab,{onClick:()=>ke(180),title:se(`scroll_tabs_right`),type:`button`,children:(0,X.jsx)(Ry,{})}),(0,X.jsx)(db,{"data-shortcut":ai(E.newTab),onClick:o,title:se(`new_tab`),type:`button`,children:(0,X.jsx)(un,{size:13})}),(0,X.jsx)(ub,{...Be})]}),I&&(()=>{let t=O.find(e=>e.id===I.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,ua.createPortal)((0,X.jsx)(rb,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:I.left,top:I.top},children:n.map(e=>(0,X.jsxs)(ib,{$drop:Ce?.id===e.id?Ce.after?`after`:`before`:null,$dragging:xe===e.id,draggable:!0,onClick:()=>{Me(),i(e.id)},onDragEnd:()=>{Se(null),we(null)},onDragOver:t=>{if(!xe||xe===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Ce?.id!==e.id||Ce.after!==r)&&we({id:e.id,after:r}),Pe()},onDragStart:t=>{Se(e.id),t.dataTransfer.effectAllowed=`move`,Pe()},onDrop:n=>{if(!xe||xe===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(xe,e.id,n.clientY>r.top+r.height/2,t.id),Se(null),we(null),Pe()},type:`button`,children:[(0,X.jsx)(Gy,{tab:e}),(0,X.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,X.jsx)(fb,{...le,...Be}),(0,X.jsxs)(pb,{children:[(0,X.jsx)(hb,{$active:b,"data-shortcut":ai(E.splitView),disabled:!x,onClick:S,title:se(b?`close_split_view`:`split_view`),type:`button`,children:(0,X.jsx)(fn,{size:15})}),(0,X.jsx)(hb,{$active:C,"data-shortcut":ai(E.detailsPanel),disabled:!w,onClick:T,title:se(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,X.jsx)(pr,{size:15})}),(0,X.jsxs)(mb,{$active:v,"data-shortcut":ai(E.fileTray),onClick:y,title:se(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,X.jsx)(hr,{size:14}),_>0&&(0,X.jsx)(j_,{children:_>9?`9+`:_})]}),(0,X.jsx)(h_,{tabs:e,groups:O,savedGroups:P,onSelect:e=>i(e),onRestoreGroup:e=>ae?.(e),onOpenHistory:e=>oe?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,X.jsx)(c_,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:ai(E.closedTabsPanel)}),(0,X.jsx)(Q_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:ai(E.historyPanel)}),(0,X.jsx)($v,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:ai(E.sharePanel)}),(0,X.jsx)(M_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:ai(E.statusCenter)}),(0,X.jsx)(Sy,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:ai(E.viewMenu)}),(0,X.jsx)(gb,{onClick:ce.minimize,title:se(`minimize`),type:`button`,children:(0,X.jsx)(By,{})}),(0,X.jsx)(gb,{onClick:ce.toggleMaximize,title:ce.maximized?se(`restore`):se(`maximize`),type:`button`,children:ce.maximized?(0,X.jsx)(Hy,{}):(0,X.jsx)(Vy,{})}),(0,X.jsx)(_b,{onClick:ce.close,title:se(`close`),type:`button`,children:(0,X.jsx)(zy,{})})]})]})}function Wy(e){return e.kind===`files`&&(!k(e.path)||ee(e.path))}function Gy({tab:e}){switch(e.kind){case`home`:return(0,X.jsx)(Kn,{size:13});case`settings`:return(0,X.jsx)(G,{size:13});case`recycle`:return(0,X.jsx)(Zt,{size:13});default:return e.archive?(0,X.jsx)(ur,{size:13}):(0,X.jsx)(Ky,{place:e.place})}}function Ky({place:e}){return e?(0,X.jsx)(Vs,{place:e,size:13}):(0,X.jsx)(W,{size:13})}var qy=A.header`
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
`,Jy=A.span`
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
`,Yy=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Xy=A.div`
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
`,Zy=A.div`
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
`,Qy=A.button`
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
`,$y=A.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,eb=A.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tb=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,nb=A.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,rb=A.div`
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
    ${En}
`,ib=A.button`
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
`,ab=A.button`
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
`,ob=A.button`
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
`,sb=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cb=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,lb=A.span`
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
`,ub=A.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,db=A.button`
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
`,fb=A.div`
    flex: 1;
    min-width: 28px;
`,pb=A.div`
    display: flex;
    flex-shrink: 0;
`,mb=A.button`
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
`,hb=A.button`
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
`,gb=A.button`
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
`,_b=A(gb)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function vb(){let[e,t]=(0,K.useState)(null),n=(0,K.useRef)(null),r=(0,K.useRef)(void 0);return(0,K.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,ua.createPortal)((0,X.jsx)(yb,{tooltip:e}),document.body):null}function yb({tooltip:e}){let t=(0,K.useRef)(null),[n,r]=(0,K.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,K.useState)(()=>e.bottom+6);return(0,K.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,X.jsxs)(bb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,X.jsx)(xb,{children:e.text}),e.shortcut&&(0,X.jsx)(Sb,{children:e.shortcut})]})}var bb=A.div`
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
    ${In}
`,xb=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Sb=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Cb=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function wb(e){return`"${e.replaceAll(`"`,``)}"`}function Tb(e){let t=document.documentElement.style;for(let n of Cb){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${wb(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Eb(){return j.available?(await j.request(`app.fonts`)).fonts??[]:[]}var Db=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Ob=`yafm.recycle.columns`,kb=`yafm.recycle.preview`,Ab=`yafm.recycle.mode`,jb=`yafm.recycle.gridSize`,Mb=`yafm.recycle.iconSize`;function Nb(){let e=qi(Ob),t=Db.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Pb(e){Ji(Ob,e)}function Fb(){return qi(kb)??!0}function Ib(e){Ji(kb,e)}function Lb(){return qi(Ab)===`grid`?`grid`:`list`}function Rb(e){Ji(Ab,e)}function zb(){return Gi(jb,148)}function Bb(e){Ki(jb,e)}function Vb(){return Gi(Mb,18)}function Hb(e){Ki(Mb,e)}function Ub({deviceName:e,code:t,onAccept:n,onReject:r}){let i=M(),a=(0,K.useRef)(null);return Be({onCancel:r,onConfirm:n,initialFocus:a}),(0,ua.createPortal)((0,X.jsx)(nr,{$zIndex:4500,children:(0,X.jsxs)(Wb,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsxs)(Gb,{children:[(0,X.jsx)(on,{size:15}),i(`pair_for_sharing`)]}),(0,X.jsx)(Kb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,X.jsx)(qb,{children:t}),(0,X.jsx)(Jb,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,X.jsxs)(Yb,{children:[(0,X.jsx)(rr,{onClick:r,type:`button`,children:i(`reject`)}),(0,X.jsx)(Xb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Wb=A(Yn)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Gb=A(Bn)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Kb=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,qb=A.div`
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
`,Jb=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Yb=A(ar)`
    margin-top: 4px;
`,Xb=A(jn)`
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;
    transition: border-color 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: transparent;
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Zb=new Map;function Qb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function $b(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function ex(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Qb(e,t);if(r.length===0)return;let i=Zb.get(n);i||(i=new Map,Zb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function tx(e){Zb.delete(e)}function nx(e,t){let n=Zb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=$b(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var rx=A.button`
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
`,ix=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ax=`modulepreload`,ox=function(e){return`/`+e},sx={},cx=function(e){return e.pathname.endsWith(`.css`)},lx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ux=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ox(t,n);let r=s(t),i=cx(r);return lx(sx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ax,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},dx=(0,K.lazy)(()=>ux(()=>import(`./OverviewView-DSfifiut.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7]))),fx=(0,K.lazy)(()=>ux(()=>import(`./SettingsView-B0pdyvq-.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([8,1,3,4,2,5,6]))),px=(0,K.lazy)(()=>ux(()=>import(`./GalleryView-Bn7xAIqB.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([9,1,3,4,2,5]))),mx=(0,K.lazy)(()=>ux(()=>import(`./RecycleView-Cwzf5QN5.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([10,1,3,4,2,5,6]))),hx=(0,K.lazy)(()=>ux(()=>import(`./HistoryView-D3hdJDRs.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([11,1,3,4,2,5,7]))),gx=0,_x=new Set;function vx(e){_x.add(e),j.send({type:`app.navigate.done`,payload:{path:e}})}var yx=20,bx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],xx=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Sx(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var Cx=4e3,wx=2e4,Tx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Ex(e){return e.history[e.index]??rp(`home`)}function Dx(e){return ip(Ex(e))??`files`}function Ox(e){let t=Ex(e);return ip(t)?``:e.listing?.path||t}function kx(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Dx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Ax(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function jx(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Ye().iconSize,gridSize:e.view?.gridSize||t.gridSize||Ye().gridSize,sort:e.view?.sort??Ye().sort,sortDescending:e.view?.sortDescending??Ye().sortDescending,columns:t.columns??Ye().columns??[]}}function Mx(e=rp(`home`)){return gx+=1,{id:`tab-${gx}`,listing:null,loading:!ip(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Nx(e){let t=_(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Px(e){return k(e)?We(e):void 0}function Fx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return l(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:v(n)})}function Ix(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Lx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Rx(){let t=M(),[n,a]=(0,K.useState)(()=>[Mx()]),[o,c]=(0,K.useState)(()=>n[0].id),[u,p]=(0,K.useState)(()=>new Set([n[0].id])),h=(0,K.useRef)(n[0].id),[v,y]=(0,K.useState)([]),[b,w]=(0,K.useState)([]),[T,O]=(0,K.useState)(null),[A,te]=(0,K.useState)(null),[ne,re]=(0,K.useState)(null),[N,ie]=(0,K.useState)(()=>{let e=Gi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[oe,se]=(0,K.useState)([]),[le,de]=(0,K.useState)([]),[pe,he]=(0,K.useState)(null),[ve,Ce]=(0,K.useState)(null),[Te,Ee]=(0,K.useState)(null),Oe=fe(),je=st(),[Me,Ie]=(0,K.useState)(null);(0,K.useEffect)(()=>(Ct(e=>Ie(e)),()=>Ct(null)),[]),(0,K.useEffect)(()=>{if(!Me)return;let e=null,n=!0;return Vr(Me.move?`move`:`copy`,t(`copy_conflicts`)).then(t=>{n?e=t:Hr(t)},()=>void 0),()=>{n=!1,Hr(e)}},[Me]);let[Le,Be]=(0,K.useState)(ci),[He,z]=(0,K.useState)(0),[qe,Xe]=(0,K.useState)(0),[$e,nt]=(0,K.useState)(0),[rt,at]=(0,K.useState)(ci),[ot,ct]=(0,K.useState)(0),[lt,dt]=(0,K.useState)(0),[ft,pt]=(0,K.useState)(0),[mt,ht]=(0,K.useState)(0),_t=(0,K.useRef)(mt);_t.current=mt;let[vt,yt]=(0,K.useState)([]),[bt,St]=(0,K.useState)(10),[B,Ot]=(0,K.useState)(null),Mt=ce(m(B?.themeMode)),Nt=(0,K.useMemo)(()=>(B?.favorites??[]).map(e=>f(e.path)),[B?.favorites]),[Pt,Ft]=(0,K.useState)(0),[V,Lt]=(0,K.useState)(()=>Jr()),[Rt,Bt]=(0,K.useState)(0),[H,Vt]=(0,K.useState)(0),[Ut,qt]=(0,K.useState)(0),[Jt,Yt]=(0,K.useState)(!0),[Xt,Qt]=(0,K.useState)(()=>{let e=Gi(`yafm.preview.width`,320);return e>=220?e:320}),[$t,en]=(0,K.useState)(null),[tn,nn]=(0,K.useState)(null),[rn,an]=(0,K.useState)({kind:null,info:null}),[on,sn]=(0,K.useState)(`primary`),[cn,ln]=(0,K.useState)(null),[fn,pn]=(0,K.useState)(null),[mn,hn]=(0,K.useState)(null),[gn,_n]=(0,K.useState)(null),[yn,bn]=(0,K.useState)(null),[xn,Sn]=(0,K.useState)({primary:0,secondary:0}),[Cn,wn]=(0,K.useState)({primary:null,secondary:null}),[Tn,En]=(0,K.useState)(null),[Dn,kn]=(0,K.useState)([]),[jn,Mn]=(0,K.useState)({}),[Nn,W]=(0,K.useState)(!1),[Fn,In]=(0,K.useState)(null),Rn=(0,K.useRef)(null),[Bn,Vn]=(0,K.useState)(null),[Hn,Wn]=(0,K.useState)(``),Gn=(0,K.useRef)([]),Kn=(0,K.useRef)([]),[qn,Jn]=(0,K.useState)([]),[Yn,Xn]=(0,K.useState)([]),[Zn,Qn]=(0,K.useState)(!1),[$n,er]=(0,K.useState)(Nb),[tr,nr]=(0,K.useState)(Fb),[rr,ir]=(0,K.useState)(Lb),[ar,or]=(0,K.useState)(zb),[sr,cr]=(0,K.useState)(Vb),fr=(0,K.useCallback)(e=>{er(e),Pb(e)},[]),pr=(0,K.useCallback)(e=>{nr(e),Ib(e)},[]),mr=(0,K.useCallback)(e=>{e.mode&&(ir(e.mode),Rb(e.mode)),e.gridSize!==void 0&&(or(e.gridSize),Bb(e.gridSize)),e.iconSize!==void 0&&(cr(e.iconSize),Hb(e.iconSize))},[]),gr=(0,K.useMemo)(()=>Zn?new Set(Yn.map(e=>e.path)):new Set,[Yn,Zn]),[_r,vr]=(0,K.useState)(!1),[yr,Sr]=(0,K.useState)([]),[Cr,wr]=(0,K.useState)(null),Tr=(0,K.useRef)(0),[Er,Dr]=(0,K.useState)(()=>{let e=qi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Ax({x:e.x,y:e.y}):Ax({x:Math.max(20,window.innerWidth-340),y:110})}),kr=(0,K.useCallback)(()=>{Dr(e=>Ax(e)),vr(!0)},[]),q=n.find(e=>e.id===o)??n[0],J=Dx(q),Ar=Ex(q),jr=Ox(q),Mr=J===`files`?q.listing?.parent??r(jr):null,Nr=q.splitWith?n.find(e=>e.id===q.splitWith):void 0,Pr=J===`files`&&Nr!==void 0,Fr=Nr?Ox(Nr):``,Ir=Nr?Nr.listing?.parent??r(Fr):null,Lr=Pr&&Nr&&on===`secondary`?Nr:q,Gr=B?.defaultView??Ye(),Kr=jx(Lr,Gr);(0,K.useEffect)(()=>{E(B?.accentColor,B?.secondaryColor,Mt)},[B?.accentColor,B?.secondaryColor,Mt]),(0,K.useEffect)(()=>{Tb(B?.fonts)},[B?.fonts]),(0,K.useEffect)(()=>{S(B?.timeFormat,B?.timeFormatPattern),g(B?.relativeTime,B?.relativeTimeWindowMinutes)},[B?.timeFormat,B?.timeFormatPattern,B?.relativeTime,B?.relativeTimeWindowMinutes]),(0,K.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!B?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[B?.backgroundSource]),(0,K.useEffect)(()=>(De(e=>new Promise(t=>{wr({id:++Tr.current,prompt:e,resolve:t})})),()=>De(null)),[]),(0,K.useEffect)(()=>{sn(`primary`)},[o]),(0,K.useEffect)(()=>{at(ci),dt(0),pt(0)},[J]),(0,K.useEffect)(()=>{dt(0)},[rt.query,rt.matchCase,rt.regex]),(0,K.useEffect)(()=>{dt(e=>ft===0?0:Math.min(e,ft-1))},[ft]);let qr=Kr.columns.includes(`linkCount`),Yr=(0,K.useMemo)(()=>{let e={},t=Is(B),n={};for(let[e,t]of Object.entries(B?.placeNames??{}))n[f(e)]=t;for(let t of oe)e[f(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=f(t),i=oe.find(e=>f(e.path)===r);e[r]={name:n[r]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??B?.placeIcons?.[t]??null}}return e},[oe,B]),Xr=Qf(),Zr=(0,K.useMemo)(()=>({places:Yr,useIcons:B?.systemIcons===!1}),[Yr,B?.systemIcons]),ei=B?.defaultView?.showImages??Ye().showImages,ii=B?.defaultView?.imageStripHeight??Ye().imageStripHeight,oi=J===`home`?(0,X.jsx)(lr,{size:13}):J===`settings`?(0,X.jsx)(G,{size:13}):J===`recycle`?(0,X.jsx)(Zt,{size:13}):J===`gallery`?(0,X.jsx)(Pn,{size:13}):J===`history`?(0,X.jsx)(Kt,{size:13}):void 0,li=Le.open&&Le.query.length>0,ui=(0,K.useDeferredValue)(Le),di=(0,K.useMemo)(()=>li&&Lr.listing?Lr.listing.entries.filter(e=>_i(e.isDirectory?Ei(Zr,e.fullPath,e.name):e.name,ui)).map(e=>e.fullPath):[],[li,ui,Lr.listing,Zr]);(0,K.useEffect)(()=>{z(0)},[Le.query,Le.matchCase,Le.regex,Lr.listing?.path]);let fi=di.length===0?-1:Math.min(He,di.length-1);(0,K.useEffect)(()=>{p(e=>e.has(o)?e:new Set([o]))},[o]);let pi=(0,K.useRef)(null),mi=(0,K.useRef)(Lr.id);mi.current=Lr.id;let hi=Lr.id,gi=Ex(Lr);(0,K.useEffect)(()=>{let e=pi.current;if(!e)return;let t=t=>ex(e,t.target,mi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let vi=(0,K.useRef)(null);(0,K.useEffect)(()=>{let e=vi.current;vi.current={id:hi,location:gi},e&&e.id===hi&&e.location!==gi&&tx(hi)},[hi,gi]),(0,K.useEffect)(()=>{let e=pi.current;if(e)return nx(e,hi)},[hi,gi]);let yi=(0,K.useCallback)(()=>{Be(e=>({...e,open:!1,query:``})),z(0)},[]),bi=(0,K.useCallback)(()=>{Be(e=>({...e,open:!0})),Xe(e=>e+1)},[]),xi=(0,K.useCallback)(()=>{at(e=>({...e,open:!0})),ct(e=>e+1)},[]),Si=(0,K.useCallback)(()=>{at(ci),dt(0),pt(0)},[]),wi=(0,K.useCallback)(e=>{dt(t=>ft===0?0:(Math.min(t,ft-1)+e+ft)%ft)},[ft]),Di=(0,K.useCallback)(e=>{Be(t=>({...t,open:!0,query:t.open?t.query+e:e})),Xe(e=>e+1)},[]),Oi=(0,K.useCallback)(e=>{z(t=>di.length===0?0:(Math.min(t,di.length-1)+e+di.length)%di.length)},[di.length]),Z=(0,K.useRef)({tabs:n,activeId:o,activePane:on});Z.current={tabs:n,activeId:o,activePane:on};let ki=(0,K.useRef)(B);ki.current=B;let Ai=(0,K.useRef)(!1),ji=(0,K.useRef)([]),Q=(0,K.useCallback)((e,t)=>{a(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Mi=(0,K.useRef)(new Map),Ni=(0,K.useCallback)(e=>{let t=(Mi.current.get(e)??0)+1;return Mi.current.set(e,t),()=>Mi.current.get(e)===t},[]),Pi=(0,K.useRef)(new Map),Fi=(0,K.useRef)(new Map),Ii=(0,K.useRef)(new Map),Li=(0,K.useCallback)((e,t)=>{let n=Ii.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ri=(0,K.useCallback)(e=>{let t=Pi.current.get(e.path),n=Fi.current.get(e.path),r=Li(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Li]),zi=(0,K.useCallback)((e,t)=>{j.available&&t&&e===kx(Z.current)&&j.send({type:`fs.focus`,payload:{path:t}})},[]),Bi=(0,K.useCallback)(async(e,t,n)=>{if(!(t&&s(t)))try{let r=(await et(t,qr)).listing;if(!n()||!r)return;Q(e,e=>e.loading?{listing:Ri({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[qr,Q,Ri]),$=(0,K.useCallback)(async(t,n,i=!1)=>{let a=Ni(t);yi(),zi(t,n);let o=!i||!Z.current.tabs.find(e=>e.id===t)?.listing,c=!i&&n!==void 0;Q(t,t=>{if(!c)return{listing:i?t.listing:null,loading:!0,error:null,fresh:i&&t.fresh};let r=t.history[t.index],a=r!==void 0&&e(r,n);return{listing:null,loading:!0,error:null,fresh:!1,history:a?t.history:[...t.history.slice(0,t.index+1),n],index:a?t.index:t.index+1}});try{o&&Bi(t,n,a);let e=n&&s(n)?await wl(n,i?Z.current.tabs.find(e=>e.id===t)?.listing?.signature??0:0):await Ze(n,!0,qr,_t.current,n?Px(n):void 0,t,i);if(!a())return;if(e.unchanged){Q(t,()=>({loading:!1}));return}Q(t,t=>({listing:Ri(e),view:e.view??null,loading:!1,fresh:!1,history:c?t.history.map((n,r)=>r===t.index?e.path:n):t.history,index:t.index})),!i&&!s(e.path)&&F(e.path).then(()=>Ft(e=>e+1))}catch(e){if(!a())return;let o=Z.current.tabs.find(e=>e.id===t),s=n&&n.length>0?n:o?Ox(o):``,c=r(s),l=C(e);if(s&&ze(l)){let e=D(s),r=await Ge(e,!!We(e));if(r){Fe(e,r),a()&&$(t,n,i);return}}Q(t,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...i?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[Ni,qr,Q,zi,yi,Bi,Ri]),Vi=(0,K.useRef)(new Set),Hi=(0,K.useRef)(new Set),Ui=(0,K.useCallback)((e,t,n)=>Hi.current.has(e)?xr(t,n):t,[]),Wi=(0,K.useCallback)(async t=>{let n=Z.current.tabs.find(e=>e.id===t),r=n?.listing;if(!n||Dx(n)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Yi.current.has(t))return;let a=`${t}|${r.path}|${i}`;if(Vi.current.add(a))try{let a=await I(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Q(t,o=>{let s=o.listing;if(!s||!e(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...Li(s.path,a.entries)],l=a.total,u=Ui(t,c,jx(n,Gr));return l>0&&u.length>=l&&Hi.current.delete(t),{listing:{...s,entries:u,total:l}}})}catch{}finally{Vi.current.delete(a)}},[Li,Q,Ui,Gr]),Yi=(0,K.useRef)(new Set),Zi=(0,K.useCallback)(async t=>{let n=Z.current.tabs.find(e=>e.id===t),r=n?.listing;if(n&&Dx(n)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Yi.current.add(t))try{let n=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await I(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(Cx,Math.max(a-i,1)));if(e.entries.length===0)break;n.push(Li(r.path,e.entries)),i+=e.entries.length,a=e.total}if(n.length===0)return;Q(t,i=>{let o=i.listing;return!o||!e(o.path,r.path)||o.entries.length!==r.entries.length?{}:(Hi.current.delete(t),{listing:{...o,entries:[...o.entries,...n.flat()],total:a}})})}catch{}finally{Yi.current.delete(t)}},[Li,Q]),Qi=(0,K.useCallback)(async e=>{await Zi(e)},[Zi]),$i=Lr.id,ea=Dx(Lr),ta=Lr.listing?.entries.length??0,na=Lr.listing?.total??0;(0,K.useEffect)(()=>{Le.open&&Le.query.length!==0&&(ea!==`files`||ta>=na||Zi($i))},[Le.open,Le.query,$i,ea,ta,na,Zi]),(0,K.useEffect)(()=>{if(Kr.mode!==`grid`||ea!==`files`||ta>=na||na>wx||s(Lr.listing?.path??``))return;let e=window.setTimeout(()=>void Zi($i),300);return()=>window.clearTimeout(e)},[Kr.mode,$i,ea,ta,na,Zi,Lr.listing?.path]);let ra=(0,K.useCallback)((e,t)=>{let n=ap(t);n&&(ip(n)?(yi(),Ni(e),Q(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):$(e,n))},[Ni,$,Q,yi]),ia=(0,K.useCallback)(async(e,t,n)=>{if(yi(),ip(t)){Ni(e),Q(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let i=Ni(e);zi(e,t),Q(e,()=>({index:n,listing:null,loading:!0,error:null}));try{s(t)||Bi(e,t,i);let n=s(t)?await wl(t):await Ze(t,!0,qr,_t.current,Px(t),e);if(!i())return;Q(e,()=>({listing:Ri(n),view:n.view??null,loading:!1}))}catch(a){if(!i())return;let o=C(a);if(ze(o)){let r=D(t),a=await Ge(r,!!We(r));if(a){Fe(r,a),i()&&ia(e,t,n);return}}Q(e,()=>({listing:{path:t,parent:r(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:C(a)}))}},[Ni,qr,Q,zi,yi,Bi,Ri]),aa=(0,K.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=Z.current,o=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,s={...Mx(e??rp(`home`)),group:o};return a(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!ip(e)&&$(s.id,e),s.id},[$]),oa=(0,K.useCallback)(t=>{for(let n of Z.current.tabs)Dx(n)===`files`&&e(Ox(n),t)&&$(n.id,t,!0)},[$]),sa=(0,K.useCallback)((t,n)=>{let r=_(n);for(let i of Z.current.tabs)i.listing?.entries.some(n=>e(n.fullPath,t))&&Q(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>e(i.fullPath,t)?{...i,name:r,fullPath:n}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Q]),ca=(0,K.useRef)([]);(0,K.useEffect)(()=>{let e=new Set;for(let t of n){let n=t.listing?.path??t.history[t.index]??``;n&&k(n)&&e.add(f(D(n)))}let t=ca.current.filter(t=>!e.has(t));ca.current=[...e],t.length>0&&Se(t)},[n]);let la=(0,K.useCallback)((e,t=!1)=>{t?aa(rp(e)):ra(Z.current.activeId,rp(e))},[aa,ra]),ua=(0,K.useCallback)(()=>{let e=Rn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),da=(0,K.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let o=!1;for(let e of i)e.hidden||(o=!0,Kn.current.push(Ex(e)),Kn.current.length>yx&&Kn.current.shift());o&&Jn([...Kn.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=Mx();a([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);a(s),r.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),fa=(0,K.useCallback)(e=>da([e]),[da]),pa=(0,K.useCallback)(()=>{let e=Kn.current.pop();if(!e)return;Jn([...Kn.current]);let t={...Mx(e),fresh:!1};a(e=>[...e,t]),c(t.id),Dx(t)===`files`&&$(t.id,Ox(t))},[$]),ma=(0,K.useCallback)(e=>{let t=Kn.current,n=t[e];if(!n)return;t.splice(e,1),Jn([...t]);let r={...Mx(n),fresh:!1};a(e=>[...e,r]),c(r.id),Dx(r)===`files`&&$(r.id,Ox(r))},[$]),ha=(0,K.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Mx(Ex(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};a(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),Dx(n)===`files`&&$(n.id,Ox(n),!0)},[$]),ga=(e,t)=>{if(t.ctrlKey||t.metaKey)p(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),h.current=e;else{if(t.shiftKey&&h.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(h.current),r=t.indexOf(e);if(n>=0&&r>=0){p(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}p(new Set([e])),h.current=e,c(e)}},_a=(0,K.useCallback)((e,t)=>{a(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),va=(e,n)=>{let r={id:Sx(),name:e.trim()||t(`group`),color:n??bx[v.length%bx.length],collapsed:!1};return y(e=>[...e,r]),r},ya=(e,t)=>{a(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ba=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),xa=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Sa=e=>{y(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ca=e=>{y(t=>t.filter(t=>t.id!==e)),a(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},wa=e=>{let t=Z.current.tabs.filter(t=>t.group===e);y(t=>t.filter(t=>t.id!==e)),t.length>0&&da(t.map(e=>e.id))},Ta=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:Sx(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...Mx(Ex(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));y(e=>[...e,r]),a(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),c(i[0].id);for(let e of i)Dx(e)===`files`&&$(e.id,Ox(e),!0)},Ea=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Ex)}]),y(t=>t.filter(t=>t.id!==e)),da(n.map(e=>e.id)))},Oa=e=>{let t=b[e];if(!t)return;let n={id:Sx(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...Mx(e),fresh:!1,group:n.id}));if(r.length!==0){y(e=>[...e,n]),a(e=>[...e,...r]),w(t=>t.filter((t,n)=>n!==e)),c(r[0].id);for(let e of r){if(Dx(e)!==`files`)continue;let t=Ox(e);$(e.id,t,!0),ip(t)||F(t).then(()=>Ft(e=>e+1))}}},ka=(e,t)=>{if(!b[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Ex);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),da(t))},Aa=e=>{let t={...Mx(),group:e};a(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),y(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ja=(e,t,n=!1)=>{a(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Ma=e=>{a(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Na=e=>{a(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Pa=(e,t)=>{let n=A;te(null),n&&(n.kind===`rename-group`?ba(n.group,e):ya(n.tabs,va(e,t).id))},Fa=e=>{let r=n.filter(e=>!e.hidden),i=r.find(t=>t.id===e);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(e)&&a.length>1?a:[e],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:t(`new_group`),icon:(0,X.jsx)(un,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...v.map(e=>({label:e.name,icon:(0,X.jsx)(Vx,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ya(o,e.id)}))];l.length>0&&d.push({label:t(`remove_from_group`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>ya(o,null)}),b.forEach((e,n)=>{d.push({label:`${e.name} (${e.tabs.length})`,icon:(0,X.jsx)(Hx,{$color:e.color}),onSelect:()=>ka(n,o),...n===0?{group:t(`saved_groups`)}:{}})});let f=[];return s||f.push({label:t(`duplicate`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>ha(i.id)}),f.push({label:s?`${t(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?t(`unpin_tab`):t(`pin_tab`),icon:(0,X.jsx)(Gt,{size:14}),onSelect:()=>_a(o,!c)}),f.push({label:t(`group`),icon:(0,X.jsx)(hr,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${t(`close_tabs`)} (${o.length})`:t(`close_tab`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)fa(e)}}),f},Ia=(e,t,n)=>{u.has(e)||(p(new Set([e])),h.current=e),O({x:t,y:n,tab:e})},La=e=>{let n=v.find(t=>t.id===e);return n?[{label:t(`new_tab_in_group`),icon:(0,X.jsx)(un,{size:14}),onSelect:()=>Aa(n.id)},{label:t(`duplicate_group`),icon:(0,X.jsx)(zt,{size:14}),onSelect:()=>Ta(n.id)},{label:t(`save_group`),icon:(0,X.jsx)(ur,{size:14}),onSelect:()=>Ea(n.id)},{label:t(`rename_group`),icon:(0,X.jsx)(dr,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?t(`expand_group`):t(`collapse_group`),icon:(0,X.jsx)(dn,{size:12}),onSelect:()=>Sa(n.id)},{label:t(`color`),icon:(0,X.jsx)(An,{size:16}),children:bx.map((e,r)=>({label:t(xx[r]),icon:(0,X.jsx)(Vx,{style:{background:e}}),checked:n.color===e,onSelect:()=>xa(n.id,e)})),onSelect:()=>void 0},{label:t(`ungroup`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>Ca(n.id)},{label:t(`delete_group`),icon:(0,X.jsx)(Zt,{size:14}),danger:!0,onSelect:()=>wa(n.id)}]:[]},za=(0,K.useCallback)((e,t=!1)=>{t?aa(e):ra(kx(Z.current),e??rp(`home`))},[ra,aa]),Ba=(0,K.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Va=(0,K.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Dx(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){a(e=>e.filter(e=>e.id!==r.id)),Q(t,()=>({splitWith:void 0})),sn(`primary`);return}let i=Ox(n),o={...Mx(i),hidden:!0};a(e=>[...e,o]),Q(t,()=>({splitWith:o.id})),$(o.id,i),sn(`primary`)},[$,Q]),Ha=(0,K.useCallback)(e=>{Qt(e),Ki(`yafm.preview.width`,e)},[]),Ua=(0,K.useCallback)((e,t,n)=>an(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Wa=(0,K.useCallback)((e,t)=>Ua(`gallery`,e,t),[Ua]),Ga=(0,K.useCallback)((e,t)=>Ua(`recycle`,e,t),[Ua]),Ka=Pr?on===`secondary`?tn??$t:$t??tn:$t,qa=Pr&&on===`secondary`?xn.secondary:xn.primary,Ya=J===`files`?Ka:rn.kind===J?rn.info:null,Xa=J===`files`?qa>1?l(t,qa,`k_1_item_selected`,`count_items_selected`):void 0:rn.kind===J?rn.note:void 0,Za=(0,K.useMemo)(()=>J===`files`&&q.listing?Fx(t,q.listing):Hn,[J,q.listing,t,Hn]),Qa=J===`files`?q.listing?.git??null:null,$a=(0,K.useRef)(null),eo=e=>{e.preventDefault();let t=$a.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ie(r),Ki(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},to=(e,t,n)=>{t&&ln({x:e.clientX,y:e.clientY,directory:t,refresh:n})},no=(0,K.useCallback)((e,t)=>{Sn(n=>n[e]===t?n:{...n,[e]:t})},[]),ro=(0,K.useCallback)(e=>no(`primary`,e),[no]),io=(0,K.useCallback)(e=>no(`secondary`,e),[no]);(0,K.useEffect)(()=>{J!==`files`&&Sn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[J]);let ao=(e,t)=>{xn[e]!==0&&wn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},oo=async(e,t=!1)=>{let n=cn;if(ln(null),!n)return;let r=e===null?await xt(n.directory,t):await Tt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;yi(),En(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},co=(0,K.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===kx(Z.current));t&&t.index>0&&ia(t.id,t.history[t.index-1],t.index-1)},[ia]),lo=(0,K.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===kx(Z.current));t&&t.index<t.history.length-1&&ia(t.id,t.history[t.index+1],t.index+1)},[ia]),uo=(0,K.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===kx(Z.current));t&&Dx(t)===`files`&&t.listing?.parent&&za(t.listing.parent)},[za]),fo=(0,K.useRef)(null),po=(0,K.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&$(e.id,e.listing.path,!0)},[$]),mo=(0,K.useCallback)(e=>{e.length!==0&&(Sr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),kr())},[kr]),ho=(0,K.useCallback)(async e=>{let t=await wt(e);t.length!==0&&mo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[mo]),go=(0,K.useCallback)(e=>{let t=new Set(e);Sr(e=>e.filter(e=>!t.has(e.path)))},[]),_o=(0,K.useCallback)(async e=>{let t=ki.current;if(!t)return;let n=await wt(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>f(e.path))),i=n.filter(e=>!r.has(f(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Ot(a),await R(a),Bt(e=>e+1)},[]),vo=(0,K.useCallback)(async e=>{let t=ki.current;if(!t)return;let n=new Set(e.map(f)),r=(t.favorites??[]).filter(e=>!n.has(f(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Ot(i),await R(i),Bt(e=>e+1)},[]),yo=(0,K.useCallback)(()=>Sr([]),[]),bo=(0,K.useRef)(-1),xo=(0,K.useCallback)(e=>{Xn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Qn(e.move),e.entries.length>0&&kr()},[kr]),So=(0,K.useCallback)(async()=>{if(j.available)try{let e=await At();bo.current=e.sequence,xo(e)}catch{}},[xo]),Co=(0,K.useCallback)(async e=>{e.length!==0&&await kt(e,!1)&&await So()},[So]),wo=(0,K.useRef)(yr);wo.current=yr;let To=(0,K.useRef)(_r);To.current=_r;let Eo=(0,K.useRef)(!1);(0,K.useEffect)(()=>{let e=B?.trayAutoShow??L().trayAutoShow,t=t=>{e&&Wc(t)&&(To.current||(Eo.current=!0),kr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Eo.current&&window.setTimeout(()=>{Eo.current&&wo.current.length===0&&vr(!1),Eo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[kr,B?.trayAutoShow]),(0,K.useEffect)(()=>{let e=()=>Dr(e=>Ax(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Do=(0,K.useCallback)(async()=>{let e=wo.current;if(e.length>0){let t=await wt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Sr(e=>e.filter(e=>n.has(e.path)))}await So()},[So]),Oo=(0,K.useCallback)(()=>{Do(),qt(e=>e+1),po()},[Do,po]),ko=(0,K.useCallback)(e=>{let t=Ax(e);Dr(t),Ji(`yafm.tray.position`,t)},[]),Ao=(0,K.useCallback)(()=>{Eo.current=!1,_r?vr(!1):kr()},[kr,_r]),jo=(0,K.useCallback)(async(e,n,r)=>{let i=await it(e,n,r);i.cancelled||(i.ok?(r&&go(e),qt(e=>e+1),po(),So()):Ve(i.error??t(`the_files_could_not_be_transferred`)))},[po,So,go]);(0,K.useEffect)(()=>{if(!j.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Rr(),t=n&&e.some(e=>{let t=Gn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Gn.current=e,kn(e),t&&W(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),j.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Mo=(0,K.useCallback)(()=>{zr().then(()=>Rr().then(e=>{Gn.current=e,kn(e)},()=>void 0))},[]),No=(0,K.useCallback)(e=>{Br(e)},[]);(0,K.useEffect)(()=>{if(!j.available)return;let e=()=>{Ur().then(Mn,()=>void 0)};return e(),Or(`fs.busy.changed`,t=>{t?.entries?Mn(Wr(t.entries)):e()})},[]),(0,K.useEffect)(()=>{if(!j.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await At();if(!e||t.sequence===bo.current)return;bo.current=t.sequence,xo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[xo]);let Po=(0,K.useCallback)(async e=>{let t=e?await ut():await gt();t.ok?(qt(e=>e+1),po()):t.error&&!t.error.startsWith(`Nothing to`)&&Ve(t.error)},[po]),Fo=(0,K.useRef)(qr);(0,K.useEffect)(()=>{Fo.current!==qr&&(Fo.current=qr,po())},[qr,po]);let Io=(0,K.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||Dx(r)!==`files`)return;let i=Ox(r),a=ki.current?.defaultView??Ye(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Ye().iconSize,gridSize:r.view?.gridSize||a.gridSize||Ye().gridSize,sort:r.view?.sort??Ye().sort,sortDescending:r.view?.sortDescending??Ye().sortDescending,...t};Q(e,()=>({view:o})),fo.current!==null&&window.clearTimeout(fo.current),fo.current=window.setTimeout(()=>{fo.current=null,_e(i,o)},250)},[Q]),Lo=(0,K.useCallback)(e=>{Io(kx(Z.current),e)},[Io]),zo=(0,K.useCallback)(e=>{let t=ki.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ye(),columns:e}};Ot(n),R(n)},[]),Bo=(0,K.useCallback)(e=>{let t=ki.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ye(),showImages:e}};Ot(n),R(n)},[]),Vo=(0,K.useCallback)(e=>{let t=ki.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Ye(),imageStripHeight:e}};Ot(n),R(n)},[]),Ho=(0,K.useCallback)(e=>{let t=ki.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Ye(),gridSize:e.gridSize}};Ot(n),R(n)},[]),Uo=(0,K.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||Dx(i)!==`files`||!i.listing)return;let a=Ox(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Q(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),ye(a,t,n,r)},[Q]),Wo=(0,K.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=jx(n,ki.current?.defaultView??Ye());Io(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),$(e,Ox(n),!0)},[Io,$]),Go=(0,K.useCallback)((e,t,n=!1,r)=>{a(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),Ko=(0,K.useCallback)(()=>{Qe().then(se,()=>se([]))},[]),qo=(0,K.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(ap).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let i=t.map((e,t)=>t).filter(e=>r[e]),o=i.map(e=>({...Mx(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(i.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}a(o),y(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(Dx(f)===`files`?$(f.id,Ox(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&Dx(e)===`files`&&$(e.id,Ox(e),!0)}),!0},[$]),Jo=(0,K.useCallback)(e=>{let t=ji.current;if(ji.current=[],t.length===0)return;let n=t.filter(e=>!_x.has(e));for(let e of t)n.includes(e)||vx(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){ra(r[0].id,n[0]),vx(n[0]);for(let e of n.slice(1))aa(e,!0,!1),vx(e);return}let i=n.map(e=>{let t=aa(e,!0,!1);return vx(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[aa,ra]),Yo=(0,K.useCallback)(()=>{xe().then(e=>{Ot(e),St(e.recentLimit);let t=Qr(e.shortcuts);Lt(t),ti($r(t,`openInNewTab`)),Bt(e=>e+1),Ai.current||(Ai.current=!0,Jo(qo(e)))},()=>{St(10),Ai.current=!0,Jo(!1)})},[Jo,qo]),Xo=(0,K.useCallback)(()=>{we().then(yt,()=>yt([]))},[]),Zo=(0,K.useCallback)(()=>{Ae().then(de,()=>de([]))},[]),Qo=n.filter(e=>!e.hidden),$o=Qo.map(Ex),es=Math.max(Qo.findIndex(e=>e.id===o),0),ts=Qo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ns=v.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Qo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),rs=JSON.stringify([$o,es,ts,ns,b]);(0,K.useEffect)(()=>{if(!B)return;let e=(B.pinnedTabs?.length??0)>0||(B.tabGroups?.length??0)>0||(B.savedTabGroups?.length??0)>0;if(!B.restoreTabs&&!e&&ts.length===0&&ns.length===0&&b.length===0)return;let t=setTimeout(()=>void be($o,es,ts,ns,b),700);return()=>clearTimeout(t)},[rs,B?.restoreTabs]),(0,K.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&Dx(n)===`files`&&$(n.id,Ox(n),!0),Ko(),Yo(),Zo(),ue().then(he,()=>he(null))},[$,Ko,Yo,Zo]),(0,K.useEffect)(()=>{if(ae().then(Ce,()=>Ce(null)),j.available)return Or(`update.checked`,()=>{ae().then(Ce,()=>Ce(null))})},[]),(0,K.useEffect)(()=>{if(!j.available)return;let e=Or(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Or(`share.pair.code`,e=>{e.code&&Ve(t(`pairing_code_code`,{code:e.code}))}),r=Or(`share.pair.result`,e=>{e.ok===!1&&Ve(e.error??t(`pairing_failed`))});return()=>{e(),n(),r()}},[t]),(0,K.useEffect)(()=>{let e=setInterval(Zo,3e4);return()=>clearInterval(e)},[Zo]),(0,K.useEffect)(()=>{J===`home`&&(Xo(),Zo())},[J,q.id,Xo,Zo]),(0,K.useEffect)(()=>{if(j.available)return Or(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;me(t).then(e=>{Object.keys(e).length!==0&&(Lx(Ii.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,K.useEffect)(()=>{if(!j.available)return;let e=j.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>j.send({type:`app.ready`}),200)});return j.send({type:`app.ready`}),e},[]),(0,K.useEffect)(()=>{if(j.available)return Or(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&_x.has(t)?vx(t):r&&!Ai.current?ji.current.includes(t)||ji.current.push(t):(r&&n.length===1&&n[0].fresh?ra(n[0].id,t):ip(t)?ra(kx(Z.current),t):aa(t,!0,!1),r&&vx(t))})},[ra,aa]),(0,K.useEffect)(()=>{if(j.available)return Or(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Je(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(Ix(Pi.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(Ix(Fi.current,t,n),a(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,K.useEffect)(()=>{let e=e=>{if(si(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),co();return}if(e.key===`BrowserForward`){e.preventDefault(),lo();return}if(e.key===`Escape`&&Le.open){e.preventDefault(),yi();return}let t=ri(e);if(Y(V,`closeTab`,t)&&(e.preventDefault(),fa(kx(Z.current))),Y(V,`newTab`,t)&&(e.preventDefault(),aa()),Y(V,`reopenTab`,t)&&(e.preventDefault(),pa()),Y(V,`goBack`,t)&&(e.preventDefault(),co()),Y(V,`goForward`,t)&&(e.preventDefault(),lo()),Y(V,`goUp`,t)&&(e.preventDefault(),uo()),Y(V,`find`,t)&&(e.preventDefault(),J===`files`?bi():xi()),Y(V,`location`,t)&&(e.preventDefault(),Vt(e=>e+1)),Y(V,`home`,t)){e.preventDefault();let t=oe.find(e=>e.kind===`home`)?.path;t&&za(t)}Y(V,`iconsView`,t)&&(e.preventDefault(),J===`files`&&Lo({mode:`grid`})),Y(V,`detailsView`,t)&&(e.preventDefault(),J===`files`&&Lo({mode:`list`})),Y(V,`nextTab`,t)&&(e.preventDefault(),Ba(1)),Y(V,`previousTab`,t)&&(e.preventDefault(),Ba(-1)),Y(V,`hidden`,t)&&(e.preventDefault(),tt().then(()=>{qt(e=>e+1),po()})),Y(V,`undo`,t)&&(e.preventDefault(),Po(!0)),Y(V,`redo`,t)&&(e.preventDefault(),Po(!1)),Y(V,`statusCenter`,t)&&(e.preventDefault(),In(null),W(e=>!e)),Y(V,`historyPanel`,t)&&(e.preventDefault(),W(!1),In(e=>e===`history`?null:`history`)),Y(V,`sharePanel`,t)&&(e.preventDefault(),W(!1),In(e=>e===`share`?null:`share`)),Y(V,`closedTabsPanel`,t)&&(e.preventDefault(),W(!1),In(e=>e===`closedTabs`?null:`closedTabs`)),Y(V,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(W(!1),In(e=>e===`view`?null:`view`))),Y(V,`fileTray`,t)&&(e.preventDefault(),Ao()),Y(V,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&Yt(e=>!e)),Y(V,`overview`,t)&&(e.preventDefault(),In(null),W(!1),la(`home`)),Y(V,`recycleBin`,t)&&(e.preventDefault(),In(null),W(!1),la(`recycle`)),Y(V,`gallery`,t)&&(e.preventDefault(),In(null),W(!1),la(`gallery`)),Y(V,`settings`,t)&&(e.preventDefault(),In(null),W(!1),la(`settings`)),Y(V,`sidebar`,t)&&(e.preventDefault(),ua()),Y(V,`splitView`,t)?(e.preventDefault(),Va()):Object.keys(V).some(e=>e!==`openInNewTab`&&Y(V,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Di(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,J,Le.open,fa,pa,aa,co,lo,uo,bi,xi,yi,Di,Lo,Ba,za,oe,po,Po,Va,la,ua,Ao]),(0,K.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),co()):(e.button===4||e.button===9)&&(e.preventDefault(),lo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[co,lo]),(0,K.useEffect)(()=>{if(j.available)return Or(`app.navigation`,e=>{switch(e?.direction){case`back`:co();break;case`forward`:lo()}})},[co,lo]);let is=(0,K.useMemo)(()=>{let e=new Set;for(let t of n){if(Dx(t)!==`files`)continue;let n=Ox(t);if(n&&!s(n)){if(k(n)){let t=r(D(n));t&&e.add(t)}else e.add(n)}}return[...e]},[n]),as=is.join(`\0`);(0,K.useEffect)(()=>{if(!j.available)return;let e=()=>j.send({type:`fs.watch`,payload:{paths:is,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[as,o]);let os=Dx(Lr)===`files`?Ox(Lr):``;(0,K.useEffect)(()=>{j.available&&j.send({type:`fs.focus`,payload:{path:os||null}})},[os]);let ss=(0,K.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Dx(n)!==`files`||n.loading)return;let r=Ox(n);r&&$(n.id,r,!0)},[$]),cs=(0,K.useRef)(new Map),ls=(0,K.useRef)(o);(0,K.useEffect)(()=>{if(ls.current===o)return;ls.current=o;let e=Date.now();e-(cs.current.get(o)??0)<1e3||(cs.current.set(o,e),ss())},[o,ss]),(0,K.useEffect)(()=>{if(!j.available)return;let e=()=>{document.visibilityState===`visible`&&ss()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[ss]),(0,K.useEffect)(()=>{if(!j.available)return;let e=e=>{let{tabs:t,activeId:n}=Z.current;for(let r of t){if(Dx(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Ox(r);t&&s(t)&&$(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[$]);let us=(0,K.useCallback)((t,n)=>{let r=!0;for(let i of Z.current.tabs){let a=i.listing;if(Dx(i)!==`files`||!a||!e(a.path,t))continue;if(!n.every(t=>a.entries.some(n=>e(n.fullPath,t.path)))){r=!1;continue}let o=jx(i,Gr);Q(i.id,t=>{let r=t.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let t of n){let n=a.findIndex(n=>e(n.fullPath,t.path));if(n<0)continue;let c=a[n],l=t.isDirectory?c.size:t.size;if(l===c.size&&c.modified===t.modified&&c.created===t.created&&c.isHidden===t.isHidden&&c.isSystem===t.isSystem)continue;let u={...c,size:l,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem};a.splice(n,1),o.sort===`name`?a.splice(n,0,u):(a.splice(br(a,u,o),0,u),(r.total??0)>a.length&&Hi.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Q,Gr]);(0,K.useEffect)(()=>{if(j.available)return Or(`fs.changed`,t=>{if(typeof t?.path!=`string`)return;let n=t.path;if(t.entries&&t.entries.length>0&&us(n,t.entries))return;let r=Z.current.tabs.filter(t=>Dx(t)===`files`&&e(Ox(t),n)),i=Z.current.tabs.filter(t=>{let r=Ox(t);return Dx(t)===`files`&&r.length>0&&k(r)&&e(D(r),n)});if(r.length!==0||i.length!==0){ke(n);for(let t of i){let r=Z.current.tabs.find(e=>e.id===t.id),i=r?Ox(r):``;r&&Dx(r)===`files`&&!r.loading&&k(i)&&e(D(i),n)&&$(t.id,i,!0)}r.length!==0&&Ze(n,!0,qr,0,void 0,void 0,!0).then(t=>{let n=e=>Ri({...t,folderSizes:{...e?.folderSizes??{},...t.folderSizes},counts:{...e?.counts??{},...t.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=Z.current.tabs.find(e=>e.id===r);o&&Dx(o)===`files`&&e(Ox(o),t.path)&&(o.loading?a>1&&i(r,a-1):Q(r,()=>({listing:n(o.listing??void 0)})))},300)};for(let a of r){let r=Z.current.tabs.find(e=>e.id===a.id);r&&Dx(r)===`files`&&e(Ox(r),t.path)&&(r.loading?i(a.id,10):Q(a.id,()=>({listing:n(r.listing??void 0)})))}},()=>void 0)}})},[qr,$,Q,us,Ri]);let ds=q.index>0,fs=q.index<q.history.length-1,ps=(t,n)=>{let r=jx(t,Gr),i=t.listing?.path??t.history[t.index]??``,a=k(i),o=a&&ee(i);return(0,X.jsx)(lu,{platform:pe?.platform,busyPaths:jn,confirmDelete:B?.confirmDelete??L().confirmDelete,cutPaths:gr,previewVideoAudio:B?.previewVideoAudio??L().previewVideoAudio,previewVideoAutoplay:B?.previewVideoAutoplay??L().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?en:nn,onActivate:()=>sn(n?`primary`:`secondary`),enableShortcuts:!Pr||(n?on===`primary`:on===`secondary`),error:t.error,find:t.id===Lr.id?{...Le,currentPath:fi<0?null:di[fi]}:void 0,selectMatchesToken:t.id===Lr.id?$e:0,imageStripHeight:ii,listing:t.listing,loading:t.loading,onImageStripHeight:Vo,readOnly:a&&!o||s(t.listing?.path??``),onOpen:(e,n)=>{n?aa(e):$(t.id,e)},onOpenFile:(e,n)=>{s(e)?El(e).catch(e=>void Ve(C(e))):d(e)?B?.archiveHandler??L().archiveHandler?n?aa(e):$(t.id,e):ge(e):k(e)?(async()=>{let t=await Re(e,_t.current,Px(e));if(!t.path&&ze(t.error)){let n=D(e),r=We(n);r&&Ne(n);let i=await Ge(n,!!r);i&&(Fe(n,i),t=await Re(e,_t.current,i))}t.path?ge(t.path):t.error&&Ve(t.error)})():ge(e)},onRefresh:()=>{let e=t.listing?.path;e&&oa(e)},onLoadMore:()=>void Wi(t.id),onLoadRest:()=>void Zi(t.id),onEnsureComplete:()=>void Qi(t.id),onRename:sa,onSelectionCountChange:n?ro:io,onSetTags:(e,n,r)=>Uo(t.id,e,n,r),selectionMenuRequest:n?Cn.primary:Cn.secondary,onSort:e=>Wo(t.id,e),onPaste:Oo,onClipboardChanged:()=>void So(),onTransfer:jo,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void Cs(e),onAddToStartMenu:(e,t,n)=>void Ss(e,t,n),openOnSingleClick:B?.openOnSingleClick??L().openOnSingleClick,pendingRename:Tn&&n===(on===`primary`)&&e(Tn.directory,t.listing?.path??``)?Tn.path:null,pendingRenameToken:Tn?.token??0,refreshToken:Ut,shortcuts:V,showCheckboxes:B?.showCheckboxes??L().showCheckboxes,showImages:ei,view:r})},ms=Le.open&&(0,X.jsx)(xg,{current:fi,focusToken:qe,matchCase:Le.matchCase,mode:Le.mode,onClose:yi,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Oi(1),onPrevious:()=>Oi(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),query:Le.query,regex:Le.regex,total:di.length,onSelectMatches:di.length>0?()=>nt(e=>e+1):void 0}),hs=J===`files`&&k(jr),gs=hs&&ee(jr),_s=hs&&q.listing?.archiveEncrypted===!0,vs=async(e,t,n=!1)=>{let r=D(e),i=await Ue(r,t,_t.current,Px(r),n);if(!i.ok&&ze(i.error)){let e=We(r);e&&Ne(r);let a=await Ge(r,!!e);a&&(Fe(r,a),i=await Ue(r,t,_t.current,a,n))}return i.cancelled||i.ok?null:i.error??``},ys=async(t,n)=>{let i=r(t);if(!i)return null;let a=n===`named`;if(n===`auto`){let n=e(t,jr)?q.listing?.entries??[]:(await Ze(t,!1,!1,_t.current,Px(t))).entries;a=!(n.length===1&&n[0].isDirectory)}let o=i.includes(`\\`)?`\\`:`/`;return a?`${i.replace(/[\\/]+$/,``)}${o}${Nx(t)}`:i},bs=async(n,i)=>{let a=i.endsWith(`-delete`),o=a?i.slice(0,-7):i,s=n.map(D),c=[];if(o===`choose`){let e=r(s[0]),t=e?await Xi(e):null;if(!t)return;for(let e of s)c.push({archive:e,target:t})}else for(let e of s){let t=await ys(e,o);t&&c.push({archive:e,target:t})}let l=[];for(let{archive:e,target:t}of c){let n=await vs(e,t,a);n!==null&&l.push(n.length>0&&c.length>1?`${_(e)}: ${n}`:n)}Ke();for(let e of new Set([...c.map(e=>e.target),jr]))oa(e);if(l.length>0){Ve(`${t(`could_not_extract_the_archive`)}\n${l.join(`
`)}`);return}let u=a&&k(jr)?c.find(t=>e(D(jr),t.archive)):void 0;if(u){let e=r(u.archive)??jr;Q(q.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),$(q.id,e,!0)}},xs=async(e,t)=>{await bs([e],t)},Ss=async(e,n,r)=>{let i=await jt(e,n,r);i.ok?r&&!i.pinned&&Ve(i.error??t(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ve(i.error??t(`could_not_add_the_shortcut`))},Cs=async e=>{await Pe(e)?(x(e),$(q.id,e)):Ve(t(`this_file_could_not_be_opened_as_an_archive`))},ws=async e=>{hs&&await xs(jr,e)},Ts=async()=>{hs&&await xs(jr,`choose`)},Es=e=>{let t=Number(e);ht(t),_t.current=t,hs&&$(q.id,jr,!0)},Ds=J===`home`&&!!B?.overviewBanner,Os=(0,X.jsxs)(Gx,{children:[(0,X.jsx)(qx,{"data-shortcut":ai(V.goBack),disabled:!ds,onClick:e=>{q.index>0&&ni(e)?aa(q.history[q.index-1]):co()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:t(`back`),type:`button`,children:(0,X.jsx)(vn,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goForward),disabled:!fs,onClick:e=>{q.index<q.history.length-1&&ni(e)?aa(q.history[q.index+1]):lo()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,X.jsx)(Wt,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goUp),disabled:J!==`files`||!Mr,onClick:e=>{Mr&&(ni(e)?aa(Mr):za(Mr))},title:t(`up_one_level`),type:`button`,children:(0,X.jsx)(Ht,{})}),(0,X.jsx)(Og,{focusToken:H,icon:oi,label:J===`files`?void 0:t($f[J]),onContextMenu:J===`files`?(e,t,n)=>_n({x:t,y:n,path:e}):void 0,onNavigate:za,path:J===`files`?jr:Ar}),J===`files`&&(!hs||gs)&&(0,X.jsx)(qx,{onClick:e=>to(e,jr,()=>void $(q.id,jr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(un,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.find),onClick:()=>J===`files`?bi():xi(),title:t(`search`),type:`button`,children:(0,X.jsx)(Un,{})}),J===`files`&&xn.primary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ix,{}),(0,X.jsx)(qx,{onClick:e=>ao(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,X.jsx)(Ln,{})})]}),(0,X.jsx)(`span`,{ref:Vn,style:{display:`contents`}}),hs&&(0,X.jsxs)(Jx,{children:[(0,X.jsx)(ix,{}),_s&&(0,X.jsxs)(Yx,{title:t(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(zn,{size:12}),t(`encrypted`)]}),(0,X.jsx)(qx,{onClick:()=>void Ts(),onContextMenu:e=>{e.preventDefault(),pn({x:e.clientX,y:e.clientY})},title:t(`extract_archive`),type:`button`,children:(0,X.jsx)(ur,{})}),(0,X.jsx)(Ja,{icon:(0,X.jsx)(On,{size:15}),onChange:Es,options:Tx.map(e=>({...e,label:t(e.label)})),tooltip:`${t(`archive_encoding`)}: ${t(Tx.find(e=>e.value===String(mt))?.label??`auto`)}`,value:String(mt)})]})]}),ks=rt.open?{...rt,index:lt}:null,As=e=>{let n=ip(e);return n?t($f[n]):i(e,Xr)??Ei(Zr,e,sp(e)||t(`files`))},js=(0,K.useMemo)(()=>({columns:$n,gridSize:ar,iconSize:sr,mode:rr,sort:`name`,sortDescending:!1}),[$n,ar,sr,rr]),Ms=(0,K.useMemo)(()=>({...Kr,columns:[],mode:`grid`}),[Kr]),Ns=(0,K.useMemo)(()=>J===`recycle`?{columnList:Db,columns:$n,global:!1,onChange:mr,onColumns:fr,onShowImages:pr,resetSizes:{iconSize:18},resetWidths:!1,showImages:tr,view:js}:J===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:Ho,view:Ms}:{onChange:Lo,onColumns:zo,onShowImages:Bo,showImages:ei,view:Kr},[J,$n,tr,js,fr,pr,mr,Ms,Ho,Kr,Lo,zo,ei,Bo]);return(0,X.jsx)(Ci,{value:Zr,children:(0,X.jsxs)(zx,{$rounded:Oe,children:[(0,X.jsx)(Lp,{settings:B,theme:Mt}),(0,X.jsx)(Uy,{activeId:q.id,closedTabs:qn,groups:v.map(e=>({...e,count:Qo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:fa,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>aa(),onReorder:Go,onReorderGroup:ja,onReorderGroupToEnd:Na,onReorderToEnd:Ma,savedGroups:b.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Oa,onOpenHistory:e=>la(`history`,e),onRestoreClosed:ma,onTabContextMenu:Ia,onTabSelect:ga,onToggleGroup:Sa,onTransferToTab:jo,onSelect:c,viewMenu:Ns,tasks:Dn,onClearTasks:Mo,onCancelTask:No,activityOpen:Nn,onActivityOpenChange:W,panel:Fn,onPanelChange:In,trayCount:yr.length+Yn.length,trayVisible:_r,onToggleTray:Ao,split:Pr,canSplit:J===`files`,onToggleSplit:Va,details:Jt,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>Yt(e=>!e),currentFolder:J===`files`&&!s(jr)?jr:``,shortcuts:V,tabs:n.filter(e=>!e.hidden).map(e=>{let r=Dx(e),a=Ox(e),o=e.splitWith?n.find(t=>t.id===e.splitWith):void 0,s=o?Ox(o):``;return{id:e.id,kind:r,path:o?`${a}  |  ${s}`:a,place:r===`files`?Ti(Zr,a):void 0,archive:r===`files`&&k(a),split:!!o,pinned:e.pinned,groupId:e.group,title:r===`files`?i(a,Xr)??Ei(Zr,a,_(a)||t(`files`)):t($f[r]),partner:o?{title:i(s,Xr)??Ei(Zr,s,_(s)||t(`files`)),place:Ti(Zr,s)}:void 0}})}),(0,X.jsxs)(Bx,{children:[(0,X.jsx)(Ug,{activeKind:J,asideRef:Rn,currentPath:J===`files`?Ar:``,drives:le,historyVersion:Pt,onNavigate:za,onOpenView:la,homePath:oe.find(e=>e.kind===`home`)?.path??``,places:oe,recent:vt,recentLimit:bt,version:Rt}),(0,X.jsxs)(Ux,{ref:pi,children:[(0,X.jsxs)(tS,{children:[(0,X.jsxs)(nS,{children:[J!==`files`&&(Ds?(0,X.jsx)(Kx,{children:Os}):Os),(0,X.jsx)(Wx,{children:(0,X.jsxs)(K.Suspense,{fallback:null,children:[J!==`files`&&rt.open&&(0,X.jsx)(xg,{current:lt,focusToken:ot,matchCase:rt.matchCase,mode:rt.mode,onClose:Si,onMatchCase:()=>at(e=>({...e,matchCase:!e.matchCase})),onMode:()=>at(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wi(1),onPrevious:()=>wi(-1),onQuery:e=>at(t=>({...t,query:e})),onRegex:()=>at(e=>({...e,regex:!e.regex})),placeholder:t(`search`),query:rt.query,regex:rt.regex,total:ft,onSelectMatches:J===`gallery`||J===`recycle`?()=>nt(e=>e+1):void 0}),J===`files`?Pr&&Nr?(0,X.jsxs)(Zx,{ref:$a,children:[(0,X.jsxs)(Qx,{style:{flex:N},children:[(0,X.jsxs)(Xx,{$active:on===`primary`,onPointerDown:()=>sn(`primary`),children:[(0,X.jsx)(qx,{"data-shortcut":ai(V.goBack),disabled:!ds,onClick:e=>{let t=q.index-1;t<0||(ni(e)?aa(q.history[t]):ia(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:t(`back`),type:`button`,children:(0,X.jsx)(vn,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goForward),disabled:!fs,onClick:e=>{let t=q.index+1;t>=q.history.length||(ni(e)?aa(q.history[t]):ia(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,X.jsx)(Wt,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goUp),disabled:!Mr,onClick:e=>{Mr&&(ni(e)?aa(Mr):$(q.id,Mr))},title:t(`up_one_level`),type:`button`,children:(0,X.jsx)(Ht,{})}),(0,X.jsx)(Og,{focusToken:on===`primary`?H:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void $(q.id,e),path:jr}),(0,X.jsx)(qx,{onClick:e=>to(e,jr,()=>void $(q.id,jr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(un,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.find),onClick:bi,title:t(`search`),type:`button`,children:(0,X.jsx)(Un,{})}),xn.primary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ix,{}),(0,X.jsx)(qx,{onClick:e=>ao(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,X.jsx)(Ln,{})})]})]}),ps(q,!0),on===`primary`&&ms]}),(0,X.jsx)($x,{onDoubleClick:()=>ie(.5),onPointerDown:eo,title:t(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(Qx,{$enter:!0,style:{flex:1-N},children:[(0,X.jsxs)(Xx,{$active:on===`secondary`,onPointerDown:()=>sn(`secondary`),children:[(0,X.jsx)(qx,{"data-shortcut":ai(V.goBack),disabled:Nr.index<=0,onClick:e=>{let t=Nr.index-1;t<0||(ni(e)?aa(Nr.history[t]):ia(Nr.id,Nr.history[t],t))},onContextMenu:e=>{Nr.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:Nr,direction:`back`}))},title:t(`back`),type:`button`,children:(0,X.jsx)(vn,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goForward),disabled:Nr.index>=Nr.history.length-1,onClick:e=>{let t=Nr.index+1;t>=Nr.history.length||(ni(e)?aa(Nr.history[t]):ia(Nr.id,Nr.history[t],t))},onContextMenu:e=>{Nr.index>=Nr.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:Nr,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,X.jsx)(Wt,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.goUp),disabled:!Ir,onClick:e=>{Ir&&(ni(e)?aa(Ir):$(Nr.id,Ir))},title:t(`up_one_level`),type:`button`,children:(0,X.jsx)(Ht,{})}),(0,X.jsx)(Og,{focusToken:on===`secondary`?H:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void $(Nr.id,e),path:Fr}),(0,X.jsx)(qx,{onClick:e=>to(e,Fr,()=>void $(Nr.id,Fr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(un,{})}),(0,X.jsx)(qx,{"data-shortcut":ai(V.find),onClick:bi,title:t(`search`),type:`button`,children:(0,X.jsx)(Un,{})}),xn.secondary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ix,{}),(0,X.jsx)(qx,{onClick:e=>ao(`secondary`,e),title:t(`selection_menu`),type:`button`,children:(0,X.jsx)(Ln,{})})]})]}),ps(Nr,!1),on===`secondary`&&ms]})]}):(0,X.jsxs)(X.Fragment,{children:[Os,(0,X.jsxs)(eS,{children:[ps(q,!0),ms]})]}):J===`home`?(0,X.jsx)(dx,{platform:pe?.platform,drives:le,find:ks,historyVersion:Pt,onSearchMatches:pt,homePath:oe.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Zo,onHistoryChanged:()=>Ft(e=>e+1),onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void Cs(e),onAddToStartMenu:(e,t,n)=>void Ss(e,t,n),settingsVersion:Rt,theme:Mt,onOpen:za,onLayoutChanged:Yo,onPlacesChanged:se,onRecentCleared:Xo,places:oe,recent:vt,recentLimit:bt,visibilityVersion:Ut}):J===`settings`?(0,X.jsx)(fx,{appInfo:pe,find:ks,focusSection:Te,onSearchMatches:pt,onSettingsChanged:Yo}):J===`gallery`?(0,X.jsx)(px,{platform:pe?.platform,toolbarSlot:Bn,onStatusChange:Wn,confirmDelete:B?.confirmDelete??L().confirmDelete,find:ks,onSearchMatches:pt,openOnSingleClick:B?.openOnSingleClick??L().openOnSingleClick,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void Cs(e),onAddToStartMenu:(e,t,n)=>void Ss(e,t,n),shortcuts:V,showCheckboxes:B?.showCheckboxes??L().showCheckboxes,selectMatchesToken:$e,onPreviewChange:Wa,view:Kr}):J===`history`?(0,X.jsx)(hx,{onOpen:(e,t)=>t?aa(e):za(e),onStatusChange:Wn,toolbarSlot:Bn}):(0,X.jsx)(mx,{find:ks,toolbarSlot:Bn,columns:$n,gridSize:ar,iconSize:sr,imageStripHeight:ii,mode:rr,onImageStripHeight:Vo,onStatusChange:Wn,onOpenLocation:za,onShowDetails:()=>Yt(!0),platform:pe?.platform,selectMatchesToken:$e,showPreview:tr,onPreviewChange:Ga})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,X.jsx)(Ro,{emptyNote:t(`nothing_selected`),info:Ya,onWidth:Ha,open:Jt,selectionNote:Xa,videoAudio:B?.previewVideoAudio??L().previewVideoAudio,videoAutoplay:B?.previewVideoAutoplay??L().previewVideoAutoplay,width:Xt})]}),(0,X.jsxs)(sS,{children:[(0,X.jsx)(`span`,{children:Za}),pe?(0,X.jsxs)(rS,{children:[(0,X.jsx)(wf,{}),Qa&&(0,X.jsx)(Id,{git:Qa}),(0,X.jsxs)(`span`,{children:[`v`,pe.version,` · `,pe.platform]}),pe.debug&&(0,X.jsx)(oS,{children:`debug`}),ve?.available&&(0,X.jsxs)(iS,{onClick:e=>{Ee(`updates`),la(`settings`,ni(e))},title:t(`version_version_is_available`,{version:ve.latest}),type:`button`,children:[(0,X.jsx)(aS,{}),t(`update_available`)]})]}):(0,X.jsxs)(rS,{children:[Qa&&(0,X.jsx)(Id,{git:Qa}),(0,X.jsx)(`span`,{children:t(`browser_preview`)})]})]})]})]}),(0,X.jsx)(Xc,{clipboardItems:Yn,clipboardMove:Zn,currentDirectory:J===`files`?Ar:``,items:yr,onAdd:e=>void ho(e),onClear:yo,onClose:()=>vr(!1),onCopyToClipboard:e=>void Co(e),onPosition:ko,onRemove:go,onTransfer:jo,position:Er,visible:_r}),cn&&(0,X.jsx)(Ra,{creationOnly:!0,directory:cn.directory,menu:{x:cn.x,y:cn.y,paths:[],background:!0},onClose:()=>ln(null),onCreateFile:e=>void oo(e),onCreateFolder:e=>void oo(null,e),shortcuts:V}),gn&&(0,X.jsx)(Ra,{allowCompression:!0,directory:r(gn.path)??gn.path,menu:{x:gn.x,y:gn.y,paths:[gn.path]},onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Nt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void Cs(e),onAddToStartMenu:(e,t,n)=>void Ss(e,t,n),onArchiveCreated:e=>{e&&oa(r(gn.path)??gn.path)},onClose:()=>_n(null),onCompressTo:(e,t)=>bn({paths:e,name:t}),onCopy:(e,t)=>void kt(e,t),onDelete:e=>void Dt(e,!1).then(()=>oa(r(gn.path)??gn.path)),onOpen:(e,t)=>t?aa(e):void $(q.id,e),onOpenFile:e=>void ge(e),onPaste:e=>void It(e).then(t=>{t.ok&&oa(e)}),onRefresh:()=>oa(gn.path),shortcuts:V,target:{path:gn.path,isDirectory:!0}}),yn&&(0,X.jsx)(so,{initialDirectory:r(gn?.path??jr)??jr,initialName:yn.name,onCancel:()=>bn(null),onCompress:async e=>{let t=await Et(yn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ve(t.error),t.ok)}}),mn&&(0,X.jsx)(Da,{items:[{label:As(mn.tab.history[mn.tab.index]??``),icon:(0,X.jsx)(op,{location:mn.tab.history[mn.tab.index]??``}),tooltip:mn.tab.history[mn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...mn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>mn.direction===`back`?e<mn.tab.index:e>mn.tab.index).sort((e,t)=>mn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:As(e),icon:(0,X.jsx)(op,{location:e}),tooltip:e,onSelect:()=>{let n=mn.tab;hn(null),ia(n.id,e,t)}}))],onClose:()=>hn(null),x:mn.x,y:mn.y}),T&&`tab`in T&&(0,X.jsx)(Da,{items:Fa(T.tab),onClose:()=>O(null),x:T.x,y:T.y}),T&&`group`in T&&(0,X.jsx)(Da,{items:La(T.group),onClose:()=>O(null),x:T.x,y:T.y}),A&&(0,X.jsx)(nm,{colors:A.kind===`new-group`?bx.map((e,n)=>({value:e,label:t(xx[n])})):void 0,confirmLabel:t(`ok`),initial:A.kind===`rename-group`?A.value:t(`group`),initialColor:A.kind===`new-group`?bx[v.length%bx.length]:void 0,onCancel:()=>te(null),onConfirm:Pa,title:A.kind===`rename-group`?t(`rename_group`):t(`new_group`)}),fn&&(0,X.jsx)(Da,{items:[{label:t(`extract_here`),onSelect:()=>void ws(`here`)},{label:t(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void ws(`named`)},{label:t(`auto_extract_to_the_current_folder`),onSelect:()=>void ws(`auto`)},{label:t(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void ws(`here-delete`)},{label:t(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void ws(`named-delete`)},{label:t(`auto_extract_and_delete_archive`),onSelect:()=>void ws(`auto-delete`)}],onClose:()=>pn(null),x:fn.x,y:fn.y}),Cr&&(0,X.jsx)(Hp,{action:Cr.prompt.action,delaySeconds:Cr.prompt.delaySeconds,hits:Cr.prompt.hits,onCancel:()=>{Cr.resolve(!1),wr(null)},onConfirm:()=>{Cr.resolve(!0),wr(null)},permanent:Cr.prompt.permanent},Cr.id),(0,X.jsx)(um,{}),(0,X.jsx)(hg,{}),(0,X.jsx)(mg,{}),je&&(0,X.jsx)(_m,{request:je}),Me&&(0,X.jsx)(zh,{conflicts:Me.conflicts,move:Me.move,defaultAction:B?.conflictDefaultAction??L().conflictDefaultAction,remember:B?.conflictRememberChoice??L().conflictRememberChoice,onResolve:e=>{Me.resolve(e),Ie(null)}}),ne&&(0,X.jsx)(Ub,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{Sl(ne.requestId,!0),re(null)},onReject:()=>{Sl(ne.requestId,!1),re(null)}}),(0,X.jsx)(vb,{}),(0,X.jsx)(P,{})]})})}var zx=A.div`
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
`,Bx=A.div`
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
`,Vx=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Hx=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Ux=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Wx=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${cr}
`,Gx=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Rn}
`,Kx=A.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,qx=rx,Jx=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Yx=A.span`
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
`,Xx=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Rn}
    transition: background 140ms ease;

    /* The pane that owns the keyboard is the one being operated on, so it reads as the solid bar and
       the idle pane stays the lighter, see-through one. The tint is the surface's own background at a
       much higher alpha: only the solidity changes, and no second colour enters the palette. It comes
       after the surface, so it wins without an extra selector. */
    ${({$active:e})=>e&&se`
        background: rgba(var(--bg-rgb), 0.86);
    `}
`,Zx=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Qx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?In:``}
`,$x=A.div`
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
        ${gn}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,eS=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,tS=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,nS=A.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,rS=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,iS=A.button`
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
`,aS=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,oS=A.span`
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
`,sS=A.footer`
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
`;async function cS(){return j.available?await j.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=le()?`dark`:`light`;var lS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,lS),window.addEventListener(`pagehide`,Wi);var uS=document.getElementById(`root`),dS=new URLSearchParams(window.location.search).get(`picker`),fS=dS===`folder`||dS===`file`||dS===`save`?(0,K.lazy)(()=>ux(()=>import(`./PickerWindow-Ds5aaGtE.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([12,1,2,3,4,5,7,9,0,6]))):null,pS=fS===null?Promise.resolve(null):cS().catch(()=>null);if(uS){let e=e=>{$(),(0,_r.createRoot)(uS).render((0,X.jsx)(K.StrictMode,{children:(0,X.jsx)(ie,{children:fS===null?(0,X.jsx)(Rx,{}):(0,X.jsx)(K.Suspense,{fallback:null,children:(0,X.jsx)(fS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:dS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:dS===`save`})})})}))};Promise.all([ve().catch(()=>null),pS]).then(([t,n])=>{t!==null&&(qr(t.shortcuts),S(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Vs as $,Qr as $t,Yl as A,Da as At,Ol as B,qi as Bt,op as C,ws as Ct,tu as D,Ha as Dt,lu as E,Ga as Et,ql as F,fa as Ft,kl as G,xi as Gt,xl as H,ki as Ht,Al as I,da as It,Cl as J,_i as Jt,Ml as K,ci as Kt,Dl as L,ta as Lt,Xl as M,Ea as Mt,Bl as N,_a as Nt,Ql as O,Va as Ot,Gl as P,wa as Pt,$s as Q,ii as Qt,Pl as R,Zi as Rt,hp as S,_s as St,ip as T,Wa as Tt,bl as U,Ti as Ut,jl as V,Ji as Vt,Nl as W,wi as Wt,Oc as X,ri as Xt,Vc as Y,ui as Yt,cc as Z,Jr as Zt,vp as _,vs as _t,Eb as a,q as an,fs as at,Sp as b,ys as bt,Ug as c,jr as cn,gs as ct,mg as d,Lr as dn,Ts as dt,Yr as en,ks as et,zh as f,J as fn,Os as ft,Ip as g,us as gt,Hp as h,ds as ht,Cb as i,Mr as in,Es as it,Jl as j,Ca as jt,Zl as k,Ra as kt,Og as l,Ar as ln,ps as lt,um as m,ls as mt,rx as n,Zr as nn,Is as nt,Sy as o,Nr as on,hs as ot,pm as p,Or as pn,cs as pt,Fl as q,li as qt,ix as r,ni as rn,zs as rt,by as s,Ir as sn,ms as st,ux as t,Xr as tn,Bs as tt,xg as u,Pr as un,Ds as ut,_p as v,xs as vt,cp as w,Ja as wt,Cp as x,Ss as xt,yp as y,bs as yt,yl as z,Xi as zt};