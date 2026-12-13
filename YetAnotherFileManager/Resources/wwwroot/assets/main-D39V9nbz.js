const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-zVjAo_wU.js","assets/dist-CYaT4qoF.js","assets/dialogs-DPM42Ktr.js","assets/theme-YO8pYj1b.js","assets/theme-CoPcATKn.css","assets/textSearch-SOGvYCAj.js","assets/dragResize-qYMCfTzt.js","assets/panel-B7GEJYAG.js","assets/operations-sCqKVpeJ.js","assets/SettingsView-plcaQMmL.js","assets/dialog-BAjBwiua.js","assets/GalleryView-DNElBZMh.js","assets/RecycleView-CnQbsvPG.js","assets/HistoryView-EBhSxnh3.js","assets/PickerWindow-DHEIAP3B.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,g as v,h as y,j as b,k as x,l as S,m as C,o as w,p as T,r as E,u as D,v as O,w as ee,x as k}from"./theme-YO8pYj1b.js";import{A,C as te,D as ne,E as j,P as re,S as M,_ as N,b as ie,g as P,i as ae,j as oe,k as se,m as ce,p as le,r as ue,u as de,v as fe,y as pe}from"./dist-CYaT4qoF.js";import{$ as me,A as F,C as he,E as I,K as ge,L as _e,N as ve,O as ye,P as be,R as xe,S as Se,T as Ce,U as we,W as L,Y as R,Z as Te,_ as Ee,at as De,c as z,ct as Oe,d as ke,dt as Ae,f as je,ft as Me,g as Ne,h as Pe,ht as Fe,i as Ie,it as Le,lt as Re,n as ze,ot as Be,p as Ve,pt as He,q as Ue,r as We,rt as Ge,st as B,t as Ke,tt as qe,ut as Je,v as Ye,x as Xe,y as Ze,z as Qe}from"./dialogs-DPM42Ktr.js";import{A as $e,C as et,D as tt,E as nt,F as rt,I as it,M as at,N as ot,O as st,P as ct,S as lt,T as ut,_ as dt,a as ft,b as pt,c as mt,d as ht,f as gt,g as _t,h as vt,i as yt,j as bt,k as xt,l as St,m as Ct,n as wt,o as Tt,p as Et,r as Dt,s as Ot,t as kt,u as V,v as At,w as jt,x as Mt,y as Nt}from"./operations-sCqKVpeJ.js";import{A as Pt,B as Ft,C as H,D as It,E as Lt,F as Rt,G as zt,H as Bt,J as Vt,K as U,L as Ht,M as Ut,N as Wt,O as Gt,P as Kt,R as qt,S as Jt,T as Yt,U as Xt,V as Zt,W as Qt,Y as $t,_ as en,a as tn,b as nn,c as rn,d as an,f as on,g as sn,h as cn,i as ln,k as un,l as dn,m as fn,n as pn,p as mn,q as hn,r as gn,t as _n,u as vn,v as yn,w as bn,x as xn,y as Sn,z as Cn}from"./dragResize-qYMCfTzt.js";import{$ as wn,A as Tn,At as En,B as Dn,C as On,Ct as kn,D as An,Dt as jn,E as Mn,Et as Nn,F as Pn,Ft as Fn,G as In,H as Ln,I as Rn,J as zn,K as Bn,L as Vn,M as Hn,Mt as Un,N as Wn,O as Gn,Ot as Kn,P as qn,Pt as Jn,Q as Yn,R as Xn,S as Zn,St as Qn,T as $n,Tt as er,U as tr,V as nr,W as rr,X as ir,Y as ar,Z as or,_ as sr,_t as cr,a as lr,at as ur,b as dr,bt as fr,c as pr,ct as mr,d as hr,dt as gr,f as _r,ft as vr,g as yr,gt as br,h as xr,ht as Sr,i as W,it as Cr,j as wr,jt as G,k as K,l as Tr,lt as Er,m as Dr,mt as Or,o as kr,ot as Ar,p as jr,pt as Mr,q as Nr,r as Pr,rt as Fr,s as Ir,st as Lr,t as Rr,tt as zr,u as Br,ut as Vr,v as Hr,vt as Ur,w as Wr,wt as Gr,x as Kr,xt as qr,y as Jr,yt as Yr}from"./panel-B7GEJYAG.js";import{c as Xr,d as Zr,i as Qr,n as $r,o as ei,r as ti,s as ni,t as ri,u as ii}from"./dialog-BAjBwiua.js";var q=re(oe(),1),ai=a();function oi(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function si(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?oi(y(e.name),y(t.name)):oi(e.name,t.name);return i===0&&n!==`name`&&(i=oi(e.name,t.name)),r?-i:i}function ci(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;si(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function li(e,t){return[...e].sort((e,n)=>si(e,n,t.sort,t.sortDescending))}var ui=new Map,di=new Map,fi=new Set,pi=new Set,mi=new Map;async function hi(e){if(j.available){if(fi.has(e))pi.add(e);else{fi.add(e);try{let t=di.get(e)??0,n=await j.request(`app.ping.pending`,{type:e,since:t});di.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...ui.get(e)??[]])try{t(n)}catch{}}}catch{}finally{fi.delete(e),pi.delete(e)&&hi(e)}}}}function gi(e,t){let n=ui.get(e);n||(n=new Set,ui.set(e,n));let r=e=>t(e);return n.add(r),!mi.has(e)&&j.available&&mi.set(e,j.on(t=>{t.type===e&&hi(e)})),n.size===1&&hi(e),()=>{n.delete(r),n.size>0||(ui.delete(e),mi.get(e)?.(),mi.delete(e))}}var J={managed:0,private:0,workingSet:0,available:0};async function _i(){return j.available?await j.request(`app.memory`):J}async function vi(){return j.available?await j.request(`app.memory.trim`):J}async function yi(){return j.available?(await j.request(`app.memory.webview`)).ok===!0:!1}async function Y(){j.available&&await j.request(`app.openCrashDumps`)}var bi={registered:!1,pathMatches:!1,registeredPath:null};async function xi(){return j.available?await j.request(`app.scheme`):bi}async function Si(e){return j.available?await j.request(`app.scheme.set`,{enabled:e}):bi}var Ci={supported:!1,mode:`none`,active:!1,error:null};async function wi(){return j.available?await j.request(`app.startup`):Ci}async function Ti(e){return j.available?await j.request(`app.startup.set`,{mode:e}):Ci}async function Ei(){return j.available?(await j.request(`app.tasks`)).tasks:[]}async function Di(){j.available&&await j.request(`app.tasks.clear`)}async function Oi(e){return j.available?(await j.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ki(e,t){return j.available?(await j.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Ai(e,t=null){j.available&&e&&await j.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function ji(){return j.available?Mi((await j.request(`fs.busy`)).entries??[]):{}}function Mi(e){let t={};for(let n of e)t[f(n.path)]=n.kind;return t}function Ni(e,t){let n=f(t);for(;n.length>0;){let t=e[n];if(t)return t;let i=r(n);if(i===null)return null;n=f(i)}return null}var Pi={};function Fi(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=X(r);Pi=t,Vi=Bi(Pi,`openInNewTab`)}function Ii(){return{...Pi}}function X(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Li(e){return e.join(`|`)}function Ri(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Li(r);return t}function zi(e){let t={...Pi};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=X(r));return t}function Z(e,t,n){return e[t]?.includes(n)??!1}function Bi(e,t){return e[t]?.[0]??``}var Vi=``;function Hi(e){Vi=e.trim()}function Ui(e){let t=Vi.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Wi(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Gi(e){return e.split(`+`).filter(Boolean).map(e=>qi[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Ki(e){return(e??[]).filter(Boolean).map(Gi).join(` / `)}var qi={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Ji(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Yi=(0,q.createContext)({places:{},useIcons:!1}),Xi=Yi.Provider;function Zi(){return(0,q.useContext)(Yi)}function Qi(e,t){return e.places[f(t)]}function $i(e,t,n){return Qi(e,t)?.name||n}var Q=te(),ea={file:tr,folder:rr,text:G,code:Gn,image:zr,video:Jn,audio:Hr,archive:Dr,pdf:Mr,executable:Dn,font:In,database:Wn,config:K,spreadsheet:er,presentation:Yr,document:Pn},ta={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function na(e){return ta[y(e)]??`file`}function ra({name:e,size:t}){let n=ea[e??`file`]??tr;return(0,Q.jsx)(n,{size:t})}var ia={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function aa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=y(e),o=r(ia[na(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var oa=Date.now(),sa=new Set,ca=null,la=()=>{oa=Date.now();for(let e of sa)e()};function ua(e){return sa.add(e),ca===null&&(ca=window.setInterval(la,1e3)),()=>{sa.delete(e),sa.size===0&&ca!==null&&(window.clearInterval(ca),ca=null)}}function da(){return oa}function fa({value:e}){let t=(0,q.useSyncExternalStore)(ua,da);return(0,Q.jsx)(Q.Fragment,{children:h(e,t)})}async function pa(e,t,n){return j.available?(await j.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ma(e){return pa(`folder`,[],e??``)}function ha(e){return pa(`file`,e??[],``)}async function ga(e,t){if(!j.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await j.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:C(e)}}}async function _a(e,t=0,n=50){if(!j.available)throw Error(`Git is unavailable in the browser preview.`);return await j.request(`git.log`,{path:e,skip:t,limit:n})}var va=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],ya=null,ba=0,xa=new Set;function Sa(){ba+=1;for(let e of xa)e()}function Ca(e){return xa.add(e),()=>xa.delete(e)}function wa(){return ba}function Ta(e){ya=e,Sa()}function Ea(){return(0,q.useSyncExternalStore)(Ca,wa,wa),ya}function Da({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:p,onDelete:m,onCopy:h,onPaste:g,onCreateFolder:v,onCreateFile:y,creationOnly:b=!1,onRefresh:x,onAddToTray:S,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:ne,gitEntries:j,onGitChanged:re}){let N=M(),ie=Ea(),P=k(t),ae=A===`windows`,[oe,se]=(0,q.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,q.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,q.useState)(null),fe=(0,q.useRef)(0),pe=(0,q.useRef)(0),me=e?.paths.length===1,F=e?.background?t?[t]:[]:e?.paths??[],he=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,q.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++fe.current;se({verbs:[],safe:!0,loading:ae&&F.length>0&&!P}),ae&&F.length>0&&!P&&Et(F).then(e=>{fe.current===t&&se({...e,loading:!1})},()=>{fe.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!P&&me&&n&&ae?(le({recommended:[],other:[],loading:!0}),gt(n.path).then(e=>{pe.current===r&&le({...e,loading:!1})},()=>{pe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,F.length,P]),(0,q.useEffect)(()=>{if(!e||P||!he){de(null);return}let t=!0;return ht(he).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,he,P]),!e)return null;let I=[],ge=[],_e=new Set((T??[]).map(f)),ve=e.background?t?[t]:[]:e.paths,ye=ve.length>0&&ve.every(e=>_e.has(f(e))),be=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&d(e.path)).map(e=>e.path),xe=()=>n?Se(n.path,n.isDirectory):`Archive`,Se=(e,t)=>{let n=_(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Ce=async(e,n=xe())=>{let r=await wt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Ie(r.error??N(`could_not_create_the_archive`)))},we=e=>qt(e.join(`
`)),L=new Map(Object.entries(j??{}).map(([e,t])=>[e.toLowerCase(),t])),R=e=>L.get(_(e).toLowerCase())??null,Te=async(e,t)=>{let n=await ga(e,t);n.ok?re?.():Ie(n.error??N(`git_index_change_failed`))},Ee=async()=>{if(!he||ue===null)return;let e=await lt(he,!ue);e.ok?(de(e.enabled),x?.()):Ie(e.error??N(`could_not_change_the_case_sensitivity`))},De=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await yt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await yt(e,t,`${a}\\${ka(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Ie(o.error??N(`could_not_create_the_link`))},z=async e=>{if(!n)return;let r=await ma(t);r&&await De(e,n.path,r,_(n.path),e.endsWith(`-copy`))},Oe=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=f(a)===f(t);await De(n,r.path,t,_(r.path),i&&!o)}},ke=async e=>{let t=null;for(let n of e)t??=(await ft(n)).error;t?Ie(t):x?.()},Ae=async e=>{let n=e===`file`?await ha():await ma();if(!n)return;let r=await ft(n,t);r.ok?x?.():Ie(r.error??N(`could_not_create_the_shortcut`))},je=async()=>{let t=(await St(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ta({paths:t})},Me=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:N(`cancel_selected_link`),icon:(0,Q.jsx)(wr,{size:14}),onSelect:()=>Ta(null)},...t?[{label:N(`hard_link`),icon:(0,Q.jsx)(tr,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard`)}]:[],{label:N(`symbolic_link`),icon:(0,Q.jsx)(tr,{size:14}),separatorBefore:!t,onSelect:()=>void Oe(`symbolic-file`)},...n?[...ae?[{label:N(`directory_junction`),icon:(0,Q.jsx)(rr,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,Q.jsx)(Tn,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,Q.jsx)(Tn,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[]]};if(e.background){if(v&&ge.push({label:N(`new_folder`),icon:(0,Q.jsx)(Ur,{size:16}),shortcut:Ki(i.newFolder),onSelect:v}),y||v){let e=[];v&&(e.push({label:N(`folder`),icon:(0,Q.jsx)(rr,{size:14}),onSelect:()=>v(!1)}),!P&&ae&&e.push({label:N(`case_sensitive_folder`),icon:(0,Q.jsx)(Zn,{size:14}),onSelect:()=>v(!0)})),y&&e.push(...va.map((e,t)=>({label:`${N(e.label)} (${e.extension})`,icon:(0,Q.jsx)(tr,{size:14}),separatorBefore:t===0,onSelect:()=>y(e.extension)}))),!P&&ae&&e.push({label:N(`shortcut_to_a_file`),icon:(0,Q.jsx)(kn,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(`file`)},{label:N(`shortcut_to_a_folder`),icon:(0,Q.jsx)(rr,{size:14}),onSelect:()=>void Ae(`folder`)}),I.push({label:N(`new`),icon:(0,Q.jsx)(Ur,{size:14}),children:e,onSelect:()=>void 0})}if(P||I.push({label:N(`create_link`),icon:(0,Q.jsx)(kn,{size:14}),disabled:!ie,children:Me(),onSelect:()=>void 0}),b)return(0,Q.jsx)(un,{items:I,onClose:o,quick:ge,x:e.x,y:e.y});!P&&s&&I.push({label:N(`open_in_new_tab`),icon:(0,Q.jsx)(Ur,{size:14}),onSelect:()=>s(t,!0)}),I.push({label:N(`copy_as_path`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void we([t])}),S&&I.push({label:N(`add_to_file_tray`),icon:(0,Q.jsx)(Er,{size:14}),onSelect:()=>S([t])}),!P&&(ye?w:C)&&I.push({label:N(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,Q.jsx)(Yn,{size:14}):(0,Q.jsx)(or,{size:14}),onSelect:()=>ye?w?.([t]):C?.([t])}),!P&&ue!==null&&I.push({label:N(`case_sensitive_names`),icon:(0,Q.jsx)(Zn,{size:14}),checked:ue,onSelect:()=>void Ee()}),!P&&ee&&(I.push({label:N(`open_in_terminal`),icon:(0,Q.jsx)(En,{size:14}),onSelect:()=>void _t(t)}),I.push({label:N(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void jt(t)})),g&&ge.push({label:N(`paste`),icon:(0,Q.jsx)(vr,{size:16}),disabled:!a,shortcut:Ki(i.paste),onSelect:()=>g(t)}),P||ge.push({label:N(`properties`),icon:(0,Q.jsx)(Nr,{size:16}),shortcut:Ki(i.properties),onSelect:()=>void ut([t])})}else{if(l&&I.push({label:N(`choose`),icon:(0,Q.jsx)(On,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&I.push({label:N(`open`),icon:(0,Q.jsx)(yr,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&I.push({label:N(`open_in_new_tab`),icon:(0,Q.jsx)(Ur,{size:14}),onSelect:()=>s(n.path,!0)}),g&&I.push({label:N(`paste_into_folder`),icon:(0,Q.jsx)(vr,{size:14}),disabled:!a,onSelect:()=>g(n.path)}),P||I.push({label:N(`open_in_terminal`),icon:(0,Q.jsx)(En,{size:14}),onSelect:()=>void _t(n.path)})),!P&&me&&n&&!n.isDirectory&&D&&I.push({label:N(`open_as_archive`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>D(n.path)}),!P&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=R(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:N(`git_stage`),icon:(0,Q.jsx)(zn,{size:14}),onSelect:()=>void Te(n,!1)}),t.length>0&&r.push({label:N(`git_unstage`),icon:(0,Q.jsx)(zn,{size:14}),onSelect:()=>void Te(t,!0)}),r.length>0&&I.push({label:N(`git`),icon:(0,Q.jsx)(zn,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!P&&be.length>0&&E&&I.push({label:N(`extract_archive`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>E(be,`here`)},{label:N(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>E(be,`named`)},{label:N(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>E(be,`auto`)},{label:N(`extract_here_and_delete`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,onSelect:()=>E(be,`here-delete`)},{label:N(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>E(be,`named-delete`)},{label:N(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>E(be,`auto-delete`)},{label:N(`extract_to`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>E(be,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!P&&me&&n&&O&&I.push({label:N(`add_to_start_menu`),icon:(0,Q.jsx)(Nn,{size:14}),separatorBefore:!0,children:[{label:N(`add_to_user_start_menu`),icon:(0,Q.jsx)(Nn,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:N(`pin_to_user_start_menu`),icon:(0,Q.jsx)(br,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:N(`add_to_global_start_menu`),icon:(0,Q.jsx)(ar,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:N(`pin_to_global_start_menu`),icon:(0,Q.jsx)(br,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!P&&ae&&me&&n){let e=[];if(ce.loading)e.push({label:N(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:N(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void At(n.path,t.path).then(e=>{e||dt(n.path)})});for(let t of ce.other)e.push({label:t.name,group:N(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void At(n.path,t.path).then(e=>{e||dt(n.path)})})}e.push({label:N(`choose_another_app`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void dt(n.path)}),I.push({label:N(`open_with_2`),icon:(0,Q.jsx)(Dn,{size:14}),children:e,onSelect:()=>void dt(n.path)})}if(!P&&A===`windows`&&e.paths.length>0&&I.push({label:N(`share`),icon:(0,Q.jsx)(kn,{size:14}),separatorBefore:!0,onSelect:()=>void et(e.paths).then(e=>{e.ok||Ie(e.error??N(`could_not_open_the_share_sheet`))})}),P||I.push({label:N(`compress`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,children:[{label:N(`compress_to_zip`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>void Ce(e.paths)},{label:N(`compress_to`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>te?.(e.paths,xe())}],onSelect:()=>void 0}),!P&&(e?.paths.length??0)>0){let e=[{label:N(`select_link_source`),icon:(0,Q.jsx)(kn,{size:14}),onSelect:()=>void je()},...ie?[{label:N(`cancel_selected_link`),icon:(0,Q.jsx)(wr,{size:14}),onSelect:()=>Ta(null)}]:[],...me&&n?n.isDirectory?[{label:N(`symbolic_link`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void z(`symbolic-folder`)},...ae?[{label:N(`directory_junction`),icon:(0,Q.jsx)(rr,{size:14}),onSelect:()=>void z(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,Q.jsx)(Tn,{size:14}),separatorBefore:!0,onSelect:()=>void z(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void z(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void z(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,Q.jsx)(Tn,{size:14}),separatorBefore:!0,onSelect:()=>void z(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void z(`symbolic-copy`)}]:[{label:N(`symbolic_link`),icon:(0,Q.jsx)(tr,{size:14}),separatorBefore:!0,onSelect:()=>void z(`symbolic-file`)},{label:N(`hard_link`),icon:(0,Q.jsx)(tr,{size:14}),onSelect:()=>void z(`hard`)}]:[]];I.push({label:N(`create_link`),icon:(0,Q.jsx)(kn,{size:14}),children:e,onSelect:()=>void 0})}!P&&ae&&e.paths.length>0&&I.push({label:N(`create_shortcut`),icon:(0,Q.jsx)(kn,{size:14}),onSelect:()=>void ke(e.paths)}),!P&&n?.isDirectory&&ue!==null&&I.push({label:N(`case_sensitive_names`),icon:(0,Q.jsx)(Zn,{size:14}),checked:ue,onSelect:()=>void Ee()}),I.push({label:N(`copy_as_path`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>void we(e.paths)}),S&&I.push({label:N(`add_to_file_tray`),icon:(0,Q.jsx)(Er,{size:14}),onSelect:()=>S(e.paths)}),!P&&(ye?w:C)&&I.push({label:N(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,Q.jsx)(Yn,{size:14}):(0,Q.jsx)(or,{size:14}),onSelect:()=>ye?w?.(ve):C?.(ve)}),P||I.push({label:N(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void jt(ve[0])}),h&&ge.push({label:N(`cut`),icon:(0,Q.jsx)(Hn,{size:16}),shortcut:Ki(i.cut),onSelect:()=>h(e.paths,!0)},{label:N(`copy`),icon:(0,Q.jsx)(Tn,{size:16}),shortcut:Ki(i.copy),onSelect:()=>h(e.paths,!1)}),me&&n&&p&&ge.push({label:N(`rename`),icon:(0,Q.jsx)(Or,{size:16}),shortcut:Ki(i.rename),onSelect:()=>p(n.path)}),m&&ge.push({label:N(`delete`),icon:(0,Q.jsx)(Un,{size:16}),danger:!0,shortcut:Ki(i.delete),onSelect:()=>m(e.paths)}),P||ge.push({label:N(`properties`),icon:(0,Q.jsx)(Nr,{size:16}),shortcut:Ki(i.properties),onSelect:()=>void ut(e.paths)})}if(oe.loading)I.push({label:N(`more_actions`),icon:(0,Q.jsx)(Dn,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(Oa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void V(F,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(Oa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];I.push({label:N(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(un,{items:I,onClose:o,quick:ge,x:e.x,y:e.y})}function Oa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(yr,{size:14});case`document`:return(0,Q.jsx)(Pn,{size:14});case`cut`:return(0,Q.jsx)(Hn,{size:14});case`copy`:return(0,Q.jsx)(Tn,{size:14});case`paste`:return(0,Q.jsx)(vr,{size:14});case`trash`:return(0,Q.jsx)(Un,{size:14});case`pencil`:return(0,Q.jsx)(Or,{size:14});case`gear`:return(0,Q.jsx)(Nr,{size:14});case`star`:return(0,Q.jsx)(Nn,{size:14});case`pin`:return(0,Q.jsx)(br,{size:14});case`executable`:return(0,Q.jsx)(Dn,{size:14});case`share`:return(0,Q.jsx)(kn,{size:14});case`arrow`:return(0,Q.jsx)(yr,{size:14});default:return(0,Q.jsx)(jr,{size:14})}}function ka(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Aa=o(),ja=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),Ma=A.input`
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
`,Na=se`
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
`,Pa=A.input`
    ${Na}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Fa=A.input`
    ${Na}
`,Ia=A.span`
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
`,La=A.button`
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
`;function Ra({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,q.useRef)(e);a.current=e;let o=(0,q.useRef)(t);o.current=t;let s=t!==void 0;(0,q.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}function za({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=M(),[l,u]=(0,q.useState)(null),d=(0,q.useRef)(null),f=t.find(t=>t.value===e)??t[0];return Ht(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Ba,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Q.jsx)(Va,{children:f?.label??``}):(0,Q.jsx)(Ha,{children:a}),a===void 0&&(0,Q.jsx)(Ua,{children:(0,Q.jsx)(Wr,{size:11})})]}),l&&(0,Aa.createPortal)((0,Q.jsx)(Wa,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Q.jsxs)(Ga,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Q.jsx)(Ka,{children:t.label}),t.value===e&&(0,Q.jsx)(On,{size:11})]},t.value))}),document.body)]})}var Ba=A.button`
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
`,Va=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ha=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ua=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Wa=A.div`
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
    ${Ir}
`,Ga=A.button`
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
`,Ka=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qa=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ja=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ya=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Xa=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Za=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Qa({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=M(),a=(0,q.useRef)(null),[o,s]=(0,q.useState)(e),[c,l]=(0,q.useState)(t),[u,d]=(0,q.useState)(`zip`),[f,p]=(0,q.useState)(`5`),[m,h]=(0,q.useState)(`default`),[g,_]=(0,q.useState)(`none`),[v,y]=(0,q.useState)(``),[b,x]=(0,q.useState)(`0`),[S,C]=(0,q.useState)(!1);Ra({onCancel:n,initialFocus:a}),(0,q.useEffect)(()=>{a.current?.select()},[]);let w=qa.find(e=>e.value===u)??qa[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,O=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});n(),await e};return(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)($a,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(eo,{children:i(`compress_to`)}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`archive_name`)}),(0,Q.jsx)(ro,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,Q.jsx)(io,{children:w.extension})]}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`format`)}),(0,Q.jsx)(za,{onChange:e=>d(e),options:qa.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`method`)}),(0,Q.jsx)(za,{disabled:!T,onChange:h,options:Ja.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`encryption`)}),(0,Q.jsx)(za,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:Ya.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`password`)}),(0,Q.jsx)(ro,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`split_volumes`)}),(0,Q.jsx)(za,{disabled:!O,onChange:x,options:Xa.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(to,{children:[(0,Q.jsx)(no,{children:i(`compression_level`)}),(0,Q.jsx)(za,{disabled:!w.level,onChange:p,options:Za.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(to,{$stack:!0,children:[(0,Q.jsx)(no,{children:i(`destination`)}),(0,Q.jsxs)(ao,{children:[(0,Q.jsx)(oo,{title:o,children:o}),(0,Q.jsx)(co,{disabled:S,onClick:()=>void ma(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(so,{children:[(0,Q.jsx)(co,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(lo,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var $a=A($r)`
    width: min(490px, 100%);
    padding: 18px;
`,eo=A(Qr)`
    margin: 0 0 18px;
`,to=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,no=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,ro=A(Fa)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,io=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ao=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,oo=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,so=A(ri)`
    margin-top: 20px;
`,co=A(Zr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,lo=A(Xr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function uo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=M(),c=(0,q.useRef)(null);if(Ra({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ei:Zr;return(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(fo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Qr,{children:t}),(0,Q.jsx)(po,{children:n}),(0,Q.jsxs)(ri,{children:[(0,Q.jsx)(Zr,{onClick:o,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var fo=A($r)`
    width: min(420px, 100%);
`,po=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function mo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=M(),o=(0,q.useRef)(null);return Ra({onCancel:r,initialFocus:o}),(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(go,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Qr,{children:a(`the_program_is_running`)}),(0,Q.jsx)(_o,{children:t}),(0,Q.jsx)(vo,{children:e.map(e=>(0,Q.jsx)(ho,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(ri,{children:[(0,Q.jsx)(Zr,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(ei,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function ho({program:e,title:t}){let n=De(e.path,!1,!0);return(0,Q.jsxs)(yo,{title:e.path,children:[(0,Q.jsx)(bo,{children:n?(0,Q.jsx)(xo,{alt:``,src:n}):(0,Q.jsx)(So,{})}),(0,Q.jsxs)(Co,{children:[(0,Q.jsx)(wo,{children:e.name}),(0,Q.jsx)(To,{children:t})]})]})}var go=A($r)`
    width: min(520px, 100%);
`,_o=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,vo=A.div`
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
`,yo=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,bo=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,xo=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,So=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Co=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,wo=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,To=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Eo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Do=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Oo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),ko=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ao=new Set([...Oo,...ko]),jo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Mo({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=M(),[l,u]=(0,q.useState)(!1),[d,f]=(0,q.useState)(!1),[p,m]=(0,q.useState)(!1),[h,g]=(0,q.useState)(0),[_,v]=(0,q.useState)(0),[y,b]=(0,q.useState)(null),[x,S]=(0,q.useState)(!1),[C,w]=(0,q.useState)(!1),T=(0,q.useRef)(null),E=(0,q.useRef)(null),D=(0,q.useRef)(null),O=(0,q.useRef)(null),[ee,k]=(0,q.useState)(()=>{let e=Bt(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,te=Le(A),ne=e?No(e.name):``,j=!!e&&!e.isDirectory&&Eo.has(ne),re=!!e&&!e.isDirectory&&Do.has(ne),N=!!e&&!e.isDirectory&&Ao.has(ne),ie=!!e&&!e.isDirectory&&jo.has(ne),P=!!e&&!e.isDirectory&&ne===`pdf`,ae=Re(j?te:null,512,e?.modified??0),oe=N&&Oo.has(ne),se=Re(N&&!oe?te:null,1024,e?.modified??0),ce=B(oe?te:null,e?.modified??0,ne),le=B(j||re?te:null,e?.modified??0,ne),ue=Oe(P?te:null,e?.modified??0),de=De(!j&&!re&&!N&&!ie&&!P?te:null,e?.isDirectory??!1);if((0,q.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,q.useEffect)(()=>{if(!te||!ie){b(null),S(!1);return}let e=!0;return S(!0),b(null),I(te).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[te,ie]),!e&&!s)return null;let fe=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},pe=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},F=e=>{O.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),Qt(`yafm.preview.media.height`,n)},ge=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(Fo,{$open:r,children:[r&&(0,Q.jsx)(Io,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(Lo,{$open:r,ref:E,style:{width:r?t:0},children:(0,Q.jsxs)(Ro,{children:[(0,Q.jsx)(rr,{size:56}),(0,Q.jsx)(`span`,{children:s})]})})]});let _e=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(Fo,{$open:r,children:[r&&(0,Q.jsx)(Io,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Lo,{$open:r,ref:E,style:{width:r?t:0},children:[(0,Q.jsx)(zo,{style:{height:ee},children:j&&le&&!l?(0,Q.jsxs)(Ho,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Q.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:_e,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ae??void 0,preload:`metadata`,ref:T,src:le}),(0,Q.jsx)(Uo,{$visible:!d,onClick:_e,title:c(`play`),type:`button`,children:(0,Q.jsx)(cr,{size:28})}),(0,Q.jsxs)(Wo,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Go,{children:[(0,Q.jsx)(`span`,{children:Po(_)}),(0,Q.jsx)(`span`,{children:Po(h)})]}),(0,Q.jsx)(Ma,{$fill:ja(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):re&&le?(0,Q.jsx)(`audio`,{controls:!0,src:le}):N&&(ce??se)?(0,Q.jsx)(Bo,{children:(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ce??se})}):P&&ue&&!C?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:ue}):P?(0,Q.jsx)(tr,{size:64}):ie?(0,Q.jsx)(Ko,{children:x||!y?(0,Q.jsx)(Jo,{children:c(`loading`)}):y.error?(0,Q.jsx)(Jo,{children:y.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(qo,{children:y.text}),y.truncated&&(0,Q.jsx)(Jo,{children:c(`showing_the_first_256_kb`)})]})}):j&&ae?(0,Q.jsx)(`img`,{alt:``,src:ae}):de?(0,Q.jsx)(`img`,{alt:``,src:de}):e.isDirectory?(0,Q.jsx)(rr,{size:64}):(0,Q.jsx)(tr,{size:64})}),(0,Q.jsx)(Vo,{onDoubleClick:()=>{k(210),Qt(`yafm.preview.media.height`,210)},onPointerDown:F,onPointerMove:he,onPointerUp:ge,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Yo,{children:[(0,Q.jsx)(Xo,{title:e.path,children:e.name}),o&&(0,Q.jsx)(Zo,{children:o}),(0,Q.jsx)(Qo,{children:e.fields.map(e=>(0,Q.jsxs)($o,{children:[(0,Q.jsx)(es,{children:e.label}),(0,Q.jsx)(ts,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)(fa,{value:e.time})})]},e.label))})]})]})]})}function No(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Po(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Fo=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Io=A.div`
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
`,Lo=A.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${W}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ro=A.div`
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
`,zo=A.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);

    /* Only a direct picture is fitted to the box. A picture in the stage below is not one of these:
       that stage gives it the full pane width and lets it grow taller than the box instead. */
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
`,Bo=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    overflow-x: hidden;
    overflow-y: auto;

    img {
        display: block;
        width: 100%;
        height: auto;
        margin-block: auto;
    }
`,Vo=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ho=A.div`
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
`,Uo=A.button`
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
`,Wo=A.div`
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
`,Go=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ko=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,qo=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Jo=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Yo=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Xo=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Zo=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Qo=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,$o=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,es=A.span`
    color: var(--text-muted);
`,ts=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ns=`yafm.overview.sizes`,rs=120;function is(){return{iconSize:z().iconSize,gridSize:rs}}function as(){let e=Zt(ns),t=is(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:ss(i?.iconSize,t.iconSize),gridSize:ss(i?.gridSize,t.gridSize)};return n}function os(e){Xt(ns,e)}function ss(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}var cs=[`quick`,`frequent`,`recent`,`drives`,`share`,`favorites`],ls=[...cs],us=`home`,ds={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`drives`,share:`shared`,favorites:`favorites`},fs={folder:e=>(0,Q.jsx)(rr,{size:e}),home:e=>(0,Q.jsx)(wn,{size:e}),desktop:e=>(0,Q.jsx)(qn,{size:e}),documents:e=>(0,Q.jsx)(Rn,{size:e}),downloads:e=>(0,Q.jsx)(Vn,{size:e}),pictures:e=>(0,Q.jsx)(Sr,{size:e}),music:e=>(0,Q.jsx)(Lr,{size:e}),videos:e=>(0,Q.jsx)(Fn,{size:e}),drive:e=>(0,Q.jsx)(Xn,{size:e}),image:e=>(0,Q.jsx)(zr,{size:e}),video:e=>(0,Q.jsx)(Jn,{size:e}),audio:e=>(0,Q.jsx)(Hr,{size:e}),text:e=>(0,Q.jsx)(G,{size:e}),code:e=>(0,Q.jsx)(Gn,{size:e}),clock:e=>(0,Q.jsx)($n,{size:e}),star:e=>(0,Q.jsx)(Nn,{size:e}),file:e=>(0,Q.jsx)(tr,{size:e}),archive:e=>(0,Q.jsx)(Dr,{size:e}),pdf:e=>(0,Q.jsx)(Mr,{size:e}),executable:e=>(0,Q.jsx)(Dn,{size:e}),font:e=>(0,Q.jsx)(In,{size:e}),database:e=>(0,Q.jsx)(Wn,{size:e}),config:e=>(0,Q.jsx)(K,{size:e}),spreadsheet:e=>(0,Q.jsx)(er,{size:e}),presentation:e=>(0,Q.jsx)(Yr,{size:e}),document:e=>(0,Q.jsx)(Pn,{size:e}),app:e=>(0,Q.jsx)(jr,{size:e}),gear:e=>(0,Q.jsx)(Nr,{size:e}),pin:e=>(0,Q.jsx)(br,{size:e}),trash:e=>(0,Q.jsx)(Un,{size:e}),overview:e=>(0,Q.jsx)(mr,{size:e}),book:e=>(0,Q.jsx)(Jr,{size:e}),briefcase:e=>(0,Q.jsx)(dr,{size:e}),cloud:e=>(0,Q.jsx)(An,{size:e}),gamepad:e=>(0,Q.jsx)(Bn,{size:e}),camera:e=>(0,Q.jsx)(Kr,{size:e}),terminal:e=>(0,Q.jsx)(En,{size:e}),server:e=>(0,Q.jsx)(Qn,{size:e}),package:e=>(0,Q.jsx)(Er,{size:e}),globe:e=>(0,Q.jsx)(ar,{size:e}),heart:e=>(0,Q.jsx)(or,{size:e}),share:e=>(0,Q.jsx)(Qn,{size:e}),favorites:e=>(0,Q.jsx)(or,{size:e})};function ps(e){return e.split(`:`)[0]===us}function ms(e){return e.startsWith(`folder:`)||ps(e)?`folder`:e.split(`:`)[0]}function hs(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=[...new Set(n??cs)].filter(e=>!r.includes(e)&&(e.startsWith(`folder:`)||ps(e)||ls.some(t=>e===t||e.startsWith(`${t}:`)))),a=e?.overviewTitles??{},o=e?.overviewViews??{},s=e?.overviewIcons??{},c=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return i.map(n=>{let r=ms(n);return{id:n,kind:r,path:r===`folder`?ps(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:a[n]??gs(n,r),view:o[n]===`grid`?`grid`:o[n]===`list`?`list`:r===`quick`?`grid`:`list`,icon:s[n],pinned:c.includes(n)}})}function gs(e,t){return ps(e)?`home`:t===`folder`?_(e.slice(7))||e:`${ds[t]??t}${_s(e)}`}function _s(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function vs(t,n,r){return t.id===`quick`?n:(t.places??[]).map(t=>{let i=n.find(n=>e(n.path,t));return{name:r?.placeNames?.[t]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??r?.placeIcons?.[t]??null}})}function ys({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Be(n);if(r)return(0,Q.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?fs[e.icon]:void 0;if(i)return(0,Q.jsx)(Q.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Q.jsx)(rr,{size:t});case`recent`:return(0,Q.jsx)($n,{size:t});case`frequent`:return(0,Q.jsx)(Nn,{size:t});case`drives`:return(0,Q.jsx)(Xn,{size:t});case`share`:return(0,Q.jsx)(Qn,{size:t});case`favorites`:return(0,Q.jsx)(or,{size:t});default:return(0,Q.jsx)(rr,{size:t})}}function bs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Be(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&fs[e.icon]?(0,Q.jsx)(Q.Fragment,{children:fs[e.icon](t)}):(0,Q.jsx)(rr,{size:t})}var xs=`yafm.colors.saved`,Ss=`yafm.colors.history`,Cs=24,ws=16,Ts=0,Es=new Set;function Ds(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Os(e,t){let n=Zt(e),r=new Set,i=[];for(let e of n??[]){let n=Ds(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function ks(){return Os(xs,Cs)}function As(){return Os(Ss,ws)}function js(){Ts+=1;for(let e of Es)e()}function Ms(e){let t=Ds(e);if(!t)return;let n=[t,...As().filter(e=>e!==t)].slice(0,ws);Xt(Ss,n),js()}function Ns(e){let t=Ds(e);if(!t)return;let n=[t,...ks().filter(e=>e!==t)].slice(0,Cs);Xt(xs,n),js()}function Ps(e){let t=Ds(e);t&&(Xt(xs,ks().filter(e=>e!==t)),js())}function Fs(e){return Es.add(e),()=>{Es.delete(e)}}function Is(){let e=(0,q.useSyncExternalStore)(Fs,()=>Ts);return(0,q.useMemo)(()=>({saved:ks(),history:As()}),[e])}function Ls(e){let t=Ds(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Rs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function zs({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Bs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Vs({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=M(),s=(0,q.useRef)(null),c=(0,q.useRef)(null),l=(0,q.useRef)(null),u=(0,q.useRef)(!1),d=(0,q.useRef)(!1),[f,p]=(0,q.useState)(!1),[m,h]=(0,q.useState)(null),g=Ls(e)??{r:0,g:0,b:0},[_,v]=(0,q.useState)(()=>zs(g)),[y,b]=(0,q.useState)(e),{saved:x,history:S}=Is(),C=Rs(Bs(_)),w=Bs(_),[T,E]=(0,q.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,q.useRef)(C);D.current=C;let O=(0,q.useCallback)(()=>{p(!1),d.current&&=(Ms(D.current),!1)},[]),ee=e=>{v(e);let n=Rs(Bs(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(zs({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,q.useEffect)(()=>{if(f)return;let t=Ls(e);t&&(v(zs(t)),b(e))},[e,f]),(0,q.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,q.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,q.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let te=()=>{if(n)return;if(f){O();return}let t=Ls(e);t&&(v(zs(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},j=e=>{let n=Ls(e);n&&(v(zs(n)),b(e),D.current=e,d.current=!1,t(e),Ms(e),p(!1))},re=Ds(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Hs,{$variant:a,"aria-label":i??r,disabled:n,onClick:te,ref:s,title:r,type:`button`,children:(0,Q.jsx)(Us,{$color:re})}),f&&m&&(0,Aa.createPortal)((0,Q.jsxs)(Ws,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(Gs,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(Ks,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:re}})}),(0,Q.jsx)(qs,{$fill:ja(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(Js,{children:[(0,Q.jsx)(Ys,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Ds(n),i=r?Ls(r):null;i&&(v(zs(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(ec,{onClick:()=>Ns(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(Ur,{size:11})})]}),(0,Q.jsx)(Xs,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(Zs,{children:[(0,Q.jsx)(Qs,{children:e.toUpperCase()}),(0,Q.jsx)($s,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,Q.jsxs)(tc,{children:[(0,Q.jsx)(nc,{children:o(`saved_colors`)}),(0,Q.jsx)(rc,{children:x.map(e=>(0,Q.jsxs)(ic,{children:[(0,Q.jsx)(ac,{$color:e,onClick:()=>j(e),title:e,type:`button`}),(0,Q.jsx)(oc,{onClick:t=>{t.stopPropagation(),Ps(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(wr,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(tc,{children:[(0,Q.jsx)(nc,{children:o(`color_history`)}),(0,Q.jsx)(rc,{children:S.map(e=>(0,Q.jsx)(ac,{$color:e,onClick:()=>j(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Hs=A.button`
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
`,Us=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Ws=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Pr}
    ${Br}
`,Gs=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ks=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,qs=A(Ma)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Js=A.div`
    display: flex;
    gap: 5px;
`,Ys=A(Fa)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Xs=A.div`
    display: flex;
    gap: 5px;
`,Zs=A.label`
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
`,Qs=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,$s=A.input`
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
`,ec=A.button`    display: grid;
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
`,tc=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,nc=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,rc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,ic=A.div`
    position: relative;
`,ac=A.button`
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
`,oc=A.button`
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

    ${ic}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,sc=`#64748b`;function cc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function lc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=M(),[c,l]=(0,q.useState)(``),[u,d]=(0,q.useState)(`#2dd4bf`),f=(0,q.useRef)(null);Ht(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Aa.createPortal)((0,Q.jsxs)(uc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(dc,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(fc,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:11})})]}),(0,Q.jsxs)(pc,{children:[p.length===0&&(0,Q.jsx)(gc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(mc,{children:[(0,Q.jsx)(Vs,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(hc,{$color:t,$ink:cc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(On,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(_c,{children:[(0,Q.jsx)(Vs,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(vc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(yc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var uc=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Br}
`,dc=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,fc=A.button`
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
`,pc=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,mc=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,hc=A.button`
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
`,gc=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,_c=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,vc=A(Fa)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,yc=A.button`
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
`;function bc({path:e,name:t,isDirectory:n,size:r=18}){let i=De(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(rr,{size:r}):(0,Q.jsx)(ra,{name:na(t),size:r})}var xc=`application/x-yafm-paths`,Sc=[xc,`text/uri-list`];function Cc(e){return e?.types.some(e=>Sc.includes(e.toLowerCase()))??!1}function wc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(xc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Ec).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Tc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Ec(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Tc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Dc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Oc(e,t,n=!0){e.dataTransfer.setData(xc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Dc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function kc({items:e,clipboardItems:t,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=M(),[h,g]=(0,q.useState)(()=>new Set),[_,v]=(0,q.useState)(!1),y=(0,q.useRef)(null),b=(0,q.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),x=(0,q.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),S=(0,q.useRef)(null);if((0,q.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Cc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=wc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},j=(e,t)=>{let r=h.has(e.path);return(0,Q.jsxs)(Bc,{$checked:r,draggable:!0,onClick:()=>E(e.path),onDragStart:n=>{Oc(n,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,Q.jsx)(Vc,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:r&&(0,Q.jsx)(On,{size:8})}),(0,Q.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,Q.jsxs)(Hc,{children:[(0,Q.jsx)(Uc,{children:e.name}),(0,Q.jsx)(Wc,{children:n(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},re=e=>{Cc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(Ac,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:re,onDragOver:re,onDrop:e=>{let{paths:t}=wc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Q.jsxs)(jc,{onPointerDown:O,onPointerMove:ee,onPointerUp:k,children:[(0,Q.jsxs)(Mc,{children:[(0,Q.jsx)(Er,{size:12}),m(`tray`),(0,Q.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,Q.jsxs)(Nc,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(Pc,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Q.jsx)(Pc,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Q.jsx)(Fc,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]})]}),(0,Q.jsxs)(Ic,{children:[(0,Q.jsxs)(Rc,{children:[m(`in_this_app`),(0,Q.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,Q.jsx)(Lc,{children:m(`drag_files_or_folders_here`)}),e.map(e=>j(e,!0)),t.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Rc,{$clipboard:!0,children:[m(`clipboard`),(0,Q.jsx)(Pt,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),r&&(0,Q.jsx)(zc,{children:m(`cut`)})]}),t.map(e=>j(e,r))]})]}),(0,Q.jsxs)(Gc,{children:[(0,Q.jsx)(Kc,{$plain:!0,disabled:b.length===0,onClick:te,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Q.jsx)(Kc,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,Q.jsx)(Kc,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var Ac=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Pr}
    ${Br}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,jc=A.div`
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
`,Mc=A.span`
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
`,Nc=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Pc=A.button`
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
`,Fc=A.button`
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
`,Ic=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Lc=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Rc=A.div`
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
`,zc=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Bc=A.div`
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
`,Vc=A.button`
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
`,Hc=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Uc=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wc=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Kc=A.button`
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
`,qc={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Jc(){return j.available?await j.request(`share.list`):qc}async function Yc(e,t){return j.available?await j.request(`share.add`,{path:e,mode:t}):qc}async function Xc(e){return j.available?await j.request(`share.remove`,{id:e}):qc}async function Zc(e,t){return j.available?await j.request(`share.mode`,{id:e,mode:t}):qc}async function Qc(){return j.available?(await j.request(`share.peers`)).peers??[]:[]}async function $c(){return j.available?(await j.request(`share.peers.refresh`)).peers??[]:[]}async function el(e,t){j.available&&await j.request(`share.pair.start`,{host:e,port:t})}async function tl(e,t){j.available&&await j.request(`share.pair.respond`,{requestId:e,accept:t})}async function nl(e,t){j.available&&await j.request(`share.port`,{mode:t,port:e})}async function rl(e,t=0){let n=c(e);if(!n||!j.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await j.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:u(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:u(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function il(e){let t=c(e);if(!t||!j.available)throw Error(`This shared file is only available in the desktop app.`);let n=await j.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function al(e){await Ce(await il(e))}async function ol(){return j.available?await j.request(`share.certificate`):null}async function sl(e,t){return await j.request(`share.certificate.import`,{path:e,password:t})}async function cl(){return await j.request(`share.certificate.reset`)}async function ll(){return j.available?(await j.request(`share.devices.clear`)).devices??[]:[]}async function ul(){return j.available?(await j.request(`share.devices.list`)).devices??[]:[]}async function dl(e,t,n){return j.available?(await j.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function fl(e){return j.available?(await j.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function pl(){return j.available?(await j.request(`share.access.status`)).hasPassword:!1}async function ml(e){return j.available?(await j.request(`share.access.password`,{password:e})).hasPassword:!1}function hl(e,t){let[n,r]=(0,q.useState)(e);(0,q.useEffect)(()=>{r(e)},[e]);let i=_n({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var gl=200,_l=3e3,vl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],yl=new Set,bl={},xl=`yafm.columnWidths`,Sl=`yafm.reset-column-widths`,Cl=64,wl=720,Tl=160;function El({listing:t,loading:n,error:r,find:i=hn,view:a,showImages:o,imageStripHeight:c=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=Ii(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=yl,onTransfer:ee,onAddToTray:k,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onPaste:P,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:F=!1,onSelectionChange:he,onSelectionCountChange:I,selectionMenuRequest:ge,selectionMenuId:_e,singleSelect:ve=!1,pendingRename:ye=null,pendingRenameToken:be=0,selectMatchesToken:xe=0,onLoadMore:Se,onLoadRest:Ce,onEnsureComplete:we,busyPaths:L=bl}){let R=M(),Te=Zi(),Ee=(0,q.useRef)(null),De=(0,q.useRef)(null),z=(0,q.useRef)(null),Oe=(0,q.useRef)(0),ke=(0,q.useRef)(null),Ae=(0,q.useRef)(null),je=(0,q.useRef)(0),Me=(0,q.useRef)(null),[Ne,Pe]=(0,q.useState)({top:0,height:640}),Fe=(0,q.useRef)(null),Le=(0,q.useRef)(!1),Re=(0,q.useRef)(!1),ze=(0,q.useRef)(null),Be=(0,q.useRef)(null),[Ve,He]=(0,q.useState)(null),Ue=hl(c,u),[We,Ge]=(0,q.useState)(gl),[B,Ke]=(0,q.useState)(()=>new Set),[qe,Je]=(0,q.useState)(()=>Zt(xl)??{}),Ye=(0,q.useRef)(B),Xe=(0,q.useRef)([]);Ye.current=B,(0,q.useEffect)(()=>he?.([...B]),[B,he]),(0,q.useEffect)(()=>I?.(B.size),[B,I]),(0,q.useEffect)(()=>{let e=ge;if(!e||e.token===$e.current)return;$e.current=e.token;let t=[...Ye.current].filter(e=>!Ni(L,e));t.length!==0&&(Qe({x:e.x,y:e.y,paths:t,background:!1}),mt().then(gt,()=>gt(!1)))},[L,ge]);let[Ze,Qe]=(0,q.useState)(null),$e=(0,q.useRef)(0),[et,nt]=(0,q.useState)(null),[rt,it]=(0,q.useState)(null),[at,ot]=(0,q.useState)(null),st=(0,q.useRef)(at);st.current=at;let ct=(0,q.useRef)(0),lt=(0,q.useRef)(ue);lt.current=ue;let[dt,ft]=(0,q.useState)(()=>{let e=Bt(`yafm.preview.width`,320);return e>=220?e:320}),pt=(0,q.useCallback)(e=>{ft(e),Qt(`yafm.preview.width`,e)},[]),[ht,gt]=(0,q.useState)(!1),yt=(0,q.useCallback)((e,t)=>{let n=[...Ye.current];n.length!==0&&(Qe({x:e,y:t,paths:n,background:!1}),mt().then(gt,()=>gt(!1)))},[]);(0,q.useEffect)(()=>{if(_e)return tn(_e,B.size>0?yt:null),()=>tn(_e,null)},[_e,B,yt]),(0,q.useEffect)(()=>{Ke(new Set),ot(null),Qe(null),Fe.current=null},[t?.path]),(0,q.useEffect)(()=>{Ke(new Set),ot(null),Fe.current=null},[C]);let bt=i.query.length>0,xt=(0,q.useMemo)(()=>vl.filter(e=>a.columns?.includes(e.id)),[a.columns]),St=a.columns?.includes(`linkTarget`)??!1,Et=(0,q.useCallback)(e=>Math.min(wl,Math.max(Cl,qe[e.id]??e.width)),[qe]),Ot=(0,q.useMemo)(()=>`minmax(160px, 1fr) ${xt.map(e=>`${Et(e)}px`).join(` `)}`.trim(),[xt,Et]),kt=(0,q.useRef)(null),V=(0,q.useRef)(null),At=()=>Math.floor(V.current?.getBoundingClientRect().width??Tl),jt=e=>{let t=xt[0];t&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:t.id,start:Et(t)},startX:e.clientX,nameStart:At()})},Pt=(e,t)=>{let n=xt[t],r=xt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:n.id,start:Et(n)},right:{id:r.id,start:Et(r)},startX:e.clientX,nameStart:0})},Ft=e=>Je(t=>{let n={...t};return delete n[e],Xt(xl,n),n});(0,q.useEffect)(()=>{let e=e=>{let t=kt.current;if(!t)return;let n=e.clientX-t.startX;Je(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Tl),i=Math.min(Math.min(wl,t.left.start+r),Math.max(Cl,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(wl,Math.max(Cl,t.left.start+n)),a=Math.min(Math.min(wl,r-Cl),Math.max(Math.max(Cl,r-wl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{kt.current&&(kt.current=null,Je(e=>(Xt(xl,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,q.useEffect)(()=>{let e=()=>Je(()=>(Xt(xl,{}),{}));return window.addEventListener(Sl,e),()=>window.removeEventListener(Sl,e)},[]);let H=(0,q.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Lt=i?.mode??`dim`,Rt=(0,q.useDeferredValue)(H),Vt=(0,q.useRef)(null),U=(0,q.useMemo)(()=>{if(!t)return[];let e=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=t.repositories?new Set(t.repositories):null,r=[t.path,t.signature,t.ordered??!1,t.tags,t.git,t.repositories,a.sort===`size`||a.sort===`items`?t.folderSizes:null,a.sort===`size`||a.sort===`items`?t.counts:null,bt,Rt,Lt,Te,a.sort,a.sortDescending,R,D],i=r=>{let i=r.isDirectory?Qi(Te,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:bt?$t(a,Rt):null,tags:t.tags[r.name]??[],git:e?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Vt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=t.entries.length&&(o.entries.length===0||o.entries[0]===t.entries[0]&&o.entries[o.entries.length-1]===t.entries[o.entries.length-1]),l=t.ordered&&(a.sort===`modified`||a.sort===`created`),u=Nl(a,t,R),d;if(c&&o!==null){let e=[];for(let n=o.entries.length;n<t.entries.length;n++){let r=i(t.entries[n]);bt&&Lt!==`dim`&&r.ranges===null||e.push(r)}d=l?e.length===0?o.rows:[...o.rows,...e]:e.length>4e3?Pl([...o.rows,...e],a,t,R):Fl(o.rows,e,u)}else{let e=t.entries.map(i).filter(e=>!bt||Lt===`dim`||e.ranges!==null);d=l?e:Pl(e,a,t,R)}return Vt.current={shape:r,entries:t.entries,rows:d},d},[t?.entries,t?.tags,t?.path,t?.signature,t?.ordered,t?.git,a.sort===`size`||a.sort===`items`?t?.folderSizes:null,a.sort===`size`||a.sort===`items`?t?.counts:null,bt,Rt,Lt,Te,a.sort,a.sortDescending,R,D]);Xe.current=U,(0,q.useEffect)(()=>{xe!==0&&Ke(new Set(Xe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[xe]);let Ht=Math.max(40,a.iconSize+20),Ut=(Se!==void 0||Ce!==void 0)&&!bt?Math.max(U.length,t?.total??0):U.length,Wt=Math.min(Math.max(0,Math.floor(Ne.top/Ht)-4),Ut),Gt=Math.min(Ut,Wt+Math.ceil(Ne.height/Ht)+10),Kt=Math.min(Gt,U.length),qt=(0,q.useMemo)(()=>U.slice(Math.min(Wt,U.length),Kt),[U,Wt,Kt]),Jt=Math.max(0,Gt-Math.max(Wt,U.length));(0,q.useEffect)(()=>{U.length===0||Ut<=U.length||(Wt>=U.length?Ce?Ce():Se?.():Gt>=U.length&&Se?.())},[Se,Ce,U.length,Ut,Wt,Gt]),(0,q.useEffect)(()=>{let e=Ae.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,q.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&(Ae.current.scrollTop=0)},[t?.path]),(0,q.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Ht;(n<t.scrollTop||n+Ht>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ee.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,U,Ht]);let[Yt,an]=(0,q.useState)({section:0,line:0}),[on,sn]=(0,q.useState)({columns:0,header:44,gap:10,margin:22}),un=(0,q.useRef)(null),mn=a.mode===`grid`,_n=(0,q.useMemo)(()=>{if(!mn)return[];if(!de)return ln(U,pn,e=>e.entry);let e=[];for(let t of U){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,mn,de]);(0,q.useLayoutEffect)(()=>{let e=ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:on.margin;sn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,vn]=(0,q.useState)(0);(0,q.useEffect)(()=>{let e=ze.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>vn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let bn=(0,q.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,on.columns),{header:n,gap:r,margin:i}=on,o=0;return{items:_n.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===_n.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[_n,on,a.gridSize]),xn=(0,q.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=bn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[bn,Yt]),Cn=(0,q.useRef)(null);(0,q.useLayoutEffect)(()=>{let e=ze.current,t=un.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=ql(bn,Math.max(0,r-e.clientHeight/2));an(e=>e.section===i.section&&e.line===i.line?e:i)},[bn.columns,bn.tile,bn.header,bn.gap,bn.margin]),(0,q.useLayoutEffect)(()=>{let e=Cn.current,t=ze.current,n=un.current;if(Cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Yt]);let wn=(0,q.useRef)(0),Tn=(0,q.useCallback)(e=>{wn.current===0&&(wn.current=requestAnimationFrame(()=>{wn.current=0;let t=un.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=xn;if(r<a-2||r+i*1.5>a+o){let e=ql(bn,Math.max(0,r-i));an(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Se?.()}))},[bn,xn,Se]);(0,q.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),wn.current!==0&&cancelAnimationFrame(wn.current)},[]);let En=(0,q.useCallback)(t=>{for(let n=0;n<bn.items.length;n++){let r=bn.items[n].section.items.findIndex(n=>e(n.entry.fullPath,t));if(r<0)continue;let i=Math.floor(r/bn.columns),a=bn.items[n].start+(i>0?bn.header+i*(bn.tile+bn.gap):0);return Cn.current={top:a},an({section:n,line:i}),!0}return!1},[bn]);(0,q.useEffect)(()=>{let t=De.current;if(!t||t.length===0)return;let n=t.filter(t=>U.some(n=>e(n.entry.fullPath,t)));if(n.length===0)return;De.current=null;let r=n[0],i=U.findIndex(t=>e(t.entry.fullPath,r));Ke(new Set(n)),Fe.current=r,a.mode===`list`&&Ae.current&&i>=0?Ae.current.scrollTop=Math.max(0,i*Ht-Ae.current.clientHeight/2):En(r)},[U,Ht,a.mode,En]),(0,q.useEffect)(()=>{Cn.current=null,an({section:0,line:0}),ze.current&&(ze.current.scrollTop=0)},[t?.path]),(0,q.useEffect)(()=>{Yt.section<_n.length||(Cn.current=null,an({section:0,line:0}),ze.current&&(ze.current.scrollTop=0))},[_n.length,Yt.section]),(0,q.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&En(i.currentPath)},[i.currentPath,En,a.mode]);let Dn=(0,q.useMemo)(()=>o?U.filter(e=>!e.entry.isDirectory&&zt(e.entry.name)):[],[U,o]),kn=Dn.length,An=(0,q.useMemo)(()=>Dn.map(e=>e.entry.fullPath),[Dn]),jn=(0,q.useMemo)(()=>Dn.slice(0,We),[Dn,We]),Mn=(0,q.useMemo)(()=>o?ln(jn,gn,e=>e.entry):[],[jn,o]),Nn=(0,q.useMemo)(()=>Mn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Mn]),Pn=An.filter(e=>B.has(e)).length,Fn=An.length>0&&Pn===An.length,In=Pn>0&&!Fn;(0,q.useEffect)(()=>{Ge(gl),z.current=null,window.clearTimeout(Oe.current)},[t?.path]),(0,q.useEffect)(()=>{o&&a.mode===`list`||(Le.current=!1)},[o,a.mode]);let Ln=(0,q.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Rn=(0,q.useMemo)(()=>mn?_n.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Ln,[Ln,mn,_n]),zn=U.length>0&&B.size>=U.length,Bn=B.size>0&&!zn,Vn=!we||bt||(t?.entries.length??0)>=(t?.total??0),Hn=e=>{if(ve)return;if(!Vn){z.current=e,we?.(),window.clearTimeout(Oe.current),Oe.current=window.setTimeout(()=>{z.current&&(z.current=null,Ke(new Set(Xe.current.map(e=>e.entry.fullPath))))},_l);return}let t=e===`rows`?Ln:An;window.clearTimeout(Oe.current),z.current=null,Ke(new Set(t)),Fe.current=t[0]??null};(0,q.useEffect)(()=>{let e=z.current;if(!e||!Vn)return;window.clearTimeout(Oe.current),z.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):An;Ke(new Set(t)),Fe.current=t[0]??null},[An,U,Vn]);let Un=()=>{ve||(zn?Xn():Hn(`rows`))},Wn=(0,q.useCallback)((e,t)=>{ve||e.length===0||(Ke(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Fe.current=e[0]??null))},[ve]),Gn=t?.path??``,Kn=(0,q.useCallback)((e,t)=>{if(ve){Fe.current=t,Ke(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ke(r=>{if(e.shiftKey&&Fe.current!==null){let e=Ln.indexOf(Fe.current),i=Ln.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Ln[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Fe.current=t,e}return Fe.current=t,new Set([t])})},[Ln,ve]),qn=(0,q.useCallback)((e,t)=>{Re.current=!1,Kn(e,t)},[Kn]),Jn=(0,q.useCallback)((e,t)=>{Re.current=!0,Kn(e,t)},[Kn]),Yn=(0,q.useCallback)(e=>{ve?(Fe.current=e,Ke(new Set([e]))):(Fe.current=e,Ke(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[ve]),Xn=(0,q.useCallback)(()=>{Fe.current=null,Re.current=!1,z.current=null,window.clearTimeout(Oe.current),Ke(new Set)},[]);(0,q.useEffect)(()=>{if(be===0||!ye||ct.current===be||!t?.entries.some(e=>e.fullPath===ye))return;ct.current=be,Fe.current=ye,Ke(new Set([ye])),ot({path:ye,value:_(ye)});let e=U.findIndex(e=>e.entry.fullPath===ye),n=Ae.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Ht;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ye)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,t,ye,be,Ht,U,a.mode]),(0,q.useEffect)(()=>{if(!at)return;let e=U.findIndex(e=>e.entry.fullPath===at.path),t=Ae.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Ht;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(at.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,at,Ht,U,a.mode]);let Zn=(0,q.useCallback)(()=>Qe(null),[]),Qn=(0,q.useCallback)((e,t)=>{Ni(L,e.fullPath)||(e.isDirectory?p(e.fullPath,Ui(t)):m?.(e.fullPath,Ui(t)))},[L,p,m]),$n=(0,q.useCallback)((e,t,n)=>{Ni(L,e.fullPath)||He({entry:e,x:t,y:n})},[L]),er=(0,q.useRef)(null),tr=(0,q.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=B.has(n)?[...B]:[n];r.some(e=>Ni(L,e))?e.preventDefault():Oc(e,r)},[L,B]),nr=(0,q.useCallback)(e=>{if(!Cc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);er.current=t?.dataset.directory===`true`?t.dataset.path??Gn:Gn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Gn]),rr=(0,q.useCallback)(e=>{if(F)return;let{paths:t,move:n}=wc(e),r=er.current??Gn;er.current=null,t.length!==0&&ee&&(e.preventDefault(),ee(t,r,!e.ctrlKey&&n))},[Gn,ee,F]),ir=(0,q.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||Ni(L,t??Gn)||!t&&!me||t&&Ni(L,t))return;let n=Ye.current;t&&!n.has(t)&&Ke(new Set([t])),t&&(Fe.current=t);let r=t?n.has(t)?[...n]:[t]:[];Qe({x:e.clientX,y:e.clientY,paths:r,background:!t}),mt().then(gt,()=>gt(!1))},[me,L,Gn]),ar=(0,q.useCallback)(()=>w?.(),[w]),or=(e,t)=>{Fe.current=e,Ke(new Set([e])),t&&ot({path:e,value:_(e)}),ar()},sr=et&&(0,Q.jsx)(Qa,{initialDirectory:Gn,initialName:et.name,onCancel:()=>nt(null),onCompress:async e=>{let t=await wt(et.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ie(t.error??R(`could_not_create_the_archive`)),!1):(or(t.path,!1),!0)}}),cr=async(e,t=!1)=>{let n=e.filter(e=>!Ni(L,e));if(n.length===0)return;let r=t;if(e.some(s)){let t=[];for(let n of e)if(!s(n))t.push(n);else{if(Xe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ie(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await il(n))}catch(e){Ie(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Dt(n,r)&&(gt(!0),E?.())},lr=async e=>{if(!e||Ni(L,e))return;let t=await Nt(e);t.cancelled||(t.ok?(De.current=t.created,ar(),P?.()):Ie(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},ur=async(e,t=!1)=>{if(!Gn)return;let n=e===null?await vt(Gn,t):await Ct(Gn,e);!n.ok||n.path===null?Ie(n.error??R(`could_not_create_the_item`)):(Fe.current=n.path,Ke(new Set([n.path])),ot({path:n.path,value:_(n.path)}),ar())},dr=e=>{Ni(L,e.fullPath)||(Ke(new Set([e.fullPath])),Fe.current=e.fullPath,ot({path:e.fullPath,value:e.name}))},fr=(0,q.useCallback)(e=>ot(t=>t&&{...t,value:e}),[]),pr=(0,q.useCallback)(()=>ot(null),[]),mr=(0,q.useCallback)(async()=>{let e=st.current;if(ot(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Ni(L,e.path))return;let r=await Mt(e.path,t);r.ok?(Xn(),r.path&&T?.(e.path,r.path),ar(),window.setTimeout(()=>ar(),250)):Ie(r.error??R(`could_not_rename_the_entry`))},[L,Xn,T,ar,R]),hr=async(e,t=!1)=>{let n=e.filter(e=>!Ni(L,e));if(n.length===0||(t||ae)&&!await gr(n,t))return;let r=t,i=await Tt(n,r);if(!i.ok&&i.needsPermanent){if(!await gr(n,!0))return;r=!0,i=await Tt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await _r(n,r,i.running??[],!1))return;i=await Tt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await _r(n,r,i.running??[],!0);else if(i.ok)Xn(),ar();else{if(i.cancelled){ar();return}Ie(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},gr=(0,q.useCallback)((e,t)=>new Promise(n=>it({paths:e,permanent:t,resolve:n})),[]),_r=(0,q.useCallback)((e,t,n,r)=>new Promise(i=>it({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),vr=(0,q.useCallback)(e=>{it(t=>(t?.resolve(e),null))},[]),yr=(0,q.useCallback)(()=>Re.current&&Be.current!==null,[]),br=(0,q.useCallback)(()=>yr()?Nn:Rn,[yr,Nn,Rn]),xr=(0,q.useCallback)(e=>{let t=yr(),n=t?Be.current:a.mode===`grid`?ze.current:Ae.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=br();if(r.length===0)return;let i=Fe.current&&r.includes(Fe.current)?Fe.current:B.size===1?[...B][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Ol(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ke(new Set([u])),Fe.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[br,B,yr,a.mode]);(0,q.useEffect)(()=>{if(!S||Ze)return;let e=e=>{if(Ji(e.target))return;lt.current?.();let t=Wi(e),n=[...B],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),xr(t.slice(5));else if(t===`home`||t===`end`){let n=br();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ke(new Set([r])),Fe.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Z(x,`copy`,t)&&i(()=>{n.length>0&&cr(n)}),!F&&Z(x,`duplicate`,t)&&i(()=>{n.length!==0&&Gn&&tt(n,Gn,!1).then(e=>{e.ok&&(e.created.length>0&&Ke(new Set(e.created)),ar())})}),Z(x,`cut`,t)&&i(()=>{n.length>0&&cr(n,!0)}),!F&&Z(x,`paste`,t)&&i(()=>void lr(Gn)),!F&&Z(x,`delete`,t)&&i(()=>{n.length>0&&hr(n)}),!F&&Z(x,`deletePermanently`,t)&&i(()=>{n.length>0&&hr(n,!0)}),Z(x,`selectAll`,t)&&i(()=>{Hn(Le.current&&o&&An.length>0?`previews`:`rows`)}),Z(x,`invertSelection`,t)&&i(()=>{Ke(new Set(Ln.filter(e=>!B.has(e)))),Fe.current=Ln[0]??null}),!F&&Z(x,`rename`,t)&&r&&i(()=>void dr(r)),Z(x,`open`,t)&&r&&!Ni(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!F&&Z(x,`newFolder`,t)&&i(()=>void ur(null)),!F&&Z(x,`terminal`,t)&&i(()=>void _t(Gn)),!F&&Z(x,`properties`,t)&&i(()=>void ut(n.length>0?n:Gn?[Gn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Ln,L,cr,ur,Gn,S,Ze,p,m,br,lr,An,F,hr,dr,U,B,x,o,xr]);let Sr=rt?.running?(0,Q.jsx)(mo,{confirmLabel:rt.permanent?R(`delete`):R(`move`),message:rt.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:Yl(rt.programs),target:rt.paths.length===1?R(`this_item`):R(`count_items`,{count:rt.paths.length})}):R(`programs_are_using_target_continue`,{programs:Yl(rt.programs),target:rt.paths.length===1?R(`this_item`):R(`count_items`,{count:rt.paths.length})}),onCancel:()=>vr(!1),onConfirm:rt.blocked?void 0:()=>vr(!0),programs:rt.programs??[]}):rt?(0,Q.jsx)(uo,{confirmLabel:rt.permanent?R(`delete`):R(`move`),danger:rt.permanent,message:rt.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:rt.paths.length===1?R(`this_item`):R(`count_items`,{count:rt.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:rt.paths.length===1?R(`this_item`):R(`count_items`,{count:rt.paths.length})}),onCancel:()=>vr(!1),onConfirm:()=>vr(!0),open:!0,title:rt.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,W=(0,q.useMemo)(()=>{if(!t||B.size===0)return null;let e=Ln.find(e=>B.has(e));return e?U.find(t=>t.entry.fullPath===e)?.entry??null:null},[Ln,t,U,B]),Cr=(0,q.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:_(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:t.parent??`—`},{label:R(`path`),value:t.path},{label:R(`size`),value:v(e)},{label:R(`items`),value:l(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[t,R]),wr=(0,q.useMemo)(()=>{if(!W||!t)return null;let e=W.isDirectory?t.folderSizes[W.name]:void 0,n=t.tags[W.name]??[],r=W.name.lastIndexOf(`.`),i=r>0&&r<W.name.length-1?W.name.slice(r+1).toUpperCase():`—`;return{name:W.name,path:W.fullPath,isDirectory:W.isDirectory,size:W.size,modified:W.modified,created:W.created,fields:[{label:R(`type`),value:aa(W.name,W.isDirectory,W.linkTarget,R)},...W.isDirectory&&t.repositories?.includes(W.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...W.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:W.isDirectory?`—`:i},{label:R(`location`),value:t.path},{label:R(`full_path`),value:W.fullPath},{label:R(`size`),value:W.isDirectory?e===void 0?`—`:v(e):v(W.size)},...W.isDirectory?[{label:R(`items`),value:`${t.counts[W.name]??`—`}`}]:[],{label:R(`modified`),value:O(W.modified),time:W.modified},{label:R(`created`),value:O(W.created),time:W.created},{label:R(`link_status`),value:W.linkTarget==null?W.linkCount>1?R(`hard_link`):`—`:W.linkValid?`ok`:R(`broken`)},...W.linkTarget?[{label:R(`target`),value:W.linkTarget}]:[],...W.linkCount>1?[{label:R(`links`),value:String(W.linkCount)}]:[],{label:R(`attributes`),value:[W.isHidden?R(`hidden`):``,W.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[t,W,R]),G=Ze?.paths.length===1?Ze.paths[0]:null,K=G?U.find(e=>e.entry.fullPath===G)?.entry:void 0,Tr=K?{path:K.fullPath,isDirectory:K.isDirectory}:null,Er=(0,q.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Ze?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Ze,U]),Dr=wr??Cr,Or=(0,q.useRef)(le);Or.current=le,(0,q.useEffect)(()=>{Or.current?.(Dr)},[le,Dr]);let kr=ce&&Dr&&(0,Q.jsx)(Mo,{info:Dr,onWidth:pt,selectionNote:B.size>1?l(R,B.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:dt});return r&&!t?(0,Q.jsx)(Hu,{children:(0,Q.jsx)(Wu,{children:r})}):!t&&!n?(0,Q.jsx)(Hu,{children:(0,Q.jsx)(Uu,{children:R(`nothing_selected`)})}):a.mode===`grid`?(0,Q.jsxs)(du,{onPointerDown:ue,children:[(0,Q.jsxs)(fu,{children:[(0,Q.jsxs)(dn,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Xn()},onContextMenu:e=>ir(e),onDragOver:nr,onDragStart:tr,onDrop:rr,onScroll:e=>{let t=e.currentTarget;fe?.(t),Tn(t)},children:[y&&U.length>0&&(0,Q.jsxs)(fn,{children:[(0,Q.jsx)(cn,{$checked:!ve&&zn,$partial:!ve&&Bn,"aria-label":R(zn?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),Un()},title:R(zn?`select_none`:`select_all`),type:`button`,children:zn?(0,Q.jsx)(On,{size:10}):Bn?(0,Q.jsx)(rn,{}):null}),(0,Q.jsx)(`span`,{children:R(zn?`select_none`:`select_all`)})]}),n&&!t?(0,Q.jsx)(It,{$size:a.gridSize,children:(0,Q.jsx)(eu,{size:a.gridSize})}):(0,Q.jsxs)(`div`,{ref:un,children:[(0,Q.jsx)(gu,{"aria-hidden":`true`,style:{height:xn.top}}),(0,Q.jsx)(nu,{busyPaths:L,counts:t?.counts,currentPath:bt?i.currentPath:null,groups:xn.parts,gridSize:a.gridSize,innerRef:Ee,onContextMenu:ir,onOpen:p,onOpenFile:m,onRenameCancel:pr,onRenameChange:fr,onRenameCommit:mr,onSelect:qn,onToggle:Yn,onTogglePaths:ve?void 0:Wn,openOnSingleClick:b,renaming:at,searching:bt,selected:B,showCheckboxes:y,showTarget:St}),(0,Q.jsx)(gu,{"aria-hidden":`true`,style:{height:Math.max(0,xn.total-xn.top-xn.height)}})]}),!n&&t&&U.length===0&&(0,Q.jsx)(Vu,{children:(0,Q.jsx)(Uu,{children:r??(bt&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})}),pe]}),Ze&&(0,Q.jsx)(Da,{canPaste:ht,directory:Gn,platform:A,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:or,gitEntries:t?.git?.entries,onGitChanged:ar,onClose:Zn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:cr,onCreateFile:e=>void ur(e),onCreateFolder:e=>void ur(null,e),onDelete:hr,onOpen:p,onOpenFile:m,onPaste:lr,onRefresh:ar,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&dr(t)},shortcuts:x,target:Tr,targets:Er}),sr,Sr]}),kr]}):(0,Q.jsxs)(du,{onPointerDown:ue,children:[(0,Q.jsxs)(fu,{children:[(0,Q.jsxs)(pu,{onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:Ot},children:[(0,Q.jsxs)(su,{ref:V,children:[y&&(0,Q.jsx)(cn,{$checked:!ve&&zn,$partial:!ve&&Bn,"aria-label":R(zn?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),Un()},title:R(zn?`select_none`:`select_all`),type:`button`,children:zn?(0,Q.jsx)(On,{size:10}):Bn?(0,Q.jsx)(rn,{}):null}),(0,Q.jsxs)(mu,{onClick:()=>d(`name`),type:`button`,children:[R(`name`),Dl(a,`name`)]}),(0,Q.jsx)(lu,{"aria-label":R(`resize_column`),onDoubleClick:()=>xt[0]&&Ft(xt[0].id),onPointerDown:jt,role:`separator`})]}),xt.map((e,t)=>(0,Q.jsxs)(cu,{children:[(0,Q.jsxs)(mu,{onClick:()=>d(e.id),type:`button`,children:[R(e.label),Dl(a,e.id)]}),t<xt.length-1&&(0,Q.jsx)(lu,{"aria-label":R(`resize_column`),onDoubleClick:()=>Ft(e.id),onPointerDown:e=>Pt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(hu,{onClick:e=>{e.target===e.currentTarget&&Xn()},onContextMenu:e=>ir(e),onDragOver:nr,onDragStart:tr,onDrop:rr,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[n&&!t?(0,Q.jsx)(Ql,{template:Ot,columns:xt.length}):(0,Q.jsxs)(Q.Fragment,{children:[Wt>0&&(0,Q.jsx)(`div`,{style:{height:Wt*Ht}}),qt.map(e=>{let n=e.entry.fullPath;return(0,Q.jsx)(iu,{busy:Ni(L,n),current:bt&&n===i.currentPath,dim:bt&&e.ranges===null,height:Ht,iconSize:a.iconSize,innerRef:Ee,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ir,onOpen:Qn,onRenameCancel:pr,onRenameChange:fr,onRenameCommit:mr,onSelect:qn,onTagEdit:$n,onToggle:Yn,openOnSingleClick:b,renaming:at?.path===n?{value:at.value}:null,row:e,selected:B.has(n),showCheckboxes:y,showTarget:St,template:Ot,visible:xt},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,Q.jsx)($l,{height:Ht},`pending-${t}`)),Gt<Ut&&(0,Q.jsx)(`div`,{style:{height:(Ut-Gt)*Ht}})]}),!n&&t&&U.length===0&&(0,Q.jsx)(Hu,{children:(0,Q.jsx)(Uu,{children:r??(bt&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})})]}),o&&Dn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(en,{onDoubleClick:Ue.reset,onPointerDown:Ue.onPointerDown,onPointerMove:Ue.onPointerMove,onPointerUp:Ue.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(yn,{onPointerEnter:()=>{Le.current=!0},onPointerLeave:()=>{Le.current=!1},style:{height:Ue.height},children:[(0,Q.jsxs)(nn,{children:[y&&!ve&&An.length>0&&(0,Q.jsx)(cn,{$checked:Fn,$partial:In,"aria-label":R(Fn?`select_none`:`select_all`),disabled:ve,onClick:e=>{e.stopPropagation(),Fn?(z.current=null,Wn(An,!1)):Hn(`previews`)},title:R(Fn?`select_none`:`select_all`),type:`button`,children:Fn?(0,Q.jsx)(On,{size:10}):In?(0,Q.jsx)(rn,{}):null}),R(`preview`),(0,Q.jsx)(Sn,{children:kn>We?`${jn.length} / ${kn}`:kn})]}),(0,Q.jsx)(dn,{ref:Be,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Xn()},onContextMenu:e=>ir(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ge(e=>e<kn?Math.min(kn,e+gl):e)},children:(0,Q.jsx)(nu,{busyPaths:L,counts:t?.counts,currentPath:bt?i.currentPath:null,groups:Mn,gridSize:a.gridSize,onContextMenu:ir,onOpen:p,onOpenFile:m,onSelect:Jn,onToggle:Yn,onTogglePaths:ve?void 0:Wn,openOnSingleClick:b,searching:bt,selected:B,showCheckboxes:y,showTarget:St})})]})]}),Ve&&t&&(0,Q.jsx)(lc,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>f?.(Ve.entry.name,e,t),onClose:()=>He(null),tags:t.tags[Ve.entry.name]??[],x:Ve.x,y:Ve.y}),Ze&&(0,Q.jsx)(Da,{canPaste:ht,directory:Gn,platform:A,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:or,gitEntries:t?.git?.entries,onGitChanged:ar,onClose:Zn,onCompressTo:(e,t)=>nt({paths:e,name:t}),onCopy:cr,onCreateFile:e=>void ur(e),onCreateFolder:e=>void ur(null,e),onDelete:hr,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:lr,onRefresh:ar,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&dr(t)},shortcuts:x,target:Tr,targets:Er}),sr,Sr]}),kr]})}function Dl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Ol(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var kl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Al(e,t,n,r){switch(t.sort){case`type`:return aa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function jl(e,t){return e(t===`move`?`moving`:`deleting`)}function Ml(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Nl(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Al(r.entry,e,t,n),o=Al(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:kl.compare(String(a),String(o));return e.sortDescending?-s:s}}function Pl(e,t,n,r){let i=new Map(e.map(e=>[e,Al(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:kl.compare(String(r),String(a));return t.sortDescending?-o:o})}function Fl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function Il(e,t,n,r,i){switch(e){case`type`:return aa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Xl(t,n);case`modified`:return O(t.modified);case`created`:return O(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Ll(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Rl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Ll(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function zl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Bl(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Vl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Ll(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Bl(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Bl(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Hl(e,t){return`${e(`git_changes_inside`)}\n${Vl(e,t)}`}function Ul({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(Bu,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var Wl=new WeakMap,Gl=new Map;function Kl(e){let t=Gl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Wl.get(n.target);Wl.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Gl.set(e,t)),t}function ql(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Jl(e,t,n){let r=Kl(n);return Wl.set(e,t),r.observe(e),()=>{Wl.delete(e),r.unobserve(e)}}function Yl(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Xl(e,t){if(!e.isDirectory)return v(e.size);let n=t[e.name];return n===void 0?`—`:v(n)}function Zl({entry:e,size:t=18}){let n=M(),r=(0,q.useRef)(null),[i,a]=(0,q.useState)(!1);(0,q.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Jl(e,()=>a(!0),`250px`)}},[i]);let o=De(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Be(s);return(0,Q.jsxs)(au,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(ra,{name:e.iconSource.slice(5),size:t}):c?(0,Q.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Q.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Q.jsx)(rr,{size:t}):(0,Q.jsx)(ra,{name:na(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(ou,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(ur,{size:Math.max(8,Math.round(t*.52))})})]})}function Ql({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(_u,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(xu,{children:[(0,Q.jsx)(yu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(yu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(yu,{style:{width:t%2==0?44:92}},t))]},r))})}function $l({height:e}){return(0,Q.jsxs)(vu,{style:{height:e},children:[(0,Q.jsx)(yu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(yu,{style:{width:`34%`}})]})}function eu({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(xn,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(bn,{children:(0,Q.jsx)(yu,{style:{height:e,width:e}})}),(0,Q.jsx)(Jt,{children:(0,Q.jsx)(yu,{style:{height:9,width:`${t}%`}})})]},n))})}var tu=(0,q.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:h,onToggle:g,onContextMenu:_,onOpen:y,onOpenFile:b}){let x=M(),S=Zi(),C=!e.entry.isDirectory&&zt(e.entry.name),w=(0,q.useRef)(null),[T,E]=(0,q.useState)(!1);(0,q.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return Jl(e,()=>E(!0),`400px`)}},[C,T]);let D=Re(C&&T?e.entry.fullPath:null,192,e.entry.modified),[O,ee]=(0,q.useState)(!1),k=C&&D!==null&&!O,A=e.entry.fullPath,te=n=>{t||(e.entry.isDirectory?y(A,Ui(n)):b?.(A,Ui(n)))};return(0,Q.jsxs)(xn,{$busy:t!==null,$current:n,$dim:r,$image:k,$selected:c,onClick:e=>{h(e,A),u&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{u||te(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!d&&!t,children:[l&&(0,Q.jsx)(uu,{$checked:c,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,Q.jsx)(On,{size:10})}),(0,Q.jsxs)(bn,{children:[k?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:D}):(0,Q.jsx)(H,{children:e.place&&S.useIcons?(0,Q.jsx)(bs,{place:e.place,size:i}):(0,Q.jsx)(Zl,{entry:e.entry,size:i})}),e.git&&(0,Q.jsx)(Ou,{code:e.git,mark:!0,title:e.entry.isDirectory?Hl(x,e.git):Vl(x,e.git)}),e.repository&&(0,Q.jsx)(wu,{title:x(`git_repository`),children:(0,Q.jsx)(zn,{size:9})})]}),(0,Q.jsxs)(Jt,{children:[d?(0,Q.jsx)(ru,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,Q.jsx)(Lt,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(Ul,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ut,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ur,{size:9}),x(`encrypted`)]}),t&&(0,Q.jsxs)(Ut,{gap:4,tone:`danger`,title:Ml(x,t),children:[(0,Q.jsx)(Cu,{}),jl(x,t)]}),e.cut&&(0,Q.jsxs)(Mu,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Hn,{size:9}),x(`cut`)]}),(0,Q.jsx)(Yt,{children:e.entry.isDirectory?a===void 0?aa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:aa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:aa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:v(e.entry.size)})}),o&&e.entry.linkTarget&&(0,Q.jsxs)(Pu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(Fr,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function nu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=M();return(0,Q.jsx)(Q.Fragment,{children:t.map(t=>{let S=t.items.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.items.length<t.total;return(0,Q.jsxs)(mn,{children:[t.headerShown!==!1&&(0,Q.jsxs)(an,{children:[l&&m&&!E&&S.length>0&&(0,Q.jsx)(cn,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,Q.jsx)(On,{size:10}):T?(0,Q.jsx)(rn,{}):null}),x(t.label),(0,Q.jsx)(vn,{children:t.total??t.items.length}),(0,Q.jsx)(on,{})]}),(0,Q.jsx)(It,{$size:n,children:t.items.map(t=>(0,Q.jsx)(tu,{busy:Ni(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:Gt(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function ru({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,q.useRef)(null);return(0,q.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(Nu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var iu=(0,q.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=M(),E=Zi(),D=e.entry.fullPath;return(0,Q.jsxs)(bu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,Q.jsxs)(xu,{children:[a&&(0,Q.jsx)(sn,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,Q.jsx)(On,{size:10})}),e.place&&E.useIcons?(0,Q.jsx)(au,{children:(0,Q.jsx)(bs,{place:e.place,size:c})}):(0,Q.jsx)(Zl,{entry:e.entry,size:c}),g?(0,Q.jsx)(ru,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,Q.jsx)(Su,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(Ul,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ut,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ur,{size:9}),T(`encrypted`)]}),t&&(0,Q.jsxs)(Ut,{gap:4,tone:`danger`,title:Ml(T,t),children:[(0,Q.jsx)(Cu,{}),jl(T,t)]}),e.git&&(0,Q.jsx)(Ou,{code:e.git,title:e.entry.isDirectory?Hl(T,e.git):Vl(T,e.git)}),e.repository&&(0,Q.jsxs)(Ut,{tone:`violet`,title:T(`git_repository`),children:[(0,Q.jsx)(zn,{size:9}),T(`git`)]}),e.cut&&(0,Q.jsxs)(Mu,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Hn,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,Q.jsxs)(Pu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(Fr,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,Q.jsx)(Fu,{children:t.id===`tags`?(0,Q.jsx)(Iu,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,Q.jsx)(Lu,{$color:t,$ink:cc(t),children:e},e)}):(0,Q.jsx)(Ru,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(zu,{children:T(`broken`)}):t.id===`modified`?(0,Q.jsx)(fa,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)(fa,{value:e.entry.created}):Il(t.id,e.entry,f,p,T)},t.id))]})}),au=A.span`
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
`,ou=A.span`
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
`,su=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,cu=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,lu=A.span`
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
`,uu=A(sn)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,du=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,fu=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,pu=A.div`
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
`,mu=A.button`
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
`,hu=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,gu=A.div`
    flex: none;
`,_u=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,vu=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,yu=A.span`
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
`,bu=A.div`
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
`,xu=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Su=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Cu(){return(0,Q.jsx)(Wt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var wu=A.span`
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
`;function Tu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Eu(e){return`color-mix(in srgb, ${Tu(e)} 62%, var(--text-primary))`}function Du(e,t){return`color-mix(in srgb, ${Tu(e)} ${t}%, transparent)`}function Ou({code:e,title:t,mark:n=!1}){let r=n?ju:Au;return(0,Q.jsx)(ku,{$mark:n,title:t,children:Rl(e).map(t=>(0,Q.jsx)(r,{$tone:zl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var ku=A.span`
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
`,Au=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Du(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Du(e,12)};
    color: ${({$tone:e})=>Eu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ju=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Du(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Du(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Eu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Mu=A(Ut)`
    opacity: 0.85;
`,Nu=A.input`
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
`,Pu=A.span`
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
`,Fu=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Iu=A.button`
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
`,Lu=A.span`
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
`,Ru=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,zu=A.span`
    color: #fca5a5;
`,Bu=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Vu=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Hu=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Uu=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Wu=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Gu=A.button`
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
`,Ku=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${Pr}
    ${Tr}
`,qu=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ju=A.span`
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
`,Yu=A.button`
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
`,Xu=A.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,Zu=50,Qu=160;function $u({git:e}){let t=M(),n=(0,q.useRef)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(0),a=(0,q.useRef)(!1),[o,s]=(0,q.useState)(!1),[c,u]=(0,q.useState)(null),[d,f]=(0,q.useState)([]),[p,m]=(0,q.useState)(!1),[h,g]=(0,q.useState)(!1),[_,v]=(0,q.useState)(null),y=ed(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,q.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;g(!0),v(null);try{let t=await _a(e,n,Zu);if(o!==i.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,g(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),f([]),m(!1),a.current=!1,x(e.root,0,!0))},C=(0,q.useCallback)(()=>s(!1),[]),w=(0,q.useCallback)(()=>{p&&!a.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);Ht(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,q.useEffect)(()=>{s(!1)},[e.root]),(0,q.useEffect)(()=>{let e=r.current;o&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&w()},[o,d.length,p,h,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(sd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(zn,{size:11}),(0,Q.jsx)(cd,{children:b}),y===`synced`&&(0,Q.jsx)(ud,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(On,{size:9})}),y===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(ud,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(ud,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,Q.jsx)(ld,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(dd,{children:e.changed})]}),o&&c&&(0,Aa.createPortal)((0,Q.jsxs)(fd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(pd,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(zn,{size:12}),t(`git`)]}),(0,Q.jsx)(Yu,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsx)(md,{title:e.root,children:e.root}),(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{title:b,children:[(0,Q.jsx)(zn,{size:10}),b]}),e.upstream&&(0,Q.jsxs)(_d,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(vd,{$state:y,children:[y===`synced`&&(0,Q.jsx)(On,{size:9}),T]})]}),e.changed>0&&(0,Q.jsxs)(yd,{children:[(0,Q.jsx)(bd,{}),l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(xd,{children:[t(`commits`),d.length>0&&(0,Q.jsxs)(Sd,{children:[d.length,p?`+`:``]})]}),(0,Q.jsxs)(Cd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Qu&&w()},ref:r,children:[d.length===0&&!_&&(0,Q.jsx)(Nd,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,Q.jsx)(nd,{commit:e},e.hash)),h&&d.length>0&&(0,Q.jsx)(Id,{children:t(`git_loading_commits`)}),_&&(0,Q.jsxs)(Pd,{children:[(0,Q.jsx)(`span`,{children:_}),(0,Q.jsx)(Fd,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function ed(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function td(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function nd({commit:e}){let t=td(e),n=t.slice(0,2);return(0,Q.jsxs)(wd,{children:[(0,Q.jsxs)(Td,{children:[(0,Q.jsx)(Ed,{title:e.hash,children:e.short}),(0,Q.jsx)(Dd,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Od,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(kd,{children:`·`}),(0,Q.jsx)(fa,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Ad,{children:[n.map(e=>(0,Q.jsx)(jd,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(Md,{children:[`+`,t.length-n.length]})]})]})]})}function rd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function id(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var ad=`#58c982`,od=`#e7b341`,sd=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?id(ad,50):id(od,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?id(ad,10):id(od,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>rd(e===`synced`?ad:od)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?id(ad,70):id(od,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,cd=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ld=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${rd(od)};
`,ud=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>rd(e===`synced`?ad:od)};
`,dd=A.span`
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
`,fd=A(Ku)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,pd=A(qu)`
    gap: 10px;
    padding: 10px 12px;
`,md=A.div`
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
`,hd=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,gd=A.span`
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
`,_d=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vd=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?id(ad,50):id(od,55)};
    background: ${({$state:e})=>e===`synced`?id(ad,10):id(od,12)};
    color: ${({$state:e})=>rd(e===`synced`?ad:od)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,yd=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,bd=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,xd=A.div`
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
`,Sd=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Cd=A(Xu)`
    flex: 1;
    padding: 0 6px;
`,wd=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Td=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Ed=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Dd=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Od=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,kd=A.span`
    opacity: 0.6;
`,Ad=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,jd=A.span`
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
`,Md=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Nd=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Pd=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Fd=A.button`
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
`,Id=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Ld=1500,Rd=40;function zd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Bd(){let e=M(),t=(0,q.useRef)(null),[n,r]=(0,q.useState)(null),[i,a]=(0,q.useState)(!1),[o,s]=(0,q.useState)(null);(0,q.useEffect)(()=>{let e=!0,t=()=>Pe().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Ld);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,q.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,q.useCallback)(()=>a(!1),[]);return Ht(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Wd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(Gd,{$busy:f.length>0,children:(0,Q.jsx)(jn,{size:11})}),(0,Q.jsx)(Kd,{children:h>9?`9+`:h})]}),i&&o&&(0,Aa.createPortal)((0,Q.jsxs)(qd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Jd,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(jn,{size:12}),e(`background_tasks`)]}),(0,Q.jsx)(Yd,{children:h}),(0,Q.jsx)(Yu,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsxs)(Xu,{$gap:`8px`,$padding:`10px`,children:[(0,Q.jsx)(Vd,{busy:!0,glyph:(0,Q.jsx)(ef,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Q.jsx)(Vd,{glyph:(0,Q.jsx)(rr,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Q.jsx)(Vd,{glyph:(0,Q.jsx)(rr,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Q.jsx)(Vd,{glyph:(0,Q.jsx)(jn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Q.jsx)(Vd,{glyph:(0,Q.jsx)($n,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Q.jsx)(of,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Vd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Q.jsxs)(Xd,{$tone:r,children:[(0,Q.jsxs)(Zd,{$tone:r,children:[(0,Q.jsx)(Qd,{$tone:r,children:n}),e,(0,Q.jsx)($d,{$tone:r,children:t.length})]}),t.slice(0,Rd).map(e=>(0,Q.jsx)(Hd,{busy:i,path:e},e)),t.length>Rd&&(0,Q.jsxs)(af,{children:[`+`,t.length-Rd]})]})}function Hd({path:e,busy:t=!1}){let{name:n,parent:r}=zd(e);return(0,Q.jsxs)(tf,{$busy:t,title:e,children:[(0,Q.jsx)(nf,{children:n}),r&&(0,Q.jsx)(rf,{children:r})]})}var Ud=ne`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Wd=A.button`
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
`,Gd=A.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Kd=A.span`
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
`,qd=A(Ku)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Jd=A(qu)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,Yd=A.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,Xd=A.section`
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
`,Zd=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Qd=A.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,$d=A.span`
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
`,ef=A.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Ud} 1.35s ease-in-out infinite;
`,tf=A.div`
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
`,nf=A.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rf=A.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,af=A.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,of=A.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,sf={},cf=!1,lf=new Set;function uf(e){sf=e;for(let e of lf)e()}async function df(){let e=await Qc(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};uf(t)}function ff(){cf||(cf=!0,df().catch(()=>void 0),j.on(e=>{e.type===`share.peers`&&df().catch(()=>void 0)}))}function pf(e){return ff(),lf.add(e),()=>{lf.delete(e)}}var mf=()=>sf;function hf(){return(0,q.useSyncExternalStore)(pf,mf)}var gf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},_f=`yafm://`,vf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function yf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function bf(e){return`${_f}${e===`home`?`overview`:e}`}function xf(e){return yf(e)?vf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Sf(e){let t=e.trim();if(t.length===0)return null;if(!yf(t))return t;let n=vf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?bf(n):null}function Cf({location:e,size:t=13}){switch(xf(e)){case`home`:return(0,Q.jsx)(wn,{size:t});case`settings`:return(0,Q.jsx)(Nr,{size:t});case`recycle`:return(0,Q.jsx)(Un,{size:t});case`gallery`:return(0,Q.jsx)(rr,{size:t});default:return k(e)?(0,Q.jsx)(Dr,{size:t}):(0,Q.jsx)(rr,{size:t})}}function wf(e){return _(e)}function Tf(){let e=M(),t=hf();return n=>{let r=xf(n);return r?e(gf[r]):i(n,t)??wf(n)}}var Ef=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Df=`/assets/bloom-BpfZWiaG.mp4`,Of=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,kf=`/assets/drift-BRBSQL2_.mp4`,Af=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,jf=`/assets/ember-CtSz0YxR.mp4`,Mf=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Nf=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Pf=[{id:`builtin:video:drift`,name:`drift`,url:kf,poster:Of},{id:`builtin:video:ember`,name:`ember`,url:jf,poster:Af},{id:`builtin:video:bloom`,name:`bloom`,url:Df,poster:Ef}],Ff=Nf.map(e=>({...e,variants:Mf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Vf(Hf(e.id,t,!1)),lightUrl:Vf(Hf(e.id,t,!0))}))})),If=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Mf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Vf(Uf(e.id,t,!1)),lightUrl:Vf(Uf(e.id,t,!0))}))),Lf=new Map([...Ff.flatMap(e=>e.variants),...If].map(e=>[e.id,e])),Rf=new Map(Pf.map(e=>[e.id,e]));function zf(e,t=`dark`){if(Rf.has(e))return Rf.get(e).url;let n=Lf.get(e)??Lf.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Bf(e){return Rf.has(e)}function Vf(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Hf(e,t,n){return e===`dunes`?Yf(t,n):e===`tide`?Xf(t,n):Jf(t,n)}function Uf(e,t,n){return e===`skyline`?Gf(t,n):e===`orbit`?Kf(t,n):Wf(t,n)}function Wf({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Gf({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Kf({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function qf(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=qf(e),[o,s,c]=qf(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Jf({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Yf({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Xf({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Zf=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Qf(e){return Zf.test(e)}function $f({settings:e,theme:n}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):t(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=B(a),s=r?.startsWith(`builtin:`)?zf(r,n):i??o,c=i===null?a===null?r!==null&&Bf(r):Qf(a):Qf(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=`blur(${e?.backgroundBlur??Qe().backgroundBlur}px) saturate(${e?.backgroundSaturation??Qe().backgroundSaturation}%) brightness(${e?.backgroundBrightness??Qe().backgroundBrightness}%)`;return(0,Q.jsxs)(ep,{"aria-hidden":!0,children:[c?(0,Q.jsx)(np,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s,style:{filter:l}}):(0,Q.jsx)(tp,{src:s,style:{filter:l}}),(0,Q.jsx)(rp,{})]})}var ep=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,tp=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,np=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,rp=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function ip({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=M(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Ra({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(cp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Qr,{children:o(`protected_folder`)}),(0,Q.jsx)(lp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(up,{children:t.map(e=>(0,Q.jsxs)(dp,{children:[(0,Q.jsx)(fp,{children:e.path}),(0,Q.jsx)(pp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(mp,{children:ap(o,u,r??!1)}),(0,Q.jsx)(hp,{children:op(o,u)}),(0,Q.jsx)(gp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(ri,{children:[(0,Q.jsx)(Zr,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(_p,{disabled:c>0,onClick:a,type:`button`,children:c>0?sp(o,u,c):sp(o,u,0)})]})]})}),document.body)}function ap(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function op(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function sp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var cp=A($r)`
    width: min(560px, 100%);
`,lp=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,up=A.div`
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
`,dp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,fp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,pp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,mp=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,hp=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,gp=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,_p=A(ei)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function vp({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=M(),[c,l]=(0,q.useState)(t),[u,d]=(0,q.useState)(i??r?.[0]?.value),f=(0,q.useRef)(null);Ra({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,q.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(yp,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(bp,{as:`h3`,children:e}),(0,Q.jsx)(xp,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,Q.jsx)(Sp,{children:r.map(e=>(0,Q.jsx)(Cp,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,Q.jsxs)(wp,{children:[(0,Q.jsx)(ni,{onClick:a,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(Tp,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var yp=A($r)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,bp=A(Qr)`
    margin-bottom: 14px;
    font-size: 13px;
`,xp=A(Pa)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Sp=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Cp=A.button`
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
`,wp=A(ri)`
    margin-top: 18px;
`,Tp=A(Xr)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Ep(){let e=M(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(ze(e=>new Promise(t=>{r.current=t,n(e)})),()=>ze(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Ra({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(Dp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Qr,{children:e(`notice`)}),(0,Q.jsx)(Op,{children:t}),(0,Q.jsx)(ri,{children:(0,Q.jsx)(Zr,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Dp=A($r)`
    width: min(440px, 100%);
`,Op=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function kp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=M(),a=(0,q.useRef)(null),o=(0,q.useRef)(null),[s,c]=(0,q.useState)(null);return(0,q.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,q.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,q.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Aa.createPortal)((0,Q.jsxs)(Ap,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(fs).map(n=>(0,Q.jsx)(jp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:fs[n](16)},n)),(0,Q.jsx)(jp,{onClick:async()=>{let e=await ha(w);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(Ur,{size:13})}),r&&(0,Q.jsx)(jp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(wr,{size:12})})]}),document.body)]})}var Ap=A.div`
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
    ${Ir}
    transform-origin: top left;
`,jp=A.button`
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
`,Mp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Np({request:e}){let t=M(),n=(0,q.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,q.useState)(`general`),[s,c]=(0,q.useState)(e.items[0]),[l,u]=(0,q.useState)(s.name),[d,f]=(0,q.useState)(Wp(s,`ReadOnly`)),[p,m]=(0,q.useState)(Wp(s,`Hidden`)),[h,g]=(0,q.useState)(Wp(s,`Archive`)),[y,b]=(0,q.useState)(s.unixModeValue??0),[x,S]=(0,q.useState)(!1),[C,w]=(0,q.useState)(null),[T,E]=(0,q.useState)(null),[D,O]=(0,q.useState)(!1),ee=(0,q.useRef)(!1),[k,A]=(0,q.useState)(null),[te,ne]=(0,q.useState)(0),[j,re]=(0,q.useState)(``),[N,ie]=(0,q.useState)([]),[P,ae]=(0,q.useState)({}),[oe,se]=(0,q.useState)(!1),[ce,le]=(0,q.useState)(!1),[ue,de]=(0,q.useState)(!1),fe=(0,q.useRef)(!1),pe=r&&!s.error,me=r&&!s.directory&&!s.error,F=pe&&l.trim()!==s.name,he=pe&&i&&(d!==Wp(s,`ReadOnly`)||p!==Wp(s,`Hidden`)||!s.directory&&h!==Wp(s,`Archive`)),I=pe&&!i&&y!==(s.unixModeValue??0),ge=pe&&!i&&(I||oe&&s.directory),_e=k!==null&&!zp(N,k.tags),ve=k!==null&&te!==k.rating,ye=k!==null&&j!==(k.comment??``),be=k!==null&&!Bp(P,k.colors),xe=_e||ve||ye||be,Se=F||he||ge||xe,Ce=e=>{c(e),u(e.name),f(Wp(e,`ReadOnly`)),m(Wp(e,`Hidden`)),g(Wp(e,`Archive`)),b(e.unixModeValue??0)},we=async()=>{if(!Se||x)return!0;S(!0),w(null);try{let e=s.path;if(F){let n=await Mt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||ge){let n=await $e({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?oe:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await rt({path:e,tags:_e?N:void 0,rating:ve?te:void 0,comment:ye?j:void 0,colors:be?P:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...N],rating:te,comment:j.length>0?j:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:P[e.name]??e.color})),colors:{...P}})}if(F&&!he&&!I){let t=await ct(e);t&&Ce(t)}return!0}finally{S(!1)}},L=()=>bt(),Te=async()=>{await we()&&L()};(0,q.useEffect)(()=>{a===`hashes`&&!ee.current&&me&&(ee.current=!0,O(!0),ot(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,me,s.path]),(0,q.useEffect)(()=>{a===`details`&&!fe.current&&r&&(fe.current=!0,at(s.path).then(e=>{e&&(A(e),ne(e.rating),re(e.comment??``),ie(e.tags),ae(e.colors))},()=>void 0))},[a,r,s.path]);let Ee=async()=>{let e=await ct(s.path);e&&Ce(e)},De=async e=>{if(de(!1),!pe)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=_(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await R(n,r,i)?(c(e=>({...e,iconSource:i})),qe()):w(t(`could_not_change_the_properties`))};return Ra({onCancel:bt,initialFocus:n}),(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&L()},children:(0,Q.jsxs)(Kp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(qp,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Yp,{disabled:!pe,onClick:()=>de(e=>!e),title:pe?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(Up,{info:s})}),ue&&(0,Q.jsx)(kp,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void De(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Q.jsxs)(Xp,{children:[(0,Q.jsx)(Qp,{"aria-label":t(`name`),disabled:!pe,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Te()},spellCheck:!1,value:l}),(0,Q.jsx)($p,{children:aa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Yp,{children:(0,Q.jsx)(rr,{size:30})}),(0,Q.jsxs)(Xp,{children:[(0,Q.jsx)(Zp,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)($p,{children:t(`selection`)})]})]})}),(0,Q.jsx)(em,{}),r&&(0,Q.jsxs)(tm,{role:`tablist`,children:[(0,Q.jsx)(nm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(nm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,Q.jsx)(nm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(nm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(rm,{children:[r?s.error?(0,Q.jsx)(Jm,{children:s.error}):a===`general`?(0,Q.jsx)(Pp,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:pe,onRefresh:()=>void Ee(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,Q.jsx)(Fp,{info:s,editable:pe&&k!==null,allTags:k?.allTags??[],tags:N,colors:P,rating:te,comment:j,onTags:ie,onColors:ae,onRating:ne,onComment:re}):a===`hashes`?(0,Q.jsx)(Ip,{hashes:T,hashing:D}):(0,Q.jsx)(Lp,{info:s,mode:y,recursive:oe,advanced:ce,onAdvanced:le,onRecursive:se,onChange:b}):(0,Q.jsx)(Wm,{children:e.items.map(e=>(0,Q.jsxs)(Gm,{children:[(0,Q.jsx)(Km,{title:e.path,children:e.name}),(0,Q.jsx)(qm,{children:e.error?e.error:e.directory?t(`folder`):v(e.size)})]},e.path))}),C&&(0,Q.jsx)(Jm,{children:C})]}),(0,Q.jsx)(em,{}),(0,Q.jsxs)(Ym,{children:[i&&(0,Q.jsx)(Zm,{onClick:()=>void nt(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Xm,{}),(0,Q.jsx)(Qm,{disabled:x,onClick:()=>void Te(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Qm,{disabled:x,onClick:L,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Qm,{disabled:x||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Pp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=M(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,Q.jsxs)(am,{children:[(0,Q.jsxs)(om,{children:[(0,Q.jsx)(sm,{children:u(`general`)}),(0,Q.jsx)(cm,{onClick:o,title:u(`refresh`),type:`button`,children:(0,Q.jsx)(fr,{size:12})})]}),(0,Q.jsxs)(im,{children:[(0,Q.jsx)(Vp,{label:u(`type`),value:aa(e.name,e.directory,e.linkTarget,u)}),(0,Q.jsx)(Vp,{label:u(`location`),value:d,wrap:!0}),(0,Q.jsx)(Vp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:v(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(Vp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(Vp,{label:u(`size_on_disk`),value:v(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(Vp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(Vp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(Vp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,Q.jsx)(Vp,{label:u(`attributes`),value:(0,Q.jsxs)(Nm,{children:[(0,Q.jsx)(Hp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,Q.jsx)(Hp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,Q.jsx)(Hp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,Q.jsx)(Vp,{label:u(`attributes`),value:e.attributes.map(e=>Gp(u,e)).join(`, `)||`—`}),(0,Q.jsx)(Vp,{label:u(`created`),value:(0,Q.jsx)(Rp,{value:e.created})}),(0,Q.jsx)(Vp,{label:u(`modified`),value:(0,Q.jsx)(Rp,{value:e.modified})}),(0,Q.jsx)(Vp,{label:u(`accessed`),value:(0,Q.jsx)(Rp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(um,{children:[(0,Q.jsxs)(dm,{children:[(0,Q.jsx)(`span`,{children:u(`free_space`)}),(0,Q.jsxs)(`span`,{children:[v(e.volumeFree),` / `,v(e.volumeTotal)]})]}),(0,Q.jsx)(Kt,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:b(p),track:`var(--bg-input)`}),(0,Q.jsxs)(fm,{children:[Math.round((1-p)*100),`%`]})]})]})}function Fp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=M(),[f,p]=(0,q.useState)(``),[m,h]=(0,q.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(am,{children:[(0,Q.jsx)(om,{children:(0,Q.jsx)(sm,{children:d(`details`)})}),(0,Q.jsxs)(im,{children:[(0,Q.jsx)(Vp,{label:d(`type`),value:aa(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(Vp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(Vp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(Vp,{label:d(`permissions`),value:(0,Q.jsx)(Fm,{children:e.unixMode})})]}),(0,Q.jsxs)(pm,{children:[(0,Q.jsx)(mm,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(gm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(_m,{children:[(0,Q.jsx)(Vs,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(vm,{$color:n,$ink:cc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(On,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(hm,{children:[(0,Q.jsx)(Vs,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)(ym,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(bm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(Ur,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(pm,{children:[(0,Q.jsx)(mm,{children:d(`rating`)}),(0,Q.jsx)(xm,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(Sm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(Nn,{size:16})},e))})]}),(0,Q.jsxs)(pm,{children:[(0,Q.jsx)(mm,{children:d(`comment`)}),(0,Q.jsx)(Cm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Ip({hashes:e,hashing:t}){let n=M(),[r,i]=(0,q.useState)(``);if(t||!e)return(0,Q.jsxs)(Im,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Jm,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(im,{children:a.map(e=>(0,Q.jsx)(Vp,{label:e.name,value:(0,Q.jsxs)(Lm,{children:[(0,Q.jsx)(Rm,{children:e.value}),(0,Q.jsx)(zm,{onClick:()=>void qt(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(Tn,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(Bm,{children:[(0,Q.jsx)(Vm,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(Hm,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(Um,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Lp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=M(),c=(0,q.useMemo)(()=>Mp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Mp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Mp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(am,{children:[(0,Q.jsx)(om,{children:(0,Q.jsx)(sm,{children:s(`permissions`)})}),(0,Q.jsxs)(im,{children:[(0,Q.jsx)(Vp,{label:s(`permissions`),value:(0,Q.jsx)(Fm,{children:c})}),e.owner&&(0,Q.jsx)(Vp,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(Vp,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(pm,{children:[(0,Q.jsx)(mm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(wm,{children:[(0,Q.jsx)(Tm,{children:s(e)}),(0,Q.jsx)(Em,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(pm,{children:[(0,Q.jsxs)(Dm,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(Om,{children:[(0,Q.jsx)(Am,{}),(0,Q.jsx)(Am,{children:s(`read`)}),(0,Q.jsx)(Am,{children:s(`write`)}),(0,Q.jsx)(Am,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(km,{children:[(0,Q.jsx)(Am,{children:s(e)}),Mp.filter(t=>t.group===e).map(e=>(0,Q.jsx)(Am,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(pm,{children:(0,Q.jsx)(Hp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Rp({value:e}){let t=(0,q.useSyncExternalStore)(ua,da),n=O(e),r=h(e,t);return(0,Q.jsxs)(`span`,{children:[n,r!==n&&(0,Q.jsxs)(lm,{children:[` · `,r]})]})}function zp(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Bp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Vp({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(jm,{children:e}),(0,Q.jsx)(Mm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Hp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(Pm,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Up({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Be(n),i=De(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(ra,{name:t.slice(5),size:30}):r?(0,Q.jsx)(Jp,{alt:``,src:r}):i?(0,Q.jsx)(Jp,{alt:``,src:i}):e.directory?(0,Q.jsx)(rr,{size:30}):(0,Q.jsx)(tr,{size:30})}function Wp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Gp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Kp=A($r)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,qp=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Jp=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Yp=A.button`    display: grid;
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
`,Xp=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Zp=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qp=A(Fa)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,$p=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,em=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,tm=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,nm=A.button`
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
`,rm=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,im=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,am=A.div`
    display: flex;
    flex-direction: column;
`,om=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,sm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,cm=A.button`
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
`,lm=A.span`
    color: var(--text-muted);
`,um=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,dm=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,fm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,pm=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,mm=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,hm=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,gm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,_m=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,vm=A.button`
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
`,ym=A(Fa)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,bm=A(ii)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,xm=A.div`
    display: flex;
    gap: 2px;
`,Sm=A.button`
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
`,Cm=A.textarea`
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
`,wm=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Tm=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Em=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Dm=A.button`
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
`,Om=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,km=A.div`
    display: contents;
`,Am=A.div`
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
`,jm=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Mm=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Nm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Pm=A.label`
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
`,Fm=A.span`
    font-family: var(--font-mono);
`,Im=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Lm=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Rm=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,zm=A.button`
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
`,Bm=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Vm=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Hm=A(Fa)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Um=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Wm=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Gm=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Km=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qm=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Jm=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Ym=A(ri)`
    align-items: center;
    padding: 10px 14px;
`,Xm=A.div`
    flex: 1;
`,Zm=A.button`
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
`,Qm=A(Zr)`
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
`,$m=`yafm.conflicts.last`;function eh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function th({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=M(),c=(r?eh(Zt($m)):null)??eh(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Ra({onCancel:()=>i(null),initialFocus:d}),(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Q.jsxs)(rh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(ih,{children:[(0,Q.jsx)(ah,{children:a??s(`copy_conflicts`)}),(0,Q.jsx)(oh,{children:o??(0,Q.jsxs)(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(fh,{children:[(0,Q.jsx)(ph,{children:s(`apply_to_all`)}),(0,Q.jsx)(Sh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(Sh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,Q.jsx)(Sh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,Q.jsx)(sh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(ch,{children:[(0,Q.jsxs)(lh,{children:[(0,Q.jsxs)(uh,{title:e.source,children:[(0,Q.jsx)(nh,{directory:e.directory,path:e.source}),(0,Q.jsx)(mh,{children:e.name})]}),(0,Q.jsx)(dh,{children:`→`}),(0,Q.jsxs)(uh,{title:e.destination,children:[(0,Q.jsx)(nh,{directory:e.directory,path:e.destination}),(0,Q.jsx)(mh,{children:e.name})]}),e.samePath?(0,Q.jsx)(gh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(hh,{$older:!1,$newer:!1}):(0,Q.jsx)(hh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(_h,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(vh,{children:s(`source`)}),(0,Q.jsx)(vh,{children:s(`destination`)}),(0,Q.jsxs)(yh,{children:[s(`modified`),n&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(bh,{$new:a,children:O(e.sourceModified)}),(0,Q.jsx)(bh,{$new:i,children:e.targetModified>0?O(e.targetModified):`—`}),(0,Q.jsxs)(yh,{children:[s(`created`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(bh,{$new:o,children:O(e.sourceCreated)}),(0,Q.jsx)(bh,{$new:c,children:e.targetCreated>0?O(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(yh,{children:s(`size`)}),(0,Q.jsx)(bh,{$new:e.sourceSize>e.targetSize,children:v(e.sourceSize)}),(0,Q.jsx)(bh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?v(e.targetSize):`—`})]})]}),(0,Q.jsxs)(xh,{children:[(0,Q.jsx)(Sh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(Sh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Q.jsx)(Sh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(Ch,{children:[(0,Q.jsx)(wh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(Th,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(gh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(Eh,{children:[(0,Q.jsx)(Dh,{}),(0,Q.jsx)(Oh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Q.jsx)(kh,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Xt($m,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function nh({path:e,directory:t}){let n=De(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(rr,{size:22}):(0,Q.jsx)(tr,{size:22})}var rh=A($r)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,ih=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,ah=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,oh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,sh=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,ch=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,lh=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,uh=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,dh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,fh=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,ph=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,mh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hh=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,gh=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,_h=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,vh=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,yh=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,bh=A.span`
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
`,xh=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Sh=A.button`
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
`,Ch=A.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,wh=A(Fa)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Th=A(ii)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Eh=A(ri)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Dh=A.div`
    flex: 1;
`,Oh=A(Zr)`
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
`,kh=A(Oh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Ah(){let e=M(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>gi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&j.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(uo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function jh(){let e=M(),[t,n]=(0,q.useState)(null),[r,i]=(0,q.useState)(``),a=(0,q.useRef)(null),o=(0,q.useRef)(null);(0,q.useEffect)(()=>(We((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>We(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Ra({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(Mh,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Qr,{children:e(`archive_password`)}),(0,Q.jsx)(Nh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(Ph,{title:t.archive,children:t.archive}),(0,Q.jsx)(Fh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(Ih,{children:[(0,Q.jsx)(Zr,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(Xr,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Mh=A($r)`
    width: min(430px, 100%);
`,Nh=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Ph=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fh=A(Pa)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Ih=A(ri)`
    margin-top: 16px;
`;function Lh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=M(),v=(0,q.useRef)(null),y=c??_(`search_this_folder`);(0,q.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(Rh,{children:[(0,Q.jsx)(qr,{}),(0,Q.jsx)(zh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Bh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(Vh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(On,{size:12})}),(0,Q.jsx)(Vh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(Wr,{size:12})}),(0,Q.jsx)(Vh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(Wr,{size:12})})]}),(0,Q.jsx)(Hh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(Hh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(Uh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(Ln,{size:12}):(0,Q.jsx)(nr,{size:12})}),(0,Q.jsx)(Vh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(wr,{size:12})})]})}var Rh=A.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Pr}
    color: var(--text-muted);
    ${hr}
`,zh=A.input`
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
`,Bh=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Vh=A.button`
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
`,Hh=A.button`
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
`,Uh=A(Hh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Wh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=M(),s=Zi(),[l,u]=(0,q.useState)(!1),[d,f]=(0,q.useState)(``),[p,m]=(0,q.useState)([]),[h,g]=(0,q.useState)(0),[_,v]=(0,q.useState)(null),[y,b]=(0,q.useState)(null),x=hf(),S=(0,q.useRef)(null),C=(0,q.useRef)(null),w=(0,q.useRef)(0),T=c(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,q.useEffect)(()=>{l||f(e.replace(/\\/g,`/`))},[e,l]),(0,q.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),u(!0))},[r,e]),(0,q.useEffect)(()=>{l&&S.current?.select()},[l]),(0,q.useEffect)(()=>{if(!l)return;let e=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[l]);let D=()=>{f(e.replace(/\\/g,`/`)),u(!0)},O=t=>{let n=d.trim(),r=!!(t?.ctrlKey||t?.metaKey);u(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,q.useEffect)(()=>{if(!l){m([]);return}let e=Jh(d);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{Ne(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[d,l]);let ee=(e,t=!1)=>{u(!1),i(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!l){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[l]),l)return(0,Q.jsxs)(eg,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Q.jsxs)(ig,{children:[(0,Q.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?ee(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(p.length>0?m([]):u(!1))},ref:S,spellCheck:!1,value:d}),(0,Q.jsx)(La,{onClick:()=>u(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(wr,{size:12})}),(0,Q.jsx)(La,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(On,{size:14})})]}),p.length>0&&_&&(0,Aa.createPortal)((0,Q.jsx)(tg,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,Q.jsxs)(ng,{$active:t===h,onClick:t=>ee(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,Q.jsx)(bc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(rg,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:Gh(e,E)??qh(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Yh,{onClick:D,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,Q.jsxs)(Xh,{$last:n===k.length-1,children:[n>0&&(0,Q.jsx)(Qh,{children:(0,Q.jsx)(Wr,{size:9})}),(0,Q.jsxs)($h,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(Zh,{children:(0,Q.jsx)(bs,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(Zh,{children:t.icon}),t.label]})]},t.path))}),y&&(0,Q.jsx)(un,{items:[{label:o(`open`),icon:(0,Q.jsx)(yr,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(Ur,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(Tn,{size:14}),separatorBefore:!0,onSelect:()=>void qt(y.path)},...yf(y.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void dt(y.path)},{label:o(`properties`),icon:(0,Q.jsx)(Nr,{size:14}),onSelect:()=>void ut([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function Gh(e,t){let n=c(e);if(!n)return null;let r=u(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(Qn,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Kh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function qh(t,n){let r=Kh(t),i=-1,a=null;for(let t of Object.values(n)){if(t.name.trim().length===0)continue;let n=r.findIndex(n=>e(n.path,t.path));n>i&&(i=n,a=t)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function Jh(e){if(yf(e)||s(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Yh=A.div`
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
`,Xh=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Zh=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Qh=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,$h=A.button`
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
`,eg=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,tg=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Pr}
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
`,ng=A.button`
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
`,rg=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ig=A(Ia)`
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
`;function ag({places:t,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:m}){let[h,g]=(0,q.useState)([]),_=M(),[y,x]=(0,q.useState)(null),S=Zi();(0,q.useEffect)(()=>{L().then(e=>{x(e),g(hs(e,s).filter(e=>e.pinned))},()=>{x(null),g([])})},[c,s]),(0,q.useEffect)(()=>{if(!j.available)return;let e=h.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return j.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>j.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[h,s]);let C=o===`files`;return(0,Q.jsxs)(pg,{ref:f,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(mg,{children:[!u.includes(`home`)&&(0,Q.jsxs)(yg,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>m(`home`,Ui(e)),title:_(`overview`),type:`button`,children:[(0,Q.jsx)(mr,{}),(0,Q.jsx)(xg,{children:_(`overview`)})]}),!u.includes(`recycle`)&&(0,Q.jsxs)(yg,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>m(`recycle`,Ui(e)),title:_(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(Un,{}),(0,Q.jsx)(xg,{children:_(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,Q.jsxs)(yg,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>m(`gallery`,Ui(e)),title:_(`gallery`),type:`button`,children:[(0,Q.jsx)(zr,{}),(0,Q.jsx)(xg,{children:_(`gallery`)})]}),!u.includes(`history`)&&(0,Q.jsxs)(yg,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>m(`history`,Ui(e)),title:_(`history`),type:`button`,children:[(0,Q.jsx)($n,{}),(0,Q.jsx)(xg,{children:_(`history`)})]})]}),h.filter(e=>!d.includes(e.kind)).map(o=>(0,Q.jsxs)(gg,{children:[(0,Q.jsxs)(yg,{as:`div`,$active:!1,children:[(0,Q.jsx)(bg,{children:(0,Q.jsx)(ys,{panel:o,size:16})}),(0,Q.jsx)(xg,{children:_(o.title)})]}),(0,Q.jsx)(_g,{children:(0,Q.jsxs)(vg,{children:[o.kind===`quick`&&vs(o,t,y).map(t=>(0,Q.jsxs)(yg,{$active:C&&e(a,t.path),"data-sidebar-active":C&&e(a,t.path)?`true`:void 0,onClick:e=>p(t.path,Ui(e)),title:t.path,type:`button`,children:[(0,Q.jsx)(bs,{place:t}),(0,Q.jsx)(xg,{children:t.name})]},t.path)),o.kind===`recent`&&r.slice(0,i).map(t=>{let n=Qi(S,t.path);return(0,Q.jsxs)(yg,{$active:C&&e(a,t.path),onClick:e=>t.isDirectory?p(t.path,Ui(e)):void Ce(t.path),title:t.path,type:`button`,children:[n&&S.useIcons?(0,Q.jsx)(bs,{place:n}):(0,Q.jsx)(bc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:18}),(0,Q.jsx)(xg,{children:n?.name||t.name})]},t.path)}),o.kind===`frequent`&&(0,Q.jsx)(cg,{historyVersion:l,onNavigate:p}),o.kind===`drives`&&n.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0;return(0,Q.jsxs)(yg,{$active:C&&e(a,t.name),onClick:e=>p(t.name,Ui(e)),title:t.name,type:`button`,children:[(0,Q.jsx)(Xn,{}),(0,Q.jsxs)(xg,{children:[T(t),(0,Q.jsxs)(Sg,{children:[v(t.freeSpace),` free`]}),(0,Q.jsx)(Cg,{duration:130,ratio:n,tone:b(n)})]})]},t.name)}),o.kind===`favorites`&&(0,Q.jsx)(ug,{favorites:y?.favorites??[],onNavigate:p}),o.kind===`share`&&(0,Q.jsx)(lg,{onNavigate:p}),o.kind===`folder`&&(0,Q.jsx)(dg,{onNavigate:p,path:o.path||s})]})})]},o.id)),!u.includes(`settings`)&&(0,Q.jsx)(hg,{children:(0,Q.jsxs)(yg,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>m(`settings`,Ui(e)),title:_(`settings`),type:`button`,children:[(0,Q.jsx)(Nr,{}),(0,Q.jsx)(xg,{children:_(`settings`)})]})})]})}var og=10,sg=40;function cg({historyVersion:e=0,onNavigate:t}){let n=M(),[r,i]=(0,q.useState)(null),a=Zi();return(0,q.useEffect)(()=>{Ze().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Qi(a,e.path);return(0,Q.jsxs)(yg,{$active:!1,onClick:n=>t(e.path,Ui(n)),title:l(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(bs,{place:r}):(0,Q.jsx)(bc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(xg,{children:r?.name||e.name})]},e.path)})}function lg({onNavigate:e}){let t=M(),[n,r]=(0,q.useState)(null);(0,q.useEffect)(()=>{Qc().then(r,()=>r([]))},[]),(0,q.useEffect)(()=>j.on(e=>{e.type===`share.peers`&&Qc().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)(yg,{as:`div`,$active:!1,children:(0,Q.jsx)(xg,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)(yg,{$active:!1,onClick:r=>e(u(t.id,n.id),Ui(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(Qn,{size:16}),(0,Q.jsxs)(xg,{children:[n.name,(0,Q.jsx)(Sg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function ug({favorites:e,onNavigate:t}){let n=M(),r=Zi();return e.length===0?(0,Q.jsx)(yg,{as:`div`,$active:!1,children:(0,Q.jsx)(xg,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=Qi(r,e.path);return(0,Q.jsxs)(yg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Ui(n)):void Ce(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(bs,{place:n}):(0,Q.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(xg,{children:n?.name||e.name})]},e.path)})})}function dg({path:t,onNavigate:n}){let[r,i]=(0,q.useState)(null);(0,q.useEffect)(()=>{t&&(i(null),Ne(t,!1).then(i,()=>i(null)))},[t]),(0,q.useEffect)(()=>{if(t&&j.available)return gi(`fs.changed`,n=>{typeof n?.path==`string`&&e(n.path,t)&&Ne(t,!1).then(i,()=>void 0)})},[t]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,og),s=a.filter(e=>!e.isDirectory).slice(0,sg);return(0,Q.jsxs)(Q.Fragment,{children:[o.map(e=>(0,Q.jsx)(fg,{entry:e,onNavigate:n},e.fullPath)),s.map(e=>(0,Q.jsx)(fg,{entry:e,onNavigate:n},e.fullPath))]})}function fg({entry:e,onNavigate:t}){let n=Zi(),r=Qi(n,e.fullPath);return(0,Q.jsxs)(yg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Ui(n)):void Ce(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(bs,{place:r}):(0,Q.jsx)(bc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(xg,{children:r?.name||e.name})]})}var pg=A.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Sg},
    &:not(:hover):not(:focus-within) ${()=>Cg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,mg=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,hg=A(mg)`
    margin-top: auto;
`,gg=A.div`
    display: flex;
    flex-direction: column;
`,_g=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${pg}:hover ${gg}:hover > &,
    ${pg}:focus-within ${gg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,vg=A.div`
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
`,yg=A.button`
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
`,bg=A.span`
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
`,xg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sg=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Cg=A(Kt)`
    margin-top: 1px;
`;function wg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),o=Tf(),s=(0,q.useRef)(null),c=r;return Ht(s,()=>c(!1),{enabled:n}),(0,Q.jsxs)(Tg,{ref:s,children:[(0,Q.jsx)(Gu,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(Mn,{size:15})}),n&&(0,Q.jsxs)(Ku,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(qu,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(Mn,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(Yu,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),e.length===0?(0,Q.jsx)(Ag,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(Xu,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=xf(n);return(0,Q.jsxs)(Eg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(Cf,{location:n}),(0,Q.jsxs)(Dg,{children:[(0,Q.jsx)(Og,{children:o(n)}),(0,Q.jsx)(kg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Tg=A.div`
    position: relative;
    display: flex;
`,Eg=A.button`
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
`,Dg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Og=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kg=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ag=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function jg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=M(),u=(0,q.useRef)(null),d=s;return Ht(u,()=>d(!1),{enabled:o}),(0,Q.jsxs)(Ng,{ref:u,children:[(0,Q.jsx)(Gu,{$active:o,onClick:()=>d(!o),title:c(`all_tabs`),type:`button`,children:(0,Q.jsx)(Kn,{size:15})}),o&&(0,Q.jsxs)(Ku,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Q.jsxs)(qu,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(Kn,{size:12}),c(`all_tabs`)]}),(0,Q.jsx)(Yu,{onClick:()=>d(!1),title:c(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsxs)(Xu,{children:[(0,Q.jsx)(Pg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Q.jsxs)(Fg,{onClick:()=>{d(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(Ig,{children:(0,Q.jsx)(Mg,{tab:e})}),(0,Q.jsxs)(Lg,{children:[(0,Q.jsxs)(Rg,{children:[e.pinned&&(0,Q.jsx)(zg,{children:(0,Q.jsx)(br,{size:9})}),e.title]}),(0,Q.jsxs)(Vg,{children:[n&&(0,Q.jsxs)(Hg,{children:[(0,Q.jsx)(Ug,{$color:n.color}),n.name]}),(0,Q.jsx)(Bg,{children:e.path})]})]})]},e.id)}),(0,Q.jsx)(Pg,{children:c(`saved_groups`)}),n.length===0?(0,Q.jsx)(Gg,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Q.jsxs)(Fg,{onClick:()=>{d(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Q.jsx)(Ig,{children:(0,Q.jsx)(Wg,{$color:e.color})}),(0,Q.jsxs)(Lg,{children:[(0,Q.jsx)(Rg,{children:e.name}),(0,Q.jsx)(Bg,{children:l(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Q.jsxs)(Kg,{onClick:e=>{d(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Q.jsx)($n,{size:14}),c(`history`)]})]})]})}function Mg({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(wn,{size:13});case`settings`:return(0,Q.jsx)(Nr,{size:13});case`recycle`:return(0,Q.jsx)(Un,{size:13});case`gallery`:return(0,Q.jsx)(zr,{size:13});case`history`:return(0,Q.jsx)($n,{size:13});default:return e.archive?(0,Q.jsx)(Dr,{size:13}):(0,Q.jsx)(rr,{size:13})}}var Ng=A.div`
    position: relative;
    display: flex;
`,Pg=A.span`
    padding: 9px 12px 5px;
    ${Rt}
    font-size: 9px;
`,Fg=A.button`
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
`,Ig=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Lg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Rg=A.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Bg=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vg=A.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Hg=A.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Ug=A.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Wg=A.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Gg=A.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Kg=A.button`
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
`,qg=A.span`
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
`;function Jg({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=M(),s=(0,q.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return Ht(s,()=>i(!1),{enabled:r}),(0,Q.jsxs)(Xg,{ref:s,children:[(0,Q.jsxs)(Zg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?l(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Q.jsx)(jn,{size:13}),u>0&&(0,Q.jsx)(qg,{children:u>9?`9+`:u})]}),r&&(0,Q.jsxs)(Ku,{$maxHeight:`396px`,$width:`348px`,children:[(0,Q.jsxs)(Qg,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(jn,{size:12}),o(`status_center`)]}),(0,Q.jsxs)($g,{children:[(0,Q.jsx)(e_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Q.jsx)(Yu,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]})]}),e.length===0?(0,Q.jsx)(t_,{children:o(`no_operations_yet`)}):(0,Q.jsx)(Xu,{$padding:`4px`,children:e.map(e=>(0,Q.jsx)(Yg,{onCancel:n,task:e},e.id))})]})]})}function Yg({task:e,onCancel:t}){let n=M(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Q.jsxs)(n_,{children:[(0,Q.jsxs)(r_,{children:[(0,Q.jsx)(i_,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(On,{size:10}):e.state===`failed`?(0,Q.jsx)(wr,{size:10}):(0,Q.jsx)(Wt,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Q.jsx)(a_,{title:e.label,children:e.label}),s&&(0,Q.jsx)(o_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Q.jsxs)(o_,{children:[v(e.bytesDone),` / `,v(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(o_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Q.jsx)(s_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Q.jsx)(wr,{size:9})})]}),o&&(0,Q.jsx)(c_,{children:(0,Q.jsx)(l_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Q.jsx)(u_,{children:e.error})]})}var Xg=A.div`
    position: relative;
    display: flex;
`,Zg=A(Gu)`
    position: relative;
`,Qg=A(qu)`
    gap: 10px;
`,$g=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,e_=A.button`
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
`,t_=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,n_=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${kr}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,r_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,i_=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,a_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,o_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,s_=A.button`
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
`,c_=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,l_=A.div`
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
`,u_=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function d_(){if(!j.available)return[];try{return(await xe.readBlock(`/history`)).rows.map(e=>{let t=p_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await j.request(`fs.history.list`)).entries}}async function f_(e){return j.available?(await j.request(`fs.history.undoTo`,{id:e})).ok:!1}function p_(e){return typeof e==`string`?e:``}function m_({open:e,onOpenChange:t,shortcut:n=``}){let r=M(),[i,a]=(0,q.useState)([]),[o,s]=(0,q.useState)(!1),c=(0,q.useRef)(null),l=t,u=()=>void d_().then(a,()=>a([]));(0,q.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),Ht(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await f_(e),u()}finally{s(!1)}};return(0,Q.jsxs)(__,{ref:c,children:[(0,Q.jsx)(Gu,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)($n,{size:14})}),e&&(0,Q.jsxs)(Ku,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(qu,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)($n,{size:12}),r(`history`)]}),(0,Q.jsx)(Yu,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),i.length===0?(0,Q.jsx)(T_,{children:r(`no_operations_yet`)}):(0,Q.jsx)(Xu,{children:i.map(e=>(0,Q.jsxs)(v_,{children:[(0,Q.jsxs)(y_,{children:[(0,Q.jsxs)(b_,{children:[(0,Q.jsx)(g_,{label:e.label}),h_(r,e.label)]}),(0,Q.jsx)(x_,{children:p(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(S_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(C_,{children:(0,Q.jsx)(w_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function h_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function g_({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(Un,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(Tn,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(Or,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(Dr,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(Ur,{size:13}):(0,Q.jsx)(yr,{size:13})}var __=A.div`
    position: relative;
    display: flex;
`,v_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,y_=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,b_=A.span`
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
`,x_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,S_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,C_=A.div`
    display: flex;
    justify-content: flex-end;
`,w_=A(ii)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,T_=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,E_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(E_||{}),D_=[0,1],O_=[1,0],k_=[2,3],A_=[3,2],j_={L:D_,M:O_,Q:k_,H:A_},M_=/^\d*$/,N_=/^[A-Z0-9 $%*+./:-]*$/,P_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,F_=1,I_=40,L_=3,R_=3,z_=40,B_=10,V_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],H_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],U_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<F_||e>I_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,E_.Timing),this.setFunctionModule(e,6,e%2==0,E_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,G_(r,e));this.setFunctionModule(8,7,G_(r,6)),this.setFunctionModule(8,8,G_(r,7)),this.setFunctionModule(7,8,G_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,G_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,G_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,G_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=G_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,E_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,E_.Alignment)}setFunctionModule(e,t,n,r=E_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==ov(t,n))throw RangeError(`Invalid argument`);let r=H_[n[0]][t],i=V_[n[0]][t],a=Math.floor(av(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=sv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=cv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(av(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=G_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=L_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*z_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*z_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=L_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*z_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*z_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=R_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*B_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function W_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function G_(e,t){return!!(e>>>t&1)}var K_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},q_=[1,10,12,14],J_=[2,9,11,13],Y_=[4,8,16,16];function X_(e,t){return e[Math.floor((t+7)/17)+1]}function Z_(e){let t=[];for(let n of e)W_(n,8,t);return new K_(Y_,e.length,t)}function Q_(e){if(!tv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);W_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new K_(q_,e.length,t)}function $_(e){if(!nv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=P_.indexOf(e.charAt(n))*45;r+=P_.indexOf(e.charAt(n+1)),W_(r,11,t)}return n<e.length&&W_(P_.indexOf(e.charAt(n)),6,t),new K_(J_,e.length,t)}function ev(e){return e===``?[]:tv(e)?[Q_(e)]:nv(e)?[$_(e)]:[Z_(iv(e))]}function tv(e){return M_.test(e)}function nv(e){return N_.test(e)}function rv(e,t){let n=0;for(let r of e){let e=X_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function iv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function av(e){if(e<F_||e>I_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function ov(e,t){return Math.floor(av(e)/8)-V_[t[0]][e]*H_[t[0]][e]}function sv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=lv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=lv(n,2)}return t}function cv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=lv(t,e))}return n}function lv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function uv(e,t,n=1,r=40,i=-1,a=!0){if(!(F_<=n&&n<=r&&r<=I_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=ov(o,t)*8,i=rv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[O_,k_,A_])a&&s<=ov(o,e)*8&&(t=e);let c=[];for(let t of e){W_(t.mode[0],4,c),W_(t.numChars,X_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=ov(o,t)*8;W_(0,Math.min(4,l-c.length),c),W_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)W_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new U_(o,t,u,i)}function dv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?ev(e):Array.isArray(e)?[Z_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=uv(c,j_[n],i,a,o,r),u=fv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function fv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=E_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function pv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function mv(e,t={}){let n=dv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${pv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${pv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function hv({currentFolder:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),[o,s]=(0,q.useState)(null),[c,l]=(0,q.useState)(!1),u=(0,q.useRef)(null),d=r;(0,q.useEffect)(()=>{if(!n)return;let e=()=>void Jc().then(s,()=>void 0);e();let t=window.setInterval(e,2500);return()=>window.clearInterval(t)},[n]),Ht(u,()=>d(!1),{enabled:n}),(0,q.useEffect)(()=>{let e=()=>void Jc().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(n=>e(n.path,t))??!1;return(0,Q.jsxs)(gv,{ref:u,children:[(0,Q.jsxs)(_v,{$active:n,"data-shortcut":i||void 0,onClick:()=>d(!n),title:a(`share_folders`),type:`button`,children:[(0,Q.jsx)(Qn,{size:15}),o&&o.shares.length>0&&(0,Q.jsx)(qg,{children:o.shares.length>9?`9+`:o.shares.length})]}),n&&(0,Q.jsxs)(Ku,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Q.jsxs)(qu,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(kn,{size:12}),a(`share`)]}),(0,Q.jsx)(Yu,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsxs)(Xu,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Q.jsxs)(vv,{children:[(0,Q.jsx)(jr,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Q.jsx)(Cv,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Q.jsx)(wv,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Q.jsxs)(Tv,{children:[(0,Q.jsxs)(Ev,{children:[(0,Q.jsx)(Dv,{title:e.path,children:e.name}),(0,Q.jsx)(kv,{disabled:c,onClick:()=>void f(()=>Xc(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsx)(Ov,{title:e.path,children:e.path}),(0,Q.jsxs)(Av,{children:[(0,Q.jsxs)(jv,{$active:e.mode===`client`,onClick:()=>void f(()=>Zc(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(jr,{size:11}),a(`app`)]}),(0,Q.jsxs)(jv,{$active:e.mode===`web`,onClick:()=>void f(()=>Zc(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(ar,{size:11}),a(`web`)]})]})]},e.id)),(0,Q.jsxs)(Mv,{disabled:c||t.length===0||p,onClick:()=>void f(()=>Yc(t,`client`)),title:p?a(`this_folder_is_already_shared`):t,type:`button`,children:[(0,Q.jsx)(Ur,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Q.jsxs)(Nv,{children:[(0,Q.jsxs)(Pv,{children:[(0,Q.jsx)(ar,{size:12}),a(`browser_access`)]}),(0,Q.jsxs)(bv,{children:[(0,Q.jsx)(xv,{children:o.urls.map(e=>(0,Q.jsx)(Fv,{onClick:()=>void de(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Q.jsx)(yv,{value:o.preferredUrl})]}),(0,Q.jsx)(Cv,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var gv=A.div`
    position: relative;
    display: flex;
`,_v=A(Gu)`
    position: relative;
`,vv=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Rr}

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
`;function yv({value:e}){let t=M(),n=(0,q.useMemo)(()=>mv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(Sv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var bv=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,xv=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Sv=A.div`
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
`,Cv=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,wv=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Tv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Rr}
`,Ev=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Dv=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ov=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kv=A.button`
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
`,Av=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,jv=A.button`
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
`,Mv=A.button`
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
`,Nv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Pv=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Fv=A.button`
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
`;function Iv(){let e=M();return(0,Q.jsx)(Pt,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Lv=[...vl,{id:`linkTarget`,label:`link_target_after_the_name`}];function Rv({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=M(),[v,y]=(0,q.useState)(!1),b=m??v,x=h??y,S=(0,q.useRef)(null);Ht(S,()=>x(!1),{enabled:b,escape:!0}),(0,q.useEffect)(()=>{p&&x(!1)},[p]);let C=r??Lv,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=z(),D=f?.iconSize??E.iconSize,O=f?.gridSize??E.gridSize,ee=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,Q.jsxs)(zv,{ref:S,children:[(0,Q.jsx)(Gu,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,Q.jsx)(ir,{size:14}):(0,Q.jsx)(Cr,{size:14})}),b&&(0,Q.jsxs)(Ku,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,Q.jsxs)(qu,{children:[(0,Q.jsxs)(Ju,{children:[(0,Q.jsx)(gr,{size:12}),_(`view`)]}),(0,Q.jsx)(Yu,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,Q.jsx)(wr,{size:10})})]}),(0,Q.jsxs)(Xu,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,Q.jsxs)(Q.Fragment,{children:[u&&(0,Q.jsxs)(Vv,{children:[(0,Q.jsxs)(Hv,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Q.jsx)(Cr,{size:12}),` `,_(`list`)]}),(0,Q.jsxs)(Hv,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Q.jsx)(ir,{size:12}),` `,_(`grid`)]})]}),(0,Q.jsxs)(Bv,{children:[l&&(0,Q.jsxs)(qv,{children:[(0,Q.jsxs)(Yv,{children:[(0,Q.jsx)(Cr,{size:11}),_(`list_icon_size`),(0,Q.jsxs)(Xv,{children:[e.iconSize,`px`]})]}),(0,Q.jsxs)(Jv,{children:[(0,Q.jsx)(Ma,{$fill:ja(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Q.jsx)(Kv,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,Q.jsx)(fr,{size:11})})]})]}),(0,Q.jsxs)(qv,{children:[(0,Q.jsxs)(Yv,{children:[(0,Q.jsx)(ir,{size:11}),_(`grid_size`),(0,Q.jsxs)(Xv,{children:[e.gridSize,`px`]})]}),(0,Q.jsxs)(Jv,{children:[(0,Q.jsx)(Ma,{$fill:ja(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Q.jsx)(Kv,{"aria-label":_(`reset`),disabled:e.gridSize===O,onClick:()=>t({gridSize:O}),title:_(`reset`),type:`button`,children:(0,Q.jsx)(fr,{size:11})})]})]})]})]}),d&&(0,Q.jsxs)(Bv,{children:[(0,Q.jsxs)(Uv,{children:[(0,Q.jsxs)(Wv,{children:[(0,Q.jsx)(Gr,{size:11}),_(`columns`)]}),s&&(0,Q.jsx)(Iv,{}),c&&(0,Q.jsx)(Gv,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,Q.jsx)(Zv,{children:C.map(e=>(0,Q.jsxs)(Qv,{children:[(0,Q.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>ee(e.id),type:`checkbox`}),(0,Q.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,Q.jsxs)(Bv,{children:[(0,Q.jsxs)(Uv,{children:[(0,Q.jsxs)(Wv,{children:[(0,Q.jsx)(nr,{size:11}),_(`preview_panel`)]}),s&&(0,Q.jsx)(Iv,{})]}),(0,Q.jsxs)(Qv,{children:[(0,Q.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,Q.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var zv=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,Bv=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Rr}
`,Vv=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Hv=A.button`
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
`,Uv=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,Wv=A.span`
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
`,Gv=A.button`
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
`,Kv=A(Gv)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,qv=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Jv=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Yv=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Xv=A.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,Zv=A.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,Qv=A.label`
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
`,$v=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),ey=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),ty=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),ny=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),ry=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),iy=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function ay({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:ee,onToggleGroup:k,onTabContextMenu:A,onGroupContextMenu:te,onTabSelect:ne,onReorderGroup:j,onReorderToEnd:re,onReorderGroupToEnd:ie,savedGroups:P=[],onRestoreSavedGroup:ae,onOpenHistory:oe}){let se=M(),ce=N(),le=pe(),[ue,de]=(0,q.useState)({left:!1,right:!1}),[fe,me]=(0,q.useState)(null),[F,he]=(0,q.useState)(null),[I,ge]=(0,q.useState)(null),[_e,ve]=(0,q.useState)(null),[ye,be]=(0,q.useState)(`before`),[xe,Se]=(0,q.useState)(null),[Ce,we]=(0,q.useState)(null),L=(0,q.useRef)(null),R=(0,q.useRef)(null),Te=(0,q.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,z=(0,q.useCallback)(()=>{let e=R.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,q.useEffect)(()=>{z();let e=R.current;if(!e)return;let t=new ResizeObserver(z);return t.observe(e),()=>t.disconnect()},[z,e.length]),(0,q.useEffect)(()=>()=>{L.current&&window.clearTimeout(L.current.timer)},[]),(0,q.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Oe=e=>R.current?.scrollBy({left:e,behavior:`smooth`}),ke=()=>{L.current&&window.clearTimeout(L.current.timer),L.current=null,ve(null)},Ae=(0,q.useRef)(void 0),je=()=>{window.clearTimeout(Ae.current),Ae.current=void 0,ge(null)},Me=()=>{xe||(window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>ge(null),160))},Ne=()=>{window.clearTimeout(Ae.current),Ae.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,q.useEffect)(()=>()=>window.clearTimeout(Ae.current),[]),(0,q.useEffect)(()=>{I&&!O.find(e=>e.id===I.id)?.collapsed&&ge(null)},[O,I]);let Fe=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,Ie=[],Le=new Map;for(let n of e){let e=Fe(n);if(!e){Ie.push({kind:`tab`,tab:n});continue}let r=Le.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Le.set(e.id,r),Ie.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,Q.jsxs)(Sy,{$active:e.id===t,$dragging:fe===e.id,$dropTarget:_e===e.id,$dropAfter:ye===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Cc(t.dataTransfer)||!oy(e)||(t.preventDefault(),L.current?.id===e.id))return;ke(),ve(e.id);let n=window.setTimeout(()=>{i(e.id),L.current=null},500);L.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(L.current?.id===e.id||_e===e.id)&&ke()},onDragEnd:()=>{me(null),ke()},onDragOver:t=>{if(F||fe){if(e.id!==fe&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||ye!==r)&&(ve(e.id),be(r))}t.preventDefault()}else Cc(t.dataTransfer)&&oy(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)j?.(F,e.id,r),he(null);else if(fe)s(fe,e.id,r,e.groupId??null);else if(oy(e)&&Cc(t.dataTransfer)){let{paths:n,move:r}=wc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),ke()},onClick:t=>{ne?ne(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(sy,{tab:e}),!e.pinned&&(0,Q.jsx)(Cy,{children:e.title}),!e.pinned&&e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(wy,{children:`|`}),(0,Q.jsx)(cy,{place:e.partner.place}),(0,Q.jsx)(Cy,{children:e.partner.title})]}),!e.pinned&&(0,Q.jsx)(Ty,{"data-shortcut":Ki(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:se(`close_tab`),children:(0,Q.jsx)(ty,{})})]},e.id),ze={onDragOver:e=>{(fe||F)&&e.preventDefault()},onDrop:e=>{(fe||F)&&(e.preventDefault(),F?(ie?.(F),he(null)):fe&&(re?.(fe),me(null),ke()))}};return(0,Q.jsxs)(ly,{children:[(0,Q.jsx)(uy,{children:(0,Q.jsx)(jr,{size:19})}),(0,Q.jsxs)(dy,{children:[ue.left&&(0,Q.jsx)(xy,{onClick:()=>Oe(-180),title:se(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)($v,{})}),(0,Q.jsx)(fy,{onScroll:z,onWheel:e=>{let t=R.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:R,children:Ie.map(t=>t.kind===`group`?(0,Q.jsxs)(py,{$color:t.group.color,children:[(0,Q.jsxs)(my,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{je(),k?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),je(),te?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(F&&F!==t.group.id||fe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&j?.(F,o.id,a),he(null)}else fe&&!r.some(e=>e.id===fe)&&(n.preventDefault(),o&&s(fe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Me,title:t.group.collapsed?se(`expand_group`):se(`collapse_group`),type:`button`,children:[(0,Q.jsx)(hy,{style:{background:t.group.color}}),(0,Q.jsx)(gy,{children:t.group.name}),(0,Q.jsx)(_y,{children:t.group.count}),(0,Q.jsx)(vy,{$collapsed:t.group.collapsed,children:(0,Q.jsx)(ey,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),ue.right&&(0,Q.jsx)(xy,{onClick:()=>Oe(180),title:se(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(ey,{})}),(0,Q.jsx)(Dy,{"data-shortcut":Ki(E.newTab),onClick:o,title:se(`new_tab`),type:`button`,children:(0,Q.jsx)(Ur,{size:13})}),(0,Q.jsx)(Ey,{...ze})]}),I&&(()=>{let t=O.find(e=>e.id===I.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Aa.createPortal)((0,Q.jsx)(yy,{onPointerEnter:Ne,onPointerLeave:Me,style:{left:I.left,top:I.top},children:n.map(e=>(0,Q.jsxs)(by,{$drop:Ce?.id===e.id?Ce.after?`after`:`before`:null,$dragging:xe===e.id,draggable:!0,onClick:()=>{je(),i(e.id)},onDragEnd:()=>{Se(null),we(null)},onDragOver:t=>{if(!xe||xe===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Ce?.id!==e.id||Ce.after!==r)&&we({id:e.id,after:r}),Ne()},onDragStart:t=>{Se(e.id),t.dataTransfer.effectAllowed=`move`,Ne()},onDrop:n=>{if(!xe||xe===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(xe,e.id,n.clientY>r.top+r.height/2,t.id),Se(null),we(null),Ne()},type:`button`,children:[(0,Q.jsx)(sy,{tab:e}),(0,Q.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Q.jsx)(Oy,{...le,...ze}),(0,Q.jsxs)(ky,{children:[(0,Q.jsx)(jy,{$active:b,"data-shortcut":Ki(E.splitView),disabled:!x,onClick:S,title:se(b?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(Gr,{size:15})}),(0,Q.jsx)(jy,{$active:C,"data-shortcut":Ki(E.detailsPanel),disabled:!w,onClick:T,title:se(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(gr,{size:15})}),(0,Q.jsxs)(Ay,{$active:v,"data-shortcut":Ki(E.fileTray),onClick:y,title:se(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)(Er,{size:14}),_>0&&(0,Q.jsx)(qg,{children:_>9?`9+`:_})]}),(0,Q.jsx)(jg,{tabs:e,groups:O,savedGroups:P,onSelect:e=>i(e),onRestoreGroup:e=>ae?.(e),onOpenHistory:e=>oe?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Q.jsx)(wg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Ki(E.closedTabsPanel)}),(0,Q.jsx)(m_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Ki(E.historyPanel)}),(0,Q.jsx)(hv,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Ki(E.sharePanel)}),(0,Q.jsx)(Jg,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Ki(E.statusCenter)}),(0,Q.jsx)(Rv,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Ki(E.viewMenu)}),(0,Q.jsx)(My,{onClick:ce.minimize,title:se(`minimize`),type:`button`,children:(0,Q.jsx)(ny,{})}),(0,Q.jsx)(My,{onClick:ce.toggleMaximize,title:ce.maximized?se(`restore`):se(`maximize`),type:`button`,children:ce.maximized?(0,Q.jsx)(iy,{}):(0,Q.jsx)(ry,{})}),(0,Q.jsx)(Ny,{onClick:ce.close,title:se(`close`),type:`button`,children:(0,Q.jsx)(ty,{})})]})]})}function oy(e){return e.kind===`files`&&(!k(e.path)||ee(e.path))}function sy({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(wn,{size:13});case`settings`:return(0,Q.jsx)(Nr,{size:13});case`recycle`:return(0,Q.jsx)(Un,{size:13});default:return e.archive?(0,Q.jsx)(Dr,{size:13}):(0,Q.jsx)(cy,{place:e.place})}}function cy({place:e}){return e?(0,Q.jsx)(bs,{place:e,size:13}):(0,Q.jsx)(rr,{size:13})}var ly=A.header`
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
`,uy=A.span`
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
`,dy=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,fy=A.div`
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
`,py=A.div`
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
`,my=A.button`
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
`,hy=A.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,gy=A.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_y=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,vy=A.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,yy=A.div`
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
    ${Ir}
`,by=A.button`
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
`,xy=A.button`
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
`,Sy=A.button`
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
`,Cy=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wy=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Ty=A.span`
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
`,Ey=A.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Dy=A.button`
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
`,Oy=A.div`
    flex: 1;
    min-width: 28px;
`,ky=A.div`
    display: flex;
    flex-shrink: 0;
`,Ay=A.button`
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
`,jy=A.button`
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
`,My=A.button`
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
`,Ny=A(My)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Py(){let[e,t]=(0,q.useState)(null),n=(0,q.useRef)(null),r=(0,q.useRef)(void 0);return(0,q.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Aa.createPortal)((0,Q.jsx)(Fy,{tooltip:e}),document.body):null}function Fy({tooltip:e}){let t=(0,q.useRef)(null),[n,r]=(0,q.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,q.useState)(()=>e.bottom+6);return(0,q.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(Iy,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(Ly,{children:e.text}),e.shortcut&&(0,Q.jsx)(Ry,{children:e.shortcut})]})}var Iy=A.div`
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
    ${kr}
`,Ly=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Ry=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,zy=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function By(e){return`"${e.replaceAll(`"`,``)}"`}function Vy(e){let t=document.documentElement.style;for(let n of zy){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${By(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Hy(){return j.available?(await j.request(`app.fonts`)).fonts??[]:[]}var Uy=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Wy=`yafm.recycle.columns`,Gy=`yafm.recycle.preview`,Ky=`yafm.recycle.mode`,qy=`yafm.recycle.gridSize`,Jy=`yafm.recycle.iconSize`;function Yy(){let e=Zt(Wy),t=Uy.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Xy(e){Xt(Wy,e)}function Zy(){return Zt(Gy)??!0}function Qy(e){Xt(Gy,e)}function $y(){return Zt(Ky)===`grid`?`grid`:`list`}function eb(e){Xt(Ky,e)}function tb(){return Bt(qy,148)}function nb(e){Qt(qy,e)}function rb(){return Bt(Jy,18)}function ib(e){Qt(Jy,e)}function ab({deviceName:e,code:t,onAccept:n,onReject:r}){let i=M(),a=(0,q.useRef)(null);return Ra({onCancel:r,onConfirm:n,initialFocus:a}),(0,Aa.createPortal)((0,Q.jsx)(ti,{$zIndex:4500,children:(0,Q.jsxs)(ob,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(sb,{children:[(0,Q.jsx)(Qn,{size:15}),i(`pair_for_sharing`)]}),(0,Q.jsx)(cb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Q.jsx)(lb,{children:t}),(0,Q.jsx)(ub,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(db,{children:[(0,Q.jsx)(ni,{onClick:r,type:`button`,children:i(`reject`)}),(0,Q.jsx)(fb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var ob=A($r)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,sb=A(Qr)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,cb=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,lb=A.div`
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
`,ub=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,db=A(ri)`
    margin-top: 4px;
`,fb=A(Xr)`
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
`,pb=new Map;function mb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function hb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function gb(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=mb(e,t);if(r.length===0)return;let i=pb.get(n);i||(i=new Map,pb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function _b(e){pb.delete(e)}function vb(e,t){let n=pb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=hb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var yb=A.button`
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
`,bb=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,xb=`modulepreload`,Sb=function(e){return`/`+e},Cb={},wb=function(e){return e.pathname.endsWith(`.css`)},Tb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Eb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Sb(t,n);let r=s(t),i=wb(r);return Tb(Cb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:xb,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Db=(0,q.lazy)(()=>Eb(()=>import(`./OverviewView-zVjAo_wU.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))),Ob=(0,q.lazy)(()=>Eb(()=>import(`./SettingsView-plcaQMmL.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([9,1,3,4,2,5,6,7,10]))),kb=(0,q.lazy)(()=>Eb(()=>import(`./GalleryView-DNElBZMh.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,6,7,2]))),Ab=(0,q.lazy)(()=>Eb(()=>import(`./RecycleView-CnQbsvPG.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,6,7,5]))),jb=(0,q.lazy)(()=>Eb(()=>import(`./HistoryView-EBhSxnh3.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,8,7]))),Mb=0,Nb=new Set;function Pb(e){Nb.add(e),j.send({type:`app.navigate.done`,payload:{path:e}})}var Fb=20,Ib=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Lb=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Rb(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var zb=4e3,Bb=2e4,Vb=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Hb(e){return e.history[e.index]??bf(`home`)}function Ub(e){return xf(Hb(e))??`files`}function Wb(e){let t=Hb(e);return xf(t)?``:e.listing?.path||t}function Gb(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Ub(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Kb(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function qb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||z().iconSize,gridSize:e.view?.gridSize||t.gridSize||z().gridSize,sort:e.view?.sort??z().sort,sortDescending:e.view?.sortDescending??z().sortDescending,columns:t.columns??z().columns??[]}}function Jb(e=bf(`home`)){return Mb+=1,{id:`tab-${Mb}`,listing:null,loading:!xf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Yb(e){let t=_(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Xb(e){return k(e)?Ae(e):void 0}function Zb(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return l(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:v(n)})}function Qb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function $b(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function ex(){let t=M(),[n,a]=(0,q.useState)(()=>[Jb()]),[o,c]=(0,q.useState)(()=>n[0].id),[u,p]=(0,q.useState)(()=>new Set([n[0].id])),h=(0,q.useRef)(n[0].id),[v,y]=(0,q.useState)([]),[b,w]=(0,q.useState)([]),[T,O]=(0,q.useState)(null),[A,te]=(0,q.useState)(null),[ne,re]=(0,q.useState)(null),[N,ie]=(0,q.useState)(()=>{let e=Bt(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[oe,se]=(0,q.useState)([]),[le,de]=(0,q.useState)([]),[pe,I]=(0,q.useState)(null),[xe,we]=(0,q.useState)(null),[R,De]=(0,q.useState)(null),Oe=fe(),Pe=it(),[Le,Re]=(0,q.useState)(null);(0,q.useEffect)(()=>(xt(e=>Re(e)),()=>xt(null)),[]),(0,q.useEffect)(()=>{if(!Le)return;let e=null,n=!0;return ki(Le.move?`move`:`copy`,t(`copy_conflicts`)).then(t=>{n?e=t:Ai(t)},()=>void 0),()=>{n=!1,Ai(e)}},[Le]);let[ze,Be]=(0,q.useState)(U),[We,B]=(0,q.useState)(0),[Ze,$e]=(0,q.useState)(0),[et,nt]=(0,q.useState)(0),[rt,at]=(0,q.useState)(U),[ot,ct]=(0,q.useState)(0),[lt,ut]=(0,q.useState)(0),[dt,ft]=(0,q.useState)(0),[mt,ht]=(0,q.useState)(0),gt=(0,q.useRef)(mt);gt.current=mt;let[_t,yt]=(0,q.useState)([]),[bt,Et]=(0,q.useState)(10),[V,At]=(0,q.useState)(null),jt=ce(m(V?.themeMode)),Mt=(0,q.useMemo)(()=>(V?.favorites??[]).map(e=>f(e.path)),[V?.favorites]),[Pt,Ft]=(0,q.useState)(0),[H,It]=(0,q.useState)(()=>Ii()),[Lt,Rt]=(0,q.useState)(0),[zt,Ht]=(0,q.useState)(0),[Ut,Wt]=(0,q.useState)(0),[Gt,Kt]=(0,q.useState)(!0),[qt,Jt]=(0,q.useState)(()=>{let e=Bt(`yafm.preview.width`,320);return e>=220?e:320}),[Yt,$t]=(0,q.useState)(null),[en,tn]=(0,q.useState)(null),[nn,rn]=(0,q.useState)({kind:null,info:null}),[an,on]=(0,q.useState)(`primary`),[sn,cn]=(0,q.useState)(null),[ln,dn]=(0,q.useState)(null),[fn,pn]=(0,q.useState)(null),[mn,hn]=(0,q.useState)(null),[gn,_n]=(0,q.useState)(null),[vn,yn]=(0,q.useState)({primary:0,secondary:0}),[bn,xn]=(0,q.useState)({primary:null,secondary:null}),[Sn,Cn]=(0,q.useState)(null),[wn,En]=(0,q.useState)([]),[Dn,On]=(0,q.useState)({}),[kn,An]=(0,q.useState)(!1),[jn,Mn]=(0,q.useState)(null),Nn=(0,q.useRef)(null),[Pn,Fn]=(0,q.useState)(null),[In,Ln]=(0,q.useState)(``),Rn=(0,q.useRef)([]),zn=(0,q.useRef)([]),[Bn,Vn]=(0,q.useState)([]),[Hn,Wn]=(0,q.useState)([]),[Gn,Kn]=(0,q.useState)(!1),[qn,Jn]=(0,q.useState)(Yy),[Yn,Xn]=(0,q.useState)(Zy),[Zn,Qn]=(0,q.useState)($y),[er,tr]=(0,q.useState)(tb),[nr,rr]=(0,q.useState)(rb),ir=(0,q.useCallback)(e=>{Jn(e),Xy(e)},[]),or=(0,q.useCallback)(e=>{Xn(e),Qy(e)},[]),cr=(0,q.useCallback)(e=>{e.mode&&(Qn(e.mode),eb(e.mode)),e.gridSize!==void 0&&(tr(e.gridSize),nb(e.gridSize)),e.iconSize!==void 0&&(rr(e.iconSize),ib(e.iconSize))},[]),lr=(0,q.useMemo)(()=>Gn?new Set(Hn.map(e=>e.path)):new Set,[Hn,Gn]),[dr,fr]=(0,q.useState)(!1),[pr,hr]=(0,q.useState)([]),[gr,_r]=(0,q.useState)(null),vr=(0,q.useRef)(0),[Sr,W]=(0,q.useState)(()=>{let e=Zt(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Kb({x:e.x,y:e.y}):Kb({x:Math.max(20,window.innerWidth-340),y:110})}),Cr=(0,q.useCallback)(()=>{W(e=>Kb(e)),fr(!0)},[]),G=n.find(e=>e.id===o)??n[0],K=Ub(G),Tr=Hb(G),kr=Wb(G),jr=K===`files`?G.listing?.parent??r(kr):null,Mr=G.splitWith?n.find(e=>e.id===G.splitWith):void 0,Pr=K===`files`&&Mr!==void 0,Fr=Mr?Wb(Mr):``,Ir=Mr?Mr.listing?.parent??r(Fr):null,Lr=Pr&&Mr&&an===`secondary`?Mr:G,Rr=V?.defaultView??z(),Br=qb(Lr,Rr);(0,q.useEffect)(()=>{E(V?.accentColor,V?.secondaryColor,jt)},[V?.accentColor,V?.secondaryColor,jt]),(0,q.useEffect)(()=>{Vy(V?.fonts)},[V?.fonts]),(0,q.useEffect)(()=>{S(V?.timeFormat,V?.timeFormatPattern),g(V?.relativeTime,V?.relativeTimeWindowMinutes)},[V?.timeFormat,V?.timeFormatPattern,V?.relativeTime,V?.relativeTimeWindowMinutes]),(0,q.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!V?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[V?.backgroundSource]),(0,q.useEffect)(()=>(Fe(e=>new Promise(t=>{_r({id:++vr.current,prompt:e,resolve:t})})),()=>Fe(null)),[]),(0,q.useEffect)(()=>{on(`primary`)},[o]),(0,q.useEffect)(()=>{at(U),ut(0),ft(0)},[K]),(0,q.useEffect)(()=>{ut(0)},[rt.query,rt.matchCase,rt.regex]),(0,q.useEffect)(()=>{ut(e=>dt===0?0:Math.min(e,dt-1))},[dt]);let Hr=Br.columns.includes(`linkCount`),Gr=(0,q.useMemo)(()=>{let e={},t=hs(V),n={};for(let[e,t]of Object.entries(V?.placeNames??{}))n[f(e)]=t;for(let t of oe)e[f(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=f(t),i=oe.find(e=>f(e.path)===r);e[r]={name:n[r]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??V?.placeIcons?.[t]??null}}return e},[oe,V]),Kr=hf(),Jr=(0,q.useMemo)(()=>({places:Gr,useIcons:V?.systemIcons===!1}),[Gr,V?.systemIcons]),Yr=V?.defaultView?.showImages??z().showImages,Xr=V?.defaultView?.imageStripHeight??z().imageStripHeight,Zr=K===`home`?(0,Q.jsx)(mr,{size:13}):K===`settings`?(0,Q.jsx)(Nr,{size:13}):K===`recycle`?(0,Q.jsx)(Un,{size:13}):K===`gallery`?(0,Q.jsx)(zr,{size:13}):K===`history`?(0,Q.jsx)($n,{size:13}):void 0,Qr=ze.open&&ze.query.length>0,$r=(0,q.useDeferredValue)(ze),ei=(0,q.useMemo)(()=>Qr&&Lr.listing?Lr.listing.entries.filter(e=>Vt(e.isDirectory?$i(Jr,e.fullPath,e.name):e.name,$r)).map(e=>e.fullPath):[],[Qr,$r,Lr.listing,Jr]);(0,q.useEffect)(()=>{B(0)},[ze.query,ze.matchCase,ze.regex,Lr.listing?.path]);let ti=ei.length===0?-1:Math.min(We,ei.length-1);(0,q.useEffect)(()=>{p(e=>e.has(o)?e:new Set([o]))},[o]);let ni=(0,q.useRef)(null),ri=(0,q.useRef)(Lr.id);ri.current=Lr.id;let ii=Lr.id,ai=Hb(Lr);(0,q.useEffect)(()=>{let e=ni.current;if(!e)return;let t=t=>gb(e,t.target,ri.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let oi=(0,q.useRef)(null);(0,q.useEffect)(()=>{let e=oi.current;oi.current={id:ii,location:ai},e&&e.id===ii&&e.location!==ai&&_b(ii)},[ii,ai]),(0,q.useEffect)(()=>{let e=ni.current;if(e)return vb(e,ii)},[ii,ai]);let si=(0,q.useCallback)(()=>{Be(e=>({...e,open:!1,query:``})),B(0)},[]),ui=(0,q.useCallback)(()=>{Be(e=>({...e,open:!0})),$e(e=>e+1)},[]),di=(0,q.useCallback)(()=>{at(e=>({...e,open:!0})),ct(e=>e+1)},[]),fi=(0,q.useCallback)(()=>{at(U),ut(0),ft(0)},[]),pi=(0,q.useCallback)(e=>{ut(t=>dt===0?0:(Math.min(t,dt-1)+e+dt)%dt)},[dt]),mi=(0,q.useCallback)(e=>{Be(t=>({...t,open:!0,query:t.open?t.query+e:e})),$e(e=>e+1)},[]),hi=(0,q.useCallback)(e=>{B(t=>ei.length===0?0:(Math.min(t,ei.length-1)+e+ei.length)%ei.length)},[ei.length]),J=(0,q.useRef)({tabs:n,activeId:o,activePane:an});J.current={tabs:n,activeId:o,activePane:an};let _i=(0,q.useRef)(V);_i.current=V;let vi=(0,q.useRef)(!1),yi=(0,q.useRef)([]),Y=(0,q.useCallback)((e,t)=>{a(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),bi=(0,q.useRef)(new Map),xi=(0,q.useCallback)(e=>{let t=(bi.current.get(e)??0)+1;return bi.current.set(e,t),()=>bi.current.get(e)===t},[]),Si=(0,q.useRef)(new Map),Ci=(0,q.useRef)(new Map),wi=(0,q.useRef)(new Map),Ti=(0,q.useCallback)((e,t)=>{let n=wi.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ni=(0,q.useCallback)(e=>{let t=Si.current.get(e.path),n=Ci.current.get(e.path),r=Ti(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ti]),Pi=(0,q.useCallback)((e,t)=>{j.available&&t&&e===Gb(J.current)&&j.send({type:`fs.focus`,payload:{path:t}})},[]),Fi=(0,q.useCallback)(async(e,t,n)=>{if(!(t&&s(t)))try{let r=(await Ee(t,Hr)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:Ni({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Hr,Y,Ni]),X=(0,q.useCallback)(async(t,n,i=!1)=>{let a=xi(t);si(),Pi(t,n);let o=!i||!J.current.tabs.find(e=>e.id===t)?.listing,c=!i&&n!==void 0;Y(t,t=>{if(!c)return{listing:i?t.listing:null,loading:!0,error:null,fresh:i&&t.fresh};let r=t.history[t.index],a=r!==void 0&&e(r,n);return{listing:null,loading:!0,error:null,fresh:!1,history:a?t.history:[...t.history.slice(0,t.index+1),n],index:a?t.index:t.index+1}});try{o&&Fi(t,n,a);let e=n&&s(n)?await rl(n,i?J.current.tabs.find(e=>e.id===t)?.listing?.signature??0:0):await Ne(n,!0,Hr,gt.current,n?Xb(n):void 0,t,i);if(!a())return;if(e.unchanged){Y(t,()=>({loading:!1}));return}Y(t,t=>({listing:Ni(e),view:e.view??null,loading:!1,fresh:!1,history:c?t.history.map((n,r)=>r===t.index?e.path:n):t.history,index:t.index})),!i&&!s(e.path)&&ye(e.path).then(()=>Ft(e=>e+1))}catch(e){if(!a())return;let o=J.current.tabs.find(e=>e.id===t),s=n&&n.length>0?n:o?Wb(o):``,c=r(s),l=C(e);if(s&&Me(l)){let e=D(s),r=await Ke(e,!!Ae(e));if(r){He(e,r),a()&&X(t,n,i);return}}Y(t,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...i?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[xi,Hr,Y,Pi,si,Fi,Ni]),Li=(0,q.useRef)(new Set),Ri=(0,q.useRef)(new Set),Vi=(0,q.useCallback)((e,t,n)=>Ri.current.has(e)?li(t,n):t,[]),Gi=(0,q.useCallback)(async t=>{let n=J.current.tabs.find(e=>e.id===t),r=n?.listing;if(!n||Ub(n)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||qi.current.has(t))return;let a=`${t}|${r.path}|${i}`;if(Li.current.add(a))try{let a=await Xe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Y(t,o=>{let s=o.listing;if(!s||!e(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...Ti(s.path,a.entries)],l=a.total,u=Vi(t,c,qb(n,Rr));return l>0&&u.length>=l&&Ri.current.delete(t),{listing:{...s,entries:u,total:l}}})}catch{}finally{Li.current.delete(a)}},[Ti,Y,Vi,Rr]),qi=(0,q.useRef)(new Set),Yi=(0,q.useCallback)(async t=>{let n=J.current.tabs.find(e=>e.id===t),r=n?.listing;if(n&&Ub(n)===`files`&&r&&!(r.entries.length>=(r.total??0))&&qi.current.add(t))try{let n=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Xe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(zb,Math.max(a-i,1)));if(e.entries.length===0)break;n.push(Ti(r.path,e.entries)),i+=e.entries.length,a=e.total}if(n.length===0)return;Y(t,i=>{let o=i.listing;return!o||!e(o.path,r.path)||o.entries.length!==r.entries.length?{}:(Ri.current.delete(t),{listing:{...o,entries:[...o.entries,...n.flat()],total:a}})})}catch{}finally{qi.current.delete(t)}},[Ti,Y]),Zi=(0,q.useCallback)(async e=>{await Yi(e)},[Yi]),ea=Lr.id,ta=Ub(Lr),na=Lr.listing?.entries.length??0,ra=Lr.listing?.total??0;(0,q.useEffect)(()=>{ze.open&&ze.query.length!==0&&(ta!==`files`||na>=ra||Yi(ea))},[ze.open,ze.query,ea,ta,na,ra,Yi]),(0,q.useEffect)(()=>{if(Br.mode!==`grid`||ta!==`files`||na>=ra||ra>Bb||s(Lr.listing?.path??``))return;let e=window.setTimeout(()=>void Yi(ea),300);return()=>window.clearTimeout(e)},[Br.mode,ea,ta,na,ra,Yi,Lr.listing?.path]);let ia=(0,q.useCallback)((e,t)=>{let n=Sf(t);n&&(xf(n)?(si(),xi(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[xi,X,Y,si]),aa=(0,q.useCallback)(async(e,t,n)=>{if(si(),xf(t)){xi(e),Y(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let i=xi(e);Pi(e,t),Y(e,()=>({index:n,listing:null,loading:!0,error:null}));try{s(t)||Fi(e,t,i);let n=s(t)?await rl(t):await Ne(t,!0,Hr,gt.current,Xb(t),e);if(!i())return;Y(e,()=>({listing:Ni(n),view:n.view??null,loading:!1}))}catch(a){if(!i())return;let o=C(a);if(Me(o)){let r=D(t),a=await Ke(r,!!Ae(r));if(a){He(r,a),i()&&aa(e,t,n);return}}Y(e,()=>({listing:{path:t,parent:r(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:C(a)}))}},[xi,Hr,Y,Pi,si,Fi,Ni]),oa=(0,q.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=J.current,o=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,s={...Jb(e??bf(`home`)),group:o};return a(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!xf(e)&&X(s.id,e),s.id},[X]),sa=(0,q.useCallback)(t=>{for(let n of J.current.tabs)Ub(n)===`files`&&e(Wb(n),t)&&X(n.id,t,!0)},[X]),ca=(0,q.useCallback)((t,n)=>{let r=_(n);for(let i of J.current.tabs)i.listing?.entries.some(n=>e(n.fullPath,t))&&Y(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>e(i.fullPath,t)?{...i,name:r,fullPath:n}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Y]),la=(0,q.useRef)([]);(0,q.useEffect)(()=>{let e=new Set;for(let t of n){let n=t.listing?.path??t.history[t.index]??``;n&&k(n)&&e.add(f(D(n)))}let t=la.current.filter(t=>!e.has(t));la.current=[...e],t.length>0&&F(t)},[n]);let ua=(0,q.useCallback)((e,t=!1)=>{t?oa(bf(e)):ia(J.current.activeId,bf(e))},[oa,ia]),da=(0,q.useCallback)(()=>{let e=Nn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),fa=(0,q.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let o=!1;for(let e of i)e.hidden||(o=!0,zn.current.push(Hb(e)),zn.current.length>Fb&&zn.current.shift());o&&Vn([...zn.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=Jb();a([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);a(s),r.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),pa=(0,q.useCallback)(e=>fa([e]),[fa]),ha=(0,q.useCallback)(()=>{let e=zn.current.pop();if(!e)return;Vn([...zn.current]);let t={...Jb(e),fresh:!1};a(e=>[...e,t]),c(t.id),Ub(t)===`files`&&X(t.id,Wb(t))},[X]),ga=(0,q.useCallback)(e=>{let t=zn.current,n=t[e];if(!n)return;t.splice(e,1),Vn([...t]);let r={...Jb(n),fresh:!1};a(e=>[...e,r]),c(r.id),Ub(r)===`files`&&X(r.id,Wb(r))},[X]),_a=(0,q.useCallback)(e=>{let t=J.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Jb(Hb(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};a(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),Ub(n)===`files`&&X(n.id,Wb(n),!0)},[X]),va=(e,t)=>{if(t.ctrlKey||t.metaKey)p(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),h.current=e;else{if(t.shiftKey&&h.current){let t=J.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(h.current),r=t.indexOf(e);if(n>=0&&r>=0){p(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}p(new Set([e])),h.current=e,c(e)}},ya=(0,q.useCallback)((e,t)=>{a(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),ba=(e,n)=>{let r={id:Rb(),name:e.trim()||t(`group`),color:n??Ib[v.length%Ib.length],collapsed:!1};return y(e=>[...e,r]),r},xa=(e,t)=>{a(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Sa=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ca=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,color:t}:n)),wa=e=>{y(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ta=e=>{y(t=>t.filter(t=>t.id!==e)),a(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ea=e=>{let t=J.current.tabs.filter(t=>t.group===e);y(t=>t.filter(t=>t.id!==e)),t.length>0&&fa(t.map(e=>e.id))},Oa=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:Rb(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...Jb(Hb(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));y(e=>[...e,r]),a(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),c(i[0].id);for(let e of i)Ub(e)===`files`&&X(e.id,Wb(e),!0)},ka=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Hb)}]),y(t=>t.filter(t=>t.id!==e)),fa(n.map(e=>e.id)))},Aa=e=>{let t=b[e];if(!t)return;let n={id:Rb(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...Jb(e),fresh:!1,group:n.id}));if(r.length!==0){y(e=>[...e,n]),a(e=>[...e,...r]),w(t=>t.filter((t,n)=>n!==e)),c(r[0].id);for(let e of r){if(Ub(e)!==`files`)continue;let t=Wb(e);X(e.id,t,!0),xf(t)||ye(t).then(()=>Ft(e=>e+1))}}},ja=(e,t)=>{if(!b[e]||t.length===0)return;let n=new Set(t),r=J.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Hb);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),fa(t))},Ma=e=>{let t={...Jb(),group:e};a(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),y(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},Na=(e,t,n=!1)=>{a(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Pa=e=>{a(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Fa=e=>{a(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Ia=(e,t)=>{let n=A;te(null),n&&(n.kind===`rename-group`?Sa(n.group,e):xa(n.tabs,ba(e,t).id))},La=e=>{let r=n.filter(e=>!e.hidden),i=r.find(t=>t.id===e);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(e)&&a.length>1?a:[e],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:t(`new_group`),icon:(0,Q.jsx)(Ur,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...v.map(e=>({label:e.name,icon:(0,Q.jsx)(rx,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>xa(o,e.id)}))];l.length>0&&d.push({label:t(`remove_from_group`),icon:(0,Q.jsx)(wr,{size:14}),separatorBefore:!0,onSelect:()=>xa(o,null)}),b.forEach((e,n)=>{d.push({label:`${e.name} (${e.tabs.length})`,icon:(0,Q.jsx)(ix,{$color:e.color}),onSelect:()=>ja(n,o),...n===0?{group:t(`saved_groups`)}:{}})});let f=[];return s||f.push({label:t(`duplicate`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>_a(i.id)}),f.push({label:s?`${t(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?t(`unpin_tab`):t(`pin_tab`),icon:(0,Q.jsx)(br,{size:14}),onSelect:()=>ya(o,!c)}),f.push({label:t(`group`),icon:(0,Q.jsx)(Er,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${t(`close_tabs`)} (${o.length})`:t(`close_tab`),icon:(0,Q.jsx)(wr,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)pa(e)}}),f},Ra=(e,t,n)=>{u.has(e)||(p(new Set([e])),h.current=e),O({x:t,y:n,tab:e})},Ba=e=>{let n=v.find(t=>t.id===e);return n?[{label:t(`new_tab_in_group`),icon:(0,Q.jsx)(Ur,{size:14}),onSelect:()=>Ma(n.id)},{label:t(`duplicate_group`),icon:(0,Q.jsx)(Tn,{size:14}),onSelect:()=>Oa(n.id)},{label:t(`save_group`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>ka(n.id)},{label:t(`rename_group`),icon:(0,Q.jsx)(Or,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?t(`expand_group`):t(`collapse_group`),icon:(0,Q.jsx)(Wr,{size:12}),onSelect:()=>wa(n.id)},{label:t(`color`),icon:(0,Q.jsx)(Vr,{size:16}),children:Ib.map((e,r)=>({label:t(Lb[r]),icon:(0,Q.jsx)(rx,{style:{background:e}}),checked:n.color===e,onSelect:()=>Ca(n.id,e)})),onSelect:()=>void 0},{label:t(`ungroup`),icon:(0,Q.jsx)(wr,{size:14}),separatorBefore:!0,onSelect:()=>Ta(n.id)},{label:t(`delete_group`),icon:(0,Q.jsx)(Un,{size:14}),danger:!0,onSelect:()=>Ea(n.id)}]:[]},Va=(0,q.useCallback)((e,t=!1)=>{t?oa(e):ia(Gb(J.current),e??bf(`home`))},[ia,oa]),Ha=(0,q.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Ua=(0,q.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||Ub(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){a(e=>e.filter(e=>e.id!==r.id)),Y(t,()=>({splitWith:void 0})),on(`primary`);return}let i=Wb(n),o={...Jb(i),hidden:!0};a(e=>[...e,o]),Y(t,()=>({splitWith:o.id})),X(o.id,i),on(`primary`)},[X,Y]),Wa=(0,q.useCallback)(e=>{Jt(e),Qt(`yafm.preview.width`,e)},[]),Ga=(0,q.useCallback)((e,t,n)=>rn(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ka=(0,q.useCallback)((e,t)=>Ga(`gallery`,e,t),[Ga]),qa=(0,q.useCallback)((e,t)=>Ga(`recycle`,e,t),[Ga]),Ja=Pr?an===`secondary`?en??Yt:Yt??en:Yt,Ya=Pr&&an===`secondary`?vn.secondary:vn.primary,Xa=K===`files`?Ja:nn.kind===K?nn.info:null,Za=K===`files`?Ya>1?l(t,Ya,`k_1_item_selected`,`count_items_selected`):void 0:nn.kind===K?nn.note:void 0,$a=(0,q.useMemo)(()=>K===`files`&&G.listing?Zb(t,G.listing):In,[K,G.listing,t,In]),eo=K===`files`?G.listing?.git??null:null,to=(0,q.useRef)(null),no=e=>{e.preventDefault();let t=to.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ie(r),Qt(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},ro=(e,t,n)=>{t&&cn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},io=(0,q.useCallback)((e,t)=>{yn(n=>n[e]===t?n:{...n,[e]:t})},[]),ao=(0,q.useCallback)(e=>io(`primary`,e),[io]),oo=(0,q.useCallback)(e=>io(`secondary`,e),[io]);(0,q.useEffect)(()=>{K!==`files`&&yn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let so=(e,t)=>{vn[e]!==0&&xn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},co=async(e,t=!1)=>{let n=sn;if(cn(null),!n)return;let r=e===null?await vt(n.directory,t):await Ct(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;si(),Cn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},lo=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Gb(J.current));t&&t.index>0&&aa(t.id,t.history[t.index-1],t.index-1)},[aa]),uo=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Gb(J.current));t&&t.index<t.history.length-1&&aa(t.id,t.history[t.index+1],t.index+1)},[aa]),fo=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Gb(J.current));t&&Ub(t)===`files`&&t.listing?.parent&&Va(t.listing.parent)},[Va]),po=(0,q.useRef)(null),mo=(0,q.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),ho=(0,q.useCallback)(e=>{e.length!==0&&(hr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Cr())},[Cr]),go=(0,q.useCallback)(async e=>{let t=await St(e);t.length!==0&&ho(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[ho]),_o=(0,q.useCallback)(e=>{let t=new Set(e);hr(e=>e.filter(e=>!t.has(e.path)))},[]),vo=(0,q.useCallback)(async e=>{let t=_i.current;if(!t)return;let n=await St(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>f(e.path))),i=n.filter(e=>!r.has(f(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};At(a),await Ue(a),Rt(e=>e+1)},[]),yo=(0,q.useCallback)(async e=>{let t=_i.current;if(!t)return;let n=new Set(e.map(f)),r=(t.favorites??[]).filter(e=>!n.has(f(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};At(i),await Ue(i),Rt(e=>e+1)},[]),bo=(0,q.useCallback)(()=>hr([]),[]),xo=(0,q.useRef)(-1),So=(0,q.useCallback)(e=>{Wn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Kn(e.move),e.entries.length>0&&Cr()},[Cr]),Co=(0,q.useCallback)(async()=>{if(j.available)try{let e=await Ot();xo.current=e.sequence,So(e)}catch{}},[So]),wo=(0,q.useCallback)(async e=>{e.length!==0&&await Dt(e,!1)&&await Co()},[Co]),To=(0,q.useRef)(pr);To.current=pr;let Eo=(0,q.useRef)(dr);Eo.current=dr;let Do=(0,q.useRef)(!1);(0,q.useEffect)(()=>{let e=V?.trayAutoShow??Qe().trayAutoShow,t=t=>{e&&Cc(t)&&(Eo.current||(Do.current=!0),Cr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Do.current&&window.setTimeout(()=>{Do.current&&To.current.length===0&&fr(!1),Do.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Cr,V?.trayAutoShow]),(0,q.useEffect)(()=>{let e=()=>W(e=>Kb(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Oo=(0,q.useCallback)(async()=>{let e=To.current;if(e.length>0){let t=await St(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));hr(e=>e.filter(e=>n.has(e.path)))}await Co()},[Co]),ko=(0,q.useCallback)(()=>{Oo(),Wt(e=>e+1),mo()},[Oo,mo]),Ao=(0,q.useCallback)(e=>{let t=Kb(e);W(t),Xt(`yafm.tray.position`,t)},[]),jo=(0,q.useCallback)(()=>{Do.current=!1,dr?fr(!1):Cr()},[Cr,dr]),No=(0,q.useCallback)(async(e,n,r)=>{let i=await tt(e,n,r);i.cancelled||(i.ok?(r&&_o(e),Wt(e=>e+1),mo(),Co()):Ie(i.error??t(`the_files_could_not_be_transferred`)))},[mo,Co,_o]);(0,q.useEffect)(()=>{if(!j.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Ei(),t=n&&e.some(e=>{let t=Rn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Rn.current=e,En(e),t&&An(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),j.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Po=(0,q.useCallback)(()=>{Di().then(()=>Ei().then(e=>{Rn.current=e,En(e)},()=>void 0))},[]),Fo=(0,q.useCallback)(e=>{Oi(e)},[]);(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>{ji().then(On,()=>void 0)};return e(),gi(`fs.busy.changed`,t=>{t?.entries?On(Mi(t.entries)):e()})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Ot();if(!e||t.sequence===xo.current)return;xo.current=t.sequence,So(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[So]);let Io=(0,q.useCallback)(async e=>{let t=e?await st():await pt();t.ok?(Wt(e=>e+1),mo()):t.error&&!t.error.startsWith(`Nothing to`)&&Ie(t.error)},[mo]),Lo=(0,q.useRef)(Hr);(0,q.useEffect)(()=>{Lo.current!==Hr&&(Lo.current=Hr,mo())},[Hr,mo]);let Ro=(0,q.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||Ub(r)!==`files`)return;let i=Wb(r),a=_i.current?.defaultView??z(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||z().iconSize,gridSize:r.view?.gridSize||a.gridSize||z().gridSize,sort:r.view?.sort??z().sort,sortDescending:r.view?.sortDescending??z().sortDescending,...t};Y(e,()=>({view:o})),po.current!==null&&window.clearTimeout(po.current),po.current=window.setTimeout(()=>{po.current=null,ve(i,o)},250)},[Y]),zo=(0,q.useCallback)(e=>{Ro(Gb(J.current),e)},[Ro]),Bo=(0,q.useCallback)(e=>{let t=_i.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??z(),columns:e}};At(n),Ue(n)},[]),Vo=(0,q.useCallback)(e=>{let t=_i.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??z(),showImages:e}};At(n),Ue(n)},[]),Ho=(0,q.useCallback)(e=>{let t=_i.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??z(),imageStripHeight:e}};At(n),Ue(n)},[]),Uo=(0,q.useCallback)(e=>{let t=_i.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??z(),gridSize:e.gridSize}};At(n),Ue(n)},[]),Wo=(0,q.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||Ub(i)!==`files`||!i.listing)return;let a=Wb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),be(a,t,n,r)},[Y]),Go=(0,q.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=qb(n,_i.current?.defaultView??z());Ro(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,Wb(n),!0)},[Ro,X]),Ko=(0,q.useCallback)((e,t,n=!1,r)=>{a(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),qo=(0,q.useCallback)(()=>{Se().then(se,()=>se([]))},[]),Jo=(0,q.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Sf).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let i=t.map((e,t)=>t).filter(e=>r[e]),o=i.map(e=>({...Jb(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(i.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}a(o),y(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(Ub(f)===`files`?X(f.id,Wb(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&Ub(e)===`files`&&X(e.id,Wb(e),!0)}),!0},[X]),Yo=(0,q.useCallback)(e=>{let t=yi.current;if(yi.current=[],t.length===0)return;let n=t.filter(e=>!Nb.has(e));for(let e of t)n.includes(e)||Pb(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){ia(r[0].id,n[0]),Pb(n[0]);for(let e of n.slice(1))oa(e,!0,!1),Pb(e);return}let i=n.map(e=>{let t=oa(e,!0,!1);return Pb(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[oa,ia]),Xo=(0,q.useCallback)(()=>{L().then(e=>{At(e),Et(e.recentLimit);let t=zi(e.shortcuts);It(t),Hi(Bi(t,`openInNewTab`)),Rt(e=>e+1),vi.current||(vi.current=!0,Yo(Jo(e)))},()=>{Et(10),vi.current=!0,Yo(!1)})},[Yo,Jo]),Zo=(0,q.useCallback)(()=>{he().then(yt,()=>yt([]))},[]),Qo=(0,q.useCallback)(()=>{Ye().then(de,()=>de([]))},[]),$o=n.filter(e=>!e.hidden),es=$o.map(Hb),ts=Math.max($o.findIndex(e=>e.id===o),0),ns=$o.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),rs=v.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:$o.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),is=JSON.stringify([es,ts,ns,rs,b]);(0,q.useEffect)(()=>{if(!V)return;let e=(V.pinnedTabs?.length??0)>0||(V.tabGroups?.length??0)>0||(V.savedTabGroups?.length??0)>0;if(!V.restoreTabs&&!e&&ns.length===0&&rs.length===0&&b.length===0)return;let t=setTimeout(()=>void ge(es,ts,ns,rs,b),700);return()=>clearTimeout(t)},[is,V?.restoreTabs]),(0,q.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&Ub(n)===`files`&&X(n.id,Wb(n),!0),qo(),Xo(),Qo(),ue().then(I,()=>I(null))},[X,qo,Xo,Qo]),(0,q.useEffect)(()=>{if(ae().then(we,()=>we(null)),j.available)return gi(`update.checked`,()=>{ae().then(we,()=>we(null))})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=gi(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=gi(`share.pair.code`,e=>{e.code&&Ie(t(`pairing_code_code`,{code:e.code}))}),r=gi(`share.pair.result`,e=>{e.ok===!1&&Ie(e.error??t(`pairing_failed`))});return()=>{e(),n(),r()}},[t]),(0,q.useEffect)(()=>{let e=setInterval(Qo,3e4);return()=>clearInterval(e)},[Qo]),(0,q.useEffect)(()=>{K===`home`&&(Zo(),Qo())},[K,G.id,Zo,Qo]),(0,q.useEffect)(()=>{if(j.available)return gi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Te(t).then(e=>{Object.keys(e).length!==0&&($b(wi.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=j.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>j.send({type:`app.ready`}),200)});return j.send({type:`app.ready`}),e},[]),(0,q.useEffect)(()=>{if(j.available)return gi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=J.current,r=e.startup===!0;r&&Nb.has(t)?Pb(t):r&&!vi.current?yi.current.includes(t)||yi.current.push(t):(r&&n.length===1&&n[0].fresh?ia(n[0].id,t):xf(t)?ia(Gb(J.current),t):oa(t,!0,!1),r&&Pb(t))})},[ia,oa]),(0,q.useEffect)(()=>{if(j.available)return gi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;me(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(Qb(Si.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(Qb(Ci.current,t,n),a(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,q.useEffect)(()=>{let e=e=>{if(Ji(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),lo();return}if(e.key===`BrowserForward`){e.preventDefault(),uo();return}if(e.key===`Escape`&&ze.open){e.preventDefault(),si();return}let t=Wi(e);if(Z(H,`closeTab`,t)&&(e.preventDefault(),pa(Gb(J.current))),Z(H,`newTab`,t)&&(e.preventDefault(),oa()),Z(H,`reopenTab`,t)&&(e.preventDefault(),ha()),Z(H,`goBack`,t)&&(e.preventDefault(),lo()),Z(H,`goForward`,t)&&(e.preventDefault(),uo()),Z(H,`goUp`,t)&&(e.preventDefault(),fo()),Z(H,`find`,t)&&(e.preventDefault(),K===`files`?ui():di()),Z(H,`location`,t)&&(e.preventDefault(),Ht(e=>e+1)),Z(H,`home`,t)){e.preventDefault();let t=oe.find(e=>e.kind===`home`)?.path;t&&Va(t)}Z(H,`iconsView`,t)&&(e.preventDefault(),K===`files`&&zo({mode:`grid`})),Z(H,`detailsView`,t)&&(e.preventDefault(),K===`files`&&zo({mode:`list`})),Z(H,`nextTab`,t)&&(e.preventDefault(),Ha(1)),Z(H,`previousTab`,t)&&(e.preventDefault(),Ha(-1)),Z(H,`hidden`,t)&&(e.preventDefault(),_e().then(()=>{Wt(e=>e+1),mo()})),Z(H,`undo`,t)&&(e.preventDefault(),Io(!0)),Z(H,`redo`,t)&&(e.preventDefault(),Io(!1)),Z(H,`statusCenter`,t)&&(e.preventDefault(),Mn(null),An(e=>!e)),Z(H,`historyPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`history`?null:`history`)),Z(H,`sharePanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`share`?null:`share`)),Z(H,`closedTabsPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`closedTabs`?null:`closedTabs`)),Z(H,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(An(!1),Mn(e=>e===`view`?null:`view`))),Z(H,`fileTray`,t)&&(e.preventDefault(),jo()),Z(H,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Kt(e=>!e)),Z(H,`overview`,t)&&(e.preventDefault(),Mn(null),An(!1),ua(`home`)),Z(H,`recycleBin`,t)&&(e.preventDefault(),Mn(null),An(!1),ua(`recycle`)),Z(H,`gallery`,t)&&(e.preventDefault(),Mn(null),An(!1),ua(`gallery`)),Z(H,`settings`,t)&&(e.preventDefault(),Mn(null),An(!1),ua(`settings`)),Z(H,`sidebar`,t)&&(e.preventDefault(),da()),Z(H,`splitView`,t)?(e.preventDefault(),Ua()):Object.keys(H).some(e=>e!==`openInNewTab`&&Z(H,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),mi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[H,K,ze.open,pa,ha,oa,lo,uo,fo,ui,di,si,mi,zo,Ha,Va,oe,mo,Io,Ua,ua,da,jo]),(0,q.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),lo()):(e.button===4||e.button===9)&&(e.preventDefault(),uo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[lo,uo]),(0,q.useEffect)(()=>{if(j.available)return gi(`app.navigation`,e=>{switch(e?.direction){case`back`:lo();break;case`forward`:uo()}})},[lo,uo]);let as=(0,q.useMemo)(()=>{let e=new Set;for(let t of n){if(Ub(t)!==`files`)continue;let n=Wb(t);if(n&&!s(n)){if(k(n)){let t=r(D(n));t&&e.add(t)}else e.add(n)}}return[...e]},[n]),os=as.join(`\0`);(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>j.send({type:`fs.watch`,payload:{paths:as,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[os,o]);let ss=Ub(Lr)===`files`?Wb(Lr):``;(0,q.useEffect)(()=>{j.available&&j.send({type:`fs.focus`,payload:{path:ss||null}})},[ss]);let cs=(0,q.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||Ub(n)!==`files`||n.loading)return;let r=Wb(n);r&&X(n.id,r,!0)},[X]),ls=(0,q.useRef)(new Map),us=(0,q.useRef)(o);(0,q.useEffect)(()=>{if(us.current===o)return;us.current=o;let e=Date.now();e-(ls.current.get(o)??0)<1e3||(ls.current.set(o,e),cs())},[o,cs]),(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>{document.visibilityState===`visible`&&cs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[cs]),(0,q.useEffect)(()=>{if(!j.available)return;let e=e=>{let{tabs:t,activeId:n}=J.current;for(let r of t){if(Ub(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Wb(r);t&&s(t)&&X(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[X]);let ds=(0,q.useCallback)((t,n)=>{let r=!0;for(let i of J.current.tabs){let a=i.listing;if(Ub(i)!==`files`||!a||!e(a.path,t))continue;if(!n.every(t=>a.entries.some(n=>e(n.fullPath,t.path)))){r=!1;continue}let o=qb(i,Rr);Y(i.id,t=>{let r=t.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let t of n){let n=a.findIndex(n=>e(n.fullPath,t.path));if(n<0)continue;let c=a[n],l=t.isDirectory?c.size:t.size;if(l===c.size&&c.modified===t.modified&&c.created===t.created&&c.isHidden===t.isHidden&&c.isSystem===t.isSystem)continue;let u={...c,size:l,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem};a.splice(n,1),o.sort===`name`?a.splice(n,0,u):(a.splice(ci(a,u,o),0,u),(r.total??0)>a.length&&Ri.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[Y,Rr]);(0,q.useEffect)(()=>{if(j.available)return gi(`fs.changed`,t=>{if(typeof t?.path!=`string`)return;let n=t.path;if(t.entries&&t.entries.length>0&&ds(n,t.entries))return;let r=J.current.tabs.filter(t=>Ub(t)===`files`&&e(Wb(t),n)),i=J.current.tabs.filter(t=>{let r=Wb(t);return Ub(t)===`files`&&r.length>0&&k(r)&&e(D(r),n)});if(r.length!==0||i.length!==0){Ge(n);for(let t of i){let r=J.current.tabs.find(e=>e.id===t.id),i=r?Wb(r):``;r&&Ub(r)===`files`&&!r.loading&&k(i)&&e(D(i),n)&&X(t.id,i,!0)}r.length!==0&&Ne(n,!0,Hr,0,void 0,void 0,!0).then(t=>{let n=e=>Ni({...t,folderSizes:{...e?.folderSizes??{},...t.folderSizes},counts:{...e?.counts??{},...t.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=J.current.tabs.find(e=>e.id===r);o&&Ub(o)===`files`&&e(Wb(o),t.path)&&(o.loading?a>1&&i(r,a-1):Y(r,()=>({listing:n(o.listing??void 0)})))},300)};for(let a of r){let r=J.current.tabs.find(e=>e.id===a.id);r&&Ub(r)===`files`&&e(Wb(r),t.path)&&(r.loading?i(a.id,10):Y(a.id,()=>({listing:n(r.listing??void 0)})))}},()=>void 0)}})},[Hr,X,Y,ds,Ni]);let fs=G.index>0,ps=G.index<G.history.length-1,ms=(t,n)=>{let r=qb(t,Rr),i=t.listing?.path??t.history[t.index]??``,a=k(i),o=a&&ee(i);return(0,Q.jsx)(El,{platform:pe?.platform,busyPaths:Dn,confirmDelete:V?.confirmDelete??Qe().confirmDelete,cutPaths:lr,previewVideoAudio:V?.previewVideoAudio??Qe().previewVideoAudio,previewVideoAutoplay:V?.previewVideoAutoplay??Qe().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?$t:tn,onActivate:()=>on(n?`primary`:`secondary`),enableShortcuts:!Pr||(n?an===`primary`:an===`secondary`),error:t.error,find:t.id===Lr.id?{...ze,currentPath:ti<0?null:ei[ti]}:void 0,selectMatchesToken:t.id===Lr.id?et:0,imageStripHeight:Xr,listing:t.listing,loading:t.loading,onImageStripHeight:Ho,readOnly:a&&!o||s(t.listing?.path??``),onOpen:(e,n)=>{n?oa(e):X(t.id,e)},onOpenFile:(e,n)=>{s(e)?al(e).catch(e=>void Ie(C(e))):d(e)?V?.archiveHandler??Qe().archiveHandler?n?oa(e):X(t.id,e):Ce(e):k(e)?(async()=>{let t=await je(e,gt.current,Xb(e));if(!t.path&&Me(t.error)){let n=D(e),r=Ae(n);r&&Je(n);let i=await Ke(n,!!r);i&&(He(n,i),t=await je(e,gt.current,i))}t.path?Ce(t.path):t.error&&Ie(t.error)})():Ce(e)},onRefresh:()=>{let e=t.listing?.path;e&&sa(e)},onLoadMore:()=>void Gi(t.id),onLoadRest:()=>void Yi(t.id),onEnsureComplete:()=>void Zi(t.id),onRename:ca,onSelectionCountChange:n?ao:oo,onSetTags:(e,n,r)=>Wo(t.id,e,n,r),selectionMenuRequest:n?bn.primary:bn.secondary,onSort:e=>Go(t.id,e),onPaste:ko,onClipboardChanged:()=>void Co(),onTransfer:No,onAddToTray:e=>void go(e),onAddFavorite:e=>void vo(e),onRemoveFavorite:e=>void yo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void Ss(e,t),onOpenAsArchive:e=>void Ts(e),onAddToStartMenu:(e,t,n)=>void ws(e,t,n),openOnSingleClick:V?.openOnSingleClick??Qe().openOnSingleClick,pendingRename:Sn&&n===(an===`primary`)&&e(Sn.directory,t.listing?.path??``)?Sn.path:null,pendingRenameToken:Sn?.token??0,refreshToken:Ut,shortcuts:H,showCheckboxes:V?.showCheckboxes??Qe().showCheckboxes,showImages:Yr,view:r})},gs=ze.open&&(0,Q.jsx)(Lh,{current:ti,focusToken:Ze,matchCase:ze.matchCase,mode:ze.mode,onClose:si,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>hi(1),onPrevious:()=>hi(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),query:ze.query,regex:ze.regex,total:ei.length,onSelectMatches:ei.length>0?()=>nt(e=>e+1):void 0}),_s=K===`files`&&k(kr),vs=_s&&ee(kr),ys=_s&&G.listing?.archiveEncrypted===!0,bs=async(e,t,n=!1)=>{let r=D(e),i=await ke(r,t,gt.current,Xb(r),n);if(!i.ok&&Me(i.error)){let e=Ae(r);e&&Je(r);let a=await Ke(r,!!e);a&&(He(r,a),i=await ke(r,t,gt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},xs=async(t,n)=>{let i=r(t);if(!i)return null;let a=n===`named`;if(n===`auto`){let n=e(t,kr)?G.listing?.entries??[]:(await Ne(t,!1,!1,gt.current,Xb(t))).entries;a=!(n.length===1&&n[0].isDirectory)}let o=i.includes(`\\`)?`\\`:`/`;return a?`${i.replace(/[\\/]+$/,``)}${o}${Yb(t)}`:i},Ss=async(n,i)=>{let a=i.endsWith(`-delete`),o=a?i.slice(0,-7):i,s=n.map(D),c=[];if(o===`choose`){let e=r(s[0]),t=e?await ma(e):null;if(!t)return;for(let e of s)c.push({archive:e,target:t})}else for(let e of s){let t=await xs(e,o);t&&c.push({archive:e,target:t})}let l=[];for(let{archive:e,target:t}of c){let n=await bs(e,t,a);n!==null&&l.push(n.length>0&&c.length>1?`${_(e)}: ${n}`:n)}qe();for(let e of new Set([...c.map(e=>e.target),kr]))sa(e);if(l.length>0){Ie(`${t(`could_not_extract_the_archive`)}\n${l.join(`
`)}`);return}let u=a&&k(kr)?c.find(t=>e(D(kr),t.archive)):void 0;if(u){let e=r(u.archive)??kr;Y(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),X(G.id,e,!0)}},Cs=async(e,t)=>{await Ss([e],t)},ws=async(e,n,r)=>{let i=await kt(e,n,r);i.ok?r&&!i.pinned&&Ie(i.error??t(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ie(i.error??t(`could_not_add_the_shortcut`))},Ts=async e=>{await Ve(e)?(x(e),X(G.id,e)):Ie(t(`this_file_could_not_be_opened_as_an_archive`))},Es=async e=>{_s&&await Cs(kr,e)},Ds=async()=>{_s&&await Cs(kr,`choose`)},Os=e=>{let t=Number(e);ht(t),gt.current=t,_s&&X(G.id,kr,!0)},ks=K===`home`&&!!V?.overviewBanner,As=(0,Q.jsxs)(sx,{children:[(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goBack),disabled:!fs,onClick:e=>{G.index>0&&Ui(e)?oa(G.history[G.index-1]):lo()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:t(`back`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goForward),disabled:!ps,onClick:e=>{G.index<G.history.length-1&&Ui(e)?oa(G.history[G.index+1]):uo()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,Q.jsx)(yr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goUp),disabled:K!==`files`||!jr,onClick:e=>{jr&&(Ui(e)?oa(jr):Va(jr))},title:t(`up_one_level`),type:`button`,children:(0,Q.jsx)(sr,{})}),(0,Q.jsx)(Wh,{focusToken:zt,icon:Zr,label:K===`files`?void 0:t(gf[K]),onContextMenu:K===`files`?(e,t,n)=>hn({x:t,y:n,path:e}):void 0,onNavigate:Va,path:K===`files`?kr:Tr}),K===`files`&&(!_s||vs)&&(0,Q.jsx)(lx,{onClick:e=>ro(e,kr,()=>void X(G.id,kr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Ur,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.find),onClick:()=>K===`files`?ui():di(),title:t(`search`),type:`button`,children:(0,Q.jsx)(qr,{})}),K===`files`&&vn.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(bb,{}),(0,Q.jsx)(lx,{onClick:e=>so(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,Q.jsx)(Ar,{})})]}),(0,Q.jsx)(`span`,{ref:Fn,style:{display:`contents`}}),_s&&(0,Q.jsxs)(ux,{children:[(0,Q.jsx)(bb,{}),ys&&(0,Q.jsxs)(dx,{title:t(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ur,{size:12}),t(`encrypted`)]}),(0,Q.jsx)(lx,{onClick:()=>void Ds(),onContextMenu:e=>{e.preventDefault(),dn({x:e.clientX,y:e.clientY})},title:t(`extract_archive`),type:`button`,children:(0,Q.jsx)(Dr,{})}),(0,Q.jsx)(za,{icon:(0,Q.jsx)(ar,{size:15}),onChange:Os,options:Vb.map(e=>({...e,label:t(e.label)})),tooltip:`${t(`archive_encoding`)}: ${t(Vb.find(e=>e.value===String(mt))?.label??`auto`)}`,value:String(mt)})]})]}),js=rt.open?{...rt,index:lt}:null,Ms=e=>{let n=xf(e);return n?t(gf[n]):i(e,Kr)??$i(Jr,e,wf(e)||t(`files`))},Ns=(0,q.useMemo)(()=>({columns:qn,gridSize:er,iconSize:nr,mode:Zn,sort:`name`,sortDescending:!1}),[qn,er,nr,Zn]),Ps=(0,q.useMemo)(()=>({...Br,columns:[],mode:`grid`}),[Br]),Fs=(0,q.useMemo)(()=>K===`recycle`?{columnList:Uy,columns:qn,global:!1,onChange:cr,onColumns:ir,onShowImages:or,resetSizes:{iconSize:18},resetWidths:!1,showImages:Yn,view:Ns}:K===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:Uo,view:Ps}:{onChange:zo,onColumns:Bo,onShowImages:Vo,showImages:Yr,view:Br},[K,qn,Yn,Ns,ir,or,cr,Ps,Uo,Br,zo,Bo,Yr,Vo]);return(0,Q.jsx)(Xi,{value:Jr,children:(0,Q.jsxs)(tx,{$rounded:Oe,children:[(0,Q.jsx)($f,{settings:V,theme:jt}),(0,Q.jsx)(ay,{activeId:G.id,closedTabs:Bn,groups:v.map(e=>({...e,count:$o.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:pa,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>oa(),onReorder:Ko,onReorderGroup:Na,onReorderGroupToEnd:Fa,onReorderToEnd:Pa,savedGroups:b.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Aa,onOpenHistory:e=>ua(`history`,e),onRestoreClosed:ga,onTabContextMenu:Ra,onTabSelect:va,onToggleGroup:wa,onTransferToTab:No,onSelect:c,viewMenu:Fs,tasks:wn,onClearTasks:Po,onCancelTask:Fo,activityOpen:kn,onActivityOpenChange:An,panel:jn,onPanelChange:Mn,trayCount:pr.length+Hn.length,trayVisible:dr,onToggleTray:jo,split:Pr,canSplit:K===`files`,onToggleSplit:Ua,details:Gt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Kt(e=>!e),currentFolder:K===`files`&&!s(kr)?kr:``,shortcuts:H,tabs:n.filter(e=>!e.hidden).map(e=>{let r=Ub(e),a=Wb(e),o=e.splitWith?n.find(t=>t.id===e.splitWith):void 0,s=o?Wb(o):``;return{id:e.id,kind:r,path:o?`${a}  |  ${s}`:a,place:r===`files`?Qi(Jr,a):void 0,archive:r===`files`&&k(a),split:!!o,pinned:e.pinned,groupId:e.group,title:r===`files`?i(a,Kr)??$i(Jr,a,_(a)||t(`files`)):t(gf[r]),partner:o?{title:i(s,Kr)??$i(Jr,s,_(s)||t(`files`)),place:Qi(Jr,s)}:void 0}})}),(0,Q.jsxs)(nx,{children:[(0,Q.jsx)(ag,{activeKind:K,asideRef:Nn,currentPath:K===`files`?Tr:``,drives:le,historyVersion:Pt,onNavigate:Va,onOpenView:ua,homePath:oe.find(e=>e.kind===`home`)?.path??``,places:oe,recent:_t,recentLimit:bt,version:Lt}),(0,Q.jsxs)(ax,{ref:ni,children:[(0,Q.jsxs)(_x,{children:[(0,Q.jsxs)(vx,{children:[K!==`files`&&(ks?(0,Q.jsx)(cx,{children:As}):As),(0,Q.jsx)(ox,{children:(0,Q.jsxs)(q.Suspense,{fallback:null,children:[K!==`files`&&rt.open&&(0,Q.jsx)(Lh,{current:lt,focusToken:ot,matchCase:rt.matchCase,mode:rt.mode,onClose:fi,onMatchCase:()=>at(e=>({...e,matchCase:!e.matchCase})),onMode:()=>at(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>pi(1),onPrevious:()=>pi(-1),onQuery:e=>at(t=>({...t,query:e})),onRegex:()=>at(e=>({...e,regex:!e.regex})),placeholder:t(`search`),query:rt.query,regex:rt.regex,total:dt,onSelectMatches:K===`gallery`||K===`recycle`?()=>nt(e=>e+1):void 0}),K===`files`?Pr&&Mr?(0,Q.jsxs)(px,{ref:to,children:[(0,Q.jsxs)(mx,{style:{flex:N},children:[(0,Q.jsxs)(fx,{$active:an===`primary`,onPointerDown:()=>on(`primary`),children:[(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goBack),disabled:!fs,onClick:e=>{let t=G.index-1;t<0||(Ui(e)?oa(G.history[t]):aa(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:t(`back`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goForward),disabled:!ps,onClick:e=>{let t=G.index+1;t>=G.history.length||(Ui(e)?oa(G.history[t]):aa(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,Q.jsx)(yr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goUp),disabled:!jr,onClick:e=>{jr&&(Ui(e)?oa(jr):X(G.id,jr))},title:t(`up_one_level`),type:`button`,children:(0,Q.jsx)(sr,{})}),(0,Q.jsx)(Wh,{focusToken:an===`primary`?zt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?oa(e):void X(G.id,e),path:kr}),(0,Q.jsx)(lx,{onClick:e=>ro(e,kr,()=>void X(G.id,kr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Ur,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.find),onClick:ui,title:t(`search`),type:`button`,children:(0,Q.jsx)(qr,{})}),vn.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(bb,{}),(0,Q.jsx)(lx,{onClick:e=>so(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,Q.jsx)(Ar,{})})]})]}),ms(G,!0),an===`primary`&&gs]}),(0,Q.jsx)(hx,{onDoubleClick:()=>ie(.5),onPointerDown:no,title:t(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(mx,{$enter:!0,style:{flex:1-N},children:[(0,Q.jsxs)(fx,{$active:an===`secondary`,onPointerDown:()=>on(`secondary`),children:[(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goBack),disabled:Mr.index<=0,onClick:e=>{let t=Mr.index-1;t<0||(Ui(e)?oa(Mr.history[t]):aa(Mr.id,Mr.history[t],t))},onContextMenu:e=>{Mr.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Mr,direction:`back`}))},title:t(`back`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goForward),disabled:Mr.index>=Mr.history.length-1,onClick:e=>{let t=Mr.index+1;t>=Mr.history.length||(Ui(e)?oa(Mr.history[t]):aa(Mr.id,Mr.history[t],t))},onContextMenu:e=>{Mr.index>=Mr.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Mr,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,Q.jsx)(yr,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.goUp),disabled:!Ir,onClick:e=>{Ir&&(Ui(e)?oa(Ir):X(Mr.id,Ir))},title:t(`up_one_level`),type:`button`,children:(0,Q.jsx)(sr,{})}),(0,Q.jsx)(Wh,{focusToken:an===`secondary`?zt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?oa(e):void X(Mr.id,e),path:Fr}),(0,Q.jsx)(lx,{onClick:e=>ro(e,Fr,()=>void X(Mr.id,Fr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Ur,{})}),(0,Q.jsx)(lx,{"data-shortcut":Ki(H.find),onClick:ui,title:t(`search`),type:`button`,children:(0,Q.jsx)(qr,{})}),vn.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(bb,{}),(0,Q.jsx)(lx,{onClick:e=>so(`secondary`,e),title:t(`selection_menu`),type:`button`,children:(0,Q.jsx)(Ar,{})})]})]}),ms(Mr,!1),an===`secondary`&&gs]})]}):(0,Q.jsxs)(Q.Fragment,{children:[As,(0,Q.jsxs)(gx,{children:[ms(G,!0),gs]})]}):K===`home`?(0,Q.jsx)(Db,{platform:pe?.platform,drives:le,find:js,historyVersion:Pt,onSearchMatches:ft,homePath:oe.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Qo,onHistoryChanged:()=>Ft(e=>e+1),onAddToTray:e=>void go(e),onAddFavorite:e=>void vo(e),onRemoveFavorite:e=>void yo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void Ss(e,t),onOpenAsArchive:e=>void Ts(e),onAddToStartMenu:(e,t,n)=>void ws(e,t,n),settingsVersion:Lt,theme:jt,onOpen:Va,onLayoutChanged:Xo,onPlacesChanged:se,onRecentCleared:Zo,places:oe,recent:_t,recentLimit:bt,visibilityVersion:Ut}):K===`settings`?(0,Q.jsx)(Ob,{appInfo:pe,find:js,focusSection:R,onSearchMatches:ft,onSettingsChanged:Xo}):K===`gallery`?(0,Q.jsx)(kb,{platform:pe?.platform,toolbarSlot:Pn,onStatusChange:Ln,confirmDelete:V?.confirmDelete??Qe().confirmDelete,find:js,onSearchMatches:ft,openOnSingleClick:V?.openOnSingleClick??Qe().openOnSingleClick,onAddToTray:e=>void go(e),onAddFavorite:e=>void vo(e),onRemoveFavorite:e=>void yo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void Ss(e,t),onOpenAsArchive:e=>void Ts(e),onAddToStartMenu:(e,t,n)=>void ws(e,t,n),shortcuts:H,showCheckboxes:V?.showCheckboxes??Qe().showCheckboxes,selectMatchesToken:et,onPreviewChange:Ka,view:Br}):K===`history`?(0,Q.jsx)(jb,{onOpen:(e,t)=>t?oa(e):Va(e),onStatusChange:Ln,toolbarSlot:Pn}):(0,Q.jsx)(Ab,{find:js,toolbarSlot:Pn,columns:qn,gridSize:er,iconSize:nr,imageStripHeight:Xr,mode:Zn,onImageStripHeight:Ho,onStatusChange:Ln,onOpenLocation:Va,onShowDetails:()=>Kt(!0),platform:pe?.platform,selectMatchesToken:et,showPreview:Yn,onPreviewChange:qa})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)(Mo,{emptyNote:t(`nothing_selected`),info:Xa,onWidth:Wa,open:Gt,selectionNote:Za,videoAudio:V?.previewVideoAudio??Qe().previewVideoAudio,videoAutoplay:V?.previewVideoAutoplay??Qe().previewVideoAutoplay,width:qt})]}),(0,Q.jsxs)(Cx,{children:[(0,Q.jsx)(`span`,{children:$a}),pe?(0,Q.jsxs)(yx,{children:[(0,Q.jsx)(Bd,{}),eo&&(0,Q.jsx)($u,{git:eo}),(0,Q.jsxs)(`span`,{children:[`v`,pe.version,` · `,pe.platform]}),pe.debug&&(0,Q.jsx)(Sx,{children:`debug`}),xe?.available&&(0,Q.jsxs)(bx,{onClick:e=>{De(`updates`),ua(`settings`,Ui(e))},title:t(`version_version_is_available`,{version:xe.latest}),type:`button`,children:[(0,Q.jsx)(xx,{}),t(`update_available`)]})]}):(0,Q.jsxs)(yx,{children:[eo&&(0,Q.jsx)($u,{git:eo}),(0,Q.jsx)(`span`,{children:t(`browser_preview`)})]})]})]})]}),(0,Q.jsx)(kc,{clipboardItems:Hn,clipboardMove:Gn,currentDirectory:K===`files`?Tr:``,items:pr,onAdd:e=>void go(e),onClear:bo,onClose:()=>fr(!1),onCopyToClipboard:e=>void wo(e),onPosition:Ao,onRemove:_o,onTransfer:No,position:Sr,visible:dr}),sn&&(0,Q.jsx)(Da,{creationOnly:!0,directory:sn.directory,menu:{x:sn.x,y:sn.y,paths:[],background:!0},onClose:()=>cn(null),onCreateFile:e=>void co(e),onCreateFolder:e=>void co(null,e),shortcuts:H}),mn&&(0,Q.jsx)(Da,{allowCompression:!0,directory:r(mn.path)??mn.path,menu:{x:mn.x,y:mn.y,paths:[mn.path]},onAddToTray:e=>void go(e),onAddFavorite:e=>void vo(e),onRemoveFavorite:e=>void yo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void Ss(e,t),onOpenAsArchive:e=>void Ts(e),onAddToStartMenu:(e,t,n)=>void ws(e,t,n),onArchiveCreated:e=>{e&&sa(r(mn.path)??mn.path)},onClose:()=>hn(null),onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:(e,t)=>void Dt(e,t),onDelete:e=>void Tt(e,!1).then(()=>sa(r(mn.path)??mn.path)),onOpen:(e,t)=>t?oa(e):void X(G.id,e),onOpenFile:e=>void Ce(e),onPaste:e=>void Nt(e).then(t=>{t.ok&&sa(e)}),onRefresh:()=>sa(mn.path),shortcuts:H,target:{path:mn.path,isDirectory:!0}}),gn&&(0,Q.jsx)(Qa,{initialDirectory:r(mn?.path??kr)??kr,initialName:gn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await wt(gn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ie(t.error),t.ok)}}),fn&&(0,Q.jsx)(un,{items:[{label:Ms(fn.tab.history[fn.tab.index]??``),icon:(0,Q.jsx)(Cf,{location:fn.tab.history[fn.tab.index]??``}),tooltip:fn.tab.history[fn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...fn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>fn.direction===`back`?e<fn.tab.index:e>fn.tab.index).sort((e,t)=>fn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Ms(e),icon:(0,Q.jsx)(Cf,{location:e}),tooltip:e,onSelect:()=>{let n=fn.tab;pn(null),aa(n.id,e,t)}}))],onClose:()=>pn(null),x:fn.x,y:fn.y}),T&&`tab`in T&&(0,Q.jsx)(un,{items:La(T.tab),onClose:()=>O(null),x:T.x,y:T.y}),T&&`group`in T&&(0,Q.jsx)(un,{items:Ba(T.group),onClose:()=>O(null),x:T.x,y:T.y}),A&&(0,Q.jsx)(vp,{colors:A.kind===`new-group`?Ib.map((e,n)=>({value:e,label:t(Lb[n])})):void 0,confirmLabel:t(`ok`),initial:A.kind===`rename-group`?A.value:t(`group`),initialColor:A.kind===`new-group`?Ib[v.length%Ib.length]:void 0,onCancel:()=>te(null),onConfirm:Ia,title:A.kind===`rename-group`?t(`rename_group`):t(`new_group`)}),ln&&(0,Q.jsx)(un,{items:[{label:t(`extract_here`),onSelect:()=>void Es(`here`)},{label:t(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Es(`named`)},{label:t(`auto_extract_to_the_current_folder`),onSelect:()=>void Es(`auto`)},{label:t(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Es(`here-delete`)},{label:t(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Es(`named-delete`)},{label:t(`auto_extract_and_delete_archive`),onSelect:()=>void Es(`auto-delete`)}],onClose:()=>dn(null),x:ln.x,y:ln.y}),gr&&(0,Q.jsx)(ip,{action:gr.prompt.action,delaySeconds:gr.prompt.delaySeconds,hits:gr.prompt.hits,onCancel:()=>{gr.resolve(!1),_r(null)},onConfirm:()=>{gr.resolve(!0),_r(null)},permanent:gr.prompt.permanent},gr.id),(0,Q.jsx)(Ep,{}),(0,Q.jsx)(jh,{}),(0,Q.jsx)(Ah,{}),Pe&&(0,Q.jsx)(Np,{request:Pe}),Le&&(0,Q.jsx)(th,{conflicts:Le.conflicts,move:Le.move,defaultAction:V?.conflictDefaultAction??Qe().conflictDefaultAction,remember:V?.conflictRememberChoice??Qe().conflictRememberChoice,onResolve:e=>{Le.resolve(e),Re(null)}}),ne&&(0,Q.jsx)(ab,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{tl(ne.requestId,!0),re(null)},onReject:()=>{tl(ne.requestId,!1),re(null)}}),(0,Q.jsx)(Py,{}),(0,Q.jsx)(P,{})]})})}var tx=A.div`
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
`,nx=A.div`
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
`,rx=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,ix=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,ax=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,ox=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${pr}
`,sx=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${lr}
`,cx=A.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,lx=yb,ux=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,dx=A.span`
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
`,fx=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${lr}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&se`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,px=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,mx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?kr:``}
`,hx=A.div`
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
        ${_r}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,gx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,_x=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,vx=A.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,yx=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,bx=A.button`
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
`,xx=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Sx=A.span`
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
`,Cx=A.footer`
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
`;async function wx(){return j.available?await j.request(`picker.request`,void 0,5e3):null}var Tx=`yafm-scroll-active`,Ex=700,Dx=new Set([`auto`,`scroll`,`overlay`]);function Ox(e){return e instanceof HTMLElement&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)}function kx(e){if(!Ox(e))return!1;let t=getComputedStyle(e);return Dx.has(t.overflowY)||Dx.has(t.overflowX)}function Ax(e){let t=e instanceof Element?e:e instanceof Node?e.parentElement:null;for(let e=t;e!==null;e=e.parentElement)if(kx(e))return e;return null}function jx(){if(window.yafmScrollbarsInstalled)return;window.yafmScrollbarsInstalled=!0;let e=null,t=null,n=0,r=t=>{e!==t&&(e!==null&&e.classList.remove(Tx),t.classList.add(Tx),e=t)},i=r=>{t===r&&(t=null),e===r&&(r.classList.remove(Tx),e=null,window.clearTimeout(n))},a=a=>{(t===null||t===a)&&(r(a),window.clearTimeout(n),n=window.setTimeout(()=>{e===a&&t!==a&&i(a)},Ex))};document.addEventListener(`pointerover`,n=>{let i=Ax(n.target);i===null?(t=null,e!==null&&a(e)):(t=i,r(i))},!0),document.addEventListener(`pointerout`,e=>{if(!(e.target instanceof Element))return;let t=e.relatedTarget instanceof Node?e.relatedTarget:null;for(let n=e.target;n!==null&&!(t!==null&&n.contains(t));n=n.parentElement)i(n)},!0),document.addEventListener(`scroll`,e=>{e.target instanceof HTMLElement&&Ox(e.target)&&a(e.target)},!0)}document.documentElement.dataset.theme=le()?`dark`:`light`;var Mx=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Mx),jx(),window.addEventListener(`pagehide`,Cn);var Nx=document.getElementById(`root`),Px=new URLSearchParams(window.location.search).get(`picker`),Fx=Px===`folder`||Px===`file`||Px===`save`?(0,q.lazy)(()=>Eb(()=>import(`./PickerWindow-DHEIAP3B.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,8,6,7,10,11,0,5]))):null,Ix=Fx===null?Promise.resolve(null):wx().catch(()=>null);if(Nx){let e=e=>{Ft(),(0,ai.createRoot)(Nx).render((0,Q.jsx)(q.StrictMode,{children:(0,Q.jsx)(ie,{children:Fx===null?(0,Q.jsx)(ex,{}):(0,Q.jsx)(q.Suspense,{fallback:null,children:(0,Q.jsx)(Fx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Px===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Px===`save`})})})}))};Promise.all([we().catch(()=>null),Ix]).then(([t,n])=>{t!==null&&(Fi(t.shortcuts),S(t.timeFormat,t.timeFormatPattern)),e(n)})}export{cs as $,Ju as A,wi as At,ul as B,Cf as C,X as Ct,Yu as D,bi as Dt,Xu as E,Ui as Et,ll as F,vi as Ft,dl as G,$c as H,ol as I,gi as It,bc as J,ml as K,pl as L,El as M,yi as Mt,vl as N,Si as Nt,qu as O,_i as Ot,hl as P,Ti as Pt,bs as Q,Qc as R,Mf as S,zi as St,xf as T,Ri as Tt,fl as U,el as V,cl as W,Vs as X,sc as Y,Ms as Z,Ff as _,Qi as _t,Hy as a,os as at,zf as b,Ii as bt,ag as c,Pa as ct,Ah as d,ja as dt,ys as et,th as f,Da as ft,Qf as g,ra as gt,ip as h,aa as ht,zy as i,as as it,Gu as j,Y as jt,Ku as k,xi as kt,Wh as l,Fa as lt,Ep as m,ma as mt,yb as n,is as nt,Rv as o,uo as ot,kp as p,ha as pt,nl as q,bb as r,vs as rt,Iv as s,za as st,Eb as t,hs as tt,Lh as u,Ma as ut,Pf as v,Zi as vt,Tf as w,Li as wt,Bf as x,Gi as xt,If as y,Wi as yt,sl as z};