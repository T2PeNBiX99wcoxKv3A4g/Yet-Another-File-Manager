const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-uBHQa-za.js","assets/dist-CYaT4qoF.js","assets/dialogs-CVt4BX27.js","assets/scrollbars-D6wAuWGF.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-BaSTO2Vy.js","assets/dragResize-BBkjm4Ce.js","assets/panel-B7GEJYAG.js","assets/operations-CmlIKHmr.js","assets/SettingsView-Cg9-YjhC.js","assets/dialog-BAjBwiua.js","assets/GalleryView-y7_qqRKL.js","assets/RecycleView-fq7EN9tE.js","assets/HistoryView-DKHATRLO.js","assets/PickerWindow-DB5jodUu.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,d as h,f as g,g as _,h as v,i as y,j as b,k as x,l as S,m as C,o as w,s as T,t as E,u as D,v as O,w as ee,x as te,y as ne}from"./scrollbars-D6wAuWGF.js";import{A as k,C as re,D as ie,E as A,P as ae,S as j,_ as oe,b as M,g as se,i as N,j as ce,k as le,m as ue,p as de,r as fe,u as P,v as pe,y as me}from"./dist-CYaT4qoF.js";import{$ as F,A as he,C as ge,E as _e,G as ve,J as I,L,N as ye,O as be,P as xe,R as Se,S as Ce,T as R,U as z,W as we,X as Te,Z as Ee,_ as De,_t as Oe,at as ke,c as B,ct as Ae,d as je,dt as Me,f as Ne,ft as V,g as Pe,h as Fe,ht as Ie,i as Le,lt as Re,mt as ze,n as Be,ot as Ve,p as He,pt as Ue,q as We,r as Ge,rt as Ke,st as qe,t as Je,tt as Ye,ut as Xe,v as Ze,x as Qe,y as $e,z as et}from"./dialogs-CVt4BX27.js";import{A as tt,C as nt,D as rt,E as it,F as at,I as ot,M as st,N as ct,O as lt,P as ut,S as dt,T as ft,_ as pt,a as mt,b as ht,c as gt,d as _t,f as vt,g as yt,h as bt,i as H,j as xt,k as St,l as Ct,m as wt,n as Tt,o as Et,p as Dt,r as Ot,s as kt,t as At,u as jt,v as Mt,w as Nt,x as U,y as Pt}from"./operations-CmlIKHmr.js";import{A as Ft,B as It,C as Lt,D as Rt,E as zt,F as Bt,G as Vt,H as Ht,J as W,K as Ut,L as Wt,M as Gt,N as Kt,O as qt,P as Jt,R as Yt,S as Xt,T as Zt,U as Qt,V as $t,W as en,Y as tn,_ as nn,a as rn,b as an,c as on,d as sn,f as cn,g as ln,h as un,i as dn,k as fn,l as pn,m as mn,n as hn,p as gn,q as _n,r as vn,t as yn,u as bn,v as xn,w as Sn,x as Cn,y as wn,z as Tn}from"./dragResize-BBkjm4Ce.js";import{$ as En,A as Dn,At as On,B as kn,C as An,Ct as jn,D as Mn,Dt as Nn,E as Pn,Et as Fn,F as In,Ft as Ln,G as Rn,H as zn,I as Bn,J as Vn,K as Hn,L as Un,M as Wn,Mt as Gn,N as Kn,O as qn,Ot as Jn,P as Yn,Pt as Xn,Q as Zn,R as Qn,S as $n,St as er,T as tr,Tt as nr,U as rr,V as ir,W as G,X as ar,Y as or,Z as sr,_ as cr,_t as lr,a as ur,at as dr,b as fr,bt as pr,c as mr,ct as hr,d as gr,dt as _r,f as vr,ft as yr,g as br,gt as xr,h as Sr,ht as K,i as q,it as Cr,j as wr,jt as Tr,k as Er,l as Dr,lt as Or,m as kr,mt as Ar,o as jr,ot as Mr,p as Nr,pt as Pr,q as Fr,r as Ir,rt as Lr,s as Rr,st as zr,t as Br,tt as Vr,u as Hr,ut as Ur,v as Wr,vt as Gr,w as Kr,wt as qr,x as Jr,xt as Yr,y as Xr,yt as Zr}from"./panel-B7GEJYAG.js";import{c as Qr,d as $r,i as ei,n as ti,o as ni,r as ri,s as ii,t as ai,u as oi}from"./dialog-BAjBwiua.js";var J=ae(ce(),1),si=o();function ci(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function li(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?ci(_(e.name),_(t.name)):ci(e.name,t.name);return i===0&&n!==`name`&&(i=ci(e.name,t.name)),r?-i:i}function ui(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;li(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function di(e,t){return[...e].sort((e,n)=>li(e,n,t.sort,t.sortDescending))}var fi=new Map,pi=new Map,mi=new Set,Y=new Set,hi=new Map;async function gi(e){if(A.available){if(mi.has(e))Y.add(e);else{mi.add(e);try{let t=pi.get(e)??0,n=await A.request(`app.ping.pending`,{type:e,since:t});pi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...fi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{mi.delete(e),Y.delete(e)&&gi(e)}}}}function _i(e,t){let n=fi.get(e);n||(n=new Set,fi.set(e,n));let r=e=>t(e);return n.add(r),!hi.has(e)&&A.available&&hi.set(e,A.on(t=>{t.type===e&&gi(e)})),n.size===1&&gi(e),()=>{n.delete(r),n.size>0||(fi.delete(e),hi.get(e)?.(),hi.delete(e))}}var vi={managed:0,private:0,workingSet:0,available:0};async function X(){return A.available?await A.request(`app.memory`):vi}async function yi(){return A.available?await A.request(`app.memory.trim`):vi}async function bi(){return A.available?(await A.request(`app.memory.webview`)).ok===!0:!1}async function xi(){A.available&&await A.request(`app.openCrashDumps`)}async function Si(){return A.available?(await A.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Ci={registered:!1,pathMatches:!1,registeredPath:null};async function wi(){return A.available?await A.request(`app.scheme`):Ci}async function Ti(e){return A.available?await A.request(`app.scheme.set`,{enabled:e}):Ci}var Ei={supported:!1,mode:`none`,active:!1,error:null};async function Di(){return A.available?await A.request(`app.startup`):Ei}async function Z(e){return A.available?await A.request(`app.startup.set`,{mode:e}):Ei}async function Oi(){return A.available?(await A.request(`app.tasks`)).tasks:[]}async function ki(){A.available&&await A.request(`app.tasks.clear`)}async function Ai(e){return A.available?(await A.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ji(e,t){return A.available?(await A.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Mi(e,t=null){A.available&&e&&await A.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Ni(){return A.available?Pi((await A.request(`fs.busy`)).entries??[]):{}}function Pi(e){let t={};for(let n of e)t[r(n.path)]=n.kind;return t}function Fi(e,t){let i=r(t);for(;i.length>0;){let t=e[i];if(t)return t;let a=n(i);if(a===null)return null;i=r(a)}return null}var Ii={};function Li(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=zi(r);Ii=t,Wi=Ui(Ii,`openInNewTab`)}function Ri(){return{...Ii}}function zi(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Bi(e){return e.join(`|`)}function Vi(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Bi(r);return t}function Hi(e){let t={...Ii};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=zi(r));return t}function Q(e,t,n){return e[t]?.includes(n)??!1}function Ui(e,t){return e[t]?.[0]??``}var Wi=``;function Gi(e){Wi=e.trim()}function Ki(e){let t=Wi.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function qi(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Ji(e){return e.split(`+`).filter(Boolean).map(e=>Xi[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Yi(e){return(e??[]).filter(Boolean).map(Ji).join(` / `)}var Xi={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Zi(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Qi=(0,J.createContext)({places:{},useIcons:!1}),$i=Qi.Provider;function ea(){return(0,J.useContext)(Qi)}function ta(e,t){return e.places[r(t)]}function na(e,t,n){return ta(e,t)?.name||n}var $=re(),ra={file:rr,folder:G,text:Tr,code:qn,image:Vr,video:Xn,audio:Wr,archive:kr,pdf:Pr,executable:kn,font:Rn,database:Kn,config:Er,spreadsheet:nr,presentation:Zr,document:In},ia={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function aa(e){return ia[_(e)]??`file`}function oa({name:e,size:t}){let n=ra[e??`file`]??rr;return(0,$.jsx)(n,{size:t})}var sa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ca(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=_(e),o=r(sa[aa(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var la=Date.now(),ua=new Set,da=null,fa=()=>{la=Date.now();for(let e of ua)e()};function pa(e){return ua.add(e),da===null&&(da=window.setInterval(fa,1e3)),()=>{ua.delete(e),ua.size===0&&da!==null&&(window.clearInterval(da),da=null)}}function ma(){return la}function ha({value:e}){let t=(0,J.useSyncExternalStore)(pa,ma);return(0,$.jsx)($.Fragment,{children:te(e,t)})}async function ga(e,t,n){return A.available?(await A.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function _a(e){return ga(`folder`,[],e??``)}function va(e){return ga(`file`,e??[],``)}async function ya(e,t){if(!A.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await A.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:v(e)}}}async function ba(e,t=0,n=50){if(!A.available)throw Error(`Git is unavailable in the browser preview.`);return await A.request(`git.log`,{path:e,skip:t,limit:n})}async function xa(e,t){if(!A.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await A.request(e,t)}catch(e){return{ok:!1,message:v(e)}}}async function Sa(e){return await xa(`git.fetch`,{path:e})}async function Ca(e){return await xa(`git.pull`,{path:e})}async function wa(e){return await xa(`git.push`,{path:e})}async function Ta(e,t,n){return await xa(`git.commit`,{path:e,message:t,paths:n})}var Ea=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Da=null,Oa=0,ka=new Set;function Aa(){Oa+=1;for(let e of ka)e()}function ja(e){return ka.add(e),()=>ka.delete(e)}function Ma(){return Oa}function Na(e){Da=e,Aa()}function Pa(){return(0,J.useSyncExternalStore)(ja,Ma,Ma),Da}var Fa=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:(0,$.jsx)(Gr,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:(0,$.jsx)(br,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:(0,$.jsx)(Gr,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:(0,$.jsx)(yr,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:(0,$.jsx)(On,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:(0,$.jsx)(kr,{size:14})},{id:`git`,label:`git`,scope:`both`,submenu:!0,icon:(0,$.jsx)(Vn,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:(0,$.jsx)(kr,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,$.jsx)(Fn,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,$.jsx)(kn,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:(0,$.jsx)(kr,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:(0,$.jsx)($n,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:(0,$.jsx)(Dn,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:(0,$.jsx)(Or,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:(0,$.jsx)(sr,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:(0,$.jsx)(G,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,icon:(0,$.jsx)(kn,{size:14})}],Ia=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function La(e){return Fa.filter(t=>e||!t.windowsOnly)}function Ra(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function za(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=za(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function Ba({menu:e,directory:n,target:i,targets:a,shortcuts:o,canPaste:s=!1,onClose:c,onOpen:l,onOpenFile:u,onSelectEntry:d,onOpenExternally:p,onRename:m,onDelete:h,onCopy:_,onPaste:v,onCreateFolder:y,onCreateFile:b,creationOnly:x=!1,onRefresh:S,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onOpenAsArchive:O,onAddToStartMenu:ee,allowCompression:te=!1,platform:ne,onCompressTo:k,onArchiveCreated:re,gitEntries:ie,gitRepository:A,onGitChanged:ae,onGitCommit:oe}){let M=j(),se=Pa(),N=f(n),ce=new Set((0,J.useSyncExternalStore)(Ee,ve)?.contextMenuHidden??[]),le=ne===`windows`,[ue,de]=(0,J.useState)({verbs:[],safe:!0,loading:!1}),[fe,P]=(0,J.useState)({recommended:[],other:[],loading:!1}),[pe,me]=(0,J.useState)(null),F=(0,J.useRef)(0),he=(0,J.useRef)(0),ge=e?.paths.length===1,_e=e?.background?n?[n]:[]:e?.paths??[],I=e?.background?n||null:ge&&i?.isDirectory?i.path:null;if((0,J.useEffect)(()=>{if(!e){de({verbs:[],safe:!0,loading:!1}),P({recommended:[],other:[],loading:!1});return}let t=++F.current;de({verbs:[],safe:!0,loading:le&&_e.length>0&&!N}),le&&_e.length>0&&!N&&Dt(_e).then(e=>{F.current===t&&de({...e,loading:!1})},()=>{F.current===t&&de({verbs:[],safe:!0,loading:!1})});let n=++he.current;!N&&ge&&i&&le?(P({recommended:[],other:[],loading:!0}),vt(i.path).then(e=>{he.current===n&&P({...e,loading:!1})},()=>{he.current===n&&P({recommended:[],other:[],loading:!1})})):P({recommended:[],other:[],loading:!1})},[e,ge,i?.path,i?.isDirectory,_e.length,N]),(0,J.useEffect)(()=>{if(!e||N||!I){me(null);return}let t=!0;return _t(I).then(e=>{t&&me(e)},()=>{t&&me(null)}),()=>{t=!1}},[e,I,N]),!e)return null;let L=[],ye=[],be=()=>x||d?L:za(L,ce),xe=new Set((E??[]).map(r)),Se=e.background?n?[n]:[]:e.paths,Ce=Se.length>0&&Se.every(e=>xe.has(r(e))),R=(e.background?[]:a??(i?[i]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&t(e.path)).map(e=>e.path),z=()=>i?we(i.path,i.isDirectory):`Archive`,we=(e,t)=>{let n=g(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,t=z())=>{let r=await Tt(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?re?.(r.path,!0):Le(r.error??M(`could_not_create_the_archive`)))},De=e=>Yt(e.join(`
`)),Oe=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),ke=e=>Oe.get(g(e).toLowerCase())??null,B=async(e,t)=>{let n=await ya(e,t);n.ok?ae?.():Le(n.error??M(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?ae?.():Le(t.message??M(`git_operation_failed`))},je=e=>{let t=[],r=[];for(let n of e){let e=ke(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:M(`git_commit`),icon:(0,$.jsx)(Vn,{size:14}),onSelect:()=>oe?.(e)},{label:M(`git_fetch`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(Sa(n))},{label:M(`git_pull`),icon:(0,$.jsx)(Vn,{size:14}),onSelect:()=>void Ae(Ca(n))},{label:M(`git_push`),icon:(0,$.jsx)(Vn,{size:14}),onSelect:()=>void Ae(wa(n))}];return r.length>0&&i.push({label:M(`git_stage`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:!0,onSelect:()=>void B(r,!1)}),t.length>0&&i.push({label:M(`git_unstage`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:r.length===0,onSelect:()=>void B(t,!0)}),i},Me=async()=>{if(!I||pe===null)return;let e=await dt(I,!pe);e.ok?(me(e.enabled),S?.()):Le(e.error??M(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await H(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await H(e,t,`${a}\\${Ha(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?S?.():Le(o.error??M(`could_not_create_the_link`))},V=async e=>{if(!i)return;let t=await _a(n);t&&await Ne(e,i.path,t,g(i.path),e.endsWith(`-copy`))},Pe=async e=>{let t=se?.paths??[];for(let i of t){let t=e===`symbolic-file`&&i.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!i.isDirectory?`symbolic-file`:e;if(t===`hard`&&i.isDirectory)continue;let a=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(a&&!i.isDirectory)continue;let o=i.path.replace(/[\\/][^\\/]+$/,``),s=r(o)===r(n);await Ne(t,i.path,n,g(i.path),a&&!s)}},Fe=async e=>{let t=null;for(let n of e)t??=(await mt(n)).error;t?Le(t):S?.()},Ie=async e=>{let t=e===`file`?await va():await _a();if(!t)return;let r=await mt(t,n);r.ok?S?.():Le(r.error??M(`could_not_create_the_shortcut`))},Re=async()=>{let t=(await Ct(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Na({paths:t})},ze=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:(0,$.jsx)(wr,{size:14}),onSelect:()=>Na(null)},...t?[{label:M(`hard_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard`)}]:[],{label:M(`symbolic_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!t,onSelect:()=>void Pe(`symbolic-file`)},...n?[...le?[{label:M(`directory_junction`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>void Pe(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`symbolic-copy`)}]:[]]};if(e.background){if(y&&ye.push({label:M(`new_folder`),icon:(0,$.jsx)(Gr,{size:16}),shortcut:Yi(o.newFolder),onSelect:y}),b||y){let e=[];y&&(e.push({label:M(`folder`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>y(!1)}),!N&&le&&e.push({label:M(`case_sensitive_folder`),icon:(0,$.jsx)($n,{size:14}),onSelect:()=>y(!0)})),b&&e.push(...Ea.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:(0,$.jsx)(rr,{size:14}),separatorBefore:t===0,onSelect:()=>b(e.extension)}))),!N&&le&&e.push({label:M(`shortcut_to_a_file`),icon:(0,$.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:M(`shortcut_to_a_folder`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>void Ie(`folder`)}),L.push({id:`new`,label:M(`new`),icon:(0,$.jsx)(Gr,{size:14}),children:e,onSelect:()=>void 0})}if(N||L.push({id:`create_link`,label:M(`create_link`),icon:(0,$.jsx)(jn,{size:14}),disabled:!se,children:ze(),onSelect:()=>void 0}),x)return(0,$.jsx)(fn,{items:be(),onClose:c,quick:ye,x:e.x,y:e.y});!N&&l&&L.push({id:`open_in_new_tab`,label:M(`open_in_new_tab`),icon:(0,$.jsx)(Gr,{size:14}),onSelect:()=>l(n,!0)}),L.push({id:`copy_as_path`,label:M(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void De([n])}),C&&L.push({id:`add_to_file_tray`,label:M(`add_to_file_tray`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>C([n])}),!N&&(Ce?T:w)&&L.push({id:`add_to_favorites`,label:M(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,$.jsx)(Zn,{size:14}):(0,$.jsx)(sr,{size:14}),onSelect:()=>Ce?T?.([n]):w?.([n])}),!N&&pe!==null&&L.push({id:`case_sensitive_names`,label:M(`case_sensitive_names`),icon:(0,$.jsx)($n,{size:14}),checked:pe,onSelect:()=>void Me()}),!N&&ae&&A&&L.push({id:`git`,label:M(`git`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!N&&te&&(L.push({id:`open_in_terminal`,label:M(`open_in_terminal`),icon:(0,$.jsx)(On,{size:14}),onSelect:()=>void yt(n)}),L.push({id:`show_in_explorer`,label:M(le?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(n)})),v&&ye.push({label:M(`paste`),icon:(0,$.jsx)(yr,{size:16}),disabled:!s,shortcut:Yi(o.paste),onSelect:()=>v(n)}),N||ye.push({label:M(`properties`),icon:(0,$.jsx)(Fr,{size:16}),shortcut:Yi(o.properties),onSelect:()=>void ft([n])})}else{if(d&&L.push({label:M(`choose`),icon:(0,$.jsx)(An,{size:14}),onSelect:()=>{d(i?e.paths.length>1?[...e.paths]:[i.path]:[...e.paths])}}),l&&L.push({id:`open`,label:M(`open`),icon:(0,$.jsx)(br,{size:14}),onSelect:()=>{i?.isDirectory?l(i.path):i&&(p??u)?.(i.path)}}),i?.isDirectory&&(l&&L.push({id:`open_in_new_tab`,label:M(`open_in_new_tab`),icon:(0,$.jsx)(Gr,{size:14}),onSelect:()=>l(i.path,!0)}),v&&L.push({id:`paste_into_folder`,label:M(`paste_into_folder`),icon:(0,$.jsx)(yr,{size:14}),disabled:!s,onSelect:()=>v(i.path)}),N||L.push({id:`open_in_terminal`,label:M(`open_in_terminal`),icon:(0,$.jsx)(On,{size:14}),onSelect:()=>void yt(i.path)})),!N&&ge&&i&&!i.isDirectory&&O&&L.push({id:`open_as_archive`,label:M(`open_as_archive`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>O(i.path)}),!N&&ae&&A&&L.push({id:`git`,label:M(`git`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!N&&R.length>0&&D&&L.push({id:`extract_archive`,label:M(`extract_archive`),icon:(0,$.jsx)(kr,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>D(R,`here`)},{label:M(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>D(R,`named`)},{label:M(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>D(R,`auto`)},{label:M(`extract_here_and_delete`),icon:(0,$.jsx)(kr,{size:14}),separatorBefore:!0,onSelect:()=>D(R,`here-delete`)},{label:M(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>D(R,`named-delete`)},{label:M(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>D(R,`auto-delete`)},{label:M(`extract_to`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>D(R,`choose`)}],onSelect:()=>void 0}),ne===`windows`&&!N&&ge&&i&&ee&&L.push({id:`add_to_start_menu`,label:M(`add_to_start_menu`),icon:(0,$.jsx)(Fn,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:(0,$.jsx)(Fn,{size:14}),onSelect:()=>ee(i.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>ee(i.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:(0,$.jsx)(or,{size:14}),separatorBefore:!0,onSelect:()=>ee(i.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>ee(i.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&le&&ge&&i){let e=[];if(fe.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of fe.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(kn,{size:14}),onSelect:()=>void Mt(i.path,t.path).then(e=>{e||pt(i.path)})});for(let t of fe.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(kn,{size:14}),onSelect:()=>void Mt(i.path,t.path).then(e=>{e||pt(i.path)})})}e.push({label:M(`choose_another_app`),icon:(0,$.jsx)(kn,{size:14}),separatorBefore:!0,onSelect:()=>void pt(i.path)}),L.push({id:`open_with_2`,label:M(`open_with_2`),icon:(0,$.jsx)(kn,{size:14}),children:e,onSelect:()=>void pt(i.path)})}if(!N&&ne===`windows`&&e.paths.length>0&&L.push({id:`share`,label:M(`share`),icon:(0,$.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void nt(e.paths).then(e=>{e.ok||Le(e.error??M(`could_not_open_the_share_sheet`))})}),N||L.push({id:`compress`,label:M(`compress`),icon:(0,$.jsx)(kr,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>void Te(e.paths)},{label:M(`compress_to`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>k?.(e.paths,z())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:(0,$.jsx)(jn,{size:14}),onSelect:()=>void Re()},...se?[{label:M(`cancel_selected_link`),icon:(0,$.jsx)(wr,{size:14}),onSelect:()=>Na(null)}]:[],...ge&&i?i.isDirectory?[{label:M(`symbolic_link`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>void V(`symbolic-folder`)},...le?[{label:M(`directory_junction`),icon:(0,$.jsx)(G,{size:14}),onSelect:()=>void V(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void V(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void V(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void V(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void V(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void V(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void V(`symbolic-file`)},{label:M(`hard_link`),icon:(0,$.jsx)(rr,{size:14}),onSelect:()=>void V(`hard`)}]:[]];L.push({id:`create_link`,label:M(`create_link`),icon:(0,$.jsx)(jn,{size:14}),children:e,onSelect:()=>void 0})}!N&&le&&e.paths.length>0&&L.push({id:`create_shortcut`,label:M(`create_shortcut`),icon:(0,$.jsx)(jn,{size:14}),onSelect:()=>void Fe(e.paths)}),!N&&i?.isDirectory&&pe!==null&&L.push({id:`case_sensitive_names`,label:M(`case_sensitive_names`),icon:(0,$.jsx)($n,{size:14}),checked:pe,onSelect:()=>void Me()}),L.push({id:`copy_as_path`,label:M(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void De(e.paths)}),C&&L.push({id:`add_to_file_tray`,label:M(`add_to_file_tray`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>C(e.paths)}),!N&&(Ce?T:w)&&L.push({id:`add_to_favorites`,label:M(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,$.jsx)(Zn,{size:14}):(0,$.jsx)(sr,{size:14}),onSelect:()=>Ce?T?.(Se):w?.(Se)}),N||L.push({id:`show_in_explorer`,label:M(le?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(G,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(Se[0])}),_&&ye.push({label:M(`cut`),icon:(0,$.jsx)(Wn,{size:16}),shortcut:Yi(o.cut),onSelect:()=>_(e.paths,!0)},{label:M(`copy`),icon:(0,$.jsx)(Dn,{size:16}),shortcut:Yi(o.copy),onSelect:()=>_(e.paths,!1)}),ge&&i&&m&&ye.push({label:M(`rename`),icon:(0,$.jsx)(Ar,{size:16}),shortcut:Yi(o.rename),onSelect:()=>m(i.path)}),h&&ye.push({label:M(`delete`),icon:(0,$.jsx)(Gn,{size:16}),danger:!0,shortcut:Yi(o.delete),onSelect:()=>h(e.paths)}),N||ye.push({label:M(`properties`),icon:(0,$.jsx)(Fr,{size:16}),shortcut:Yi(o.properties),onSelect:()=>void ft(e.paths)})}if(ue.loading)L.push({id:`more_actions`,label:M(`more_actions`),icon:(0,$.jsx)(kn,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ue.verbs.length>0){let e={items:[],children:new Map};for(let t of ue.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Va,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void jt(_e,ue.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Va,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];L.push({id:`more_actions`,label:M(ue.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(kn,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(fn,{items:be(),onClose:c,quick:ye,x:e.x,y:e.y})}function Va({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(br,{size:14});case`document`:return(0,$.jsx)(In,{size:14});case`cut`:return(0,$.jsx)(Wn,{size:14});case`copy`:return(0,$.jsx)(Dn,{size:14});case`paste`:return(0,$.jsx)(yr,{size:14});case`trash`:return(0,$.jsx)(Gn,{size:14});case`pencil`:return(0,$.jsx)(Ar,{size:14});case`gear`:return(0,$.jsx)(Fr,{size:14});case`star`:return(0,$.jsx)(Fn,{size:14});case`pin`:return(0,$.jsx)(xr,{size:14});case`executable`:return(0,$.jsx)(kn,{size:14});case`share`:return(0,$.jsx)(jn,{size:14});case`arrow`:return(0,$.jsx)(br,{size:14});default:return(0,$.jsx)(Nr,{size:14})}}function Ha(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ua=d(),Wa=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),Ga=k.input`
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
`,Ka=le`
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
`,qa=k.input`
    ${Ka}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Ja=k.input`
    ${Ka}
`,Ya=k.span`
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
`,Xa=k.button`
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
`;function Za({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,J.useRef)(e);a.current=e;let o=(0,J.useRef)(t);o.current=t;let s=t!==void 0;(0,J.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}function Qa({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=j(),[l,u]=(0,J.useState)(null),d=(0,J.useRef)(null),f=t.find(t=>t.value===e)??t[0];return Wt(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)($a,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,$.jsx)(eo,{children:f?.label??``}):(0,$.jsx)(to,{children:a}),a===void 0&&(0,$.jsx)(no,{children:(0,$.jsx)(Kr,{size:11})})]}),l&&(0,Ua.createPortal)((0,$.jsx)(ro,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,$.jsxs)(io,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,$.jsx)(ao,{children:t.label}),t.value===e&&(0,$.jsx)(An,{size:11})]},t.value))}),document.body)]})}var $a=k.button`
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
`,eo=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,to=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,no=k.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ro=k.div`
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
    ${Rr}
`,io=k.button`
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
`,ao=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],so=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],co=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],lo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],uo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function fo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=j(),a=(0,J.useRef)(null),[o,s]=(0,J.useState)(e),[c,l]=(0,J.useState)(t),[u,d]=(0,J.useState)(`zip`),[f,p]=(0,J.useState)(`5`),[m,h]=(0,J.useState)(`default`),[g,_]=(0,J.useState)(`none`),[v,y]=(0,J.useState)(``),[b,x]=(0,J.useState)(`0`),[S,C]=(0,J.useState)(!1);Za({onCancel:n,initialFocus:a}),(0,J.useEffect)(()=>{a.current?.select()},[]);let w=oo.find(e=>e.value===u)??oo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,O=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});n(),await e};return(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(po,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(mo,{children:i(`compress_to`)}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`archive_name`)}),(0,$.jsx)(_o,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,$.jsx)(vo,{children:w.extension})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`format`)}),(0,$.jsx)(Qa,{onChange:e=>d(e),options:oo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`method`)}),(0,$.jsx)(Qa,{disabled:!T,onChange:h,options:so.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`encryption`)}),(0,$.jsx)(Qa,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:co.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`password`)}),(0,$.jsx)(_o,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`split_volumes`)}),(0,$.jsx)(Qa,{disabled:!O,onChange:x,options:lo.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{children:i(`compression_level`)}),(0,$.jsx)(Qa,{disabled:!w.level,onChange:p,options:uo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(ho,{$stack:!0,children:[(0,$.jsx)(go,{children:i(`destination`)}),(0,$.jsxs)(yo,{children:[(0,$.jsx)(bo,{title:o,children:o}),(0,$.jsx)(So,{disabled:S,onClick:()=>void _a(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(xo,{children:[(0,$.jsx)(So,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(Co,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var po=k(ti)`
    width: min(490px, 100%);
    padding: 18px;
`,mo=k(ei)`
    margin: 0 0 18px;
`,ho=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,go=k.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,_o=k(Ja)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,vo=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,yo=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,bo=k.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xo=k(ai)`
    margin-top: 20px;
`,So=k($r)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Co=k(Qr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function wo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=j(),c=(0,J.useRef)(null);if(Za({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ni:$r;return(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(To,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(ei,{children:t}),(0,$.jsx)(Eo,{children:n}),(0,$.jsxs)(ai,{children:[(0,$.jsx)($r,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var To=k(ti)`
    width: min(420px, 100%);
`,Eo=k.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Do({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=j(),[c,l]=(0,J.useState)(t),[u,d]=(0,J.useState)(i??r?.[0]?.value),f=(0,J.useRef)(null);Za({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,J.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Oo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(ko,{as:`h3`,children:e}),(0,$.jsx)(Ao,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(jo,{children:r.map(e=>(0,$.jsx)(Mo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(No,{children:[(0,$.jsx)(ii,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(Po,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Oo=k(ti)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,ko=k(ei)`
    margin-bottom: 14px;
    font-size: 13px;
`,Ao=k(qa)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,jo=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Mo=k.button`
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
`,No=k(ai)`
    margin-top: 18px;
`,Po=k(Qr)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Fo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=j(),o=(0,J.useRef)(null);return Za({onCancel:r,initialFocus:o}),(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(Lo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(ei,{children:a(`the_program_is_running`)}),(0,$.jsx)(Ro,{children:t}),(0,$.jsx)(zo,{children:e.map(e=>(0,$.jsx)(Io,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(ai,{children:[(0,$.jsx)($r,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(ni,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Io({program:e,title:t}){let n=qe(e.path,!1,!0);return(0,$.jsxs)(Bo,{title:e.path,children:[(0,$.jsx)(Vo,{children:n?(0,$.jsx)(Ho,{alt:``,src:n}):(0,$.jsx)(Uo,{})}),(0,$.jsxs)(Wo,{children:[(0,$.jsx)(Go,{children:e.name}),(0,$.jsx)(Ko,{children:t})]})]})}var Lo=k(ti)`
    width: min(520px, 100%);
`,Ro=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,zo=k.div`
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
`,Bo=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Vo=k.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ho=k.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Uo=k.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Wo=k.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Go=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ko=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,qo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Jo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Yo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Xo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Zo=new Set([...Yo,...Xo]),Qo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function $o({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=j(),[l,u]=(0,J.useState)(!1),[d,f]=(0,J.useState)(!1),[p,m]=(0,J.useState)(!1),[h,g]=(0,J.useState)(0),[_,v]=(0,J.useState)(0),[y,b]=(0,J.useState)(null),[x,S]=(0,J.useState)(!1),[C,w]=(0,J.useState)(!1),T=(0,J.useRef)(null),E=(0,J.useRef)(null),D=(0,J.useRef)(null),O=(0,J.useRef)(null),[ee,te]=(0,J.useState)(()=>{let e=Ht(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ne=r?e?.path??null:null,k=Ve(ne),re=e?es(e.name):``,ie=!!e&&!e.isDirectory&&qo.has(re),A=!!e&&!e.isDirectory&&Jo.has(re),ae=!!e&&!e.isDirectory&&Zo.has(re),oe=!!e&&!e.isDirectory&&Qo.has(re),M=!!e&&!e.isDirectory&&re===`pdf`,se=Me(ie?k:null,512,e?.modified??0),N=ae&&Yo.has(re),ce=Me(ae&&!N?k:null,1024,e?.modified??0),le=Re(N?k:null,e?.modified??0,re),ue=Re(ie||A?k:null,e?.modified??0,re),de=Xe(M?k:null,e?.modified??0),fe=qe(!ie&&!A&&!ae&&!oe&&!M?k:null,e?.isDirectory??!1);if((0,J.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[ne]),(0,J.useEffect)(()=>{if(!k||!oe){b(null),S(!1);return}let e=!0;return S(!0),b(null),_e(k).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[k,oe]),!e&&!s)return null;let P=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},pe=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},F=e=>{O.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);te(n),en(`yafm.preview.media.height`,n)},ge=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(ns,{$open:r,children:[r&&(0,$.jsx)(rs,{onPointerDown:P,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(is,{$open:r,ref:E,style:{width:r?t:0},children:(0,$.jsxs)(as,{children:[(0,$.jsx)(G,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let ve=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(ns,{$open:r,children:[r&&(0,$.jsx)(rs,{onPointerDown:P,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(is,{$open:r,ref:E,style:{width:r?t:0},children:[(0,$.jsx)(os,{style:{height:ee},children:ie&&ue&&!l?(0,$.jsxs)(ls,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:ve,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:se??void 0,preload:`metadata`,ref:T,src:ue}),(0,$.jsx)(us,{$visible:!d,onClick:ve,title:c(`play`),type:`button`,children:(0,$.jsx)(lr,{size:28})}),(0,$.jsxs)(ds,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(fs,{children:[(0,$.jsx)(`span`,{children:ts(_)}),(0,$.jsx)(`span`,{children:ts(h)})]}),(0,$.jsx)(Ga,{$fill:Wa(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):A&&ue?(0,$.jsx)(`audio`,{controls:!0,src:ue}):ae&&(le??ce)?(0,$.jsx)(ss,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:le??ce})}):M&&de&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:de}):M?(0,$.jsx)(rr,{size:64}):oe?(0,$.jsx)(ps,{children:x||!y?(0,$.jsx)(hs,{children:c(`loading`)}):y.error?(0,$.jsx)(hs,{children:y.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ms,{children:y.text}),y.truncated&&(0,$.jsx)(hs,{children:c(`showing_the_first_256_kb`)})]})}):ie&&se?(0,$.jsx)(`img`,{alt:``,src:se}):fe?(0,$.jsx)(`img`,{alt:``,src:fe}):e.isDirectory?(0,$.jsx)(G,{size:64}):(0,$.jsx)(rr,{size:64})}),(0,$.jsx)(cs,{onDoubleClick:()=>{te(210),en(`yafm.preview.media.height`,210)},onPointerDown:F,onPointerMove:he,onPointerUp:ge,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(gs,{children:[(0,$.jsx)(_s,{title:e.path,children:e.name}),o&&(0,$.jsx)(vs,{children:o}),(0,$.jsx)(ys,{children:e.fields.map(e=>(0,$.jsxs)(bs,{children:[(0,$.jsx)(xs,{children:e.label}),(0,$.jsx)(Ss,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ha,{value:e.time})})]},e.label))})]})]})]})}function es(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ts(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ns=k.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,rs=k.div`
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
`,is=k.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${q}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,as=k.div`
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
    /* The empty state is a glyph and a sentence, not something to highlight. */
    user-select: none;

    svg {
        color: var(--text-muted);
        opacity: 0.45;
    }
`,os=k.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);
    /* Only text is worth selecting in this pane. A drag that started on the picture, on its poster
       or on a file icon used to paint the web view's image highlight over the whole box. */
    user-select: none;

    /* Only a direct picture is fitted to the box. A picture in the stage below is not one of these:
       that stage gives it the full pane width and lets it grow taller than the box instead. */
    > img,
    video {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        /* A picture is not something to drag out of the pane either; the list is where a drag
           starts. */
        -webkit-user-drag: none;
    }

    audio {
        width: calc(100% - 20px);
    }

    svg {
        color: var(--text-muted);
    }
`,ss=k.div`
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
        -webkit-user-drag: none;
    }
`,cs=k.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ls=k.div`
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
`,us=k.button`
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
`,ds=k.div`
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
`,fs=k.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ps=k.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
    /* The text preview is the one part of the media area that is meant to be read and copied, so it
       takes selection back from the box around it. */
    user-select: text;
`,ms=k.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,hs=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,gs=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,_s=k.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,vs=k.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ys=k.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,bs=k.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,xs=k.span`
    color: var(--text-muted);
`,Ss=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Cs=`yafm.overview.sizes`,ws=120;function Ts(){return{iconSize:B().iconSize,gridSize:ws}}function Es(){let e=$t(Cs),t=Ts(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:Os(i?.iconSize,t.iconSize),gridSize:Os(i?.gridSize,t.gridSize)};return n}function Ds(e){Qt(Cs,e)}function Os(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}var ks=[`quick`,`frequent`,`recent`,`drives`,`share`,`favorites`],As=[...ks],js=`home`,Ms={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`drives`,share:`shared`,favorites:`favorites`},Ns={folder:e=>(0,$.jsx)(G,{size:e}),home:e=>(0,$.jsx)(En,{size:e}),desktop:e=>(0,$.jsx)(Yn,{size:e}),documents:e=>(0,$.jsx)(Bn,{size:e}),downloads:e=>(0,$.jsx)(Un,{size:e}),pictures:e=>(0,$.jsx)(K,{size:e}),music:e=>(0,$.jsx)(zr,{size:e}),videos:e=>(0,$.jsx)(Ln,{size:e}),drive:e=>(0,$.jsx)(Qn,{size:e}),image:e=>(0,$.jsx)(Vr,{size:e}),video:e=>(0,$.jsx)(Xn,{size:e}),audio:e=>(0,$.jsx)(Wr,{size:e}),text:e=>(0,$.jsx)(Tr,{size:e}),code:e=>(0,$.jsx)(qn,{size:e}),clock:e=>(0,$.jsx)(tr,{size:e}),star:e=>(0,$.jsx)(Fn,{size:e}),file:e=>(0,$.jsx)(rr,{size:e}),archive:e=>(0,$.jsx)(kr,{size:e}),pdf:e=>(0,$.jsx)(Pr,{size:e}),executable:e=>(0,$.jsx)(kn,{size:e}),font:e=>(0,$.jsx)(Rn,{size:e}),database:e=>(0,$.jsx)(Kn,{size:e}),config:e=>(0,$.jsx)(Er,{size:e}),spreadsheet:e=>(0,$.jsx)(nr,{size:e}),presentation:e=>(0,$.jsx)(Zr,{size:e}),document:e=>(0,$.jsx)(In,{size:e}),app:e=>(0,$.jsx)(Nr,{size:e}),gear:e=>(0,$.jsx)(Fr,{size:e}),pin:e=>(0,$.jsx)(xr,{size:e}),trash:e=>(0,$.jsx)(Gn,{size:e}),overview:e=>(0,$.jsx)(hr,{size:e}),book:e=>(0,$.jsx)(Xr,{size:e}),briefcase:e=>(0,$.jsx)(fr,{size:e}),cloud:e=>(0,$.jsx)(Mn,{size:e}),gamepad:e=>(0,$.jsx)(Hn,{size:e}),camera:e=>(0,$.jsx)(Jr,{size:e}),terminal:e=>(0,$.jsx)(On,{size:e}),server:e=>(0,$.jsx)(er,{size:e}),package:e=>(0,$.jsx)(Or,{size:e}),globe:e=>(0,$.jsx)(or,{size:e}),heart:e=>(0,$.jsx)(sr,{size:e}),share:e=>(0,$.jsx)(er,{size:e}),favorites:e=>(0,$.jsx)(sr,{size:e})};function Ps(e){return e.split(`:`)[0]===js}function Fs(e){return e.startsWith(`folder:`)||Ps(e)?`folder`:e.split(`:`)[0]}function Is(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=[...new Set(n??ks)].filter(e=>!r.includes(e)&&(e.startsWith(`folder:`)||Ps(e)||As.some(t=>e===t||e.startsWith(`${t}:`)))),a=e?.overviewTitles??{},o=e?.overviewViews??{},s=e?.overviewIcons??{},c=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return i.map(n=>{let r=Fs(n);return{id:n,kind:r,path:r===`folder`?Ps(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:a[n]??Ls(n,r),view:o[n]===`grid`?`grid`:o[n]===`list`?`list`:r===`quick`?`grid`:`list`,icon:s[n],pinned:c.includes(n)}})}function Ls(e,t){return Ps(e)?`home`:t===`folder`?g(e.slice(7))||e:`${Ms[t]??t}${Rs(e)}`}function Rs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function zs(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>b(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(g(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}function Bs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);if(r)return(0,$.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ns[e.icon]:void 0;if(i)return(0,$.jsx)($.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,$.jsx)(G,{size:t});case`recent`:return(0,$.jsx)(tr,{size:t});case`frequent`:return(0,$.jsx)(Fn,{size:t});case`drives`:return(0,$.jsx)(Qn,{size:t});case`share`:return(0,$.jsx)(er,{size:t});case`favorites`:return(0,$.jsx)(sr,{size:t});default:return(0,$.jsx)(G,{size:t})}}function Vs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ns[e.icon]?(0,$.jsx)($.Fragment,{children:Ns[e.icon](t)}):(0,$.jsx)(G,{size:t})}var Hs=`yafm.colors.saved`,Us=`yafm.colors.history`,Ws=24,Gs=16,Ks=0,qs=new Set;function Js(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Ys(e,t){let n=$t(e),r=new Set,i=[];for(let e of n??[]){let n=Js(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Xs(){return Ys(Hs,Ws)}function Zs(){return Ys(Us,Gs)}function Qs(){Ks+=1;for(let e of qs)e()}function $s(e){let t=Js(e);if(!t)return;let n=[t,...Zs().filter(e=>e!==t)].slice(0,Gs);Qt(Us,n),Qs()}function ec(e){let t=Js(e);if(!t)return;let n=[t,...Xs().filter(e=>e!==t)].slice(0,Ws);Qt(Hs,n),Qs()}function tc(e){let t=Js(e);t&&(Qt(Hs,Xs().filter(e=>e!==t)),Qs())}function nc(e){return qs.add(e),()=>{qs.delete(e)}}function rc(){let e=(0,J.useSyncExternalStore)(nc,()=>Ks);return(0,J.useMemo)(()=>({saved:Xs(),history:Zs()}),[e])}function ic(e){let t=Js(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ac({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function oc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function sc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function cc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=j(),s=(0,J.useRef)(null),c=(0,J.useRef)(null),l=(0,J.useRef)(null),u=(0,J.useRef)(!1),d=(0,J.useRef)(!1),[f,p]=(0,J.useState)(!1),[m,h]=(0,J.useState)(null),g=ic(e)??{r:0,g:0,b:0},[_,v]=(0,J.useState)(()=>oc(g)),[y,b]=(0,J.useState)(e),{saved:x,history:S}=rc(),C=ac(sc(_)),w=sc(_),[T,E]=(0,J.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,J.useRef)(C);D.current=C;let O=(0,J.useCallback)(()=>{p(!1),d.current&&=($s(D.current),!1)},[]),ee=e=>{v(e);let n=ac(sc(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(oc({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,J.useEffect)(()=>{if(f)return;let t=ic(e);t&&(v(oc(t)),b(e))},[e,f]),(0,J.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,J.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,J.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let k=()=>{if(n)return;if(f){O();return}let t=ic(e);t&&(v(oc(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},ie=e=>{let n=ic(e);n&&(v(oc(n)),b(e),D.current=e,d.current=!1,t(e),$s(e),p(!1))},A=Js(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(lc,{$variant:a,"aria-label":i??r,disabled:n,onClick:k,ref:s,title:r,type:`button`,children:(0,$.jsx)(uc,{$color:A})}),f&&m&&(0,Ua.createPortal)((0,$.jsxs)(dc,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(fc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(pc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,$.jsx)(mc,{$fill:Wa(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(hc,{children:[(0,$.jsx)(gc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Js(n),i=r?ic(r):null;i&&(v(oc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(xc,{onClick:()=>ec(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(Gr,{size:11})})]}),(0,$.jsx)(_c,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(vc,{children:[(0,$.jsx)(yc,{children:e.toUpperCase()}),(0,$.jsx)(bc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,$.jsxs)(Sc,{children:[(0,$.jsx)(Cc,{children:o(`saved_colors`)}),(0,$.jsx)(wc,{children:x.map(e=>(0,$.jsxs)(Tc,{children:[(0,$.jsx)(Ec,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,$.jsx)(Dc,{onClick:t=>{t.stopPropagation(),tc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(wr,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Sc,{children:[(0,$.jsx)(Cc,{children:o(`color_history`)}),(0,$.jsx)(wc,{children:S.map(e=>(0,$.jsx)(Ec,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var lc=k.button`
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
`,uc=k.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,dc=k.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Ir}
    ${Hr}
`,fc=k.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,pc=k.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,mc=k(Ga)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,hc=k.div`
    display: flex;
    gap: 5px;
`,gc=k(Ja)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,_c=k.div`
    display: flex;
    gap: 5px;
`,vc=k.label`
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
`,yc=k.span`
    color: var(--text-muted);
    font-size: 9px;
`,bc=k.input`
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
`,xc=k.button`    display: grid;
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
`,Sc=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Cc=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,wc=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Tc=k.div`
    position: relative;
`,Ec=k.button`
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
`,Dc=k.button`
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
`,Oc=`#64748b`;function kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ac({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=j(),[c,l]=(0,J.useState)(``),[u,d]=(0,J.useState)(`#2dd4bf`),f=(0,J.useRef)(null);Wt(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ua.createPortal)((0,$.jsxs)(jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Mc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Nc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(wr,{size:11})})]}),(0,$.jsxs)(Pc,{children:[p.length===0&&(0,$.jsx)(Lc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(Fc,{children:[(0,$.jsx)(cc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Ic,{$color:t,$ink:kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(An,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(Rc,{children:[(0,$.jsx)(cc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(zc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(Bc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var jc=k.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Hr}
`,Mc=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Nc=k.button`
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
`,Pc=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Fc=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Ic=k.button`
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
`,Lc=k.span`
    font-size: 11px;
    color: var(--text-muted);
`,Rc=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,zc=k(Ja)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Bc=k.button`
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
`;function Vc({path:e,name:t,isDirectory:n,size:r=18}){let i=qe(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(G,{size:r}):(0,$.jsx)(oa,{name:aa(t),size:r})}var Hc=`application/x-yafm-paths`,Uc=[Hc,`text/uri-list`];function Wc(e){return e?.types.some(e=>Uc.includes(e.toLowerCase()))??!1}function Gc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Hc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(qc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Kc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function qc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Kc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Jc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Yc(e,t,n=!0){e.dataTransfer.setData(Hc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Jc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Xc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=j(),[h,g]=(0,J.useState)(()=>new Set),[_,v]=(0,J.useState)(!1),y=(0,J.useRef)(null),b=(0,J.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),x=(0,J.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),S=(0,J.useRef)(null);if((0,J.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Wc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Gc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},te=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&(c(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},k=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,a,!0),r.length>0&&p(r,a,!1),g(new Set)},ie=(e,t)=>{let n=h.has(e.path);return(0,$.jsxs)(sl,{$checked:n,draggable:!0,onClick:()=>E(e.path),onDragStart:r=>{Yc(r,n&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(cl,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:n&&(0,$.jsx)(An,{size:8})}),(0,$.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(ll,{children:[(0,$.jsx)(ul,{children:e.name}),(0,$.jsx)(dl,{children:l(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},A=e=>{Wc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(Zc,{$dragging:_,"data-tray":`true`,ref:S,style:{left:i.x,top:i.y},onDragEnter:A,onDragOver:A,onDrop:e=>{let{paths:t}=Gc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(Qc,{onPointerDown:O,onPointerMove:ee,onPointerUp:te,children:[(0,$.jsxs)($c,{children:[(0,$.jsx)(Or,{size:12}),m(`tray`),(0,$.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,$.jsxs)(el,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(tl,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,$.jsx)(tl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,$.jsx)(nl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]})]}),(0,$.jsxs)(rl,{children:[(0,$.jsxs)(al,{children:[m(`in_this_app`),(0,$.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(il,{children:m(`drag_files_or_folders_here`)}),e.map(e=>ie(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(al,{$clipboard:!0,children:[m(`clipboard`),(0,$.jsx)(Ft,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(ol,{children:m(`cut`)})]}),t.map(e=>ie(e,n))]})]}),(0,$.jsxs)(fl,{children:[(0,$.jsx)(pl,{$plain:!0,disabled:b.length===0,onClick:k,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,$.jsx)(pl,{disabled:h.size===0||!a,onClick:re,type:`button`,children:m(`move_here`)}),(0,$.jsx)(pl,{$danger:!0,disabled:b.length===0,onClick:ne,type:`button`,children:m(`remove`)})]})]})}var Zc=k.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Ir}
    ${Hr}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Qc=k.div`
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
`,$c=k.span`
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
`,el=k.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,tl=k.button`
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
`,nl=k.button`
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
`,rl=k.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,il=k.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,al=k.div`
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
`,ol=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,sl=k.div`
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
`,cl=k.button`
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
`,ll=k.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,ul=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dl=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fl=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,pl=k.button`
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
`,ml={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function hl(){return A.available?await A.request(`share.list`):ml}async function gl(e,t){return A.available?await A.request(`share.add`,{path:e,mode:t}):ml}async function _l(e){return A.available?await A.request(`share.remove`,{id:e}):ml}async function vl(e,t){return A.available?await A.request(`share.mode`,{id:e,mode:t}):ml}async function yl(){return A.available?(await A.request(`share.peers`)).peers??[]:[]}async function bl(){return A.available?(await A.request(`share.peers.refresh`)).peers??[]:[]}async function xl(e,t){A.available&&await A.request(`share.pair.start`,{host:e,port:t})}async function Sl(e,t){A.available&&await A.request(`share.pair.respond`,{requestId:e,accept:t})}async function Cl(e,t){A.available&&await A.request(`share.port`,{mode:t,port:e})}async function wl(e,t=0){let n=u(e);if(!n||!A.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await A.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:i(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:i(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Tl(e){let t=u(e);if(!t||!A.available)throw Error(`This shared file is only available in the desktop app.`);let n=await A.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function El(e){await R(await Tl(e))}async function Dl(){return A.available?await A.request(`share.certificate`):null}async function Ol(e,t){return await A.request(`share.certificate.import`,{path:e,password:t})}async function kl(){return await A.request(`share.certificate.reset`)}async function Al(){return A.available?(await A.request(`share.devices.clear`)).devices??[]:[]}async function jl(){return A.available?(await A.request(`share.devices.list`)).devices??[]:[]}async function Ml(e,t,n){return A.available?(await A.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Nl(e){return A.available?(await A.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Pl(){return A.available?(await A.request(`share.access.status`)).hasPassword:!1}async function Fl(e){return A.available?(await A.request(`share.access.password`,{password:e})).hasPassword:!1}function Il(e,t){let[n,r]=(0,J.useState)(e);(0,J.useEffect)(()=>{r(e)},[e]);let i=yn({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var Ll=200,Rl=3e3,zl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Bl=new Set,Vl={},Hl=`yafm.columnWidths`,Ul=`yafm.reset-column-widths`,Wl=64,Gl=720,Kl=160;function ql({listing:e,loading:t,error:n,find:r=_n,view:i,showImages:a,imageStripHeight:o=190,onImageStripHeight:s,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:p,onOpenExternally:h,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:y=Ri(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=Bl,onTransfer:O,onAddToTray:ee,platform:te,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:A,onOpenAsArchive:ae,onAddToStartMenu:oe,onPaste:M,confirmDelete:se=!1,previewVideoAudio:N=!1,previewVideoAutoplay:ce=!1,showDetails:le=!0,onPreviewInfo:ue,onActivate:de,groupOf:fe,onGridScroll:P,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:F=!1,onSelectionChange:he,onSelectionCountChange:ge,selectionMenuRequest:_e,selectionMenuId:ve,singleSelect:I=!1,pendingRename:L=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,busyPaths:R=Vl}){let z=j(),we=ea(),Te=(0,J.useRef)(null),Ee=(0,J.useRef)(null),De=(0,J.useRef)(null),Oe=(0,J.useRef)(0),ke=(0,J.useRef)(null),B=(0,J.useRef)(null),Ae=(0,J.useRef)(0),je=(0,J.useRef)(null),[Me,Ne]=(0,J.useState)({top:0,height:640}),V=(0,J.useRef)(null),Pe=(0,J.useRef)(!1),Fe=(0,J.useRef)(!1),Ie=(0,J.useRef)(null),Re=(0,J.useRef)(null),[ze,Be]=(0,J.useState)(null),Ve=Il(o,s),[He,Ue]=(0,J.useState)(Ll),[We,Ge]=(0,J.useState)(()=>new Set),[Ke,qe]=(0,J.useState)(()=>$t(Hl)??{}),Je=(0,J.useRef)(We),Ye=(0,J.useRef)([]);Je.current=We,(0,J.useEffect)(()=>he?.([...We]),[We,he]),(0,J.useEffect)(()=>ge?.(We.size),[We,ge]),(0,J.useEffect)(()=>{let e=_e;if(!e||e.token===Qe.current)return;Qe.current=e.token;let t=[...Je.current].filter(e=>!Fi(R,e));t.length!==0&&(Ze({x:e.x,y:e.y,paths:t,background:!1}),gt().then(_t,()=>_t(!1)))},[R,_e]);let[Xe,Ze]=(0,J.useState)(null),Qe=(0,J.useRef)(0),[$e,et]=(0,J.useState)(null),[tt,nt]=(0,J.useState)(null),[it,at]=(0,J.useState)(null),[ot,st]=(0,J.useState)(null),ct=(0,J.useRef)(ot);ct.current=ot;let lt=(0,J.useRef)(0),ut=(0,J.useRef)(de);ut.current=de;let[dt,pt]=(0,J.useState)(()=>{let e=Ht(`yafm.preview.width`,320);return e>=220?e:320}),mt=(0,J.useCallback)(e=>{pt(e),en(`yafm.preview.width`,e)},[]),[ht,_t]=(0,J.useState)(!1),vt=(0,J.useCallback)((e,t)=>{let n=[...Je.current];n.length!==0&&(Ze({x:e,y:t,paths:n,background:!1}),gt().then(_t,()=>_t(!1)))},[]);(0,J.useEffect)(()=>{if(ve)return rn(ve,We.size>0?vt:null),()=>rn(ve,null)},[ve,We,vt]),(0,J.useEffect)(()=>{Ge(new Set),st(null),Ze(null),V.current=null},[e?.path]),(0,J.useEffect)(()=>{Ge(new Set),st(null),V.current=null},[C]);let H=r.query.length>0,xt=(0,J.useMemo)(()=>zl.filter(e=>i.columns?.includes(e.id)),[i.columns]),St=i.columns?.includes(`linkTarget`)??!1,Ct=(0,J.useCallback)(e=>Math.min(Gl,Math.max(Wl,Ke[e.id]??e.width)),[Ke]),Dt=(0,J.useMemo)(()=>`minmax(160px, 1fr) ${xt.map(e=>`${Ct(e)}px`).join(` `)}`.trim(),[xt,Ct]),kt=(0,J.useRef)(null),At=(0,J.useRef)(null),jt=()=>Math.floor(At.current?.getBoundingClientRect().width??Kl),Mt=e=>{let t=xt[0];t&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:t.id,start:Ct(t)},startX:e.clientX,nameStart:jt()})},Nt=(e,t)=>{let n=xt[t],r=xt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:n.id,start:Ct(n)},right:{id:r.id,start:Ct(r)},startX:e.clientX,nameStart:0})},Ft=e=>qe(t=>{let n={...t};return delete n[e],Qt(Hl,n),n});(0,J.useEffect)(()=>{let e=e=>{let t=kt.current;if(!t)return;let n=e.clientX-t.startX;qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Kl),i=Math.min(Math.min(Gl,t.left.start+r),Math.max(Wl,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Gl,Math.max(Wl,t.left.start+n)),a=Math.min(Math.min(Gl,r-Wl),Math.max(Math.max(Wl,r-Gl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{kt.current&&(kt.current=null,qe(e=>(Qt(Hl,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,J.useEffect)(()=>{let e=()=>qe(()=>(Qt(Hl,{}),{}));return window.addEventListener(Ul,e),()=>window.removeEventListener(Ul,e)},[]);let It=(0,J.useMemo)(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),Lt=r?.mode??`dim`,zt=(0,J.useDeferredValue)(It),Bt=(0,J.useRef)(null),W=(0,J.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,i.sort===`size`||i.sort===`items`?e.folderSizes:null,i.sort===`size`||i.sort===`items`?e.counts:null,H,zt,Lt,we,i.sort,i.sortDescending,z,D],a=r=>{let i=r.isDirectory?ta(we,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:H?tn(a,zt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Bt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(i.sort===`modified`||i.sort===`created`),u=eu(i,e,z),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=a(e.entries[n]);H&&Lt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?tu([...o.rows,...t],i,e,z):nu(o.rows,t,u)}else{let t=e.entries.map(a).filter(e=>!H||Lt===`dim`||e.ranges!==null);d=l?t:tu(t,i,e,z)}return Bt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,i.sort===`size`||i.sort===`items`?e?.folderSizes:null,i.sort===`size`||i.sort===`items`?e?.counts:null,H,zt,Lt,we,i.sort,i.sortDescending,z,D]);Ye.current=W,(0,J.useEffect)(()=>{be!==0&&Ge(new Set(Ye.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let Ut=Math.max(40,i.iconSize+20),Wt=(xe!==void 0||Se!==void 0)&&!H?Math.max(W.length,e?.total??0):W.length,Gt=Math.min(Math.max(0,Math.floor(Me.top/Ut)-4),Wt),Kt=Math.min(Wt,Gt+Math.ceil(Me.height/Ut)+10),qt=Math.min(Kt,W.length),Jt=(0,J.useMemo)(()=>W.slice(Math.min(Gt,W.length),qt),[W,Gt,qt]),Yt=Math.max(0,Kt-Math.max(Gt,W.length));(0,J.useEffect)(()=>{W.length===0||Wt<=W.length||(Gt>=W.length?Se?Se():xe?.():Kt>=W.length&&xe?.())},[xe,Se,W.length,Wt,Gt,Kt]),(0,J.useEffect)(()=>{let e=B.current;if(!e||i.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ne({top:0,height:e.clientHeight});let t=()=>Ne(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[i.mode]),(0,J.useEffect)(()=>{Ne(e=>({...e,top:0})),B.current&&B.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,J.useEffect)(()=>{if(r.currentPath){if(i.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===r.currentPath),t=B.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Te.current?.scrollIntoView({block:`nearest`})}},[r.currentPath,i.mode,W,Ut]);let[Xt,Zt]=(0,J.useState)({section:0,line:0}),[sn,cn]=(0,J.useState)({columns:0,header:44,gap:10,margin:22}),ln=(0,J.useRef)(null),fn=i.mode===`grid`,gn=(0,J.useMemo)(()=>{if(!fn)return[];if(!fe)return dn(W,hn,e=>e.entry);let e=[];for(let t of W){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,fn,fe]);(0,J.useLayoutEffect)(()=>{let e=Ie.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:sn.margin;cn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,yn]=(0,J.useState)(0);(0,J.useEffect)(()=>{let e=Ie.current;if(!e||i.mode!==`grid`)return;let t=new ResizeObserver(()=>yn(e=>e+1));return t.observe(e),()=>t.disconnect()},[i.mode]);let bn=(0,J.useMemo)(()=>{let e=i.gridSize,t=Math.max(1,sn.columns),{header:n,gap:r,margin:a}=sn,o=0;return{items:gn.map((i,s)=>{let c=Math.ceil(i.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:i,start:o,height:n+l};return o=u.start+u.height+(s===gn.length-1?0:a),u}),tile:e,columns:t,header:n,gap:r,margin:a,total:o}},[gn,sn,i.gridSize]),Sn=(0,J.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=bn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Xt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Xt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[bn,Xt]),Cn=(0,J.useRef)(null);(0,J.useLayoutEffect)(()=>{let e=Ie.current,t=ln.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=mu(bn,Math.max(0,r-e.clientHeight/2));Zt(e=>e.section===i.section&&e.line===i.line?e:i)},[bn.columns,bn.tile,bn.header,bn.gap,bn.margin]),(0,J.useLayoutEffect)(()=>{let e=Cn.current,t=Ie.current,n=ln.current;if(Cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Xt]);let Tn=(0,J.useRef)(0),En=(0,J.useCallback)(e=>{Tn.current===0&&(Tn.current=requestAnimationFrame(()=>{Tn.current=0;let t=ln.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Sn;if(r<a-2||r+i*1.5>a+o){let e=mu(bn,Math.max(0,r-i));Zt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[bn,Sn,xe]);(0,J.useEffect)(()=>()=>{Ae.current!==0&&cancelAnimationFrame(Ae.current),Tn.current!==0&&cancelAnimationFrame(Tn.current)},[]);let Dn=(0,J.useCallback)(e=>{for(let t=0;t<bn.items.length;t++){let n=bn.items[t].section.items.findIndex(t=>b(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/bn.columns),i=bn.items[t].start+(r>0?bn.header+r*(bn.tile+bn.gap):0);return Cn.current={top:i},Zt({section:t,line:r}),!0}return!1},[bn]);(0,J.useEffect)(()=>{let e=Ee.current;if(!e||e.length===0)return;let t=e.filter(e=>W.some(t=>b(t.entry.fullPath,e)));if(t.length===0)return;Ee.current=null;let n=t[0],r=W.findIndex(e=>b(e.entry.fullPath,n));Ge(new Set(t)),V.current=n,i.mode===`list`&&B.current&&r>=0?B.current.scrollTop=Math.max(0,r*Ut-B.current.clientHeight/2):Dn(n)},[W,Ut,i.mode,Dn]),(0,J.useEffect)(()=>{Cn.current=null,Zt({section:0,line:0}),Ie.current&&Ie.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,J.useEffect)(()=>{Xt.section<gn.length||(Cn.current=null,Zt({section:0,line:0}),Ie.current&&Ie.current.scrollTo({top:0,behavior:`instant`}))},[gn.length,Xt.section]),(0,J.useEffect)(()=>{r.currentPath&&i.mode===`grid`&&Dn(r.currentPath)},[r.currentPath,Dn,i.mode]);let On=(0,J.useMemo)(()=>a?W.filter(e=>!e.entry.isDirectory&&Vt(e.entry.name)):[],[W,a]),kn=On.length,jn=(0,J.useMemo)(()=>On.map(e=>e.entry.fullPath),[On]),Mn=(0,J.useMemo)(()=>On.slice(0,He),[On,He]),Nn=(0,J.useMemo)(()=>a?dn(Mn,vn,e=>e.entry):[],[Mn,a]),Pn=(0,J.useMemo)(()=>Nn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Nn]),Fn=jn.filter(e=>We.has(e)).length,In=jn.length>0&&Fn===jn.length,Ln=Fn>0&&!In;(0,J.useEffect)(()=>{Ue(Ll),De.current=null,window.clearTimeout(Oe.current)},[e?.path]),(0,J.useEffect)(()=>{a&&i.mode===`list`||(Pe.current=!1)},[a,i.mode]);let Rn=(0,J.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),zn=(0,J.useMemo)(()=>fn?gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Rn,[Rn,fn,gn]),Bn=W.length>0&&We.size>=W.length,Vn=We.size>0&&!Bn,Hn=!Ce||H||(e?.entries.length??0)>=(e?.total??0),Un=e=>{if(I)return;if(!Hn){De.current=e,Ce?.(),window.clearTimeout(Oe.current),Oe.current=window.setTimeout(()=>{De.current&&(De.current=null,Ge(new Set(Ye.current.map(e=>e.entry.fullPath))))},Rl);return}let t=e===`rows`?Rn:jn;window.clearTimeout(Oe.current),De.current=null,Ge(new Set(t)),V.current=t[0]??null};(0,J.useEffect)(()=>{let e=De.current;if(!e||!Hn)return;window.clearTimeout(Oe.current),De.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):jn;Ge(new Set(t)),V.current=t[0]??null},[jn,W,Hn]);let Wn=()=>{I||(Bn?Zn():Un(`rows`))},Gn=(0,J.useCallback)((e,t)=>{I||e.length===0||(Ge(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(V.current=e[0]??null))},[I]),Kn=e?.path??``,qn=(0,J.useCallback)((e,t)=>{if(I){V.current=t,Ge(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ge(r=>{if(e.shiftKey&&V.current!==null){let e=Rn.indexOf(V.current),i=Rn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Rn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),V.current=t,e}return V.current=t,new Set([t])})},[Rn,I]),Jn=(0,J.useCallback)((e,t)=>{Fe.current=!1,qn(e,t)},[qn]),Yn=(0,J.useCallback)((e,t)=>{Fe.current=!0,qn(e,t)},[qn]),Xn=(0,J.useCallback)(e=>{I?(V.current=e,Ge(new Set([e]))):(V.current=e,Ge(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),Zn=(0,J.useCallback)(()=>{V.current=null,Fe.current=!1,De.current=null,window.clearTimeout(Oe.current),Ge(new Set)},[]);(0,J.useEffect)(()=>{if(ye===0||!L||lt.current===ye||!e?.entries.some(e=>e.fullPath===L))return;lt.current=ye,V.current=L,Ge(new Set([L])),st({path:L,value:g(L)});let t=W.findIndex(e=>e.entry.fullPath===L),n=B.current;if(!(t<0||!n)){if(i.mode===`list`){let e=t*Ut;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(L)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,e,L,ye,Ut,W,i.mode]),(0,J.useEffect)(()=>{if(!ot)return;let e=W.findIndex(e=>e.entry.fullPath===ot.path),t=B.current;if(!(e<0||!t)){if(i.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ot.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[B,ot,Ut,W,i.mode]);let Qn=(0,J.useCallback)(()=>Ze(null),[]),$n=(0,J.useCallback)((e,t)=>{Fi(R,e.fullPath)||(e.isDirectory?d(e.fullPath,Ki(t)):f?.(e.fullPath,Ki(t)))},[R,d,f]),er=(0,J.useCallback)((e,t,n)=>{Fi(R,e.fullPath)||Be({entry:e,x:t,y:n})},[R]),tr=(0,J.useRef)(null),nr=(0,J.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=We.has(n)?[...We]:[n];r.some(e=>Fi(R,e))?e.preventDefault():Yc(e,r)},[R,We]),rr=(0,J.useCallback)(e=>{if(!Wc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);tr.current=t?.dataset.directory===`true`?t.dataset.path??Kn:Kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Kn]),ir=(0,J.useCallback)(e=>{if(F)return;let{paths:t,move:n}=Gc(e),r=tr.current??Kn;tr.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[Kn,O,F]),G=(0,J.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||Fi(R,t??Kn)||!t&&!me||t&&Fi(R,t))return;let n=Je.current;t&&!n.has(t)&&Ge(new Set([t])),t&&(V.current=t);let r=t?n.has(t)?[...n]:[t]:[];Ze({x:e.clientX,y:e.clientY,paths:r,background:!t}),gt().then(_t,()=>_t(!1))},[me,R,Kn]),ar=(0,J.useCallback)(()=>w?.(),[w]),or=(e,t)=>{V.current=e,Ge(new Set([e])),t&&st({path:e,value:g(e)}),ar()},sr=$e&&(0,$.jsx)(fo,{initialDirectory:Kn,initialName:$e.name,onCancel:()=>et(null),onCompress:async e=>{let t=await Tt($e.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Le(t.error??z(`could_not_create_the_archive`)),!1):(or(t.path,!1),!0)}}),cr=tt&&(0,$.jsx)(Do,{confirmLabel:z(`git_commit`),initial:``,onCancel:()=>nt(null),onConfirm:e=>{let t=tt;nt(null),Ta(Kn,e,t).then(e=>{e.ok?ar():Le(e.message??z(`git_operation_failed`))})},title:z(`git_commit_message`)}),lr=async(e,t=!1)=>{let n=e.filter(e=>!Fi(R,e));if(n.length===0)return;let r=t;if(e.some(c)){let t=[];for(let n of e)if(!c(n))t.push(n);else{if(Ye.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Le(z(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Tl(n))}catch(e){Le(e instanceof Error?e.message:z(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Ot(n,r)&&(_t(!0),E?.())},ur=async e=>{if(!e||Fi(R,e))return;let t=await Pt(e);t.cancelled||(t.ok?(Ee.current=t.created,ar(),M?.()):Le(z(`nothing_on_the_clipboard_could_be_pasted_here`)))},dr=async(e,t=!1)=>{if(!Kn)return;let n=e===null?await bt(Kn,t):await wt(Kn,e);!n.ok||n.path===null?Le(n.error??z(`could_not_create_the_item`)):(V.current=n.path,Ge(new Set([n.path])),st({path:n.path,value:g(n.path)}),ar())},fr=e=>{Fi(R,e.fullPath)||(Ge(new Set([e.fullPath])),V.current=e.fullPath,st({path:e.fullPath,value:e.name}))},pr=(0,J.useCallback)(e=>st(t=>t&&{...t,value:e}),[]),mr=(0,J.useCallback)(()=>st(null),[]),hr=(0,J.useCallback)(async()=>{let e=ct.current;if(st(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Ye.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Fi(R,e.path))return;let r=await U(e.path,t);r.ok?(Zn(),r.path&&T?.(e.path,r.path),ar(),window.setTimeout(()=>ar(),250)):Le(r.error??z(`could_not_rename_the_entry`))},[R,Zn,T,ar,z]),gr=async(e,t=!1)=>{let n=e.filter(e=>!Fi(R,e));if(n.length===0||(t||se)&&!await _r(n,t))return;let r=t,i=await Et(n,r);if(!i.ok&&i.needsPermanent){if(!await _r(n,!0))return;r=!0,i=await Et(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await vr(n,r,i.running??[],!1))return;i=await Et(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await vr(n,r,i.running??[],!0);else if(i.ok)Zn(),ar();else{if(i.cancelled){ar();return}Le(i.error??z(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},_r=(0,J.useCallback)((e,t)=>new Promise(n=>at({paths:e,permanent:t,resolve:n})),[]),vr=(0,J.useCallback)((e,t,n,r)=>new Promise(i=>at({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),yr=(0,J.useCallback)(e=>{at(t=>(t?.resolve(e),null))},[]),br=(0,J.useCallback)(()=>Fe.current&&Re.current!==null,[]),xr=(0,J.useCallback)(()=>br()?Pn:zn,[br,Pn,zn]),Sr=(0,J.useCallback)(e=>{let t=br(),n=t?Re.current:i.mode===`grid`?Ie.current:B.current;if(!n||!t&&i.mode===`list`&&(e===`left`||e===`right`))return;let r=xr();if(r.length===0)return;let a=V.current&&r.includes(V.current)?V.current:We.size===1?[...We][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=a?o.find(e=>e.dataset.path===a):void 0,c=a?r.indexOf(a):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Yl(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ge(new Set([u])),V.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[xr,We,br,i.mode]);(0,J.useEffect)(()=>{if(!S||Xe)return;let e=e=>{if(Zi(e.target))return;ut.current?.();let t=qi(e),n=[...We],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Sr(t.slice(5));else if(t===`home`||t===`end`){let n=xr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ge(new Set([r])),V.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Q(y,`copy`,t)&&i(()=>{n.length>0&&lr(n)}),!F&&Q(y,`duplicate`,t)&&i(()=>{n.length!==0&&Kn&&rt(n,Kn,!1).then(e=>{e.ok&&(e.created.length>0&&Ge(new Set(e.created)),ar())})}),Q(y,`cut`,t)&&i(()=>{n.length>0&&lr(n,!0)}),!F&&Q(y,`paste`,t)&&i(()=>void ur(Kn)),!F&&Q(y,`delete`,t)&&i(()=>{n.length>0&&gr(n)}),!F&&Q(y,`deletePermanently`,t)&&i(()=>{n.length>0&&gr(n,!0)}),Q(y,`selectAll`,t)&&i(()=>{Un(Pe.current&&a&&jn.length>0?`previews`:`rows`)}),Q(y,`invertSelection`,t)&&i(()=>{Ge(new Set(Rn.filter(e=>!We.has(e)))),V.current=Rn[0]??null}),!F&&Q(y,`rename`,t)&&r&&i(()=>void fr(r)),Q(y,`open`,t)&&r&&!Fi(R,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!F&&Q(y,`newFolder`,t)&&i(()=>void dr(null)),!F&&Q(y,`terminal`,t)&&i(()=>void yt(Kn)),!F&&Q(y,`properties`,t)&&i(()=>void ft(n.length>0?n:Kn?[Kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Rn,R,lr,dr,Kn,S,Xe,d,f,xr,ur,jn,F,gr,fr,W,We,y,a,Sr]);let K=it?.running?(0,$.jsx)(Fo,{confirmLabel:it.permanent?z(`delete`):z(`move`),message:it.blocked?z(`programs_are_using_target_close_them_and_try_again`,{programs:gu(it.programs),target:it.paths.length===1?z(`this_item`):z(`count_items`,{count:it.paths.length})}):z(`programs_are_using_target_continue`,{programs:gu(it.programs),target:it.paths.length===1?z(`this_item`):z(`count_items`,{count:it.paths.length})}),onCancel:()=>yr(!1),onConfirm:it.blocked?void 0:()=>yr(!0),programs:it.programs??[]}):it?(0,$.jsx)(wo,{confirmLabel:it.permanent?z(`delete`):z(`move`),danger:it.permanent,message:it.permanent?z(`permanently_delete_target_this_cannot_be_undone`,{target:it.paths.length===1?z(`this_item`):z(`count_items`,{count:it.paths.length})}):z(`move_target_to_the_recycle_bin`,{target:it.paths.length===1?z(`this_item`):z(`count_items`,{count:it.paths.length})}),onCancel:()=>yr(!1),onConfirm:()=>yr(!0),open:!0,title:it.permanent?z(`delete_permanently`):z(`move_to_the_recycle_bin`)}):null,q=(0,J.useMemo)(()=>{if(!e||We.size===0)return null;let t=Rn.find(e=>We.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Rn,e,W,We]),Cr=(0,J.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:g(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:z(`type`),value:z(`folder`)},{label:z(`location`),value:e.parent??`—`},{label:z(`path`),value:e.path},{label:z(`size`),value:m(t)},{label:z(`items`),value:x(z,n,`k_1_item`,`count_items`)},{label:z(`modified`),value:`—`},{label:z(`created`),value:`—`},{label:z(`attributes`),value:`—`}]}},[e,z]),wr=(0,J.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:z(`type`),value:ca(q.name,q.isDirectory,q.linkTarget,z)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:z(`git`),value:z(`git_repository`)}]:[],...q.isEncrypted?[{label:z(`encryption`),value:z(`password_required`)}]:[],{label:z(`extension`),value:q.isDirectory?`—`:i},{label:z(`location`),value:e.path},{label:z(`full_path`),value:q.fullPath},{label:z(`size`),value:q.isDirectory?t===void 0?`—`:m(t):m(q.size)},...q.isDirectory?[{label:z(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:z(`modified`),value:ne(q.modified),time:q.modified},{label:z(`created`),value:ne(q.created),time:q.created},{label:z(`link_status`),value:q.linkTarget==null?q.linkCount>1?z(`hard_link`):`—`:q.linkValid?`ok`:z(`broken`)},...q.linkTarget?[{label:z(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:z(`links`),value:String(q.linkCount)}]:[],{label:z(`attributes`),value:[q.isHidden?z(`hidden`):``,q.isSystem?z(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:z(`tags`),value:n.join(`, `)}]:[]]}},[e,q,z]),Tr=Xe?.paths.length===1?Xe.paths[0]:null,Er=Tr?W.find(e=>e.entry.fullPath===Tr)?.entry:void 0,Dr=Er?{path:Er.fullPath,isDirectory:Er.isDirectory}:null,Or=(0,J.useMemo)(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Xe?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Xe,W]),kr=wr??Cr,Ar=(0,J.useRef)(ue);Ar.current=ue,(0,J.useEffect)(()=>{Ar.current?.(kr)},[ue,kr]);let jr=le&&kr&&(0,$.jsx)($o,{info:kr,onWidth:mt,selectionNote:We.size>1?x(z,We.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:N,videoAutoplay:ce,width:dt});return n&&!e?(0,$.jsx)(ud,{children:(0,$.jsx)(fd,{children:n})}):!e&&!t?(0,$.jsx)(ud,{children:(0,$.jsx)(dd,{children:z(`nothing_selected`)})}):i.mode===`grid`?(0,$.jsxs)(Nu,{onPointerDown:de,children:[(0,$.jsxs)(Pu,{children:[(0,$.jsxs)(pn,{ref:Ie,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Zn()},onContextMenu:e=>G(e),onDragOver:rr,onDragStart:nr,onDrop:ir,onScroll:e=>{let t=e.currentTarget;P?.(t),En(t)},children:[_&&W.length>0&&(0,$.jsxs)(mn,{children:[(0,$.jsx)(un,{$checked:!I&&Bn,$partial:!I&&Vn,"aria-label":z(Bn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Wn()},title:z(Bn?`select_none`:`select_all`),type:`button`,children:Bn?(0,$.jsx)(An,{size:10}):Vn?(0,$.jsx)(on,{}):null}),(0,$.jsx)(`span`,{children:z(Bn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(Rt,{$size:i.gridSize,children:(0,$.jsx)(xu,{size:i.gridSize})}):(0,$.jsxs)(`div`,{ref:ln,children:[(0,$.jsx)(Ru,{"aria-hidden":`true`,style:{height:Sn.top}}),(0,$.jsx)(Cu,{busyPaths:R,counts:e?.counts,currentPath:H?r.currentPath:null,groups:Sn.parts,gridSize:i.gridSize,innerRef:Te,onContextMenu:G,onOpen:d,onOpenFile:f,onRenameCancel:mr,onRenameChange:pr,onRenameCommit:hr,onSelect:Jn,onToggle:Xn,onTogglePaths:I?void 0:Gn,openOnSingleClick:v,renaming:ot,searching:H,selected:We,showCheckboxes:_,showTarget:St}),(0,$.jsx)(Ru,{"aria-hidden":`true`,style:{height:Math.max(0,Sn.total-Sn.top-Sn.height)}})]}),!t&&e&&W.length===0&&(0,$.jsx)(ld,{children:(0,$.jsx)(dd,{children:n??(H&&r.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`))})}),pe]}),Xe&&(0,$.jsx)(Ba,{canPaste:ht,directory:Kn,platform:te,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:A,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:or,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:ar,onGitCommit:nt,onClose:Qn,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:lr,onCreateFile:e=>void dr(e),onCreateFolder:e=>void dr(null,e),onDelete:gr,onOpen:d,onOpenFile:f,onPaste:ur,onRefresh:ar,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&fr(t)},shortcuts:y,target:Dr,targets:Or}),sr,cr,K]}),jr]}):(0,$.jsxs)(Nu,{onPointerDown:de,children:[(0,$.jsxs)(Pu,{children:[(0,$.jsxs)(Fu,{"data-scrollbar":`none`,onScroll:e=>{B.current&&B.current.scrollLeft!==e.currentTarget.scrollLeft&&(B.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:Dt},children:[(0,$.jsxs)(Ou,{ref:At,children:[_&&(0,$.jsx)(un,{$checked:!I&&Bn,$partial:!I&&Vn,"aria-label":z(Bn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Wn()},title:z(Bn?`select_none`:`select_all`),type:`button`,children:Bn?(0,$.jsx)(An,{size:10}):Vn?(0,$.jsx)(on,{}):null}),(0,$.jsxs)(Iu,{onClick:()=>l(`name`),type:`button`,children:[z(`name`),Jl(i,`name`)]}),(0,$.jsx)(Au,{"aria-label":z(`resize_column`),onDoubleClick:()=>xt[0]&&Ft(xt[0].id),onPointerDown:Mt,role:`separator`})]}),xt.map((e,t)=>(0,$.jsxs)(ku,{children:[(0,$.jsxs)(Iu,{onClick:()=>l(e.id),type:`button`,children:[z(e.label),Jl(i,e.id)]}),t<xt.length-1&&(0,$.jsx)(Au,{"aria-label":z(`resize_column`),onDoubleClick:()=>Ft(e.id),onPointerDown:e=>Nt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Lu,{onClick:e=>{e.target===e.currentTarget&&Zn()},onContextMenu:e=>G(e),onDragOver:rr,onDragStart:nr,onDrop:ir,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),je.current=t,Ae.current===0&&(Ae.current=requestAnimationFrame(()=>{Ae.current=0;let e=je.current;e&&Ne(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:B,children:[t&&!e?(0,$.jsx)(yu,{template:Dt,columns:xt.length}):(0,$.jsxs)($.Fragment,{children:[Gt>0&&(0,$.jsx)(`div`,{style:{height:Gt*Ut}}),Jt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Tu,{busy:Fi(R,n),current:H&&n===r.currentPath,dim:H&&t.ranges===null,height:Ut,iconSize:i.iconSize,innerRef:Te,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:G,onOpen:$n,onRenameCancel:mr,onRenameChange:pr,onRenameCommit:hr,onSelect:Jn,onTagEdit:er,onToggle:Xn,openOnSingleClick:v,renaming:ot?.path===n?{value:ot.value}:null,row:t,selected:We.has(n),showCheckboxes:_,showTarget:St,template:Dt,visible:xt},n)}),Yt>0&&Array.from({length:Yt},(e,t)=>(0,$.jsx)(bu,{height:Ut},`pending-${t}`)),Kt<Wt&&(0,$.jsx)(`div`,{style:{height:(Wt-Kt)*Ut}})]}),!t&&e&&W.length===0&&(0,$.jsx)(ud,{children:(0,$.jsx)(dd,{children:n??(H&&r.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`))})})]}),a&&On.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(nn,{onDoubleClick:Ve.reset,onPointerDown:Ve.onPointerDown,onPointerMove:Ve.onPointerMove,onPointerUp:Ve.onPointerUp,title:z(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(xn,{onPointerEnter:()=>{Pe.current=!0},onPointerLeave:()=>{Pe.current=!1},style:{height:Ve.height},children:[(0,$.jsxs)(an,{children:[_&&!I&&jn.length>0&&(0,$.jsx)(un,{$checked:In,$partial:Ln,"aria-label":z(In?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),In?(De.current=null,Gn(jn,!1)):Un(`previews`)},title:z(In?`select_none`:`select_all`),type:`button`,children:In?(0,$.jsx)(An,{size:10}):Ln?(0,$.jsx)(on,{}):null}),z(`preview`),(0,$.jsx)(wn,{children:kn>He?`${Mn.length} / ${kn}`:kn})]}),(0,$.jsx)(pn,{ref:Re,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Zn()},onContextMenu:e=>G(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||Ue(e=>e<kn?Math.min(kn,e+Ll):e)},children:(0,$.jsx)(Cu,{busyPaths:R,counts:e?.counts,currentPath:H?r.currentPath:null,groups:Nn,gridSize:i.gridSize,onContextMenu:G,onOpen:d,onOpenFile:f,onSelect:Yn,onToggle:Xn,onTogglePaths:I?void 0:Gn,openOnSingleClick:v,searching:H,selected:We,showCheckboxes:_,showTarget:St})})]})]}),ze&&e&&(0,$.jsx)(Ac,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(ze.entry.name,e,t),onClose:()=>Be(null),tags:e.tags[ze.entry.name]??[],x:ze.x,y:ze.y}),Xe&&(0,$.jsx)(Ba,{canPaste:ht,directory:Kn,platform:te,allowCompression:!0,menu:Xe,onAddToTray:ee,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:A,onOpenAsArchive:ae,onAddToStartMenu:oe,onArchiveCreated:or,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:ar,onGitCommit:nt,onClose:Qn,onCompressTo:(e,t)=>et({paths:e,name:t}),onCopy:lr,onCreateFile:e=>void dr(e),onCreateFolder:e=>void dr(null,e),onDelete:gr,onOpen:d,onOpenExternally:h,onOpenFile:f,onSelectEntry:p,onPaste:ur,onRefresh:ar,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&fr(t)},shortcuts:y,target:Dr,targets:Or}),sr,cr,K]}),jr]})}function Jl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Yl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Xl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Zl(e,t,n,r){switch(t.sort){case`type`:return ca(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Ql(e,t){return e(t===`move`?`moving`:`deleting`)}function $l(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function eu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Zl(r.entry,e,t,n),o=Zl(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Xl.compare(String(a),String(o));return e.sortDescending?-s:s}}function tu(e,t,n,r){let i=new Map(e.map(e=>[e,Zl(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Xl.compare(String(r),String(a));return t.sortDescending?-o:o})}function nu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function ru(e,t,n,r,i){switch(e){case`type`:return ca(t.name,t.isDirectory,t.linkTarget,i);case`size`:return _u(t,n);case`modified`:return ne(t.modified);case`created`:return ne(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function iu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function au(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(iu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function ou(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function su(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function cu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(iu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${su(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${su(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function lu(e,t){return`${e(`git_changes_inside`)}\n${cu(e,t)}`}function uu({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(cd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var du=new WeakMap,fu=new Map;function pu(e){let t=fu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=du.get(n.target);du.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),fu.set(e,t)),t}function mu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function hu(e,t,n){let r=pu(n);return du.set(e,t),r.observe(e),()=>{du.delete(e),r.unobserve(e)}}function gu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function _u(e,t){if(!e.isDirectory)return m(e.size);let n=t[e.name];return n===void 0?`—`:m(n)}function vu({entry:e,size:t=18}){let n=j(),r=(0,J.useRef)(null),[i,a]=(0,J.useState)(!1);(0,J.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return hu(e,()=>a(!0),`250px`)}},[i]);let o=qe(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Ae(s);return(0,$.jsxs)(Eu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(oa,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(G,{size:t}):(0,$.jsx)(oa,{name:aa(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(Du,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(dr,{size:Math.max(8,Math.round(t*.52))})})]})}function yu({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(zu,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Uu,{children:[(0,$.jsx)(Vu,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Vu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Vu,{style:{width:t%2==0?44:92}},t))]},r))})}function bu({height:e}){return(0,$.jsxs)(Bu,{style:{height:e},children:[(0,$.jsx)(Vu,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Vu,{style:{width:`34%`}})]})}function xu({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(Cn,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(Sn,{children:(0,$.jsx)(Vu,{style:{height:e,width:e}})}),(0,$.jsx)(Xt,{children:(0,$.jsx)(Vu,{style:{height:9,width:`${t}%`}})})]},n))})}var Su=(0,J.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=j(),S=ea(),C=!e.entry.isDirectory&&Vt(e.entry.name),w=(0,J.useRef)(null),[T,E]=(0,J.useState)(!1);(0,J.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return hu(e,()=>E(!0),`400px`)}},[C,T]);let D=Me(C&&T?e.entry.fullPath:null,192,e.entry.modified),[O,ee]=(0,J.useState)(!1),te=C&&D!==null&&!O,ne=e.entry.fullPath,k=n=>{t||(e.entry.isDirectory?y(ne,Ki(n)):b?.(ne,Ki(n)))};return(0,$.jsxs)(Cn,{$busy:t!==null,$current:n,$dim:r,$image:te,$selected:c,onClick:e=>{g(e,ne),u&&k(e)},onContextMenu:e=>v(e,ne),onDoubleClick:e=>{u||k(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ne,draggable:!d&&!t,children:[l&&(0,$.jsx)(ju,{$checked:c,onClick:e=>{e.stopPropagation(),_(ne)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,$.jsx)(An,{size:10})}),(0,$.jsxs)(Sn,{children:[te?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:D}):(0,$.jsx)(Lt,{children:e.place&&S.useIcons?(0,$.jsx)(Vs,{place:e.place,size:i}):(0,$.jsx)(vu,{entry:e.entry,size:i})}),e.git&&(0,$.jsx)(Xu,{code:e.git,mark:!0,title:e.entry.isDirectory?lu(x,e.git):cu(x,e.git)}),e.repository&&(0,$.jsx)(Ku,{title:x(`git_repository`),children:(0,$.jsx)(Vn,{size:9})})]}),(0,$.jsxs)(Mu,{children:[d?(0,$.jsx)(wu,{onCancel:()=>h?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,$.jsx)(zt,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Gt,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:9}),x(`encrypted`)]}),t&&(0,$.jsxs)(Gt,{gap:4,tone:`danger`,title:$l(x,t),children:[(0,$.jsx)(Gu,{}),Ql(x,t)]}),e.cut&&(0,$.jsxs)(ed,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(Wn,{size:9}),x(`cut`)]}),(0,$.jsx)(Zt,{children:e.entry.isDirectory?a===void 0?ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:m(e.entry.size)})}),o&&e.entry.linkTarget&&(0,$.jsxs)(nd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Lr,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Cu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=j();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let S=t.items.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(gn,{children:[t.headerShown!==!1&&(0,$.jsxs)(sn,{children:[l&&m&&!E&&S.length>0&&(0,$.jsx)(un,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,$.jsx)(An,{size:10}):T?(0,$.jsx)(on,{}):null}),x(t.label),(0,$.jsx)(bn,{children:t.total??t.items.length}),(0,$.jsx)(cn,{})]}),(0,$.jsx)(Rt,{$size:n,children:t.items.map(t=>(0,$.jsx)(Su,{busy:Fi(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:qt(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function wu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,J.useRef)(null);return(0,J.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(td,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Tu=(0,J.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=j(),E=ea(),D=e.entry.fullPath;return(0,$.jsxs)(Hu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,$.jsxs)(Uu,{children:[a&&(0,$.jsx)(ln,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(An,{size:10})}),e.place&&E.useIcons?(0,$.jsx)(Eu,{children:(0,$.jsx)(Vs,{place:e.place,size:c})}):(0,$.jsx)(vu,{entry:e.entry,size:c}),g?(0,$.jsx)(wu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(Wu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Gt,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:9}),T(`encrypted`)]}),t&&(0,$.jsxs)(Gt,{gap:4,tone:`danger`,title:$l(T,t),children:[(0,$.jsx)(Gu,{}),Ql(T,t)]}),e.git&&(0,$.jsx)(Xu,{code:e.git,title:e.entry.isDirectory?lu(T,e.git):cu(T,e.git)}),e.repository&&(0,$.jsxs)(Gt,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(Vn,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(ed,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(Wn,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(nd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Lr,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(rd,{children:t.id===`tags`?(0,$.jsx)(id,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(ad,{$color:t,$ink:kc(t),children:e},e)}):(0,$.jsx)(od,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(sd,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(ha,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ha,{value:e.entry.created}):ru(t.id,e.entry,f,p,T)},t.id))]})}),Eu=k.span`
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
`,Du=k.span`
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
`,Ou=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ku=k.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Au=k.span`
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
`,ju=k(ln)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Mu=k(Xt)`
    user-select: none;
`,Nu=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Pu=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Fu=k.div`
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
`,Iu=k.button`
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
`,Lu=k.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ru=k.div`
    flex: none;
`,zu=k.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Bu=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Vu=k.span`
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
`,Hu=k.div`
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
`,Uu=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Wu=k.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Gu(){return(0,$.jsx)(Kt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Ku=k.span`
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
`;function qu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ju(e){return`color-mix(in srgb, ${qu(e)} 62%, var(--text-primary))`}function Yu(e,t){return`color-mix(in srgb, ${qu(e)} ${t}%, transparent)`}function Xu({code:e,title:t,mark:n=!1}){let r=n?$u:Qu;return(0,$.jsx)(Zu,{$mark:n,title:t,children:au(e).map(t=>(0,$.jsx)(r,{$tone:ou(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Zu=k.span`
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
`,Qu=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Yu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Yu(e,12)};
    color: ${({$tone:e})=>Ju(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,$u=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Yu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Yu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ju(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,ed=k(Gt)`
    opacity: 0.85;
`,td=k.input`
    flex: 1;
    min-width: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    /* The row around it refuses selection, and an editor the user cannot select in is broken; the
       field asks for its text back so a name can still be picked apart while it is being edited. */
    user-select: text;
    /* The border and the padding make the box six pixels taller than the line it edits. Pulling
       them back out of the flow keeps the text on the very line the name was on, instead of the
       grid sizing its row by the taller box and pushing the whole line down. */
    margin-block: -3px;
    outline: none;
`,nd=k.span`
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
`,rd=k.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,id=k.button`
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
`,ad=k.span`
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
`,od=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,sd=k.span`
    color: #fca5a5;
`,cd=k.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ld=k.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ud=k.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,dd=k.p`
    font-size: 13px;
    color: var(--text-muted);
`,fd=k.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,pd=k.button`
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
`,md=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${Ir}
    ${Dr}
`,hd=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,gd=k.span`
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
`,_d=k.button`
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
`,vd=k.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,yd=50,bd=160;function xd({git:e}){let t=j(),n=(0,J.useRef)(null),r=(0,J.useRef)(null),i=(0,J.useRef)(0),a=(0,J.useRef)(!1),[o,s]=(0,J.useState)(!1),[c,l]=(0,J.useState)(null),[u,d]=(0,J.useState)([]),[f,p]=(0,J.useState)(!1),[m,h]=(0,J.useState)(!1),[g,_]=(0,J.useState)(null),v=Sd(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,J.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await ba(e,n,yd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},C=(0,J.useCallback)(()=>s(!1),[]),w=(0,J.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);Wt(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,J.useEffect)(()=>{s(!1)},[e.root]),(0,J.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(kd,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?x(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(Vn,{size:11}),(0,$.jsx)(Ad,{children:y}),v===`synced`&&(0,$.jsx)(Md,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(An,{size:9})}),v===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Md,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Md,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,$.jsx)(jd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Nd,{children:e.changed})]}),o&&c&&(0,Ua.createPortal)((0,$.jsxs)(Pd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Fd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(Vn,{size:12}),t(`git`)]}),(0,$.jsx)(_d,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsx)(Id,{title:e.root,children:e.root}),(0,$.jsxs)(Ld,{children:[(0,$.jsxs)(Rd,{title:y,children:[(0,$.jsx)(Vn,{size:10}),y]}),e.upstream&&(0,$.jsxs)(zd,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Bd,{$state:v,children:[v===`synced`&&(0,$.jsx)(An,{size:9}),T]})]}),e.changed>0&&(0,$.jsxs)(Vd,{children:[(0,$.jsx)(Hd,{}),x(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Ud,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(Wd,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(Gd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-bd&&w()},ref:r,children:[u.length===0&&!g&&(0,$.jsx)(tf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(wd,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(af,{children:t(`git_loading_commits`)}),g&&(0,$.jsxs)(nf,{children:[(0,$.jsx)(`span`,{children:g}),(0,$.jsx)(rf,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Sd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Cd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function wd({commit:e}){let t=Cd(e),n=t.slice(0,2);return(0,$.jsxs)(Kd,{children:[(0,$.jsxs)(qd,{children:[(0,$.jsx)(Jd,{title:e.hash,children:e.short}),(0,$.jsx)(Yd,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Xd,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Zd,{children:`·`}),(0,$.jsx)(ha,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Qd,{children:[n.map(e=>(0,$.jsx)($d,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(ef,{children:[`+`,t.length-n.length]})]})]})]})}function Td(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Ed(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Dd=`#58c982`,Od=`#e7b341`,kd=k.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ed(Dd,50):Ed(Od,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Ed(Dd,10):Ed(Od,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Ed(Dd,70):Ed(Od,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Ad=k.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jd=k.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Td(Od)};
`,Md=k.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
`,Nd=k.span`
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
`,Pd=k(md)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Fd=k(hd)`
    gap: 10px;
    padding: 10px 12px;
`,Id=k.div`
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
`,Ld=k.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Rd=k.span`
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
`,zd=k.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bd=k.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ed(Dd,50):Ed(Od,55)};
    background: ${({$state:e})=>e===`synced`?Ed(Dd,10):Ed(Od,12)};
    color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Vd=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Hd=k.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Ud=k.div`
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
`,Wd=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Gd=k(vd)`
    flex: 1;
    padding: 0 6px;
`,Kd=k.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,qd=k.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Jd=k.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Yd=k.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xd=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Zd=k.span`
    opacity: 0.6;
`,Qd=k.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,$d=k.span`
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
`,ef=k.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,tf=k.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,nf=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,rf=k.button`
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
`,af=k.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,of=1500,sf=40;function cf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function lf(){let e=j(),t=(0,J.useRef)(null),[n,r]=(0,J.useState)(null),[i,a]=(0,J.useState)(!1),[o,s]=(0,J.useState)(null);(0,J.useEffect)(()=>{let e=!0,t=()=>Fe().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,of);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,J.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,J.useCallback)(()=>a(!1),[]);return Wt(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(pf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(mf,{$busy:f.length>0,children:(0,$.jsx)(Nn,{size:11})}),(0,$.jsx)(hf,{children:h>9?`9+`:h})]}),i&&o&&(0,Ua.createPortal)((0,$.jsxs)(gf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(_f,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(Nn,{size:12}),e(`background_tasks`)]}),(0,$.jsx)(vf,{children:h}),(0,$.jsx)(_d,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsxs)(vd,{$gap:`8px`,$padding:`10px`,children:[(0,$.jsx)(uf,{busy:!0,glyph:(0,$.jsx)(Cf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(uf,{glyph:(0,$.jsx)(G,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(uf,{glyph:(0,$.jsx)(G,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(uf,{glyph:(0,$.jsx)(Nn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(uf,{glyph:(0,$.jsx)(tr,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(Of,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function uf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(yf,{$tone:r,children:[(0,$.jsxs)(bf,{$tone:r,children:[(0,$.jsx)(xf,{$tone:r,children:n}),e,(0,$.jsx)(Sf,{$tone:r,children:t.length})]}),t.slice(0,sf).map(e=>(0,$.jsx)(df,{busy:i,path:e},e)),t.length>sf&&(0,$.jsxs)(Df,{children:[`+`,t.length-sf]})]})}function df({path:e,busy:t=!1}){let{name:n,parent:r}=cf(e);return(0,$.jsxs)(wf,{$busy:t,title:e,children:[(0,$.jsx)(Tf,{children:n}),r&&(0,$.jsx)(Ef,{children:r})]})}var ff=ie`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,pf=k.button`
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
`,mf=k.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,hf=k.span`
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
`,gf=k(md)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,_f=k(hd)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,vf=k.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,yf=k.section`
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
`,bf=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,xf=k.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,Sf=k.span`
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
`,Cf=k.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${ff} 1.35s ease-in-out infinite;
`,wf=k.div`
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
`,Tf=k.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ef=k.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Df=k.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Of=k.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,kf={},Af=!1,jf=new Set;function Mf(e){kf=e;for(let e of jf)e()}async function Nf(){let e=await yl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Mf(t)}function Pf(){Af||(Af=!0,Nf().catch(()=>void 0),A.on(e=>{e.type===`share.peers`&&Nf().catch(()=>void 0)}))}function Ff(e){return Pf(),jf.add(e),()=>{jf.delete(e)}}var If=()=>kf;function Lf(){return(0,J.useSyncExternalStore)(Ff,If)}var Rf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},zf=`yafm://`,Bf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Vf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Hf(e){return`${zf}${e===`home`?`overview`:e}`}function Uf(e){return Vf(e)?Bf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Wf(e){let t=e.trim();if(t.length===0)return null;if(!Vf(t))return t;let n=Bf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Hf(n):null}function Gf({location:e,size:t=13}){switch(Uf(e)){case`home`:return(0,$.jsx)(En,{size:t});case`settings`:return(0,$.jsx)(Fr,{size:t});case`recycle`:return(0,$.jsx)(Gn,{size:t});case`gallery`:return(0,$.jsx)(G,{size:t});default:return f(e)?(0,$.jsx)(kr,{size:t}):(0,$.jsx)(G,{size:t})}}function Kf(e){return g(e)}function qf(){let e=j(),t=Lf();return n=>{let r=Uf(n);return r?e(Rf[r]):a(n,t)??Kf(n)}}var Jf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Yf=`/assets/bloom-BpfZWiaG.mp4`,Xf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Zf=`/assets/drift-BRBSQL2_.mp4`,Qf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,$f=`/assets/ember-CtSz0YxR.mp4`,ep=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],tp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],np=[{id:`builtin:video:drift`,name:`drift`,url:Zf,poster:Xf},{id:`builtin:video:ember`,name:`ember`,url:$f,poster:Qf},{id:`builtin:video:bloom`,name:`bloom`,url:Yf,poster:Jf}],rp=tp.map(e=>({...e,variants:ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:lp(up(e.id,t,!1)),lightUrl:lp(up(e.id,t,!0))}))})),ip=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:lp(dp(e.id,t,!1)),lightUrl:lp(dp(e.id,t,!0))}))),ap=new Map([...rp.flatMap(e=>e.variants),...ip].map(e=>[e.id,e])),op=new Map(np.map(e=>[e.id,e]));function sp(e,t=`dark`){if(op.has(e))return op.get(e).url;let n=ap.get(e)??ap.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function cp(e){return op.has(e)}function lp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function up(e,t,n){return e===`dunes`?vp(t,n):e===`tide`?yp(t,n):_p(t,n)}function dp(e,t,n){return e===`skyline`?pp(t,n):e===`orbit`?mp(t,n):fp(t,n)}function fp({accent:e,secondary:t},n){let r=gp(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=gp(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=gp(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=gp(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=gp(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1450" cy="330" r="120" fill="${gp(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function pp({accent:e,secondary:t},n){let r=gp(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=gp(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=gp(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=gp(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <rect x="0" y="720" width="1920" height="360" fill="${gp(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function mp({accent:e,secondary:t},n){let r=gp(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=gp(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=gp(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${gp(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${gp(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${gp(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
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
    <circle cx="1450" cy="300" r="18" fill="${gp(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function hp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function gp(e,t,n){let[r,i,a]=hp(e),[o,s,c]=hp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function _p({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${gp(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${gp(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${gp(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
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
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${gp(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function vp({accent:e,secondary:t},n){let r=gp(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=gp(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=gp(e,t,.25),o=gp(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=gp(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=gp(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1480" cy="250" r="110" fill="${gp(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function yp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${gp(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${gp(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${gp(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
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
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${gp(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var bp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function xp(e){return bp.test(e)}function Sp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):ee(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Re(i),o=n?.startsWith(`builtin:`)?sp(n,t):r??a,s=r===null?i===null?n!==null&&cp(n):xp(i):xp(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=`blur(${e?.backgroundBlur??et().backgroundBlur}px) saturate(${e?.backgroundSaturation??et().backgroundSaturation}%) brightness(${e?.backgroundBrightness??et().backgroundBrightness}%)`;return(0,$.jsxs)(Cp,{"aria-hidden":!0,children:[s?(0,$.jsx)(Tp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:c}}):(0,$.jsx)(wp,{src:o,style:{filter:c}}),(0,$.jsx)(Ep,{})]})}var Cp=k.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,wp=k.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Tp=k.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Ep=k.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Dp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=j(),s=(0,J.useRef)(null),[c,l]=(0,J.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Za({onCancel:i,initialFocus:s}),(0,J.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(jp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(ei,{children:o(`protected_folder`)}),(0,$.jsx)(Mp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Np,{children:t.map(e=>(0,$.jsxs)(Pp,{children:[(0,$.jsx)(Fp,{children:e.path}),(0,$.jsx)(Ip,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Lp,{children:Op(o,u,r??!1)}),(0,$.jsx)(Rp,{children:kp(o,u)}),(0,$.jsx)(zp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(ai,{children:[(0,$.jsx)($r,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Bp,{disabled:c>0,onClick:a,type:`button`,children:c>0?Ap(o,u,c):Ap(o,u,0)})]})]})}),document.body)}function Op(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function kp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Ap(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var jp=k(ti)`
    width: min(560px, 100%);
`,Mp=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Np=k.div`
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
`,Pp=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fp=k.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ip=k.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Lp=k.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Rp=k.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,zp=k.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Bp=k(ni)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Vp(){let e=j(),[t,n]=(0,J.useState)(null),r=(0,J.useRef)(null),i=(0,J.useRef)(null);(0,J.useEffect)(()=>(Be(e=>new Promise(t=>{r.current=t,n(e)})),()=>Be(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Za({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Hp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(ei,{children:e(`notice`)}),(0,$.jsx)(Up,{children:t}),(0,$.jsx)(ai,{children:(0,$.jsx)($r,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Hp=k(ti)`
    width: min(440px, 100%);
`,Up=k.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Wp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=j(),a=(0,J.useRef)(null),o=(0,J.useRef)(null),[s,c]=(0,J.useState)(null);return(0,J.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,J.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,J.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ua.createPortal)((0,$.jsxs)(Gp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ns).map(n=>(0,$.jsx)(Kp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ns[n](16)},n)),(0,$.jsx)(Kp,{onClick:async()=>{let e=await va(T);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(Gr,{size:13})}),r&&(0,$.jsx)(Kp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(wr,{size:12})})]}),document.body)]})}var Gp=k.div`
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
    ${Rr}
    transform-origin: top left;
`,Kp=k.button`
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
`,qp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Jp({request:e}){let t=j(),n=(0,J.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,J.useState)(`general`),[s,c]=(0,J.useState)(e.items[0]),[l,u]=(0,J.useState)(s.name),[d,f]=(0,J.useState)(am(s,`ReadOnly`)),[p,h]=(0,J.useState)(am(s,`Hidden`)),[_,v]=(0,J.useState)(am(s,`Archive`)),[y,b]=(0,J.useState)(s.unixModeValue??0),[x,S]=(0,J.useState)(!1),[C,w]=(0,J.useState)(null),[T,E]=(0,J.useState)(null),[D,O]=(0,J.useState)(!1),ee=(0,J.useRef)(!1),[te,ne]=(0,J.useState)(null),[k,re]=(0,J.useState)(0),[ie,A]=(0,J.useState)(``),[ae,oe]=(0,J.useState)([]),[M,se]=(0,J.useState)({}),[N,ce]=(0,J.useState)(!1),[le,ue]=(0,J.useState)(!1),[de,fe]=(0,J.useState)(!1),P=(0,J.useRef)(!1),pe=r&&!s.error,me=r&&!s.directory&&!s.error,F=pe&&l.trim()!==s.name,he=pe&&i&&(d!==am(s,`ReadOnly`)||p!==am(s,`Hidden`)||!s.directory&&_!==am(s,`Archive`)),ge=pe&&!i&&y!==(s.unixModeValue??0),_e=pe&&!i&&(ge||N&&s.directory),ve=te!==null&&!em(ae,te.tags),I=te!==null&&k!==te.rating,L=te!==null&&ie!==(te.comment??``),ye=te!==null&&!tm(M,te.colors),be=ve||I||L||ye,xe=F||he||_e||be,Se=e=>{c(e),u(e.name),f(am(e,`ReadOnly`)),h(am(e,`Hidden`)),v(am(e,`Archive`)),b(e.unixModeValue??0)},Ce=async()=>{if(!xe||x)return!0;S(!0),w(null);try{let e=s.path;if(F){let n=await U(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||_e){let n=await tt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?_:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?N:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Se(n.info),e=n.info.path)}if(be){if(!await at({path:e,tags:ve?ae:void 0,rating:I?k:void 0,comment:L?ie:void 0,colors:ye?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;ne({tags:[...ae],rating:k,comment:ie.length>0?ie:null,editable:!0,allTags:(te?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(F&&!he&&!ge){let t=await ut(e);t&&Se(t)}return!0}finally{S(!1)}},R=()=>xt(),z=async()=>{await Ce()&&R()};(0,J.useEffect)(()=>{a===`hashes`&&!ee.current&&me&&(ee.current=!0,O(!0),ct(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,me,s.path]),(0,J.useEffect)(()=>{a===`details`&&!P.current&&r&&(P.current=!0,st(s.path).then(e=>{e&&(ne(e),re(e.rating),A(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let we=async()=>{let e=await ut(s.path);e&&Se(e)},Ee=async e=>{if(fe(!1),!pe)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=g(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Te(n,r,i)?(c(e=>({...e,iconSource:i})),Ke()):w(t(`could_not_change_the_properties`))};return Za({onCancel:xt,initialFocus:n}),(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&R()},children:(0,$.jsxs)(sm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(cm,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(um,{disabled:!pe,onClick:()=>fe(e=>!e),title:pe?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(im,{info:s})}),de&&(0,$.jsx)(Wp,{allowDefault:!0,onClose:()=>fe(!1),onPick:e=>void Ee(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(dm,{children:[(0,$.jsx)(pm,{"aria-label":t(`name`),disabled:!pe,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&z()},spellCheck:!1,value:l}),(0,$.jsx)(mm,{children:ca(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(um,{children:(0,$.jsx)(G,{size:30})}),(0,$.jsxs)(dm,{children:[(0,$.jsx)(fm,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(mm,{children:t(`selection`)})]})]})}),(0,$.jsx)(hm,{}),r&&(0,$.jsxs)(gm,{role:`tablist`,children:[(0,$.jsx)(_m,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(_m,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,$.jsx)(_m,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(_m,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(vm,{children:[r?s.error?(0,$.jsx)(lh,{children:s.error}):a===`general`?(0,$.jsx)(Yp,{info:s,readOnly:d,hidden:p,archive:_,windows:i,editable:pe,onRefresh:()=>void we(),onReadOnly:f,onHidden:h,onArchive:v}):a===`details`?(0,$.jsx)(Xp,{info:s,editable:pe&&te!==null,allTags:te?.allTags??[],tags:ae,colors:M,rating:k,comment:ie,onTags:oe,onColors:se,onRating:re,onComment:A}):a===`hashes`?(0,$.jsx)(Zp,{hashes:T,hashing:D}):(0,$.jsx)(Qp,{info:s,mode:y,recursive:N,advanced:le,onAdvanced:ue,onRecursive:ce,onChange:b}):(0,$.jsx)(ah,{children:e.items.map(e=>(0,$.jsxs)(oh,{children:[(0,$.jsx)(sh,{title:e.path,children:e.name}),(0,$.jsx)(ch,{children:e.error?e.error:e.directory?t(`folder`):m(e.size)})]},e.path))}),C&&(0,$.jsx)(lh,{children:C})]}),(0,$.jsx)(hm,{}),(0,$.jsxs)(uh,{children:[i&&(0,$.jsx)(fh,{onClick:()=>void it(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(dh,{}),(0,$.jsx)(ph,{disabled:x,onClick:()=>void z(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(ph,{disabled:x,onClick:R,type:`button`,children:t(`cancel`)}),(0,$.jsx)(ph,{disabled:x||!xe,onClick:()=>void Ce(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Yp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:c,onHidden:l,onArchive:u}){let d=j(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),h=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(bm,{children:[(0,$.jsxs)(xm,{children:[(0,$.jsx)(Sm,{children:d(`general`)}),(0,$.jsx)(Cm,{onClick:o,title:d(`refresh`),type:`button`,children:(0,$.jsx)(pr,{size:12})})]}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(nm,{label:d(`type`),value:ca(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(nm,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(nm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:m(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(nm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(nm,{label:d(`size_on_disk`),value:m(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(nm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(nm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(nm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(nm,{label:d(`attributes`),value:(0,$.jsxs)(Jm,{children:[(0,$.jsx)(rm,{checked:t,disabled:!a,label:d(`read_only`),onChange:c}),(0,$.jsx)(rm,{checked:n,disabled:!a,label:d(`hidden`),onChange:l}),!e.directory&&(0,$.jsx)(rm,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(nm,{label:d(`attributes`),value:e.attributes.map(e=>om(d,e)).join(`, `)||`—`}),(0,$.jsx)(nm,{label:d(`created`),value:(0,$.jsx)($p,{value:e.created})}),(0,$.jsx)(nm,{label:d(`modified`),value:(0,$.jsx)($p,{value:e.modified})}),(0,$.jsx)(nm,{label:d(`accessed`),value:(0,$.jsx)($p,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Tm,{children:[(0,$.jsxs)(Em,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[m(e.volumeFree),` / `,m(e.volumeTotal)]})]}),(0,$.jsx)(Jt,{height:6,radius:3,ratio:Math.round(h*100)/100,tone:s(h),track:`var(--bg-input)`}),(0,$.jsxs)(Dm,{children:[Math.round((1-h)*100),`%`]})]})]})}function Xp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=j(),[f,p]=(0,J.useState)(``),[m,h]=(0,J.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(bm,{children:[(0,$.jsx)(xm,{children:(0,$.jsx)(Sm,{children:d(`details`)})}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(nm,{label:d(`type`),value:ca(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(nm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(nm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(nm,{label:d(`permissions`),value:(0,$.jsx)(Xm,{children:e.unixMode})})]}),(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(jm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Mm,{children:[(0,$.jsx)(cc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Nm,{$color:n,$ink:kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(An,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(Am,{children:[(0,$.jsx)(cc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Pm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(Fm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(Gr,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:d(`rating`)}),(0,$.jsx)(Im,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Lm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Fn,{size:16})},e))})]}),(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:d(`comment`)}),(0,$.jsx)(Rm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Zp({hashes:e,hashing:t}){let n=j(),[r,i]=(0,J.useState)(``);if(t||!e)return(0,$.jsxs)(Zm,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(lh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(ym,{children:a.map(e=>(0,$.jsx)(nm,{label:e.name,value:(0,$.jsxs)(Qm,{children:[(0,$.jsx)($m,{children:e.value}),(0,$.jsx)(eh,{onClick:()=>void Yt(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(Dn,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(th,{children:[(0,$.jsx)(nh,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(rh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(ih,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Qp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=j(),c=(0,J.useMemo)(()=>qp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>qp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=qp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(bm,{children:[(0,$.jsx)(xm,{children:(0,$.jsx)(Sm,{children:s(`permissions`)})}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(nm,{label:s(`permissions`),value:(0,$.jsx)(Xm,{children:c})}),e.owner&&(0,$.jsx)(nm,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(nm,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(Om,{children:[(0,$.jsx)(km,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(zm,{children:[(0,$.jsx)(Bm,{children:s(e)}),(0,$.jsx)(Vm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(Om,{children:[(0,$.jsxs)(Hm,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Um,{children:[(0,$.jsx)(Gm,{}),(0,$.jsx)(Gm,{children:s(`read`)}),(0,$.jsx)(Gm,{children:s(`write`)}),(0,$.jsx)(Gm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Wm,{children:[(0,$.jsx)(Gm,{children:s(e)}),qp.filter(t=>t.group===e).map(e=>(0,$.jsx)(Gm,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(Om,{children:(0,$.jsx)(rm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function $p({value:e}){let t=(0,J.useSyncExternalStore)(pa,ma),n=ne(e),r=te(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(wm,{children:[` · `,r]})]})}function em(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function tm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function nm({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Km,{children:e}),(0,$.jsx)(qm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function rm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Ym,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function im({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ae(n),i=qe(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(oa,{name:t.slice(5),size:30}):r?(0,$.jsx)(lm,{alt:``,src:r}):i?(0,$.jsx)(lm,{alt:``,src:i}):e.directory?(0,$.jsx)(G,{size:30}):(0,$.jsx)(rr,{size:30})}function am(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function om(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var sm=k(ti)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,cm=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,lm=k.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,um=k.button`    display: grid;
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
`,dm=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,fm=k.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pm=k(Ja)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,mm=k.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hm=k.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,gm=k.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,_m=k.button`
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
`,vm=k.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,ym=k.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,bm=k.div`
    display: flex;
    flex-direction: column;
`,xm=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Sm=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Cm=k.button`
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
`,wm=k.span`
    color: var(--text-muted);
`,Tm=k.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Em=k.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Dm=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Om=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,km=k.div`
    color: var(--text-muted);
    font-size: 11px;
`,Am=k.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,jm=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Mm=k.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Nm=k.button`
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
`,Pm=k(Ja)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Fm=k(oi)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Im=k.div`
    display: flex;
    gap: 2px;
`,Lm=k.button`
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
`,Rm=k.textarea`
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
`,zm=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Bm=k.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Vm=k.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Hm=k.button`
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
`,Um=k.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Wm=k.div`
    display: contents;
`,Gm=k.div`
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
`,Km=k.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,qm=k.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Jm=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Ym=k.label`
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
`,Xm=k.span`
    font-family: var(--font-mono);
`,Zm=k.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Qm=k.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,$m=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,eh=k.button`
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
`,th=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,nh=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,rh=k(Ja)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ih=k.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,ah=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,oh=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,sh=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ch=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,lh=k.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,uh=k(ai)`
    align-items: center;
    padding: 10px 14px;
`,dh=k.div`
    flex: 1;
`,fh=k.button`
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
`,ph=k($r)`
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
`,mh=`yafm.conflicts.last`;function hh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function gh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=j(),c=(r?hh($t(mh)):null)??hh(n),[l,u]=(0,J.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,J.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Za({onCancel:()=>i(null),initialFocus:d}),(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(vh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(yh,{children:[(0,$.jsx)(bh,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(xh,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Dh,{children:[(0,$.jsx)(Oh,{children:s(`apply_to_all`)}),(0,$.jsx)(Lh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Lh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(Lh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(Sh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(Ch,{children:[(0,$.jsxs)(wh,{children:[(0,$.jsxs)(Th,{title:e.source,children:[(0,$.jsx)(_h,{directory:e.directory,path:e.source}),(0,$.jsx)(kh,{children:e.name})]}),(0,$.jsx)(Eh,{children:`→`}),(0,$.jsxs)(Th,{title:e.destination,children:[(0,$.jsx)(_h,{directory:e.directory,path:e.destination}),(0,$.jsx)(kh,{children:e.name})]}),e.samePath?(0,$.jsx)(jh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(Ah,{$older:!1,$newer:!1}):(0,$.jsx)(Ah,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Mh,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Nh,{children:s(`source`)}),(0,$.jsx)(Nh,{children:s(`destination`)}),(0,$.jsxs)(Ph,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(Fh,{$new:a,children:ne(e.sourceModified)}),(0,$.jsx)(Fh,{$new:i,children:e.targetModified>0?ne(e.targetModified):`—`}),(0,$.jsxs)(Ph,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(Fh,{$new:o,children:ne(e.sourceCreated)}),(0,$.jsx)(Fh,{$new:c,children:e.targetCreated>0?ne(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ph,{children:s(`size`)}),(0,$.jsx)(Fh,{$new:e.sourceSize>e.targetSize,children:m(e.sourceSize)}),(0,$.jsx)(Fh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?m(e.targetSize):`—`})]})]}),(0,$.jsxs)(Ih,{children:[(0,$.jsx)(Lh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Lh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(Lh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Rh,{children:[(0,$.jsx)(zh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Bh,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(jh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Vh,{children:[(0,$.jsx)(Hh,{}),(0,$.jsx)(Uh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Wh,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Qt(mh,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function _h({path:e,directory:t}){let n=qe(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(G,{size:22}):(0,$.jsx)(rr,{size:22})}var vh=k(ti)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,yh=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,bh=k.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,xh=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Sh=k.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ch=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,wh=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Th=k.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Eh=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Dh=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Oh=k.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,kh=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=k.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,jh=k.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Mh=k.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Nh=k.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Ph=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fh=k.span`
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
`,Ih=k.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Lh=k.button`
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
`,Rh=k.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,zh=k(Ja)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Bh=k(oi)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Vh=k(ai)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Hh=k.div`
    flex: 1;
`,Uh=k($r)`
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
`,Wh=k(Uh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Gh(){let e=j(),[t,n]=(0,J.useState)(null);(0,J.useEffect)(()=>_i(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&A.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(wo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Kh(){let e=j(),[t,n]=(0,J.useState)(null),[r,i]=(0,J.useState)(``),a=(0,J.useRef)(null),o=(0,J.useRef)(null);(0,J.useEffect)(()=>(Ge((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ge(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Za({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(qh,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(ei,{children:e(`archive_password`)}),(0,$.jsx)(Jh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Yh,{title:t.archive,children:t.archive}),(0,$.jsx)(Xh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(Zh,{children:[(0,$.jsx)($r,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(Qr,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var qh=k(ti)`
    width: min(430px, 100%);
`,Jh=k.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Yh=k.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xh=k(qa)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Zh=k(ai)`
    margin-top: 16px;
`;function Qh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=j(),v=(0,J.useRef)(null),y=c??_(`search_this_folder`);(0,J.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)($h,{children:[(0,$.jsx)(Yr,{}),(0,$.jsx)(eg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(tg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(ng,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(An,{size:12})}),(0,$.jsx)(ng,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(Kr,{size:12})}),(0,$.jsx)(ng,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(Kr,{size:12})})]}),(0,$.jsx)(rg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(rg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(ig,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(zn,{size:12}):(0,$.jsx)(ir,{size:12})}),(0,$.jsx)(ng,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(wr,{size:12})})]})}var $h=k.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Ir}
    color: var(--text-muted);
    ${gr}
`,eg=k.input`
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
`,tg=k.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,ng=k.button`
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
`,rg=k.button`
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
`,ig=k(rg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function ag({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=j(),s=ea(),[c,l]=(0,J.useState)(!1),[d,f]=(0,J.useState)(``),[p,m]=(0,J.useState)([]),[h,g]=(0,J.useState)(0),[_,v]=(0,J.useState)(null),[y,b]=(0,J.useState)(null),x=Lf(),S=(0,J.useRef)(null),C=(0,J.useRef)(null),w=(0,J.useRef)(0),T=u(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,J.useEffect)(()=>{c||f(e.replace(/\\/g,`/`))},[e,c]),(0,J.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,J.useEffect)(()=>{c&&S.current?.select()},[c]),(0,J.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let D=()=>{f(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=d.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,J.useEffect)(()=>{if(!c){m([]);return}let e=lg(d);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{Pe(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[d,c]);let ee=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,J.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(hg,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(yg,{children:[(0,$.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?ee(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(p.length>0?m([]):l(!1))},ref:S,spellCheck:!1,value:d}),(0,$.jsx)(Xa,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(wr,{size:12})}),(0,$.jsx)(Xa,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(An,{size:14})})]}),p.length>0&&_&&(0,Ua.createPortal)((0,$.jsx)(gg,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,$.jsxs)(_g,{$active:t===h,onClick:t=>ee(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(vg,{children:e.name})]},e.path))}),document.body)]});let te=t?[{label:t,path:e,icon:n}]:og(e,E)??cg(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ug,{onClick:D,title:o(`click_to_type_a_path`),children:te.map((t,n)=>(0,$.jsxs)(dg,{$last:n===te.length-1,children:[n>0&&(0,$.jsx)(pg,{children:(0,$.jsx)(Kr,{size:9})}),(0,$.jsxs)(mg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(fg,{children:(0,$.jsx)(Vs,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(fg,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(fn,{items:[{label:o(`open`),icon:(0,$.jsx)(br,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(Gr,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Yt(y.path)},...Vf(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(kn,{size:14}),onSelect:()=>void pt(y.path)},{label:o(`properties`),icon:(0,$.jsx)(Fr,{size:14}),onSelect:()=>void ft([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function og(e,t){let n=u(e);if(!n)return null;let r=i(n.deviceId,n.shareId),a=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(er,{size:13})},{label:t?.share??n.shareId,path:r}],o=r;for(let e of n.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function sg(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function cg(e,t){let n=sg(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>b(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function lg(e){if(Vf(e)||c(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ug=k.div`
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
`,dg=k.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,fg=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,pg=k.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,mg=k.button`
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
`,hg=k.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,gg=k.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Ir}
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
`,_g=k.button`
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
`,vg=k.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=k(Ya)`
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
`;function bg({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,J.useState)([]),v=j(),[y,x]=(0,J.useState)(null),S=ea();(0,J.useEffect)(()=>{we().then(e=>{x(e),_(Is(e,o).filter(e=>e.pinned))},()=>{x(null),_([])})},[c,o]),(0,J.useEffect)(()=>{if(!A.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return A.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>A.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,o]);let w=a===`files`;return(0,$.jsxs)(Og,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(kg,{children:[!u.includes(`home`)&&(0,$.jsxs)(Pg,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,Ki(e)),title:v(`overview`),type:`button`,children:[(0,$.jsx)(hr,{}),(0,$.jsx)(Ig,{children:v(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(Pg,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,Ki(e)),title:v(`recycle_bin`),type:`button`,children:[(0,$.jsx)(Gn,{}),(0,$.jsx)(Ig,{children:v(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(Pg,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,Ki(e)),title:v(`gallery`),type:`button`,children:[(0,$.jsx)(Vr,{}),(0,$.jsx)(Ig,{children:v(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(Pg,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,Ki(e)),title:v(`history`),type:`button`,children:[(0,$.jsx)(tr,{}),(0,$.jsx)(Ig,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(jg,{children:[(0,$.jsxs)(Pg,{as:`div`,$active:!1,children:[(0,$.jsx)(Fg,{children:(0,$.jsx)(Bs,{panel:a,size:16})}),(0,$.jsx)(Ig,{children:v(a.title)})]}),(0,$.jsx)(Mg,{children:(0,$.jsxs)(Ng,{"data-scrollbar":`none`,children:[a.kind===`quick`&&zs(a,e,y).map(e=>(0,$.jsxs)(Pg,{$active:w&&b(i,e.path),"data-sidebar-active":w&&b(i,e.path)?`true`:void 0,onClick:t=>p(e.path,Ki(t)),title:e.path,type:`button`,children:[(0,$.jsx)(Vs,{place:e}),(0,$.jsx)(Ig,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ta(S,e.path);return(0,$.jsxs)(Pg,{$active:w&&b(i,e.path),onClick:t=>e.isDirectory?p(e.path,Ki(t)):void R(e.path),title:e.path,type:`button`,children:[t&&S.useIcons?(0,$.jsx)(Vs,{place:t}):(0,$.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ig,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(Cg,{historyVersion:l,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(Pg,{$active:w&&b(i,e.name),onClick:t=>p(e.name,Ki(t)),title:e.name,type:`button`,children:[(0,$.jsx)(Qn,{}),(0,$.jsxs)(Ig,{children:[C(e),(0,$.jsxs)(Lg,{children:[m(e.freeSpace),` free`]}),(0,$.jsx)(Rg,{duration:130,ratio:t,tone:s(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(Tg,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,$.jsx)(wg,{onNavigate:p}),a.kind===`folder`&&(0,$.jsx)(Eg,{onNavigate:p,path:a.path||o})]})})]},a.id)),!u.includes(`settings`)&&(0,$.jsx)(Ag,{children:(0,$.jsxs)(Pg,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,Ki(e)),title:v(`settings`),type:`button`,children:[(0,$.jsx)(Fr,{}),(0,$.jsx)(Ig,{children:v(`settings`)})]})})]})}var xg=10,Sg=40;function Cg({historyVersion:e=0,onNavigate:t}){let n=j(),[r,i]=(0,J.useState)(null),a=ea();return(0,J.useEffect)(()=>{$e().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ta(a,e.path);return(0,$.jsxs)(Pg,{$active:!1,onClick:n=>t(e.path,Ki(n)),title:x(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(Vs,{place:r}):(0,$.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ig,{children:r?.name||e.name})]},e.path)})}function wg({onNavigate:e}){let t=j(),[n,r]=(0,J.useState)(null);(0,J.useEffect)(()=>{yl().then(r,()=>r([]))},[]),(0,J.useEffect)(()=>A.on(e=>{e.type===`share.peers`&&yl().then(r,()=>void 0)}),[]);let a=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,$.jsx)(Pg,{as:`div`,$active:!1,children:(0,$.jsx)(Ig,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:a.map(({peer:t,share:n})=>(0,$.jsxs)(Pg,{$active:!1,onClick:r=>e(i(t.id,n.id),Ki(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(er,{size:16}),(0,$.jsxs)(Ig,{children:[n.name,(0,$.jsx)(Lg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Tg({favorites:e,onNavigate:t}){let n=j(),r=ea();return e.length===0?(0,$.jsx)(Pg,{as:`div`,$active:!1,children:(0,$.jsx)(Ig,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ta(r,e.path);return(0,$.jsxs)(Pg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Ki(n)):void R(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(Vs,{place:n}):(0,$.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ig,{children:n?.name||e.name})]},e.path)})})}function Eg({path:e,onNavigate:t}){let[n,r]=(0,J.useState)(null);(0,J.useEffect)(()=>{e&&(r(null),Pe(e,!1).then(r,()=>r(null)))},[e]),(0,J.useEffect)(()=>{if(e&&A.available)return _i(`fs.changed`,t=>{typeof t?.path==`string`&&b(t.path,e)&&Pe(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,xg),o=i.filter(e=>!e.isDirectory).slice(0,Sg);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(Dg,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(Dg,{entry:e,onNavigate:t},e.fullPath))]})}function Dg({entry:e,onNavigate:t}){let n=ea(),r=ta(n,e.fullPath);return(0,$.jsxs)(Pg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Ki(n)):void R(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(Vs,{place:r}):(0,$.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Ig,{children:r?.name||e.name})]})}var Og=k.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Lg},
    &:not(:hover):not(:focus-within) ${()=>Rg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,kg=k.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Ag=k(kg)`
    margin-top: auto;
`,jg=k.div`
    display: flex;
    flex-direction: column;
`,Mg=k.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Og}:hover ${jg}:hover > &,
    ${Og}:focus-within ${jg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Ng=k.div`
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
`,Pg=k.button`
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
`,Fg=k.span`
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
`,Ig=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lg=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Rg=k(Jt)`
    margin-top: 1px;
`;function zg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=j(),o=qf(),s=(0,J.useRef)(null),c=r;return Wt(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Bg,{ref:s,children:[(0,$.jsx)(pd,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Pn,{size:15})}),n&&(0,$.jsxs)(md,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(hd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(Pn,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(_d,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),e.length===0?(0,$.jsx)(Gg,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(vd,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Uf(n);return(0,$.jsxs)(Vg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Gf,{location:n}),(0,$.jsxs)(Hg,{children:[(0,$.jsx)(Ug,{children:o(n)}),(0,$.jsx)(Wg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Bg=k.div`
    position: relative;
    display: flex;
`,Vg=k.button`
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
`,Hg=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ug=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wg=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gg=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Kg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=j(),l=(0,J.useRef)(null),u=s;return Wt(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(Jg,{ref:l,children:[(0,$.jsx)(pd,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(Jn,{size:15})}),o&&(0,$.jsxs)(md,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(hd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(Jn,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(_d,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsxs)(vd,{children:[(0,$.jsx)(Yg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Xg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Zg,{children:(0,$.jsx)(qg,{tab:e})}),(0,$.jsxs)(Qg,{children:[(0,$.jsxs)($g,{children:[e.pinned&&(0,$.jsx)(e_,{children:(0,$.jsx)(xr,{size:9})}),e.title]}),(0,$.jsxs)(n_,{children:[n&&(0,$.jsxs)(r_,{children:[(0,$.jsx)(i_,{$color:n.color}),n.name]}),(0,$.jsx)(t_,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Yg,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(o_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Xg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Zg,{children:(0,$.jsx)(a_,{$color:e.color})}),(0,$.jsxs)(Qg,{children:[(0,$.jsx)($g,{children:e.name}),(0,$.jsx)(t_,{children:x(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(s_,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(tr,{size:14}),c(`history`)]})]})]})}function qg({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(En,{size:13});case`settings`:return(0,$.jsx)(Fr,{size:13});case`recycle`:return(0,$.jsx)(Gn,{size:13});case`gallery`:return(0,$.jsx)(Vr,{size:13});case`history`:return(0,$.jsx)(tr,{size:13});default:return e.archive?(0,$.jsx)(kr,{size:13}):(0,$.jsx)(G,{size:13})}}var Jg=k.div`
    position: relative;
    display: flex;
`,Yg=k.span`
    padding: 9px 12px 5px;
    ${Bt}
    font-size: 9px;
`,Xg=k.button`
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
`,Zg=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Qg=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,$g=k.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,e_=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,t_=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,n_=k.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,r_=k.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,i_=k.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,a_=k.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,o_=k.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,s_=k.button`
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
`,c_=k.span`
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
`;function l_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=j(),s=(0,J.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Wt(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(d_,{ref:s,children:[(0,$.jsxs)(f_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?x(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(Nn,{size:13}),l>0&&(0,$.jsx)(c_,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(md,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(p_,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(Nn,{size:12}),o(`status_center`)]}),(0,$.jsxs)(m_,{children:[(0,$.jsx)(h_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(_d,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]})]}),e.length===0?(0,$.jsx)(g_,{children:o(`no_operations_yet`)}):(0,$.jsx)(vd,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(u_,{onCancel:n,task:e},e.id))})]})]})}function u_({task:e,onCancel:t}){let n=j(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(__,{children:[(0,$.jsxs)(v_,{children:[(0,$.jsx)(y_,{$state:e.state,children:e.state===`done`?(0,$.jsx)(An,{size:10}):e.state===`failed`?(0,$.jsx)(wr,{size:10}):(0,$.jsx)(Kt,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(b_,{title:e.label,children:e.label}),s&&(0,$.jsx)(x_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(x_,{children:[m(e.bytesDone),` / `,m(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(x_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(S_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(wr,{size:9})})]}),o&&(0,$.jsx)(C_,{children:(0,$.jsx)(w_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(T_,{children:e.error})]})}var d_=k.div`
    position: relative;
    display: flex;
`,f_=k(pd)`
    position: relative;
`,p_=k(hd)`
    gap: 10px;
`,m_=k.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,h_=k.button`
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
`,g_=k.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,__=k.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${jr}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,v_=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,y_=k.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,b_=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x_=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,S_=k.button`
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
`,C_=k.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,w_=k.div`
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
`,T_=k.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function E_(){if(!A.available)return[];try{return(await Se.readBlock(`/history`)).rows.map(e=>{let t=O_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await A.request(`fs.history.list`)).entries}}async function D_(e){return A.available?(await A.request(`fs.history.undoTo`,{id:e})).ok:!1}function O_(e){return typeof e==`string`?e:``}function k_({open:e,onOpenChange:t,shortcut:n=``}){let r=j(),[i,a]=(0,J.useState)([]),[o,s]=(0,J.useState)(!1),c=(0,J.useRef)(null),l=t,u=()=>void E_().then(a,()=>a([]));(0,J.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),Wt(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await D_(e),u()}finally{s(!1)}};return(0,$.jsxs)(M_,{ref:c,children:[(0,$.jsx)(pd,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(tr,{size:14})}),e&&(0,$.jsxs)(md,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(hd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(tr,{size:12}),r(`history`)]}),(0,$.jsx)(_d,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),i.length===0?(0,$.jsx)(B_,{children:r(`no_operations_yet`)}):(0,$.jsx)(vd,{children:i.map(e=>(0,$.jsxs)(N_,{children:[(0,$.jsxs)(P_,{children:[(0,$.jsxs)(F_,{children:[(0,$.jsx)(j_,{label:e.label}),A_(r,e.label)]}),(0,$.jsx)(I_,{children:O(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(L_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(R_,{children:(0,$.jsx)(z_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function A_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function j_({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(Gn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(Dn,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(Ar,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(kr,{size:13}):e.startsWith(`new`)?(0,$.jsx)(Gr,{size:13}):(0,$.jsx)(br,{size:13})}var M_=k.div`
    position: relative;
    display: flex;
`,N_=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,P_=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,F_=k.span`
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
`,I_=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,L_=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,R_=k.div`
    display: flex;
    justify-content: flex-end;
`,z_=k(oi)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,B_=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,V_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(V_||{}),H_=[0,1],U_=[1,0],W_=[2,3],G_=[3,2],K_={L:H_,M:U_,Q:W_,H:G_},q_=/^\d*$/,J_=/^[A-Z0-9 $%*+./:-]*$/,Y_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,X_=1,Z_=40,Q_=3,$_=3,ev=40,tv=10,nv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],rv=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],iv=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<X_||e>Z_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,V_.Timing),this.setFunctionModule(e,6,e%2==0,V_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,ov(r,e));this.setFunctionModule(8,7,ov(r,6)),this.setFunctionModule(8,8,ov(r,7)),this.setFunctionModule(7,8,ov(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,ov(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,ov(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,ov(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=ov(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,V_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,V_.Alignment)}setFunctionModule(e,t,n,r=V_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==xv(t,n))throw RangeError(`Invalid argument`);let r=rv[n[0]][t],i=nv[n[0]][t],a=Math.floor(bv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Sv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Cv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(bv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=ov(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Q_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ev),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ev}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Q_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ev),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ev}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=$_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*tv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function av(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function ov(e,t){return!!(e>>>t&1)}var sv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},cv=[1,10,12,14],lv=[2,9,11,13],uv=[4,8,16,16];function dv(e,t){return e[Math.floor((t+7)/17)+1]}function fv(e){let t=[];for(let n of e)av(n,8,t);return new sv(uv,e.length,t)}function pv(e){if(!gv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);av(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new sv(cv,e.length,t)}function mv(e){if(!_v(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Y_.indexOf(e.charAt(n))*45;r+=Y_.indexOf(e.charAt(n+1)),av(r,11,t)}return n<e.length&&av(Y_.indexOf(e.charAt(n)),6,t),new sv(lv,e.length,t)}function hv(e){return e===``?[]:gv(e)?[pv(e)]:_v(e)?[mv(e)]:[fv(yv(e))]}function gv(e){return q_.test(e)}function _v(e){return J_.test(e)}function vv(e,t){let n=0;for(let r of e){let e=dv(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function yv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function bv(e){if(e<X_||e>Z_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function xv(e,t){return Math.floor(bv(e)/8)-nv[t[0]][e]*rv[t[0]][e]}function Sv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=wv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=wv(n,2)}return t}function Cv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=wv(t,e))}return n}function wv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Tv(e,t,n=1,r=40,i=-1,a=!0){if(!(X_<=n&&n<=r&&r<=Z_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=xv(o,t)*8,i=vv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[U_,W_,G_])a&&s<=xv(o,e)*8&&(t=e);let c=[];for(let t of e){av(t.mode[0],4,c),av(t.numChars,dv(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=xv(o,t)*8;av(0,Math.min(4,l-c.length),c),av(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)av(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new iv(o,t,u,i)}function Ev(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?hv(e):Array.isArray(e)?[fv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Tv(c,K_[n],i,a,o,r),u=Dv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Dv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=V_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Ov(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function kv(e,t={}){let n=Ev(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Ov(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Ov(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Av({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=j(),[a,o]=(0,J.useState)(null),[s,c]=(0,J.useState)(!1),l=(0,J.useRef)(null),u=n;(0,J.useEffect)(()=>{if(!t)return;let e=()=>void hl().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),Wt(l,()=>u(!1),{enabled:t}),(0,J.useEffect)(()=>{let e=()=>void hl().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>b(t.path,e))??!1;return(0,$.jsxs)(jv,{ref:l,children:[(0,$.jsxs)(Mv,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(er,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(c_,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(md,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(hd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(jn,{size:12}),i(`share`)]}),(0,$.jsx)(_d,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsxs)(vd,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(Nv,{children:[(0,$.jsx)(Nr,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(Rv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(zv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(Bv,{children:[(0,$.jsxs)(Vv,{children:[(0,$.jsx)(Hv,{title:e.path,children:e.name}),(0,$.jsx)(Wv,{disabled:s,onClick:()=>void d(()=>_l(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsx)(Uv,{title:e.path,children:e.path}),(0,$.jsxs)(Gv,{children:[(0,$.jsxs)(Kv,{$active:e.mode===`client`,onClick:()=>void d(()=>vl(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(Nr,{size:11}),i(`app`)]}),(0,$.jsxs)(Kv,{$active:e.mode===`web`,onClick:()=>void d(()=>vl(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(or,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(qv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>gl(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(Gr,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(Jv,{children:[(0,$.jsxs)(Yv,{children:[(0,$.jsx)(or,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(Fv,{children:[(0,$.jsx)(Iv,{children:a.urls.map(e=>(0,$.jsx)(Xv,{onClick:()=>void P(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(Pv,{value:a.preferredUrl})]}),(0,$.jsx)(Rv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var jv=k.div`
    position: relative;
    display: flex;
`,Mv=k(pd)`
    position: relative;
`,Nv=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Br}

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
`;function Pv({value:e}){let t=j(),n=(0,J.useMemo)(()=>kv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(Lv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Fv=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Iv=k.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Lv=k.div`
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
`,Rv=k.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,zv=k.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Bv=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Br}
`,Vv=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Hv=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uv=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wv=k.button`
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
`,Gv=k.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Kv=k.button`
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
`,qv=k.button`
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
`,Jv=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Yv=k.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Xv=k.button`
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
`;function Zv(){let e=j();return(0,$.jsx)(Ft,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Qv=[13,10,12],$v=6;function ey({mode:e,active:t}){return(0,$.jsx)(ty,{$on:t,children:e===`list`?(0,$.jsx)(ny,{children:Qv.map((e,t)=>(0,$.jsxs)(ry,{children:[(0,$.jsx)(iy,{style:{width:e}}),(0,$.jsx)(ay,{})]},t))}):(0,$.jsx)(oy,{children:Array.from({length:$v},(e,t)=>(0,$.jsx)(sy,{},t))})})}var ty=k.span`
    display: grid;
    grid-template: 1fr / 1fr;
    width: 34px;
    height: 24px;
    flex-shrink: 0;
    padding: 4px;
    overflow: hidden;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;
`,ny=k.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,ry=k.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,iy=k.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,ay=k.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,oy=k.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,sy=k.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,cy=[...zl,{id:`linkTarget`,label:`link_target_after_the_name`}];function ly({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=j(),[v,y]=(0,J.useState)(!1),b=m??v,x=h??y,S=(0,J.useRef)(null);Wt(S,()=>x(!1),{enabled:b,escape:!0}),(0,J.useEffect)(()=>{p&&x(!1)},[p]);let C=r??cy,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=B(),D=f?.iconSize??E.iconSize,O=f?.gridSize??E.gridSize,ee=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,$.jsxs)(uy,{ref:S,children:[(0,$.jsx)(pd,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,$.jsx)(ar,{size:14}):(0,$.jsx)(Cr,{size:14})}),b&&(0,$.jsxs)(md,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,$.jsxs)(hd,{children:[(0,$.jsxs)(gd,{children:[(0,$.jsx)(_r,{size:12}),_(`view`)]}),(0,$.jsx)(_d,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,$.jsx)(wr,{size:10})})]}),(0,$.jsxs)(vd,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,$.jsxs)($.Fragment,{children:[u&&(0,$.jsxs)(fy,{children:[(0,$.jsxs)(py,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,$.jsx)(ey,{active:e.mode===`list`,mode:`list`}),_(`list`)]}),(0,$.jsxs)(py,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,$.jsx)(ey,{active:e.mode===`grid`,mode:`grid`}),_(`grid`)]})]}),(0,$.jsxs)(dy,{children:[l&&(0,$.jsxs)(vy,{children:[(0,$.jsxs)(by,{children:[(0,$.jsx)(Cr,{size:11}),_(`list_icon_size`),(0,$.jsxs)(xy,{children:[e.iconSize,`px`]})]}),(0,$.jsxs)(yy,{children:[(0,$.jsx)(Ga,{$fill:Wa(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,$.jsx)(_y,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,$.jsx)(pr,{size:11})})]})]}),(0,$.jsxs)(vy,{children:[(0,$.jsxs)(by,{children:[(0,$.jsx)(ar,{size:11}),_(`grid_size`),(0,$.jsxs)(xy,{children:[e.gridSize,`px`]})]}),(0,$.jsxs)(yy,{children:[(0,$.jsx)(Ga,{$fill:Wa(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,$.jsx)(_y,{"aria-label":_(`reset`),disabled:e.gridSize===O,onClick:()=>t({gridSize:O}),title:_(`reset`),type:`button`,children:(0,$.jsx)(pr,{size:11})})]})]})]})]}),d&&(0,$.jsxs)(dy,{children:[(0,$.jsxs)(my,{children:[(0,$.jsxs)(hy,{children:[(0,$.jsx)(qr,{size:11}),_(`columns`)]}),s&&(0,$.jsx)(Zv,{}),c&&(0,$.jsx)(gy,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,$.jsx)(Sy,{children:C.map(e=>(0,$.jsxs)(Cy,{children:[(0,$.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>ee(e.id),type:`checkbox`}),(0,$.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,$.jsxs)(dy,{children:[(0,$.jsxs)(my,{children:[(0,$.jsxs)(hy,{children:[(0,$.jsx)(ir,{size:11}),_(`preview_panel`)]}),s&&(0,$.jsx)(Zv,{})]}),(0,$.jsxs)(Cy,{children:[(0,$.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,$.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var uy=k.div`
    position: relative;
    display: flex;
    height: 100%;
`,dy=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Br}
`,fy=k.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,py=k.button`
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    padding: 6px;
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
`,my=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,hy=k.span`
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
`,gy=k.button`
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
`,_y=k(gy)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,vy=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,yy=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,by=k.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,xy=k.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,Sy=k.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,Cy=k.label`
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
`,wy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Ty=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Ey=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Dy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),Oy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),ky=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Ay({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:ee,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:k,onTabSelect:re,onReorderGroup:ie,onReorderToEnd:A,onReorderGroupToEnd:ae,savedGroups:M=[],onRestoreSavedGroup:se,onOpenHistory:N}){let ce=j(),le=oe(),ue=me(),[de,fe]=(0,J.useState)({left:!1,right:!1}),[P,pe]=(0,J.useState)(null),[F,he]=(0,J.useState)(null),[ge,_e]=(0,J.useState)(null),[ve,I]=(0,J.useState)(null),[L,ye]=(0,J.useState)(`before`),[be,xe]=(0,J.useState)(null),[Se,Ce]=(0,J.useState)(null),R=(0,J.useRef)(null),z=(0,J.useRef)(null),we=(0,J.useRef)(null),Te=e.find(e=>e.id===t)?.kind,Ee=Te===`files`||Te===`recycle`||Te===`gallery`,De=(0,J.useCallback)(()=>{let e=z.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,J.useEffect)(()=>{De();let e=z.current;if(!e)return;let t=new ResizeObserver(De);return t.observe(e),()=>t.disconnect()},[De,e.length]),(0,J.useEffect)(()=>()=>{R.current&&window.clearTimeout(R.current.timer)},[]),(0,J.useEffect)(()=>{we.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Oe=e=>z.current?.scrollBy({left:e,behavior:`smooth`}),ke=()=>{R.current&&window.clearTimeout(R.current.timer),R.current=null,I(null)},B=(0,J.useRef)(void 0),Ae=()=>{window.clearTimeout(B.current),B.current=void 0,_e(null)},je=()=>{be||(window.clearTimeout(B.current),B.current=window.setTimeout(()=>_e(null),160))},Me=()=>{window.clearTimeout(B.current),B.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,J.useEffect)(()=>()=>window.clearTimeout(B.current),[]),(0,J.useEffect)(()=>{ge&&!O.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[O,ge]);let V=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,Pe=[],Fe=new Map;for(let n of e){let e=V(n);if(!e){Pe.push({kind:`tab`,tab:n});continue}let r=Fe.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Fe.set(e.id,r),Pe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Ie=e=>(0,$.jsxs)(qy,{$active:e.id===t,$dragging:P===e.id,$dropTarget:ve===e.id,$dropAfter:L===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Wc(t.dataTransfer)||!jy(e)||(t.preventDefault(),R.current?.id===e.id))return;ke(),I(e.id);let n=window.setTimeout(()=>{i(e.id),R.current=null},500);R.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(R.current?.id===e.id||ve===e.id)&&ke()},onDragEnd:()=>{pe(null),ke()},onDragOver:t=>{if(F||P){if(e.id!==P&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ve!==e.id||L!==r)&&(I(e.id),ye(r))}t.preventDefault()}else Wc(t.dataTransfer)&&jy(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>pe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)ie?.(F,e.id,r),he(null);else if(P)s(P,e.id,r,e.groupId??null);else if(jy(e)&&Wc(t.dataTransfer)){let{paths:n,move:r}=Gc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}pe(null),ke()},onClick:t=>{re?re(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?we:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(My,{tab:e}),!e.pinned&&(0,$.jsx)(Jy,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Yy,{children:`|`}),(0,$.jsx)(Ny,{place:e.partner.place}),(0,$.jsx)(Jy,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(Xy,{"data-shortcut":Yi(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:ce(`close_tab`),children:(0,$.jsx)(Ey,{})})]},e.id),Le={onDragOver:e=>{(P||F)&&e.preventDefault()},onDrop:e=>{(P||F)&&(e.preventDefault(),F?(ae?.(F),he(null)):P&&(A?.(P),pe(null),ke()))}};return(0,$.jsxs)(Py,{children:[(0,$.jsx)(Fy,{children:(0,$.jsx)(Nr,{size:19})}),(0,$.jsxs)(Iy,{children:[de.left&&(0,$.jsx)(Ky,{onClick:()=>Oe(-180),title:ce(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(wy,{})}),(0,$.jsx)(Ly,{"data-scrollbar":`none`,onScroll:De,onWheel:e=>{let t=z.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:z,children:Pe.map(t=>t.kind===`group`?(0,$.jsxs)(Ry,{$color:t.group.color,children:[(0,$.jsxs)(zy,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),k?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(F&&F!==t.group.id||P)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&ie?.(F,o.id,a),he(null)}else P&&!r.some(e=>e.id===P)&&(n.preventDefault(),o&&s(P,o.id,a,t.group.id),pe(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?ce(`expand_group`):ce(`collapse_group`),type:`button`,children:[(0,$.jsx)(By,{style:{background:t.group.color}}),(0,$.jsx)(Vy,{children:t.group.name}),(0,$.jsx)(Hy,{children:t.group.count}),(0,$.jsx)(Uy,{$collapsed:t.group.collapsed,children:(0,$.jsx)(Ty,{})})]}),t.tabs.map(Ie)]},`group-${t.group.id}`):Ie(t.tab))}),de.right&&(0,$.jsx)(Ky,{onClick:()=>Oe(180),title:ce(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(Ty,{})}),(0,$.jsx)(Qy,{"data-shortcut":Yi(E.newTab),onClick:o,title:ce(`new_tab`),type:`button`,children:(0,$.jsx)(Gr,{size:13})}),(0,$.jsx)(Zy,{...Le})]}),ge&&(()=>{let t=O.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ua.createPortal)((0,$.jsx)(Wy,{onPointerEnter:Me,onPointerLeave:je,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,$.jsxs)(Gy,{$drop:Se?.id===e.id?Se.after?`after`:`before`:null,$dragging:be===e.id,draggable:!0,onClick:()=>{Ae(),i(e.id)},onDragEnd:()=>{xe(null),Ce(null)},onDragOver:t=>{if(!be||be===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Se?.id!==e.id||Se.after!==r)&&Ce({id:e.id,after:r}),Me()},onDragStart:t=>{xe(e.id),t.dataTransfer.effectAllowed=`move`,Me()},onDrop:n=>{if(!be||be===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(be,e.id,n.clientY>r.top+r.height/2,t.id),xe(null),Ce(null),Me()},type:`button`,children:[(0,$.jsx)(My,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)($y,{...ue,...Le}),(0,$.jsxs)(eb,{children:[(0,$.jsx)(nb,{$active:b,"data-shortcut":Yi(E.splitView),disabled:!x,onClick:S,title:ce(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(qr,{size:15})}),(0,$.jsx)(nb,{$active:C,"data-shortcut":Yi(E.detailsPanel),disabled:!w,onClick:T,title:ce(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(_r,{size:15})}),(0,$.jsxs)(tb,{$active:v,"data-shortcut":Yi(E.fileTray),onClick:y,title:ce(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Or,{size:14}),_>0&&(0,$.jsx)(c_,{children:_>9?`9+`:_})]}),(0,$.jsx)(Kg,{tabs:e,groups:O,savedGroups:M,onSelect:e=>i(e),onRestoreGroup:e=>se?.(e),onOpenHistory:e=>N?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(zg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Yi(E.closedTabsPanel)}),(0,$.jsx)(k_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Yi(E.historyPanel)}),(0,$.jsx)(Av,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Yi(E.sharePanel)}),(0,$.jsx)(l_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Yi(E.statusCenter)}),(0,$.jsx)(ly,{...l,disabled:!Ee,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Yi(E.viewMenu)}),(0,$.jsx)(rb,{onClick:le.minimize,title:ce(`minimize`),type:`button`,children:(0,$.jsx)(Dy,{})}),(0,$.jsx)(rb,{onClick:le.toggleMaximize,title:le.maximized?ce(`restore`):ce(`maximize`),type:`button`,children:le.maximized?(0,$.jsx)(ky,{}):(0,$.jsx)(Oy,{})}),(0,$.jsx)(ib,{onClick:le.close,title:ce(`close`),type:`button`,children:(0,$.jsx)(Ey,{})})]})]})}function jy(e){return e.kind===`files`&&(!f(e.path)||p(e.path))}function My({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(En,{size:13});case`settings`:return(0,$.jsx)(Fr,{size:13});case`recycle`:return(0,$.jsx)(Gn,{size:13});default:return e.archive?(0,$.jsx)(kr,{size:13}):(0,$.jsx)(Ny,{place:e.place})}}function Ny({place:e}){return e?(0,$.jsx)(Vs,{place:e,size:13}):(0,$.jsx)(G,{size:13})}var Py=k.header`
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
`,Fy=k.span`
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
`,Iy=k.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Ly=k.div`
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
`,Ry=k.div`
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
`,zy=k.button`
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
`,By=k.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Vy=k.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hy=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Uy=k.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Wy=k.div`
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
    ${Rr}
`,Gy=k.button`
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
`,Ky=k.button`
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
`,qy=k.button`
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
`,Jy=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yy=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Xy=k.span`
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
`,Zy=k.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Qy=k.button`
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
`,$y=k.div`
    flex: 1;
    min-width: 28px;
`,eb=k.div`
    display: flex;
    flex-shrink: 0;
`,tb=k.button`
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
`,nb=k.button`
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
`,rb=k.button`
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
`,ib=k(rb)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function ab(){let[e,t]=(0,J.useState)(null),n=(0,J.useRef)(null),r=(0,J.useRef)(void 0);return(0,J.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ua.createPortal)((0,$.jsx)(ob,{tooltip:e}),document.body):null}function ob({tooltip:e}){let t=(0,J.useRef)(null),[n,r]=(0,J.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,J.useState)(()=>e.bottom+6);return(0,J.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(sb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(cb,{children:e.text}),e.shortcut&&(0,$.jsx)(lb,{children:e.shortcut})]})}var sb=k.div`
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
    ${jr}
`,cb=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,lb=k.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ub=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function db(e){return`"${e.replaceAll(`"`,``)}"`}function fb(e){let t=document.documentElement.style;for(let n of ub){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${db(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function pb(){return A.available?(await A.request(`app.fonts`)).fonts??[]:[]}var mb=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],hb=`yafm.recycle.columns`,gb=`yafm.recycle.preview`,_b=`yafm.recycle.mode`,vb=`yafm.recycle.gridSize`,yb=`yafm.recycle.iconSize`;function bb(){let e=$t(hb),t=mb.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function xb(e){Qt(hb,e)}function Sb(){return $t(gb)??!0}function Cb(e){Qt(gb,e)}function wb(){return $t(_b)===`grid`?`grid`:`list`}function Tb(e){Qt(_b,e)}function Eb(){return Ht(vb,148)}function Db(e){en(vb,e)}function Ob(){return Ht(yb,18)}function kb(e){en(yb,e)}function Ab({deviceName:e,code:t,onAccept:n,onReject:r}){let i=j(),a=(0,J.useRef)(null);return Za({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ua.createPortal)((0,$.jsx)(ri,{$zIndex:4500,children:(0,$.jsxs)(jb,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Mb,{children:[(0,$.jsx)(er,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Nb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Pb,{children:t}),(0,$.jsx)(Fb,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(Ib,{children:[(0,$.jsx)(ii,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(Lb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var jb=k(ti)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Mb=k(ei)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Nb=k.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Pb=k.div`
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
`,Fb=k.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ib=k(ai)`
    margin-top: 4px;
`,Lb=k(Qr)`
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
`,Rb=new Map;function zb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Bb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Vb(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=zb(e,t);if(r.length===0)return;let i=Rb.get(n);i||(i=new Map,Rb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Hb(e){Rb.delete(e)}function Ub(e,t){let n=Rb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Bb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Wb=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Gb(e){return e?e instanceof HTMLInputElement?!Wb.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Kb(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Gb(t))return t;return null}function qb(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Jb(e){e.focus(),document.execCommand(`delete`)}function Yb(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Xb(){let e=j(),[t,n]=(0,J.useState)(null);if((0,J.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Kb(e.target)??Kb(document.activeElement),r=t?qb(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(Wn,{size:14}),disabled:!t.cuttable,onSelect:()=>{Yt(t.text),r&&Jb(r)}},{label:e(`copy`),icon:(0,$.jsx)(Dn,{size:14}),disabled:!i,onSelect:()=>void Yt(t.text)},{label:e(`paste`),icon:(0,$.jsx)(yr,{size:14}),onSelect:()=>void Si().then(e=>{r&&e&&Yb(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Yt(t.text)}];return(0,$.jsx)(fn,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Zb=k.button`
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
`,Qb=k.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,$b=`modulepreload`,ex=function(e){return`/`+e},tx={},nx=function(e){return e.pathname.endsWith(`.css`)},rx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ix=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ex(t,n);let r=s(t),i=nx(r);return rx(tx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:$b,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ax=(0,J.lazy)(()=>ix(()=>import(`./OverviewView-uBHQa-za.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))),ox=(0,J.lazy)(()=>ix(()=>import(`./SettingsView-Cg9-YjhC.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([9,1,3,4,2,5,6,7,10]))),sx=(0,J.lazy)(()=>ix(()=>import(`./GalleryView-y7_qqRKL.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,6,7,2]))),cx=(0,J.lazy)(()=>ix(()=>import(`./RecycleView-fq7EN9tE.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,6,7,5]))),lx=(0,J.lazy)(()=>ix(()=>import(`./HistoryView-DKHATRLO.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,8,7]))),ux=0,dx=new Set;function fx(e){dx.add(e),A.send({type:`app.navigate.done`,payload:{path:e}})}var px=20,mx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],hx=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function gx(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var _x=4e3,vx=2e4,yx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function bx(e){return e.history[e.index]??Hf(`home`)}function xx(e){return Uf(bx(e))??`files`}function Sx(e){let t=bx(e);return Uf(t)?``:e.listing?.path||t}function Cx(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||xx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function wx(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Tx(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||B().iconSize,gridSize:e.view?.gridSize||t.gridSize||B().gridSize,sort:e.view?.sort??B().sort,sortDescending:e.view?.sortDescending??B().sortDescending,columns:t.columns??B().columns??[]}}function Ex(e=Hf(`home`)){return ux+=1,{id:`tab-${ux}`,listing:null,loading:!Uf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Dx(e){let t=g(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Ox(e){return f(e)?Ue(e):void 0}function kx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return x(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:m(n)})}function Ax(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function jx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Mx(){let i=j(),[o,s]=(0,J.useState)(()=>[Ex()]),[l,u]=(0,J.useState)(()=>o[0].id),[d,m]=(0,J.useState)(()=>new Set([o[0].id])),_=(0,J.useRef)(o[0].id),[C,T]=(0,J.useState)([]),[E,O]=(0,J.useState)([]),[ee,te]=(0,J.useState)(null),[ne,k]=(0,J.useState)(null),[re,ie]=(0,J.useState)(null),[ae,oe]=(0,J.useState)(()=>{let e=Ht(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[M,ce]=(0,J.useState)([]),[le,de]=(0,J.useState)([]),[P,me]=(0,J.useState)(null),[_e,ve]=(0,J.useState)(null),[Se,z]=(0,J.useState)(null),Te=pe(),Ee=ot(),[Ae,Me]=(0,J.useState)(null);(0,J.useEffect)(()=>(St(e=>Me(e)),()=>St(null)),[]),(0,J.useEffect)(()=>{if(!Ae)return;let e=null,t=!0;return ji(Ae.move?`move`:`copy`,i(`copy_conflicts`)).then(n=>{t?e=n:Mi(n)},()=>void 0),()=>{t=!1,Mi(e)}},[Ae]);let[Fe,Re]=(0,J.useState)(Ut),[Be,Ve]=(0,J.useState)(0),[Ge,qe]=(0,J.useState)(0),[Xe,$e]=(0,J.useState)(0),[tt,nt]=(0,J.useState)(Ut),[it,at]=(0,J.useState)(0),[st,ct]=(0,J.useState)(0),[ut,dt]=(0,J.useState)(0),[ft,pt]=(0,J.useState)(0),mt=(0,J.useRef)(ft);mt.current=ft;let[gt,_t]=(0,J.useState)([]),[vt,yt]=(0,J.useState)(10),[H,xt]=(0,J.useState)(null),Dt=ue(w(H?.themeMode)),jt=(0,J.useMemo)(()=>(H?.favorites??[]).map(e=>r(e.path)),[H?.favorites]),[Mt,Nt]=(0,J.useState)(0),[U,Ft]=(0,J.useState)(()=>Ri()),[It,Lt]=(0,J.useState)(0),[Rt,zt]=(0,J.useState)(0),[Bt,Vt]=(0,J.useState)(0),[Wt,Gt]=(0,J.useState)(!0),[Kt,qt]=(0,J.useState)(()=>{let e=Ht(`yafm.preview.width`,320);return e>=220?e:320}),[Jt,Yt]=(0,J.useState)(null),[Xt,Zt]=(0,J.useState)(null),[tn,nn]=(0,J.useState)({kind:null,info:null}),[rn,an]=(0,J.useState)(`primary`),[on,sn]=(0,J.useState)(null),[cn,ln]=(0,J.useState)(null),[un,dn]=(0,J.useState)(null),[pn,mn]=(0,J.useState)(null),[hn,gn]=(0,J.useState)(null),[_n,vn]=(0,J.useState)({primary:0,secondary:0}),[yn,bn]=(0,J.useState)({primary:null,secondary:null}),[xn,Sn]=(0,J.useState)(null),[Cn,wn]=(0,J.useState)([]),[Tn,En]=(0,J.useState)({}),[On,kn]=(0,J.useState)(!1),[An,jn]=(0,J.useState)(null),Mn=(0,J.useRef)(null),[Nn,Pn]=(0,J.useState)(null),[Fn,In]=(0,J.useState)(``),Ln=(0,J.useRef)([]),Rn=(0,J.useRef)([]),[zn,Bn]=(0,J.useState)([]),[Vn,Hn]=(0,J.useState)([]),[Un,Wn]=(0,J.useState)(!1),[Kn,qn]=(0,J.useState)(bb),[Jn,Yn]=(0,J.useState)(Sb),[Xn,Zn]=(0,J.useState)(wb),[Qn,$n]=(0,J.useState)(Eb),[er,nr]=(0,J.useState)(Ob),rr=(0,J.useCallback)(e=>{qn(e),xb(e)},[]),ir=(0,J.useCallback)(e=>{Yn(e),Cb(e)},[]),G=(0,J.useCallback)(e=>{e.mode&&(Zn(e.mode),Tb(e.mode)),e.gridSize!==void 0&&($n(e.gridSize),Db(e.gridSize)),e.iconSize!==void 0&&(nr(e.iconSize),kb(e.iconSize))},[]),ar=(0,J.useMemo)(()=>Un?new Set(Vn.map(e=>e.path)):new Set,[Vn,Un]),[sr,lr]=(0,J.useState)(!1),[ur,fr]=(0,J.useState)([]),[pr,mr]=(0,J.useState)(null),gr=(0,J.useRef)(0),[_r,vr]=(0,J.useState)(()=>{let e=$t(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?wx({x:e.x,y:e.y}):wx({x:Math.max(20,window.innerWidth-340),y:110})}),yr=(0,J.useCallback)(()=>{vr(e=>wx(e)),lr(!0)},[]),K=o.find(e=>e.id===l)??o[0],q=xx(K),Cr=bx(K),Tr=Sx(K),Er=q===`files`?K.listing?.parent??n(Tr):null,Dr=K.splitWith?o.find(e=>e.id===K.splitWith):void 0,jr=q===`files`&&Dr!==void 0,Nr=Dr?Sx(Dr):``,Pr=Dr?Dr.listing?.parent??n(Nr):null,Ir=jr&&Dr&&rn===`secondary`?Dr:K,Lr=H?.defaultView??B(),Rr=Tx(Ir,Lr);(0,J.useEffect)(()=>{y(H?.accentColor,H?.secondaryColor,Dt)},[H?.accentColor,H?.secondaryColor,Dt]),(0,J.useEffect)(()=>{fb(H?.fonts)},[H?.fonts]),(0,J.useEffect)(()=>{D(H?.timeFormat,H?.timeFormatPattern),S(H?.relativeTime,H?.relativeTimeWindowMinutes)},[H?.timeFormat,H?.timeFormatPattern,H?.relativeTime,H?.relativeTimeWindowMinutes]),(0,J.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!H?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[H?.backgroundSource]),(0,J.useEffect)(()=>(Oe(e=>new Promise(t=>{mr({id:++gr.current,prompt:e,resolve:t})})),()=>Oe(null)),[]),(0,J.useEffect)(()=>{an(`primary`)},[l]),(0,J.useEffect)(()=>{nt(Ut),ct(0),dt(0)},[q]),(0,J.useEffect)(()=>{ct(0)},[tt.query,tt.matchCase,tt.regex]),(0,J.useEffect)(()=>{ct(e=>ut===0?0:Math.min(e,ut-1))},[ut]);let zr=Rr.columns.includes(`linkCount`),Br=(0,J.useMemo)(()=>{let e={},t=Is(H),n={};for(let[e,t]of Object.entries(H?.placeNames??{}))n[r(e)]=t;for(let t of M)e[r(t.path)]=t;for(let i of t)if(i.kind===`quick`&&i.id!==`quick`)for(let t of i.places??[]){let i=r(t),a=M.find(e=>r(e.path)===i);e[i]={name:n[i]??a?.name??(g(t)||t),path:t,kind:`folder`,icon:a?.icon??H?.placeIcons?.[t]??null}}return e},[M,H]),Hr=Lf(),Wr=(0,J.useMemo)(()=>({places:Br,useIcons:H?.systemIcons===!1}),[Br,H?.systemIcons]),qr=H?.defaultView?.showImages??B().showImages,Jr=H?.defaultView?.imageStripHeight??B().imageStripHeight,Xr=q===`home`?(0,$.jsx)(hr,{size:13}):q===`settings`?(0,$.jsx)(Fr,{size:13}):q===`recycle`?(0,$.jsx)(Gn,{size:13}):q===`gallery`?(0,$.jsx)(Vr,{size:13}):q===`history`?(0,$.jsx)(tr,{size:13}):void 0,Zr=Fe.open&&Fe.query.length>0,Qr=(0,J.useDeferredValue)(Fe),$r=(0,J.useMemo)(()=>Zr&&Ir.listing?Ir.listing.entries.filter(e=>W(e.isDirectory?na(Wr,e.fullPath,e.name):e.name,Qr)).map(e=>e.fullPath):[],[Zr,Qr,Ir.listing,Wr]);(0,J.useEffect)(()=>{Ve(0)},[Fe.query,Fe.matchCase,Fe.regex,Ir.listing?.path]);let ei=$r.length===0?-1:Math.min(Be,$r.length-1);(0,J.useEffect)(()=>{m(e=>e.has(l)?e:new Set([l]))},[l]);let ti=(0,J.useRef)(null),ni=(0,J.useRef)(Ir.id);ni.current=Ir.id;let ri=Ir.id,ii=bx(Ir);(0,J.useEffect)(()=>{let e=ti.current;if(!e)return;let t=t=>Vb(e,t.target,ni.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let ai=(0,J.useRef)(null);(0,J.useEffect)(()=>{let e=ai.current;ai.current={id:ri,location:ii},e&&e.id===ri&&e.location!==ii&&Hb(ri)},[ri,ii]),(0,J.useEffect)(()=>{let e=ti.current;if(e)return Ub(e,ri)},[ri,ii]);let oi=(0,J.useCallback)(()=>{Re(e=>({...e,open:!1,query:``})),Ve(0)},[]),si=(0,J.useCallback)(()=>{Re(e=>({...e,open:!0})),qe(e=>e+1)},[]),ci=(0,J.useCallback)(()=>{nt(e=>({...e,open:!0})),at(e=>e+1)},[]),li=(0,J.useCallback)(()=>{nt(Ut),ct(0),dt(0)},[]),fi=(0,J.useCallback)(e=>{ct(t=>ut===0?0:(Math.min(t,ut-1)+e+ut)%ut)},[ut]),pi=(0,J.useCallback)(e=>{Re(t=>({...t,open:!0,query:t.open?t.query+e:e})),qe(e=>e+1)},[]),mi=(0,J.useCallback)(e=>{Ve(t=>$r.length===0?0:(Math.min(t,$r.length-1)+e+$r.length)%$r.length)},[$r.length]),Y=(0,J.useRef)({tabs:o,activeId:l,activePane:rn});Y.current={tabs:o,activeId:l,activePane:rn};let hi=(0,J.useRef)(H);hi.current=H;let gi=(0,J.useRef)(!1),vi=(0,J.useRef)([]),X=(0,J.useCallback)((e,t)=>{s(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),yi=(0,J.useRef)(new Map),bi=(0,J.useCallback)(e=>{let t=(yi.current.get(e)??0)+1;return yi.current.set(e,t),()=>yi.current.get(e)===t},[]),xi=(0,J.useRef)(new Map),Si=(0,J.useRef)(new Map),Ci=(0,J.useRef)(new Map),wi=(0,J.useCallback)((e,t)=>{let n=Ci.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ti=(0,J.useCallback)(e=>{let t=xi.current.get(e.path),n=Si.current.get(e.path),r=wi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[wi]),Ei=(0,J.useCallback)((e,t)=>{A.available&&t&&e===Cx(Y.current)&&A.send({type:`fs.focus`,payload:{path:t}})},[]),Di=(0,J.useCallback)(async(e,t,n)=>{if(!(t&&c(t)))try{let r=(await De(t,zr)).listing;if(!n()||!r)return;X(e,e=>e.loading?{listing:Ti({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[zr,X,Ti]),Z=(0,J.useCallback)(async(e,t,r=!1)=>{let i=bi(e);oi(),Ei(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;X(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let n=e.history[e.index],i=n!==void 0&&b(n,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{a&&Di(e,t,i);let n=t&&c(t)?await wl(t,r?Y.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Pe(t,!0,zr,mt.current,t?Ox(t):void 0,e,r);if(!i())return;if(n.unchanged){X(e,()=>({loading:!1}));return}X(e,e=>({listing:Ti(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!c(n.path)&&be(n.path).then(()=>Nt(e=>e+1))}catch(a){if(!i())return;let o=Y.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?Sx(o):``,c=n(s),l=v(a);if(s&&ze(l)){let n=h(s),a=await Je(n,!!Ue(n));if(a){Ie(n,a),i()&&Z(e,t,r);return}}X(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...r?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[bi,zr,X,Ei,oi,Di,Ti]),Fi=(0,J.useRef)(new Set),Ii=(0,J.useRef)(new Set),Li=(0,J.useCallback)((e,t,n)=>Ii.current.has(e)?di(t,n):t,[]),zi=(0,J.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||xx(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Bi.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(Fi.current.add(i))try{let i=await Qe(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);X(e,a=>{let o=a.listing;if(!o||!b(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...wi(o.path,i.entries)],c=i.total,l=Li(e,s,Tx(t,Lr));return c>0&&l.length>=c&&Ii.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{Fi.current.delete(i)}},[wi,X,Li,Lr]),Bi=(0,J.useRef)(new Set),Vi=(0,J.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&xx(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Bi.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await Qe(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(_x,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(wi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;X(e,r=>{let a=r.listing;return!a||!b(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Ii.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Bi.current.delete(e)}},[wi,X]),Wi=(0,J.useCallback)(async e=>{await Vi(e)},[Vi]),Ji=Ir.id,Xi=xx(Ir),Qi=Ir.listing?.entries.length??0,ea=Ir.listing?.total??0;(0,J.useEffect)(()=>{Fe.open&&Fe.query.length!==0&&(Xi!==`files`||Qi>=ea||Vi(Ji))},[Fe.open,Fe.query,Ji,Xi,Qi,ea,Vi]),(0,J.useEffect)(()=>{if(Rr.mode!==`grid`||Xi!==`files`||Qi>=ea||ea>vx||c(Ir.listing?.path??``))return;let e=window.setTimeout(()=>void Vi(Ji),300);return()=>window.clearTimeout(e)},[Rr.mode,Ji,Xi,Qi,ea,Vi,Ir.listing?.path]);let ra=(0,J.useCallback)((e,t)=>{let n=Wf(t);n&&(Uf(n)?(oi(),bi(e),X(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[bi,Z,X,oi]),ia=(0,J.useCallback)(async(e,t,r)=>{if(oi(),Uf(t)){bi(e),X(e,()=>({index:r,listing:null,loading:!1,error:null}));return}let i=bi(e);Ei(e,t),X(e,()=>({index:r,listing:null,loading:!0,error:null}));try{c(t)||Di(e,t,i);let n=c(t)?await wl(t):await Pe(t,!0,zr,mt.current,Ox(t),e);if(!i())return;X(e,()=>({listing:Ti(n),view:n.view??null,loading:!1}))}catch(a){if(!i())return;let o=v(a);if(ze(o)){let n=h(t),a=await Je(n,!!Ue(n));if(a){Ie(n,a),i()&&ia(e,t,r);return}}X(e,()=>({listing:{path:t,parent:n(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:v(a)}))}},[bi,zr,X,Ei,oi,Di,Ti]),aa=(0,J.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=Y.current,a=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,o={...Ex(e??Hf(`home`)),group:a};return s(e=>{if(!a||!e.some(e=>e.group===a))return[...e,o];let t=e.reduce((e,t,n)=>t.group===a?n:e,-1),n=[...e];return n.splice(t+1,0,o),n}),t&&u(o.id),e&&!Uf(e)&&Z(o.id,e),o.id},[Z]),oa=(0,J.useCallback)(e=>{for(let t of Y.current.tabs)xx(t)===`files`&&b(Sx(t),e)&&Z(t.id,e,!0)},[Z]),sa=(0,J.useCallback)((e,t)=>{let n=g(t);for(let r of Y.current.tabs)r.listing?.entries.some(t=>b(t.fullPath,e))&&X(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>b(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[X]),ca=(0,J.useRef)([]);(0,J.useEffect)(()=>{let e=new Set;for(let t of o){let n=t.listing?.path??t.history[t.index]??``;n&&f(n)&&e.add(r(h(n)))}let t=ca.current.filter(t=>!e.has(t));ca.current=[...e],t.length>0&&he(t)},[o]);let la=(0,J.useCallback)((e,t=!1)=>{t?aa(Hf(e)):ra(Y.current.activeId,Hf(e))},[aa,ra]),ua=(0,J.useCallback)(()=>{let e=Mn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),da=(0,J.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let a=!1;for(let e of i)e.hidden||(a=!0,Rn.current.push(bx(e)),Rn.current.length>px&&Rn.current.shift());a&&Bn([...Rn.current]);let o=t.filter(e=>!r.has(e.id));if(o.length===0){let e=Ex();s([e]),u(e.id);return}let c=Math.max(t.findIndex(t=>t.id===e[0]),0);s(o),r.has(n)&&u(o[Math.min(c,o.length-1)].id)},[]),fa=(0,J.useCallback)(e=>da([e]),[da]),pa=(0,J.useCallback)(()=>{let e=Rn.current.pop();if(!e)return;Bn([...Rn.current]);let t={...Ex(e),fresh:!1};s(e=>[...e,t]),u(t.id),xx(t)===`files`&&Z(t.id,Sx(t))},[Z]),ma=(0,J.useCallback)(e=>{let t=Rn.current,n=t[e];if(!n)return;t.splice(e,1),Bn([...t]);let r={...Ex(n),fresh:!1};s(e=>[...e,r]),u(r.id),xx(r)===`files`&&Z(r.id,Sx(r))},[Z]),ha=(0,J.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Ex(bx(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};s(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),u(n.id),xx(n)===`files`&&Z(n.id,Sx(n),!0)},[Z]),ga=(e,t)=>{if(t.ctrlKey||t.metaKey)m(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),_.current=e;else{if(t.shiftKey&&_.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(_.current),r=t.indexOf(e);if(n>=0&&r>=0){m(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),u(e);return}}m(new Set([e])),_.current=e,u(e)}},va=(0,J.useCallback)((e,t)=>{s(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),ya=(e,t)=>{let n={id:gx(),name:e.trim()||i(`group`),color:t??mx[C.length%mx.length],collapsed:!1};return T(e=>[...e,n]),n},ba=(e,t)=>{s(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},xa=(e,t)=>T(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Sa=(e,t)=>T(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ca=e=>{T(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},wa=e=>{T(t=>t.filter(t=>t.id!==e)),s(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ta=e=>{let t=Y.current.tabs.filter(t=>t.group===e);T(t=>t.filter(t=>t.id!==e)),t.length>0&&da(t.map(e=>e.id))},Ea=e=>{let t=C.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:gx(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...Ex(bx(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));T(e=>[...e,r]),s(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),u(i[0].id);for(let e of i)xx(e)===`files`&&Z(e.id,Sx(e),!0)},Da=e=>{let t=C.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(O(e=>[...e,{name:t.name,color:t.color,tabs:n.map(bx)}]),T(t=>t.filter(t=>t.id!==e)),da(n.map(e=>e.id)))},Oa=e=>{let t=E[e];if(!t)return;let n={id:gx(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...Ex(e),fresh:!1,group:n.id}));if(r.length!==0){T(e=>[...e,n]),s(e=>[...e,...r]),O(t=>t.filter((t,n)=>n!==e)),u(r[0].id);for(let e of r){if(xx(e)!==`files`)continue;let t=Sx(e);Z(e.id,t,!0),Uf(t)||be(t).then(()=>Nt(e=>e+1))}}},ka=(e,t)=>{if(!E[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(bx);r.length!==0&&(O(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),da(t))},Aa=e=>{let t={...Ex(),group:e};s(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),T(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),u(t.id)},ja=(e,t,n=!1)=>{s(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Ma=e=>{s(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Na=e=>{s(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Pa=(e,t)=>{let n=ne;k(null),n&&(n.kind===`rename-group`?xa(n.group,e):ba(n.tabs,ya(e,t).id))},Fa=e=>{let t=o.filter(e=>!e.hidden),n=t.find(t=>t.id===e);if(!n)return[];let r=t.filter(e=>d.has(e.id)).map(e=>e.id),a=r.includes(e)&&r.length>1?r:[e],s=a.length>1,c=a.every(e=>t.find(t=>t.id===e)?.pinned),l=a.filter(e=>t.find(t=>t.id===e)?.group),u=[{label:i(`new_group`),icon:(0,$.jsx)(Gr,{size:14}),onSelect:()=>k({kind:`new-group`,tabs:a})},...C.map(e=>({label:e.name,icon:(0,$.jsx)(Fx,{style:{background:e.color}}),checked:a.every(n=>t.find(e=>e.id===n)?.group===e.id),onSelect:()=>ba(a,e.id)}))];l.length>0&&u.push({label:i(`remove_from_group`),icon:(0,$.jsx)(wr,{size:14}),separatorBefore:!0,onSelect:()=>ba(a,null)}),E.forEach((e,t)=>{u.push({label:`${e.name} (${e.tabs.length})`,icon:(0,$.jsx)(Ix,{$color:e.color}),onSelect:()=>ka(t,a),...t===0?{group:i(`saved_groups`)}:{}})});let f=[];return s||f.push({label:i(`duplicate`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>ha(n.id)}),f.push({label:s?`${i(c?`unpin_tabs`:`pin_tabs`)} (${a.length})`:n.pinned?i(`unpin_tab`):i(`pin_tab`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>va(a,!c)}),f.push({label:i(`group`),icon:(0,$.jsx)(Or,{size:16}),children:u,onSelect:()=>void 0}),f.push({label:s?`${i(`close_tabs`)} (${a.length})`:i(`close_tab`),icon:(0,$.jsx)(wr,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of a)fa(e)}}),f},Ia=(e,t,n)=>{d.has(e)||(m(new Set([e])),_.current=e),te({x:t,y:n,tab:e})},La=e=>{let t=C.find(t=>t.id===e);return t?[{label:i(`new_tab_in_group`),icon:(0,$.jsx)(Gr,{size:14}),onSelect:()=>Aa(t.id)},{label:i(`duplicate_group`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>Ea(t.id)},{label:i(`save_group`),icon:(0,$.jsx)(kr,{size:14}),onSelect:()=>Da(t.id)},{label:i(`rename_group`),icon:(0,$.jsx)(Ar,{size:14}),separatorBefore:!0,onSelect:()=>k({kind:`rename-group`,group:t.id,value:t.name})},{label:t.collapsed?i(`expand_group`):i(`collapse_group`),icon:(0,$.jsx)(Kr,{size:12}),onSelect:()=>Ca(t.id)},{label:i(`color`),icon:(0,$.jsx)(Ur,{size:16}),children:mx.map((e,n)=>({label:i(hx[n]),icon:(0,$.jsx)(Fx,{style:{background:e}}),checked:t.color===e,onSelect:()=>Sa(t.id,e)})),onSelect:()=>void 0},{label:i(`ungroup`),icon:(0,$.jsx)(wr,{size:14}),separatorBefore:!0,onSelect:()=>wa(t.id)},{label:i(`delete_group`),icon:(0,$.jsx)(Gn,{size:14}),danger:!0,onSelect:()=>Ta(t.id)}]:[]},Ra=(0,J.useCallback)((e,t=!1)=>{t?aa(e):ra(Cx(Y.current),e??Hf(`home`))},[ra,aa]),za=(0,J.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;u(r[i].id)},[]),Va=(0,J.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||xx(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){s(e=>e.filter(e=>e.id!==r.id)),X(t,()=>({splitWith:void 0})),an(`primary`);return}let i=Sx(n),a={...Ex(i),hidden:!0};s(e=>[...e,a]),X(t,()=>({splitWith:a.id})),Z(a.id,i),an(`primary`)},[Z,X]),Ha=(0,J.useCallback)(e=>{qt(e),en(`yafm.preview.width`,e)},[]),Ua=(0,J.useCallback)((e,t,n)=>nn(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Wa=(0,J.useCallback)((e,t)=>Ua(`gallery`,e,t),[Ua]),Ga=(0,J.useCallback)((e,t)=>Ua(`recycle`,e,t),[Ua]),Ka=jr?rn===`secondary`?Xt??Jt:Jt??Xt:Jt,qa=jr&&rn===`secondary`?_n.secondary:_n.primary,Ja=q===`files`?Ka:tn.kind===q?tn.info:null,Ya=q===`files`?qa>1?x(i,qa,`k_1_item_selected`,`count_items_selected`):void 0:tn.kind===q?tn.note:void 0,Xa=(0,J.useMemo)(()=>q===`files`&&K.listing?kx(i,K.listing):Fn,[q,K.listing,i,Fn]),Za=q===`files`?K.listing?.git??null:null,$a=(0,J.useRef)(null),eo=e=>{e.preventDefault();let t=$a.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);oe(r),en(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},to=(e,t,n)=>{t&&sn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},no=(0,J.useCallback)((e,t)=>{vn(n=>n[e]===t?n:{...n,[e]:t})},[]),ro=(0,J.useCallback)(e=>no(`primary`,e),[no]),io=(0,J.useCallback)(e=>no(`secondary`,e),[no]);(0,J.useEffect)(()=>{q!==`files`&&vn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let ao=(e,t)=>{_n[e]!==0&&bn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},oo=async(e,t=!1)=>{let n=on;if(sn(null),!n)return;let r=e===null?await bt(n.directory,t):await wt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;oi(),Sn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},so=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Cx(Y.current));t&&t.index>0&&ia(t.id,t.history[t.index-1],t.index-1)},[ia]),co=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Cx(Y.current));t&&t.index<t.history.length-1&&ia(t.id,t.history[t.index+1],t.index+1)},[ia]),lo=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Cx(Y.current));t&&xx(t)===`files`&&t.listing?.parent&&Ra(t.listing.parent)},[Ra]),uo=(0,J.useRef)(null),po=(0,J.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),mo=(0,J.useCallback)(e=>{e.length!==0&&(fr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),yr())},[yr]),ho=(0,J.useCallback)(async e=>{let t=await Ct(e);t.length!==0&&mo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[mo]),go=(0,J.useCallback)(e=>{let t=new Set(e);fr(e=>e.filter(e=>!t.has(e.path)))},[]),_o=(0,J.useCallback)(async e=>{let t=hi.current;if(!t)return;let n=await Ct(e);if(n.length===0)return;let i=new Set((t.favorites??[]).map(e=>r(e.path))),a=n.filter(e=>!i.has(r(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};xt(o),await I(o),Lt(e=>e+1)},[]),vo=(0,J.useCallback)(async e=>{let t=hi.current;if(!t)return;let n=new Set(e.map(r)),i=(t.favorites??[]).filter(e=>!n.has(r(e.path)));if(i.length===(t.favorites??[]).length)return;let a={...t,favorites:i};xt(a),await I(a),Lt(e=>e+1)},[]),yo=(0,J.useCallback)(()=>fr([]),[]),bo=(0,J.useRef)(-1),xo=(0,J.useCallback)(e=>{Hn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Wn(e.move),e.entries.length>0&&yr()},[yr]),So=(0,J.useCallback)(async()=>{if(A.available)try{let e=await kt();bo.current=e.sequence,xo(e)}catch{}},[xo]),Co=(0,J.useCallback)(async e=>{e.length!==0&&await Ot(e,!1)&&await So()},[So]),wo=(0,J.useRef)(ur);wo.current=ur;let To=(0,J.useRef)(sr);To.current=sr;let Eo=(0,J.useRef)(!1);(0,J.useEffect)(()=>{let e=H?.trayAutoShow??et().trayAutoShow,t=t=>{e&&Wc(t)&&(To.current||(Eo.current=!0),yr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Eo.current&&window.setTimeout(()=>{Eo.current&&wo.current.length===0&&lr(!1),Eo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[yr,H?.trayAutoShow]),(0,J.useEffect)(()=>{let e=()=>vr(e=>wx(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Oo=(0,J.useCallback)(async()=>{let e=wo.current;if(e.length>0){let t=await Ct(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));fr(e=>e.filter(e=>n.has(e.path)))}await So()},[So]),ko=(0,J.useCallback)(()=>{Oo(),Vt(e=>e+1),po()},[Oo,po]),Ao=(0,J.useCallback)(e=>{let t=wx(e);vr(t),Qt(`yafm.tray.position`,t)},[]),jo=(0,J.useCallback)(()=>{Eo.current=!1,sr?lr(!1):yr()},[yr,sr]),Mo=(0,J.useCallback)(async(e,t,n)=>{let r=await rt(e,t,n);r.cancelled||(r.ok?(n&&go(e),Vt(e=>e+1),po(),So()):Le(r.error??i(`the_files_could_not_be_transferred`)))},[po,So,go]);(0,J.useEffect)(()=>{if(!A.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Oi(),t=n&&e.some(e=>{let t=Ln.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Ln.current=e,wn(e),t&&kn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),A.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let No=(0,J.useCallback)(()=>{ki().then(()=>Oi().then(e=>{Ln.current=e,wn(e)},()=>void 0))},[]),Po=(0,J.useCallback)(e=>{Ai(e)},[]);(0,J.useEffect)(()=>{if(!A.available)return;let e=()=>{Ni().then(En,()=>void 0)};return e(),_i(`fs.busy.changed`,t=>{t?.entries?En(Pi(t.entries)):e()})},[]),(0,J.useEffect)(()=>{if(!A.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await kt();if(!e||t.sequence===bo.current)return;bo.current=t.sequence,xo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[xo]);let Fo=(0,J.useCallback)(async e=>{let t=e?await lt():await ht();t.ok?(Vt(e=>e+1),po()):t.error&&!t.error.startsWith(`Nothing to`)&&Le(t.error)},[po]),Io=(0,J.useRef)(zr);(0,J.useEffect)(()=>{Io.current!==zr&&(Io.current=zr,po())},[zr,po]);let Lo=(0,J.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||xx(r)!==`files`)return;let i=Sx(r),a=hi.current?.defaultView??B(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||B().iconSize,gridSize:r.view?.gridSize||a.gridSize||B().gridSize,sort:r.view?.sort??B().sort,sortDescending:r.view?.sortDescending??B().sortDescending,...t};X(e,()=>({view:o})),uo.current!==null&&window.clearTimeout(uo.current),uo.current=window.setTimeout(()=>{uo.current=null,ye(i,o)},250)},[X]),Ro=(0,J.useCallback)(e=>{Lo(Cx(Y.current),e)},[Lo]),zo=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??B(),columns:e}};xt(n),I(n)},[]),Bo=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??B(),showImages:e}};xt(n),I(n)},[]),Vo=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??B(),imageStripHeight:e}};xt(n),I(n)},[]),Ho=(0,J.useCallback)(e=>{let t=hi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??B(),gridSize:e.gridSize}};xt(n),I(n)},[]),Uo=(0,J.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||xx(i)!==`files`||!i.listing)return;let a=Sx(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));X(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),xe(a,t,n,r)},[X]),Wo=(0,J.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=Tx(n,hi.current?.defaultView??B());Lo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,Sx(n),!0)},[Lo,Z]),Go=(0,J.useCallback)((e,t,n=!1,r)=>{s(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),Ko=(0,J.useCallback)(()=>{Ce().then(ce,()=>ce([]))},[]),qo=(0,J.useCallback)(e=>{O(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Wf).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let i=t.map((e,t)=>t).filter(e=>r[e]),a=i.map(e=>({...Ex(t[e]),fresh:!1,pinned:n.has(e)})),o=new Map(i.map((e,t)=>[e,t])),c=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>o.get(e)).filter(e=>e!==void 0&&!a[e].pinned);if(e.length!==0){c.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)a[n]={...a[n],group:t.id}}}s(a),T(c);let l=Math.min(Math.max(o.get(e.activeTab??0)??0,0),a.length-1),d=a[l].group;if(d&&c.some(e=>e.id===d&&e.collapsed)){let e=a.findIndex(e=>!e.group||!c.some(t=>t.id===e.group&&t.collapsed));e>=0&&(l=e)}u(a[l].id);let f=a[l];return(xx(f)===`files`?Z(f.id,Sx(f),!0):Promise.resolve()).then(()=>{for(let e of a)e!==f&&xx(e)===`files`&&Z(e.id,Sx(e),!0)}),!0},[Z]),Jo=(0,J.useCallback)(e=>{let t=vi.current;if(vi.current=[],t.length===0)return;let n=t.filter(e=>!dx.has(e));for(let e of t)n.includes(e)||fx(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){ra(r[0].id,n[0]),fx(n[0]);for(let e of n.slice(1))aa(e,!0,!1),fx(e);return}let i=n.map(e=>{let t=aa(e,!0,!1);return fx(e),t}).at(-1);i&&setTimeout(()=>u(i),0)},[aa,ra]),Yo=(0,J.useCallback)(()=>{we().then(e=>{xt(e),yt(e.recentLimit);let t=Hi(e.shortcuts);Ft(t),Gi(Ui(t,`openInNewTab`)),Lt(e=>e+1),gi.current||(gi.current=!0,Jo(qo(e)))},()=>{yt(10),gi.current=!0,Jo(!1)})},[Jo,qo]),Xo=(0,J.useCallback)(()=>{ge().then(_t,()=>_t([]))},[]),Zo=(0,J.useCallback)(()=>{Ze().then(de,()=>de([]))},[]),Qo=o.filter(e=>!e.hidden),es=Qo.map(bx),ts=Math.max(Qo.findIndex(e=>e.id===l),0),ns=Qo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),rs=C.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Qo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),is=JSON.stringify([es,ts,ns,rs,E]);(0,J.useEffect)(()=>{if(!H)return;let e=(H.pinnedTabs?.length??0)>0||(H.tabGroups?.length??0)>0||(H.savedTabGroups?.length??0)>0;if(!H.restoreTabs&&!e&&ns.length===0&&rs.length===0&&E.length===0)return;let t=setTimeout(()=>void We(es,ts,ns,rs,E),700);return()=>clearTimeout(t)},[is,H?.restoreTabs]),(0,J.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&xx(n)===`files`&&Z(n.id,Sx(n),!0),Ko(),Yo(),Zo(),fe().then(me,()=>me(null))},[Z,Ko,Yo,Zo]),(0,J.useEffect)(()=>{if(N().then(ve,()=>ve(null)),A.available)return _i(`update.checked`,()=>{N().then(ve,()=>ve(null))})},[]),(0,J.useEffect)(()=>{if(!A.available)return;let e=_i(`share.pair.request`,e=>{e.requestId&&e.code&&ie({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),t=_i(`share.pair.code`,e=>{e.code&&Le(i(`pairing_code_code`,{code:e.code}))}),n=_i(`share.pair.result`,e=>{e.ok===!1&&Le(e.error??i(`pairing_failed`))});return()=>{e(),t(),n()}},[i]),(0,J.useEffect)(()=>{let e=setInterval(Zo,3e4);return()=>clearInterval(e)},[Zo]),(0,J.useEffect)(()=>{q===`home`&&(Xo(),Zo())},[q,K.id,Xo,Zo]),(0,J.useEffect)(()=>{if(A.available)return _i(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;F(t).then(e=>{Object.keys(e).length!==0&&(jx(Ci.current,t,e),s(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,J.useEffect)(()=>{if(!A.available)return;let e=A.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>A.send({type:`app.ready`}),200)});return A.send({type:`app.ready`}),e},[]),(0,J.useEffect)(()=>{if(A.available)return _i(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&dx.has(t)?fx(t):r&&!gi.current?vi.current.includes(t)||vi.current.push(t):(r&&n.length===1&&n[0].fresh?ra(n[0].id,t):Uf(t)?ra(Cx(Y.current),t):aa(t,!0,!1),r&&fx(t))})},[ra,aa]),(0,J.useEffect)(()=>{if(A.available)return _i(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ye(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(Ax(xi.current,t,e),s(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(Ax(Si.current,t,n),s(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,J.useEffect)(()=>{let e=e=>{if(Zi(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),so();return}if(e.key===`BrowserForward`){e.preventDefault(),co();return}if(e.key===`Escape`&&Fe.open){e.preventDefault(),oi();return}let t=qi(e);if(Q(U,`closeTab`,t)&&(e.preventDefault(),fa(Cx(Y.current))),Q(U,`newTab`,t)&&(e.preventDefault(),aa()),Q(U,`reopenTab`,t)&&(e.preventDefault(),pa()),Q(U,`goBack`,t)&&(e.preventDefault(),so()),Q(U,`goForward`,t)&&(e.preventDefault(),co()),Q(U,`goUp`,t)&&(e.preventDefault(),lo()),Q(U,`find`,t)&&(e.preventDefault(),q===`files`?si():ci()),Q(U,`location`,t)&&(e.preventDefault(),zt(e=>e+1)),Q(U,`home`,t)){e.preventDefault();let t=M.find(e=>e.kind===`home`)?.path;t&&Ra(t)}Q(U,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Ro({mode:`grid`})),Q(U,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Ro({mode:`list`})),Q(U,`nextTab`,t)&&(e.preventDefault(),za(1)),Q(U,`previousTab`,t)&&(e.preventDefault(),za(-1)),Q(U,`hidden`,t)&&(e.preventDefault(),L().then(()=>{Vt(e=>e+1),po()})),Q(U,`undo`,t)&&(e.preventDefault(),Fo(!0)),Q(U,`redo`,t)&&(e.preventDefault(),Fo(!1)),Q(U,`statusCenter`,t)&&(e.preventDefault(),jn(null),kn(e=>!e)),Q(U,`historyPanel`,t)&&(e.preventDefault(),kn(!1),jn(e=>e===`history`?null:`history`)),Q(U,`sharePanel`,t)&&(e.preventDefault(),kn(!1),jn(e=>e===`share`?null:`share`)),Q(U,`closedTabsPanel`,t)&&(e.preventDefault(),kn(!1),jn(e=>e===`closedTabs`?null:`closedTabs`)),Q(U,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(kn(!1),jn(e=>e===`view`?null:`view`))),Q(U,`fileTray`,t)&&(e.preventDefault(),jo()),Q(U,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Gt(e=>!e)),Q(U,`overview`,t)&&(e.preventDefault(),jn(null),kn(!1),la(`home`)),Q(U,`recycleBin`,t)&&(e.preventDefault(),jn(null),kn(!1),la(`recycle`)),Q(U,`gallery`,t)&&(e.preventDefault(),jn(null),kn(!1),la(`gallery`)),Q(U,`settings`,t)&&(e.preventDefault(),jn(null),kn(!1),la(`settings`)),Q(U,`sidebar`,t)&&(e.preventDefault(),ua()),Q(U,`splitView`,t)?(e.preventDefault(),Va()):Object.keys(U).some(e=>e!==`openInNewTab`&&Q(U,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),pi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[U,q,Fe.open,fa,pa,aa,so,co,lo,si,ci,oi,pi,Ro,za,Ra,M,po,Fo,Va,la,ua,jo]),(0,J.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),so()):(e.button===4||e.button===9)&&(e.preventDefault(),co())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[so,co]),(0,J.useEffect)(()=>{if(A.available)return _i(`app.navigation`,e=>{switch(e?.direction){case`back`:so();break;case`forward`:co()}})},[so,co]);let as=(0,J.useMemo)(()=>{let e=new Set;for(let t of o){if(xx(t)!==`files`)continue;let r=Sx(t);if(r&&!c(r)){if(f(r)){let t=n(h(r));t&&e.add(t)}else e.add(r)}}return[...e]},[o]),os=as.join(`\0`);(0,J.useEffect)(()=>{if(!A.available)return;let e=()=>A.send({type:`fs.watch`,payload:{paths:as,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[os,l]);let ss=xx(Ir)===`files`?Sx(Ir):``;(0,J.useEffect)(()=>{A.available&&A.send({type:`fs.focus`,payload:{path:ss||null}})},[ss]);let cs=(0,J.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||xx(n)!==`files`||n.loading)return;let r=Sx(n);r&&Z(n.id,r,!0)},[Z]),ls=(0,J.useRef)(new Map),us=(0,J.useRef)(l);(0,J.useEffect)(()=>{if(us.current===l)return;us.current=l;let e=Date.now();e-(ls.current.get(l)??0)<1e3||(ls.current.set(l,e),cs())},[l,cs]),(0,J.useEffect)(()=>{if(!A.available)return;let e=()=>{document.visibilityState===`visible`&&cs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[cs]),(0,J.useEffect)(()=>{if(!A.available)return;let e=e=>{let{tabs:t,activeId:n}=Y.current;for(let r of t){if(xx(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Sx(r);t&&c(t)&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let ds=(0,J.useCallback)((e,t)=>{let n=!0;for(let r of Y.current.tabs){let i=r.listing;if(xx(r)!==`files`||!i||!b(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>b(t.fullPath,e.path)))){n=!1;continue}let a=Tx(r,Lr);X(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>b(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(ui(i,l,a),0,l),(n.total??0)>i.length&&Ii.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[X,Lr]);(0,J.useEffect)(()=>{if(A.available)return _i(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&ds(t,e.entries))return;let n=Y.current.tabs.filter(e=>xx(e)===`files`&&b(Sx(e),t)),r=Y.current.tabs.filter(e=>{let n=Sx(e);return xx(e)===`files`&&n.length>0&&f(n)&&b(h(n),t)});if(n.length!==0||r.length!==0){ke(t);for(let e of r){let n=Y.current.tabs.find(t=>t.id===e.id),r=n?Sx(n):``;n&&xx(n)===`files`&&!n.loading&&f(r)&&b(h(r),t)&&Z(e.id,r,!0)}n.length!==0&&Pe(t,!0,zr,0,void 0,void 0,!0).then(e=>{let t=t=>Ti({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=Y.current.tabs.find(e=>e.id===n);a&&xx(a)===`files`&&b(Sx(a),e.path)&&(a.loading?i>1&&r(n,i-1):X(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=Y.current.tabs.find(e=>e.id===i.id);n&&xx(n)===`files`&&b(Sx(n),e.path)&&(n.loading?r(i.id,10):X(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[zr,Z,X,ds,Ti]);let fs=K.index>0,ps=K.index<K.history.length-1,ms=(e,n)=>{let r=Tx(e,Lr),i=e.listing?.path??e.history[e.index]??``,a=f(i),o=a&&p(i);return(0,$.jsx)(ql,{platform:P?.platform,busyPaths:Tn,confirmDelete:H?.confirmDelete??et().confirmDelete,cutPaths:ar,previewVideoAudio:H?.previewVideoAudio??et().previewVideoAudio,previewVideoAutoplay:H?.previewVideoAutoplay??et().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?Yt:Zt,onActivate:()=>an(n?`primary`:`secondary`),enableShortcuts:!jr||(n?rn===`primary`:rn===`secondary`),error:e.error,find:e.id===Ir.id?{...Fe,currentPath:ei<0?null:$r[ei]}:void 0,selectMatchesToken:e.id===Ir.id?Xe:0,imageStripHeight:Jr,listing:e.listing,loading:e.loading,onImageStripHeight:Vo,readOnly:a&&!o||c(e.listing?.path??``),onOpen:(t,n)=>{n?aa(t):Z(e.id,t)},onOpenFile:(n,r)=>{c(n)?El(n).catch(e=>void Le(v(e))):t(n)?H?.archiveHandler??et().archiveHandler?r?aa(n):Z(e.id,n):R(n):f(n)?(async()=>{let e=await Ne(n,mt.current,Ox(n));if(!e.path&&ze(e.error)){let t=h(n),r=Ue(t);r&&V(t);let i=await Je(t,!!r);i&&(Ie(t,i),e=await Ne(n,mt.current,i))}e.path?R(e.path):e.error&&Le(e.error)})():R(n)},onRefresh:()=>{let t=e.listing?.path;t&&oa(t)},onLoadMore:()=>void zi(e.id),onLoadRest:()=>void Vi(e.id),onEnsureComplete:()=>void Wi(e.id),onRename:sa,onSelectionCountChange:n?ro:io,onSetTags:(t,n,r)=>Uo(e.id,t,n,r),selectionMenuRequest:n?yn.primary:yn.secondary,onSort:t=>Wo(e.id,t),onPaste:ko,onClipboardChanged:()=>void So(),onTransfer:Mo,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:jt,onExtractArchive:(e,t)=>void xs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),openOnSingleClick:H?.openOnSingleClick??et().openOnSingleClick,pendingRename:xn&&n===(rn===`primary`)&&b(xn.directory,e.listing?.path??``)?xn.path:null,pendingRenameToken:xn?.token??0,refreshToken:Bt,shortcuts:U,showCheckboxes:H?.showCheckboxes??et().showCheckboxes,showImages:qr,view:r})},hs=Fe.open&&(0,$.jsx)(Qh,{current:ei,focusToken:Ge,matchCase:Fe.matchCase,mode:Fe.mode,onClose:oi,onMatchCase:()=>Re(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Re(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>mi(1),onPrevious:()=>mi(-1),onQuery:e=>Re(t=>({...t,query:e})),onRegex:()=>Re(e=>({...e,regex:!e.regex})),query:Fe.query,regex:Fe.regex,total:$r.length,onSelectMatches:$r.length>0?()=>$e(e=>e+1):void 0}),gs=q===`files`&&f(Tr),_s=gs&&p(Tr),vs=gs&&K.listing?.archiveEncrypted===!0,ys=async(e,t,n=!1)=>{let r=h(e),i=await je(r,t,mt.current,Ox(r),n);if(!i.ok&&ze(i.error)){let e=Ue(r);e&&V(r);let a=await Je(r,!!e);a&&(Ie(r,a),i=await je(r,t,mt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},bs=async(e,t)=>{let r=n(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=b(e,Tr)?K.listing?.entries??[]:(await Pe(e,!1,!1,mt.current,Ox(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${Dx(e)}`:r},xs=async(e,t)=>{let r=t.endsWith(`-delete`),a=r?t.slice(0,-7):t,o=e.map(h),s=[];if(a===`choose`){let e=n(o[0]),t=e?await _a(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await bs(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await ys(e,t,r);n!==null&&c.push(n.length>0&&s.length>1?`${g(e)}: ${n}`:n)}Ke();for(let e of new Set([...s.map(e=>e.target),Tr]))oa(e);if(c.length>0){Le(`${i(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=r&&f(Tr)?s.find(e=>b(h(Tr),e.archive)):void 0;if(l){let e=n(l.archive)??Tr;X(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(K.id,e,!0)}},Ss=async(e,t)=>{await xs([e],t)},Cs=async(e,t,n)=>{let r=await At(e,t,n);r.ok?n&&!r.pinned&&Le(r.error??i(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Le(r.error??i(`could_not_add_the_shortcut`))},ws=async t=>{await He(t)?(e(t),Z(K.id,t)):Le(i(`this_file_could_not_be_opened_as_an_archive`))},Ts=async e=>{gs&&await Ss(Tr,e)},Es=async()=>{gs&&await Ss(Tr,`choose`)},Ds=e=>{let t=Number(e);pt(t),mt.current=t,gs&&Z(K.id,Tr,!0)},Os=q===`home`&&!!H?.overviewBanner,ks=(0,$.jsxs)(zx,{children:[(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goBack),disabled:!fs,onClick:e=>{K.index>0&&Ki(e)?aa(K.history[K.index-1]):so()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:i(`back`),type:`button`,children:(0,$.jsx)(Sr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goForward),disabled:!ps,onClick:e=>{K.index<K.history.length-1&&Ki(e)?aa(K.history[K.index+1]):co()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goUp),disabled:q!==`files`||!Er,onClick:e=>{Er&&(Ki(e)?aa(Er):Ra(Er))},title:i(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)(ag,{focusToken:Rt,icon:Xr,label:q===`files`?void 0:i(Rf[q]),onContextMenu:q===`files`?(e,t,n)=>mn({x:t,y:n,path:e}):void 0,onNavigate:Ra,path:q===`files`?Tr:Cr}),q===`files`&&(!gs||_s)&&(0,$.jsx)(Vx,{onClick:e=>to(e,Tr,()=>void Z(K.id,Tr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Gr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.find),onClick:()=>q===`files`?si():ci(),title:i(`search`),type:`button`,children:(0,$.jsx)(Yr,{})}),q===`files`&&_n.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Qb,{}),(0,$.jsx)(Vx,{onClick:e=>ao(`primary`,e),title:i(`selection_menu`),type:`button`,children:(0,$.jsx)(Mr,{})})]}),(0,$.jsx)(`span`,{ref:Pn,style:{display:`contents`}}),gs&&(0,$.jsxs)(Hx,{children:[(0,$.jsx)(Qb,{}),vs&&(0,$.jsxs)(Ux,{title:i(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:12}),i(`encrypted`)]}),(0,$.jsx)(Vx,{onClick:()=>void Es(),onContextMenu:e=>{e.preventDefault(),ln({x:e.clientX,y:e.clientY})},title:i(`extract_archive`),type:`button`,children:(0,$.jsx)(kr,{})}),(0,$.jsx)(Qa,{icon:(0,$.jsx)(or,{size:15}),onChange:Ds,options:yx.map(e=>({...e,label:i(e.label)})),tooltip:`${i(`archive_encoding`)}: ${i(yx.find(e=>e.value===String(ft))?.label??`auto`)}`,value:String(ft)})]})]}),As=tt.open?{...tt,index:st}:null,js=e=>{let t=Uf(e);return t?i(Rf[t]):a(e,Hr)??na(Wr,e,Kf(e)||i(`files`))},Ms=(0,J.useMemo)(()=>({columns:Kn,gridSize:Qn,iconSize:er,mode:Xn,sort:`name`,sortDescending:!1}),[Kn,Qn,er,Xn]),Ns=(0,J.useMemo)(()=>({...Rr,columns:[],mode:`grid`}),[Rr]),Ps=(0,J.useMemo)(()=>q===`recycle`?{columnList:mb,columns:Kn,global:!1,onChange:G,onColumns:rr,onShowImages:ir,resetSizes:{iconSize:18},resetWidths:!1,showImages:Jn,view:Ms}:q===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:Ho,view:Ns}:{onChange:Ro,onColumns:zo,onShowImages:Bo,showImages:qr,view:Rr},[q,Kn,Jn,Ms,rr,ir,G,Ns,Ho,Rr,Ro,zo,qr,Bo]);return(0,$.jsx)($i,{value:Wr,children:(0,$.jsxs)(Nx,{$rounded:Te,children:[(0,$.jsx)(Sp,{settings:H,theme:Dt}),(0,$.jsx)(Ay,{activeId:K.id,closedTabs:zn,groups:C.map(e=>({...e,count:Qo.filter(t=>t.group===e.id).length})),selectedTabs:d,onClose:fa,onGroupContextMenu:(e,t,n)=>te({x:t,y:n,group:e}),onNewTab:()=>aa(),onReorder:Go,onReorderGroup:ja,onReorderGroupToEnd:Na,onReorderToEnd:Ma,savedGroups:E.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Oa,onOpenHistory:e=>la(`history`,e),onRestoreClosed:ma,onTabContextMenu:Ia,onTabSelect:ga,onToggleGroup:Ca,onTransferToTab:Mo,onSelect:u,viewMenu:Ps,tasks:Cn,onClearTasks:No,onCancelTask:Po,activityOpen:On,onActivityOpenChange:kn,panel:An,onPanelChange:jn,trayCount:ur.length+Vn.length,trayVisible:sr,onToggleTray:jo,split:jr,canSplit:q===`files`,onToggleSplit:Va,details:Wt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Gt(e=>!e),currentFolder:q===`files`&&!c(Tr)?Tr:``,shortcuts:U,tabs:o.filter(e=>!e.hidden).map(e=>{let t=xx(e),n=Sx(e),r=e.splitWith?o.find(t=>t.id===e.splitWith):void 0,s=r?Sx(r):``;return{id:e.id,kind:t,path:r?`${n}  |  ${s}`:n,place:t===`files`?ta(Wr,n):void 0,archive:t===`files`&&f(n),split:!!r,pinned:e.pinned,groupId:e.group,title:t===`files`?a(n,Hr)??na(Wr,n,g(n)||i(`files`)):i(Rf[t]),partner:r?{title:a(s,Hr)??na(Wr,s,g(s)||i(`files`)),place:ta(Wr,s)}:void 0}})}),(0,$.jsxs)(Px,{children:[(0,$.jsx)(bg,{activeKind:q,asideRef:Mn,currentPath:q===`files`?Cr:``,drives:le,historyVersion:Mt,onNavigate:Ra,onOpenView:la,homePath:M.find(e=>e.kind===`home`)?.path??``,places:M,recent:gt,recentLimit:vt,version:It}),(0,$.jsxs)(Lx,{ref:ti,children:[(0,$.jsxs)(Yx,{children:[(0,$.jsxs)(Xx,{children:[q!==`files`&&(Os?(0,$.jsx)(Bx,{children:ks}):ks),(0,$.jsx)(Rx,{children:(0,$.jsxs)(J.Suspense,{fallback:null,children:[q!==`files`&&tt.open&&(0,$.jsx)(Qh,{current:st,focusToken:it,matchCase:tt.matchCase,mode:tt.mode,onClose:li,onMatchCase:()=>nt(e=>({...e,matchCase:!e.matchCase})),onMode:()=>nt(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>fi(1),onPrevious:()=>fi(-1),onQuery:e=>nt(t=>({...t,query:e})),onRegex:()=>nt(e=>({...e,regex:!e.regex})),placeholder:i(`search`),query:tt.query,regex:tt.regex,total:ut,onSelectMatches:q===`gallery`||q===`recycle`?()=>$e(e=>e+1):void 0}),q===`files`?jr&&Dr?(0,$.jsxs)(Gx,{ref:$a,children:[(0,$.jsxs)(Kx,{style:{flex:ae},children:[(0,$.jsxs)(Wx,{$active:rn===`primary`,onPointerDown:()=>an(`primary`),children:[(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goBack),disabled:!fs,onClick:e=>{let t=K.index-1;t<0||(Ki(e)?aa(K.history[t]):ia(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:i(`back`),type:`button`,children:(0,$.jsx)(Sr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goForward),disabled:!ps,onClick:e=>{let t=K.index+1;t>=K.history.length||(Ki(e)?aa(K.history[t]):ia(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goUp),disabled:!Er,onClick:e=>{Er&&(Ki(e)?aa(Er):Z(K.id,Er))},title:i(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)(ag,{focusToken:rn===`primary`?Rt:void 0,onContextMenu:(e,t,n)=>mn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void Z(K.id,e),path:Tr}),(0,$.jsx)(Vx,{onClick:e=>to(e,Tr,()=>void Z(K.id,Tr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Gr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.find),onClick:si,title:i(`search`),type:`button`,children:(0,$.jsx)(Yr,{})}),_n.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Qb,{}),(0,$.jsx)(Vx,{onClick:e=>ao(`primary`,e),title:i(`selection_menu`),type:`button`,children:(0,$.jsx)(Mr,{})})]})]}),ms(K,!0),rn===`primary`&&hs]}),(0,$.jsx)(qx,{onDoubleClick:()=>oe(.5),onPointerDown:eo,title:i(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Kx,{$enter:!0,style:{flex:1-ae},children:[(0,$.jsxs)(Wx,{$active:rn===`secondary`,onPointerDown:()=>an(`secondary`),children:[(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goBack),disabled:Dr.index<=0,onClick:e=>{let t=Dr.index-1;t<0||(Ki(e)?aa(Dr.history[t]):ia(Dr.id,Dr.history[t],t))},onContextMenu:e=>{Dr.index<=0||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:Dr,direction:`back`}))},title:i(`back`),type:`button`,children:(0,$.jsx)(Sr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goForward),disabled:Dr.index>=Dr.history.length-1,onClick:e=>{let t=Dr.index+1;t>=Dr.history.length||(Ki(e)?aa(Dr.history[t]):ia(Dr.id,Dr.history[t],t))},onContextMenu:e=>{Dr.index>=Dr.history.length-1||(e.preventDefault(),dn({x:e.clientX,y:e.clientY,tab:Dr,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.goUp),disabled:!Pr,onClick:e=>{Pr&&(Ki(e)?aa(Pr):Z(Dr.id,Pr))},title:i(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)(ag,{focusToken:rn===`secondary`?Rt:void 0,onContextMenu:(e,t,n)=>mn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void Z(Dr.id,e),path:Nr}),(0,$.jsx)(Vx,{onClick:e=>to(e,Nr,()=>void Z(Dr.id,Nr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Gr,{})}),(0,$.jsx)(Vx,{"data-shortcut":Yi(U.find),onClick:si,title:i(`search`),type:`button`,children:(0,$.jsx)(Yr,{})}),_n.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Qb,{}),(0,$.jsx)(Vx,{onClick:e=>ao(`secondary`,e),title:i(`selection_menu`),type:`button`,children:(0,$.jsx)(Mr,{})})]})]}),ms(Dr,!1),rn===`secondary`&&hs]})]}):(0,$.jsxs)($.Fragment,{children:[ks,(0,$.jsxs)(Jx,{children:[ms(K,!0),hs]})]}):q===`home`?(0,$.jsx)(ax,{platform:P?.platform,drives:le,find:As,historyVersion:Mt,onSearchMatches:dt,homePath:M.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Zo,onHistoryChanged:()=>Nt(e=>e+1),onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:jt,onExtractArchive:(e,t)=>void xs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),settingsVersion:It,theme:Dt,onOpen:Ra,onLayoutChanged:Yo,onPlacesChanged:ce,onRecentCleared:Xo,places:M,recent:gt,recentLimit:vt,visibilityVersion:Bt}):q===`settings`?(0,$.jsx)(ox,{appInfo:P,find:As,focusSection:Se,onSearchMatches:dt,onSettingsChanged:Yo}):q===`gallery`?(0,$.jsx)(sx,{platform:P?.platform,toolbarSlot:Nn,onStatusChange:In,confirmDelete:H?.confirmDelete??et().confirmDelete,find:As,onSearchMatches:dt,openOnSingleClick:H?.openOnSingleClick??et().openOnSingleClick,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:jt,onExtractArchive:(e,t)=>void xs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),shortcuts:U,showCheckboxes:H?.showCheckboxes??et().showCheckboxes,selectMatchesToken:Xe,onPreviewChange:Wa,view:Rr}):q===`history`?(0,$.jsx)(lx,{onOpen:(e,t)=>t?aa(e):Ra(e),onStatusChange:In,toolbarSlot:Nn}):(0,$.jsx)(cx,{find:As,toolbarSlot:Nn,columns:Kn,gridSize:Qn,iconSize:er,imageStripHeight:Jr,mode:Xn,onImageStripHeight:Vo,onStatusChange:In,onOpenLocation:Ra,onShowDetails:()=>Gt(!0),platform:P?.platform,selectMatchesToken:Xe,showPreview:Jn,onPreviewChange:Ga})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)($o,{emptyNote:i(`nothing_selected`),info:Ja,onWidth:Ha,open:Wt,selectionNote:Ya,videoAudio:H?.previewVideoAudio??et().previewVideoAudio,videoAutoplay:H?.previewVideoAutoplay??et().previewVideoAutoplay,width:Kt})]}),(0,$.jsxs)(tS,{children:[(0,$.jsx)(`span`,{children:Xa}),P?(0,$.jsxs)(Zx,{children:[(0,$.jsx)(lf,{}),Za&&(0,$.jsx)(xd,{git:Za}),(0,$.jsxs)(`span`,{children:[`v`,P.version,` · `,P.platform]}),P.debug&&(0,$.jsx)(eS,{children:`debug`}),_e?.available&&(0,$.jsxs)(Qx,{onClick:e=>{z(`updates`),la(`settings`,Ki(e))},title:i(`version_version_is_available`,{version:_e.latest}),type:`button`,children:[(0,$.jsx)($x,{}),i(`update_available`)]})]}):(0,$.jsxs)(Zx,{children:[Za&&(0,$.jsx)(xd,{git:Za}),(0,$.jsx)(`span`,{children:i(`browser_preview`)})]})]})]})]}),(0,$.jsx)(Xc,{clipboardItems:Vn,clipboardMove:Un,currentDirectory:q===`files`?Cr:``,items:ur,onAdd:e=>void ho(e),onClear:yo,onClose:()=>lr(!1),onCopyToClipboard:e=>void Co(e),onPosition:Ao,onRemove:go,onTransfer:Mo,position:_r,visible:sr}),on&&(0,$.jsx)(Ba,{creationOnly:!0,directory:on.directory,menu:{x:on.x,y:on.y,paths:[],background:!0},onClose:()=>sn(null),onCreateFile:e=>void oo(e),onCreateFolder:e=>void oo(null,e),shortcuts:U}),pn&&(0,$.jsx)(Ba,{allowCompression:!0,directory:n(pn.path)??pn.path,menu:{x:pn.x,y:pn.y,paths:[pn.path]},onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:jt,onExtractArchive:(e,t)=>void xs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),onArchiveCreated:e=>{e&&oa(n(pn.path)??pn.path)},onClose:()=>mn(null),onCompressTo:(e,t)=>gn({paths:e,name:t}),onCopy:(e,t)=>void Ot(e,t),onDelete:e=>void Et(e,!1).then(()=>oa(n(pn.path)??pn.path)),onOpen:(e,t)=>t?aa(e):void Z(K.id,e),onOpenFile:e=>void R(e),onPaste:e=>void Pt(e).then(t=>{t.ok&&oa(e)}),onRefresh:()=>oa(pn.path),shortcuts:U,target:{path:pn.path,isDirectory:!0}}),hn&&(0,$.jsx)(fo,{initialDirectory:n(pn?.path??Tr)??Tr,initialName:hn.name,onCancel:()=>gn(null),onCompress:async e=>{let t=await Tt(hn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Le(t.error),t.ok)}}),un&&(0,$.jsx)(fn,{items:[{label:js(un.tab.history[un.tab.index]??``),icon:(0,$.jsx)(Gf,{location:un.tab.history[un.tab.index]??``}),tooltip:un.tab.history[un.tab.index]??``,disabled:!0,onSelect:()=>void 0},...un.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>un.direction===`back`?e<un.tab.index:e>un.tab.index).sort((e,t)=>un.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:js(e),icon:(0,$.jsx)(Gf,{location:e}),tooltip:e,onSelect:()=>{let n=un.tab;dn(null),ia(n.id,e,t)}}))],onClose:()=>dn(null),x:un.x,y:un.y}),ee&&`tab`in ee&&(0,$.jsx)(fn,{items:Fa(ee.tab),onClose:()=>te(null),x:ee.x,y:ee.y}),ee&&`group`in ee&&(0,$.jsx)(fn,{items:La(ee.group),onClose:()=>te(null),x:ee.x,y:ee.y}),ne&&(0,$.jsx)(Do,{colors:ne.kind===`new-group`?mx.map((e,t)=>({value:e,label:i(hx[t])})):void 0,confirmLabel:i(`ok`),initial:ne.kind===`rename-group`?ne.value:i(`group`),initialColor:ne.kind===`new-group`?mx[C.length%mx.length]:void 0,onCancel:()=>k(null),onConfirm:Pa,title:ne.kind===`rename-group`?i(`rename_group`):i(`new_group`)}),(0,$.jsx)(Xb,{}),cn&&(0,$.jsx)(fn,{items:[{label:i(`extract_here`),onSelect:()=>void Ts(`here`)},{label:i(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ts(`named`)},{label:i(`auto_extract_to_the_current_folder`),onSelect:()=>void Ts(`auto`)},{label:i(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ts(`here-delete`)},{label:i(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ts(`named-delete`)},{label:i(`auto_extract_and_delete_archive`),onSelect:()=>void Ts(`auto-delete`)}],onClose:()=>ln(null),x:cn.x,y:cn.y}),pr&&(0,$.jsx)(Dp,{action:pr.prompt.action,delaySeconds:pr.prompt.delaySeconds,hits:pr.prompt.hits,onCancel:()=>{pr.resolve(!1),mr(null)},onConfirm:()=>{pr.resolve(!0),mr(null)},permanent:pr.prompt.permanent},pr.id),(0,$.jsx)(Vp,{}),(0,$.jsx)(Kh,{}),(0,$.jsx)(Gh,{}),Ee&&(0,$.jsx)(Jp,{request:Ee}),Ae&&(0,$.jsx)(gh,{conflicts:Ae.conflicts,move:Ae.move,defaultAction:H?.conflictDefaultAction??et().conflictDefaultAction,remember:H?.conflictRememberChoice??et().conflictRememberChoice,onResolve:e=>{Ae.resolve(e),Me(null)}}),re&&(0,$.jsx)(Ab,{code:re.code,deviceName:re.deviceName,onAccept:()=>{Sl(re.requestId,!0),ie(null)},onReject:()=>{Sl(re.requestId,!1),ie(null)}}),(0,$.jsx)(ab,{}),(0,$.jsx)(se,{})]})})}var Nx=k.div`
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
`,Px=k.div`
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
`,Fx=k.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ix=k.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Lx=k.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Rx=k.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${mr}
`,zx=k.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${ur}
`,Bx=k.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Vx=Zb,Hx=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Ux=k.span`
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
`,Wx=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${ur}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&le`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Gx=k.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Kx=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?jr:``}
`,qx=k.div`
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
        ${vr}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Jx=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Yx=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xx=k.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Zx=k.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Qx=k.button`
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
`,$x=k.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,eS=k.span`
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
`,tS=k.footer`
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
`;async function nS(){return A.available?await A.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=de()?`dark`:`light`;var rS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,rS),E(),window.addEventListener(`pagehide`,Tn);var iS=document.getElementById(`root`),aS=new URLSearchParams(window.location.search).get(`picker`),oS=aS===`folder`||aS===`file`||aS===`save`?(0,J.lazy)(()=>ix(()=>import(`./PickerWindow-DB5jodUu.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,8,6,7,10,11,0,5]))):null,sS=oS===null?Promise.resolve(null):nS().catch(()=>null);if(iS){let e=e=>{It(),(0,si.createRoot)(iS).render((0,$.jsx)(J.StrictMode,{children:(0,$.jsx)(M,{children:oS===null?(0,$.jsx)(Mx,{}):(0,$.jsx)(J.Suspense,{fallback:null,children:(0,$.jsx)(oS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:aS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:aS===`save`})})})}))};Promise.all([z().catch(()=>null),sS]).then(([t,n])=>{t!==null&&(Li(t.shortcuts),D(t.timeFormat,t.timeFormatPattern)),e(n)})}export{ks as $,gd as A,Ci as At,jl as B,Gf as C,Ri as Ct,_d as D,Bi as Dt,vd as E,zi as Et,Al as F,bi as Ft,Ml as G,bl as H,Dl as I,Ti as It,Vc as J,Fl as K,Pl as L,Z as Lt,ql as M,wi as Mt,zl as N,Di as Nt,hd as O,Vi as Ot,Il as P,xi as Pt,Vs as Q,yl as R,yi as Rt,ep as S,qi as St,Uf as T,Hi as Tt,Nl as U,xl as V,kl as W,cc as X,Oc as Y,$s as Z,rp as _,_a as _t,pb as a,Ds as at,sp as b,ta as bt,bg as c,qa as ct,Gh as d,Wa as dt,Bs as et,gh as f,Ba as ft,xp as g,va as gt,Dp as h,Ra as ht,ub as i,Es as it,pd as j,X as jt,md as k,Ki as kt,ag as l,Ja as lt,Vp as m,La as mt,Zb as n,Ts as nt,ly as o,wo as ot,Wp as p,Ia as pt,Cl as q,Qb as r,zs as rt,Zv as s,Qa as st,ix as t,Is as tt,Qh as u,Ga as ut,np as v,ca as vt,qf as w,Ji as wt,cp as x,ea as xt,ip as y,oa as yt,Ol as z,_i as zt};