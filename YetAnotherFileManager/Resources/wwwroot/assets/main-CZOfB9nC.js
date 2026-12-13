const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-eNUsTyBZ.js","assets/dist-CYaT4qoF.js","assets/dialogs-CVt4BX27.js","assets/scrollbars-D6wAuWGF.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-BaSTO2Vy.js","assets/dragResize-BBkjm4Ce.js","assets/panel-B7GEJYAG.js","assets/operations-CmlIKHmr.js","assets/SettingsView-QknqlweY.js","assets/dialog-BAjBwiua.js","assets/GalleryView-Cjartf-C.js","assets/RecycleView-z0Kw2W5p.js","assets/HistoryView-nKJn3ISp.js","assets/PickerWindow-CncY_ahG.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,d as h,f as g,g as _,h as v,i as y,j as b,k as x,l as S,m as C,o as w,s as T,t as E,u as D,v as O,w as k,x as ee,y as te}from"./scrollbars-D6wAuWGF.js";import{A,C as ne,D as re,E as j,P as ie,S as M,_ as ae,b as N,g as oe,i as P,j as se,k as ce,m as le,p as ue,r as de,u as F,v as fe,y as pe}from"./dist-CYaT4qoF.js";import{$ as I,A as me,C as he,E as ge,G as _e,J as L,L as R,N as ve,O as ye,P as be,R as xe,S as Se,T as Ce,U as z,W as B,X as we,Z as Te,_ as Ee,_t as De,at as Oe,c as ke,ct as Ae,d as je,dt as Me,f as Ne,ft as Pe,g as V,h as Fe,ht as Ie,i as Le,lt as Re,mt as ze,n as Be,ot as Ve,p as He,pt as Ue,q as We,r as Ge,rt as Ke,st as qe,t as Je,tt as Ye,ut as Xe,v as Ze,x as Qe,y as $e,z as et}from"./dialogs-CVt4BX27.js";import{A as tt,C as nt,D as rt,E as it,F as at,I as ot,M as st,N as ct,O as lt,P as ut,S as dt,T as ft,_ as pt,a as mt,b as ht,c as gt,d as _t,f as vt,g as yt,h as bt,i as xt,j as St,k as Ct,l as wt,m as Tt,n as Et,o as Dt,p as Ot,r as kt,s as At,t as jt,u as H,v as Mt,w as Nt,x as Pt,y as Ft}from"./operations-CmlIKHmr.js";import{A as It,B as Lt,C as U,D as Rt,E as zt,F as Bt,G as Vt,H as Ht,J as Ut,K as W,L as Wt,M as Gt,N as Kt,O as qt,P as Jt,R as Yt,S as Xt,T as Zt,U as Qt,V as $t,W as en,Y as tn,_ as nn,a as rn,b as an,c as on,d as sn,f as cn,g as ln,h as un,i as dn,k as fn,l as pn,m as mn,n as hn,p as gn,q as _n,r as vn,t as yn,u as bn,v as xn,w as Sn,x as Cn,y as wn,z as Tn}from"./dragResize-BBkjm4Ce.js";import{$ as En,A as Dn,At as On,B as kn,C as An,Ct as jn,D as Mn,Dt as Nn,E as Pn,Et as Fn,F as In,Ft as Ln,G as Rn,H as zn,I as Bn,J as Vn,K as Hn,L as Un,M as Wn,Mt as Gn,N as Kn,O as qn,Ot as Jn,P as Yn,Pt as Xn,Q as Zn,R as Qn,S as $n,St as er,T as tr,Tt as nr,U as rr,V as ir,W as ar,X as or,Y as sr,Z as cr,_ as lr,_t as ur,a as dr,at as fr,b as pr,bt as mr,c as hr,ct as gr,d as _r,dt as vr,f as yr,ft as br,g as xr,gt as Sr,h as Cr,ht as wr,i as Tr,it as Er,j as Dr,jt as G,k as K,l as Or,lt as kr,m as Ar,mt as jr,o as Mr,ot as Nr,p as Pr,pt as Fr,q as Ir,r as Lr,rt as Rr,s as zr,st as Br,t as Vr,tt as Hr,u as Ur,ut as Wr,v as Gr,vt as Kr,w as qr,wt as Jr,x as Yr,xt as Xr,y as Zr,yt as Qr}from"./panel-B7GEJYAG.js";import{c as $r,d as ei,i as ti,n as ni,o as ri,r as ii,s as ai,t as oi,u as si}from"./dialog-BAjBwiua.js";var q=ie(se(),1),ci=o();function li(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function ui(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?li(_(e.name),_(t.name)):li(e.name,t.name);return i===0&&n!==`name`&&(i=li(e.name,t.name)),r?-i:i}function di(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;ui(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function fi(e,t){return[...e].sort((e,n)=>ui(e,n,t.sort,t.sortDescending))}var pi=new Map,mi=new Map,hi=new Set,gi=new Set,_i=new Map;async function vi(e){if(j.available){if(hi.has(e))gi.add(e);else{hi.add(e);try{let t=mi.get(e)??0,n=await j.request(`app.ping.pending`,{type:e,since:t});mi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...pi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{hi.delete(e),gi.delete(e)&&vi(e)}}}}function yi(e,t){let n=pi.get(e);n||(n=new Set,pi.set(e,n));let r=e=>t(e);return n.add(r),!_i.has(e)&&j.available&&_i.set(e,j.on(t=>{t.type===e&&vi(e)})),n.size===1&&vi(e),()=>{n.delete(r),n.size>0||(pi.delete(e),_i.get(e)?.(),_i.delete(e))}}var J={managed:0,private:0,workingSet:0,available:0};async function bi(){return j.available?await j.request(`app.memory`):J}async function xi(){return j.available?await j.request(`app.memory.trim`):J}async function Si(){return j.available?(await j.request(`app.memory.webview`)).ok===!0:!1}async function Y(){j.available&&await j.request(`app.openCrashDumps`)}async function Ci(){return j.available?(await j.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var wi={registered:!1,pathMatches:!1,registeredPath:null};async function Ti(){return j.available?await j.request(`app.scheme`):wi}async function Ei(e){return j.available?await j.request(`app.scheme.set`,{enabled:e}):wi}var Di={supported:!1,mode:`none`,active:!1,error:null};async function Oi(){return j.available?await j.request(`app.startup`):Di}async function ki(e){return j.available?await j.request(`app.startup.set`,{mode:e}):Di}async function Ai(){return j.available?(await j.request(`app.tasks`)).tasks:[]}async function ji(){j.available&&await j.request(`app.tasks.clear`)}async function Mi(e){return j.available?(await j.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Ni(e,t){return j.available?(await j.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Pi(e,t=null){j.available&&e&&await j.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Fi(){return j.available?Ii((await j.request(`fs.busy`)).entries??[]):{}}function Ii(e){let t={};for(let n of e)t[r(n.path)]=n.kind;return t}function Li(e,t){let i=r(t);for(;i.length>0;){let t=e[i];if(t)return t;let a=n(i);if(a===null)return null;i=r(a)}return null}var Ri={};function X(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Bi(r);Ri=t,Gi=Wi(Ri,`openInNewTab`)}function zi(){return{...Ri}}function Bi(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Vi(e){return e.join(`|`)}function Hi(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Vi(r);return t}function Ui(e){let t={...Ri};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Bi(r));return t}function Z(e,t,n){return e[t]?.includes(n)??!1}function Wi(e,t){return e[t]?.[0]??``}var Gi=``;function Ki(e){Gi=e.trim()}function qi(e){let t=Gi.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Ji(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Yi(e){return e.split(`+`).filter(Boolean).map(e=>Zi[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Xi(e){return(e??[]).filter(Boolean).map(Yi).join(` / `)}var Zi={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Qi(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var $i=(0,q.createContext)({places:{},useIcons:!1}),ea=$i.Provider;function ta(){return(0,q.useContext)($i)}function na(e,t){return e.places[r(t)]}function ra(e,t,n){return na(e,t)?.name||n}var Q=ne(),ia={file:rr,folder:ar,text:G,code:qn,image:Hr,video:Xn,audio:Gr,archive:Ar,pdf:Fr,executable:kn,font:Rn,database:Kn,config:K,spreadsheet:nr,presentation:Qr,document:In},aa={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function oa(e){return aa[_(e)]??`file`}function sa({name:e,size:t}){let n=ia[e??`file`]??rr;return(0,Q.jsx)(n,{size:t})}var ca={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function $(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=_(e),o=r(ca[oa(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var la=Date.now(),ua=new Set,da=null,fa=()=>{la=Date.now();for(let e of ua)e()};function pa(e){return ua.add(e),da===null&&(da=window.setInterval(fa,1e3)),()=>{ua.delete(e),ua.size===0&&da!==null&&(window.clearInterval(da),da=null)}}function ma(){return la}function ha({value:e}){let t=(0,q.useSyncExternalStore)(pa,ma);return(0,Q.jsx)(Q.Fragment,{children:ee(e,t)})}async function ga(e,t,n){return j.available?(await j.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function _a(e){return ga(`folder`,[],e??``)}function va(e){return ga(`file`,e??[],``)}async function ya(e,t){if(!j.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await j.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:v(e)}}}async function ba(e,t=0,n=50){if(!j.available)throw Error(`Git is unavailable in the browser preview.`);return await j.request(`git.log`,{path:e,skip:t,limit:n})}async function xa(e,t){if(!j.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await j.request(e,t)}catch(e){return{ok:!1,message:v(e)}}}async function Sa(e){return await xa(`git.fetch`,{path:e})}async function Ca(e){return await xa(`git.pull`,{path:e})}async function wa(e){return await xa(`git.push`,{path:e})}async function Ta(e,t,n){return await xa(`git.commit`,{path:e,message:t,paths:n})}var Ea=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Da=null,Oa=0,ka=new Set;function Aa(){Oa+=1;for(let e of ka)e()}function ja(e){return ka.add(e),()=>ka.delete(e)}function Ma(){return Oa}function Na(e){Da=e,Aa()}function Pa(){return(0,q.useSyncExternalStore)(ja,Ma,Ma),Da}var Fa=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:(0,Q.jsx)(Kr,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:(0,Q.jsx)(xr,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:(0,Q.jsx)(Kr,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:(0,Q.jsx)(br,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:(0,Q.jsx)(On,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:(0,Q.jsx)(Ar,{size:14})},{id:`git`,label:`git`,scope:`both`,submenu:!0,icon:(0,Q.jsx)(Vn,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:(0,Q.jsx)(Ar,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,Q.jsx)(Fn,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,Q.jsx)(kn,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:(0,Q.jsx)(jn,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:(0,Q.jsx)(Ar,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:(0,Q.jsx)(jn,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:(0,Q.jsx)(jn,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:(0,Q.jsx)($n,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:(0,Q.jsx)(Dn,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:(0,Q.jsx)(kr,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:(0,Q.jsx)(cr,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:(0,Q.jsx)(ar,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,icon:(0,Q.jsx)(kn,{size:14})}],Ia=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function La(e){return Fa.filter(t=>e||!t.windowsOnly)}function Ra(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function za(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=za(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function Ba({menu:e,directory:n,target:i,targets:a,shortcuts:o,canPaste:s=!1,onClose:c,onOpen:l,onOpenFile:u,onSelectEntry:d,onOpenExternally:p,onRename:m,onDelete:h,onCopy:_,onPaste:v,onCreateFolder:y,onCreateFile:b,creationOnly:x=!1,onRefresh:S,onAddToTray:C,onAddFavorite:w,onRemoveFavorite:T,favoritePaths:E,onExtractArchive:D,onOpenAsArchive:O,onAddToStartMenu:k,allowCompression:ee=!1,platform:te,onCompressTo:A,onArchiveCreated:ne,gitEntries:re,gitRepository:j,onGitChanged:ie,onGitCommit:ae}){let N=M(),oe=Pa(),P=f(n),se=new Set((0,q.useSyncExternalStore)(Te,_e)?.contextMenuHidden??[]),ce=te===`windows`,[le,ue]=(0,q.useState)({verbs:[],safe:!0,loading:!1}),[de,F]=(0,q.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,q.useState)(null),I=(0,q.useRef)(0),me=(0,q.useRef)(0),he=e?.paths.length===1,ge=e?.background?n?[n]:[]:e?.paths??[],L=e?.background?n||null:he&&i?.isDirectory?i.path:null;if((0,q.useEffect)(()=>{if(!e){ue({verbs:[],safe:!0,loading:!1}),F({recommended:[],other:[],loading:!1});return}let t=++I.current;ue({verbs:[],safe:!0,loading:ce&&ge.length>0&&!P}),ce&&ge.length>0&&!P&&Ot(ge).then(e=>{I.current===t&&ue({...e,loading:!1})},()=>{I.current===t&&ue({verbs:[],safe:!0,loading:!1})});let n=++me.current;!P&&he&&i&&ce?(F({recommended:[],other:[],loading:!0}),vt(i.path).then(e=>{me.current===n&&F({...e,loading:!1})},()=>{me.current===n&&F({recommended:[],other:[],loading:!1})})):F({recommended:[],other:[],loading:!1})},[e,he,i?.path,i?.isDirectory,ge.length,P]),(0,q.useEffect)(()=>{if(!e||P||!L){pe(null);return}let t=!0;return _t(L).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,L,P]),!e)return null;let R=[],ve=[],ye=()=>x||d?R:za(R,se),be=new Set((E??[]).map(r)),xe=e.background?n?[n]:[]:e.paths,Se=xe.length>0&&xe.every(e=>be.has(r(e))),Ce=(e.background?[]:a??(i?[i]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&t(e.path)).map(e=>e.path),z=()=>i?B(i.path,i.isDirectory):`Archive`,B=(e,t)=>{let n=g(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},we=async(e,t=z())=>{let r=await Et(e,{directory:n,name:t,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Le(r.error??N(`could_not_create_the_archive`)))},Ee=e=>Yt(e.join(`
`)),De=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),Oe=e=>De.get(g(e).toLowerCase())??null,ke=async(e,t)=>{let n=await ya(e,t);n.ok?ie?.():Le(n.error??N(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?ie?.():Le(t.message??N(`git_operation_failed`))},je=e=>{let t=[],r=[];for(let n of e){let e=Oe(n);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(n),e!==`??`&&e[0]!==`.`&&t.push(n))}let i=[{label:N(`git_commit`),icon:(0,Q.jsx)(Vn,{size:14}),onSelect:()=>ae?.(e)},{label:N(`git_fetch`),icon:(0,Q.jsx)(Vn,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(Sa(n))},{label:N(`git_pull`),icon:(0,Q.jsx)(Vn,{size:14}),onSelect:()=>void Ae(Ca(n))},{label:N(`git_push`),icon:(0,Q.jsx)(Vn,{size:14}),onSelect:()=>void Ae(wa(n))}];return r.length>0&&i.push({label:N(`git_stage`),icon:(0,Q.jsx)(Vn,{size:14}),separatorBefore:!0,onSelect:()=>void ke(r,!1)}),t.length>0&&i.push({label:N(`git_unstage`),icon:(0,Q.jsx)(Vn,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ke(t,!0)}),i},Me=async()=>{if(!L||fe===null)return;let e=await dt(L,!fe);e.ok?(pe(e.enabled),S?.()):Le(e.error??N(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await xt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await xt(e,t,`${a}\\${Ha(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?S?.():Le(o.error??N(`could_not_create_the_link`))},Pe=async e=>{if(!i)return;let t=await _a(n);t&&await Ne(e,i.path,t,g(i.path),e.endsWith(`-copy`))},V=async e=>{let t=oe?.paths??[];for(let i of t){let t=e===`symbolic-file`&&i.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!i.isDirectory?`symbolic-file`:e;if(t===`hard`&&i.isDirectory)continue;let a=t===`smart-copy`||t===`smart-mirror`||t===`multi-version-smart-copy`||t===`hard-copy`||t===`symbolic-copy`;if(a&&!i.isDirectory)continue;let o=i.path.replace(/[\\/][^\\/]+$/,``),s=r(o)===r(n);await Ne(t,i.path,n,g(i.path),a&&!s)}},Fe=async e=>{let t=null;for(let n of e)t??=(await mt(n)).error;t?Le(t):S?.()},Ie=async e=>{let t=e===`file`?await va():await _a();if(!t)return;let r=await mt(t,n);r.ok?S?.():Le(r.error??N(`could_not_create_the_shortcut`))},Re=async()=>{let t=(await wt(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Na({paths:t})},ze=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:N(`cancel_selected_link`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>Na(null)},...t?[{label:N(`hard_link`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void V(`hard`)}]:[],{label:N(`symbolic_link`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!t,onSelect:()=>void V(`symbolic-file`)},...n?[...ce?[{label:N(`directory_junction`),icon:(0,Q.jsx)(ar,{size:14}),onSelect:()=>void V(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void V(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void V(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void V(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void V(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void V(`symbolic-copy`)}]:[]]};if(e.background){if(y&&ve.push({label:N(`new_folder`),icon:(0,Q.jsx)(Kr,{size:16}),shortcut:Xi(o.newFolder),onSelect:y}),b||y){let e=[];y&&(e.push({label:N(`folder`),icon:(0,Q.jsx)(ar,{size:14}),onSelect:()=>y(!1)}),!P&&ce&&e.push({label:N(`case_sensitive_folder`),icon:(0,Q.jsx)($n,{size:14}),onSelect:()=>y(!0)})),b&&e.push(...Ea.map((e,t)=>({label:`${N(e.label)} (${e.extension})`,icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:t===0,onSelect:()=>b(e.extension)}))),!P&&ce&&e.push({label:N(`shortcut_to_a_file`),icon:(0,Q.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:N(`shortcut_to_a_folder`),icon:(0,Q.jsx)(ar,{size:14}),onSelect:()=>void Ie(`folder`)}),R.push({id:`new`,label:N(`new`),icon:(0,Q.jsx)(Kr,{size:14}),children:e,onSelect:()=>void 0})}if(P||R.push({id:`create_link`,label:N(`create_link`),icon:(0,Q.jsx)(jn,{size:14}),disabled:!oe,children:ze(),onSelect:()=>void 0}),x)return(0,Q.jsx)(fn,{items:ye(),onClose:c,quick:ve,x:e.x,y:e.y});!P&&l&&R.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:(0,Q.jsx)(Kr,{size:14}),onSelect:()=>l(n,!0)}),R.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Ee([n])}),C&&R.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:(0,Q.jsx)(kr,{size:14}),onSelect:()=>C([n])}),!P&&(Se?T:w)&&R.push({id:`add_to_favorites`,label:N(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,Q.jsx)(Zn,{size:14}):(0,Q.jsx)(cr,{size:14}),onSelect:()=>Se?T?.([n]):w?.([n])}),!P&&fe!==null&&R.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:(0,Q.jsx)($n,{size:14}),checked:fe,onSelect:()=>void Me()}),!P&&ie&&j&&R.push({id:`git`,label:N(`git`),icon:(0,Q.jsx)(Vn,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!P&&ee&&(R.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:(0,Q.jsx)(On,{size:14}),onSelect:()=>void yt(n)}),R.push({id:`show_in_explorer`,label:N(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(ar,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(n)})),v&&ve.push({label:N(`paste`),icon:(0,Q.jsx)(br,{size:16}),disabled:!s,shortcut:Xi(o.paste),onSelect:()=>v(n)}),P||ve.push({label:N(`properties`),icon:(0,Q.jsx)(Ir,{size:16}),shortcut:Xi(o.properties),onSelect:()=>void ft([n])})}else{if(d&&R.push({label:N(`choose`),icon:(0,Q.jsx)(An,{size:14}),onSelect:()=>{d(i?e.paths.length>1?[...e.paths]:[i.path]:[...e.paths])}}),l&&R.push({id:`open`,label:N(`open`),icon:(0,Q.jsx)(xr,{size:14}),onSelect:()=>{i?.isDirectory?l(i.path):i&&(p??u)?.(i.path)}}),i?.isDirectory&&(l&&R.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:(0,Q.jsx)(Kr,{size:14}),onSelect:()=>l(i.path,!0)}),v&&R.push({id:`paste_into_folder`,label:N(`paste_into_folder`),icon:(0,Q.jsx)(br,{size:14}),disabled:!s,onSelect:()=>v(i.path)}),P||R.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:(0,Q.jsx)(On,{size:14}),onSelect:()=>void yt(i.path)})),!P&&he&&i&&!i.isDirectory&&O&&R.push({id:`open_as_archive`,label:N(`open_as_archive`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>O(i.path)}),!P&&ie&&j&&R.push({id:`git`,label:N(`git`),icon:(0,Q.jsx)(Vn,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!P&&Ce.length>0&&D&&R.push({id:`extract_archive`,label:N(`extract_archive`),icon:(0,Q.jsx)(Ar,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>D(Ce,`here`)},{label:N(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>D(Ce,`named`)},{label:N(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>D(Ce,`auto`)},{label:N(`extract_here_and_delete`),icon:(0,Q.jsx)(Ar,{size:14}),separatorBefore:!0,onSelect:()=>D(Ce,`here-delete`)},{label:N(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>D(Ce,`named-delete`)},{label:N(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>D(Ce,`auto-delete`)},{label:N(`extract_to`),icon:(0,Q.jsx)(ar,{size:14}),separatorBefore:!0,onSelect:()=>D(Ce,`choose`)}],onSelect:()=>void 0}),te===`windows`&&!P&&he&&i&&k&&R.push({id:`add_to_start_menu`,label:N(`add_to_start_menu`),icon:(0,Q.jsx)(Fn,{size:14}),separatorBefore:!0,children:[{label:N(`add_to_user_start_menu`),icon:(0,Q.jsx)(Fn,{size:14}),onSelect:()=>k(i.path,`user`,!1)},{label:N(`pin_to_user_start_menu`),icon:(0,Q.jsx)(Sr,{size:14}),onSelect:()=>k(i.path,`user`,!0)},{label:N(`add_to_global_start_menu`),icon:(0,Q.jsx)(sr,{size:14}),separatorBefore:!0,onSelect:()=>k(i.path,`machine`,!1)},{label:N(`pin_to_global_start_menu`),icon:(0,Q.jsx)(Sr,{size:14}),onSelect:()=>k(i.path,`machine`,!0)}],onSelect:()=>void 0}),!P&&ce&&he&&i){let e=[];if(de.loading)e.push({label:N(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:N(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(kn,{size:14}),onSelect:()=>void Mt(i.path,t.path).then(e=>{e||pt(i.path)})});for(let t of de.other)e.push({label:t.name,group:N(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(kn,{size:14}),onSelect:()=>void Mt(i.path,t.path).then(e=>{e||pt(i.path)})})}e.push({label:N(`choose_another_app`),icon:(0,Q.jsx)(kn,{size:14}),separatorBefore:!0,onSelect:()=>void pt(i.path)}),R.push({id:`open_with_2`,label:N(`open_with_2`),icon:(0,Q.jsx)(kn,{size:14}),children:e,onSelect:()=>void pt(i.path)})}if(!P&&te===`windows`&&e.paths.length>0&&R.push({id:`share`,label:N(`share`),icon:(0,Q.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void nt(e.paths).then(e=>{e.ok||Le(e.error??N(`could_not_open_the_share_sheet`))})}),P||R.push({id:`compress`,label:N(`compress`),icon:(0,Q.jsx)(Ar,{size:14}),separatorBefore:!0,children:[{label:N(`compress_to_zip`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>void we(e.paths)},{label:N(`compress_to`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>A?.(e.paths,z())}],onSelect:()=>void 0}),!P&&(e?.paths.length??0)>0){let e=[{label:N(`select_link_source`),icon:(0,Q.jsx)(jn,{size:14}),onSelect:()=>void Re()},...oe?[{label:N(`cancel_selected_link`),icon:(0,Q.jsx)(Dr,{size:14}),onSelect:()=>Na(null)}]:[],...he&&i?i.isDirectory?[{label:N(`symbolic_link`),icon:(0,Q.jsx)(ar,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-folder`)},...ce?[{label:N(`directory_junction`),icon:(0,Q.jsx)(ar,{size:14}),onSelect:()=>void Pe(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Pe(`symbolic-copy`)}]:[{label:N(`symbolic_link`),icon:(0,Q.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-file`)},{label:N(`hard_link`),icon:(0,Q.jsx)(rr,{size:14}),onSelect:()=>void Pe(`hard`)}]:[]];R.push({id:`create_link`,label:N(`create_link`),icon:(0,Q.jsx)(jn,{size:14}),children:e,onSelect:()=>void 0})}!P&&ce&&e.paths.length>0&&R.push({id:`create_shortcut`,label:N(`create_shortcut`),icon:(0,Q.jsx)(jn,{size:14}),onSelect:()=>void Fe(e.paths)}),!P&&i?.isDirectory&&fe!==null&&R.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:(0,Q.jsx)($n,{size:14}),checked:fe,onSelect:()=>void Me()}),R.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Ee(e.paths)}),C&&R.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:(0,Q.jsx)(kr,{size:14}),onSelect:()=>C(e.paths)}),!P&&(Se?T:w)&&R.push({id:`add_to_favorites`,label:N(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,Q.jsx)(Zn,{size:14}):(0,Q.jsx)(cr,{size:14}),onSelect:()=>Se?T?.(xe):w?.(xe)}),P||R.push({id:`show_in_explorer`,label:N(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(ar,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(xe[0])}),_&&ve.push({label:N(`cut`),icon:(0,Q.jsx)(Wn,{size:16}),shortcut:Xi(o.cut),onSelect:()=>_(e.paths,!0)},{label:N(`copy`),icon:(0,Q.jsx)(Dn,{size:16}),shortcut:Xi(o.copy),onSelect:()=>_(e.paths,!1)}),he&&i&&m&&ve.push({label:N(`rename`),icon:(0,Q.jsx)(jr,{size:16}),shortcut:Xi(o.rename),onSelect:()=>m(i.path)}),h&&ve.push({label:N(`delete`),icon:(0,Q.jsx)(Gn,{size:16}),danger:!0,shortcut:Xi(o.delete),onSelect:()=>h(e.paths)}),P||ve.push({label:N(`properties`),icon:(0,Q.jsx)(Ir,{size:16}),shortcut:Xi(o.properties),onSelect:()=>void ft(e.paths)})}if(le.loading)R.push({id:`more_actions`,label:N(`more_actions`),icon:(0,Q.jsx)(kn,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(le.verbs.length>0){let e={items:[],children:new Map};for(let t of le.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(Va,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void H(ge,le.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(Va,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];R.push({id:`more_actions`,label:N(le.safe?`more_actions`:`more_actions_extensions`),icon:(0,Q.jsx)(kn,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(fn,{items:ye(),onClose:c,quick:ve,x:e.x,y:e.y})}function Va({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(xr,{size:14});case`document`:return(0,Q.jsx)(In,{size:14});case`cut`:return(0,Q.jsx)(Wn,{size:14});case`copy`:return(0,Q.jsx)(Dn,{size:14});case`paste`:return(0,Q.jsx)(br,{size:14});case`trash`:return(0,Q.jsx)(Gn,{size:14});case`pencil`:return(0,Q.jsx)(jr,{size:14});case`gear`:return(0,Q.jsx)(Ir,{size:14});case`star`:return(0,Q.jsx)(Fn,{size:14});case`pin`:return(0,Q.jsx)(Sr,{size:14});case`executable`:return(0,Q.jsx)(kn,{size:14});case`share`:return(0,Q.jsx)(jn,{size:14});case`arrow`:return(0,Q.jsx)(xr,{size:14});default:return(0,Q.jsx)(Pr,{size:14})}}function Ha(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ua=d(),Wa=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),Ga=A.input`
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
`,Ka=ce`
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
`,qa=A.input`
    ${Ka}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Ja=A.input`
    ${Ka}
`,Ya=A.span`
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
`,Xa=A.button`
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
`;function Za({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,q.useRef)(e);a.current=e;let o=(0,q.useRef)(t);o.current=t;let s=t!==void 0;(0,q.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}function Qa({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=M(),[l,u]=(0,q.useState)(null),d=(0,q.useRef)(null),f=t.find(t=>t.value===e)??t[0];return Wt(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)($a,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Q.jsx)(eo,{children:f?.label??``}):(0,Q.jsx)(to,{children:a}),a===void 0&&(0,Q.jsx)(no,{children:(0,Q.jsx)(qr,{size:11})})]}),l&&(0,Ua.createPortal)((0,Q.jsx)(ro,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Q.jsxs)(io,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Q.jsx)(ao,{children:t.label}),t.value===e&&(0,Q.jsx)(An,{size:11})]},t.value))}),document.body)]})}var $a=A.button`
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
`,eo=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,to=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,no=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ro=A.div`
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
    ${zr}
`,io=A.button`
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
`,ao=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],so=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],co=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],lo=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],uo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function fo({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=M(),a=(0,q.useRef)(null),[o,s]=(0,q.useState)(e),[c,l]=(0,q.useState)(t),[u,d]=(0,q.useState)(`zip`),[f,p]=(0,q.useState)(`5`),[m,h]=(0,q.useState)(`default`),[g,_]=(0,q.useState)(`none`),[v,y]=(0,q.useState)(``),[b,x]=(0,q.useState)(`0`),[S,C]=(0,q.useState)(!1);Za({onCancel:n,initialFocus:a}),(0,q.useEffect)(()=>{a.current?.select()},[]);let w=oo.find(e=>e.value===u)??oo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,O=u===`zip`||u===`7z`,k=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});n(),await e};return(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)(po,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(mo,{children:i(`compress_to`)}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`archive_name`)}),(0,Q.jsx)(_o,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&k()}}),(0,Q.jsx)(vo,{children:w.extension})]}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`format`)}),(0,Q.jsx)(Qa,{onChange:e=>d(e),options:oo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`method`)}),(0,Q.jsx)(Qa,{disabled:!T,onChange:h,options:so.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`encryption`)}),(0,Q.jsx)(Qa,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:co.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`password`)}),(0,Q.jsx)(_o,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`split_volumes`)}),(0,Q.jsx)(Qa,{disabled:!O,onChange:x,options:lo.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{children:i(`compression_level`)}),(0,Q.jsx)(Qa,{disabled:!w.level,onChange:p,options:uo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(ho,{$stack:!0,children:[(0,Q.jsx)(go,{children:i(`destination`)}),(0,Q.jsxs)(yo,{children:[(0,Q.jsx)(bo,{title:o,children:o}),(0,Q.jsx)(So,{disabled:S,onClick:()=>void _a(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(xo,{children:[(0,Q.jsx)(So,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(Co,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void k(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var po=A(ni)`
    width: min(490px, 100%);
    padding: 18px;
`,mo=A(ti)`
    margin: 0 0 18px;
`,ho=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,go=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,_o=A(Ja)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,vo=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,yo=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,bo=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xo=A(oi)`
    margin-top: 20px;
`,So=A(ei)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Co=A($r)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function wo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=M(),c=(0,q.useRef)(null);if(Za({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ri:ei;return(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(To,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(ti,{children:t}),(0,Q.jsx)(Eo,{children:n}),(0,Q.jsxs)(oi,{children:[(0,Q.jsx)(ei,{onClick:o,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var To=A(ni)`
    width: min(420px, 100%);
`,Eo=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Do({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=M(),[c,l]=(0,q.useState)(t),[u,d]=(0,q.useState)(i??r?.[0]?.value),f=(0,q.useRef)(null);Za({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,q.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(Oo,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(ko,{as:`h3`,children:e}),(0,Q.jsx)(Ao,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,Q.jsx)(jo,{children:r.map(e=>(0,Q.jsx)(Mo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,Q.jsxs)(No,{children:[(0,Q.jsx)(ai,{onClick:a,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(Po,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Oo=A(ni)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,ko=A(ti)`
    margin-bottom: 14px;
    font-size: 13px;
`,Ao=A(qa)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,jo=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Mo=A.button`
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
`,No=A(oi)`
    margin-top: 18px;
`,Po=A($r)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Fo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=M(),o=(0,q.useRef)(null);return Za({onCancel:r,initialFocus:o}),(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(Lo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(ti,{children:a(`the_program_is_running`)}),(0,Q.jsx)(Ro,{children:t}),(0,Q.jsx)(zo,{children:e.map(e=>(0,Q.jsx)(Io,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(oi,{children:[(0,Q.jsx)(ei,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(ri,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Io({program:e,title:t}){let n=qe(e.path,!1,!0);return(0,Q.jsxs)(Bo,{title:e.path,children:[(0,Q.jsx)(Vo,{children:n?(0,Q.jsx)(Ho,{alt:``,src:n}):(0,Q.jsx)(Uo,{})}),(0,Q.jsxs)(Wo,{children:[(0,Q.jsx)(Go,{children:e.name}),(0,Q.jsx)(Ko,{children:t})]})]})}var Lo=A(ni)`
    width: min(520px, 100%);
`,Ro=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,zo=A.div`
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
`,Bo=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Vo=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ho=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Uo=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Wo=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Go=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ko=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,qo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Jo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Yo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Xo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Zo=new Set([...Yo,...Xo]),Qo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function $o({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=M(),[l,u]=(0,q.useState)(!1),[d,f]=(0,q.useState)(!1),[p,m]=(0,q.useState)(!1),[h,g]=(0,q.useState)(0),[_,v]=(0,q.useState)(0),[y,b]=(0,q.useState)(null),[x,S]=(0,q.useState)(!1),[C,w]=(0,q.useState)(!1),T=(0,q.useRef)(null),E=(0,q.useRef)(null),D=(0,q.useRef)(null),O=(0,q.useRef)(null),[k,ee]=(0,q.useState)(()=>{let e=Ht(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),te=r?e?.path??null:null,A=Ve(te),ne=e?es(e.name):``,re=!!e&&!e.isDirectory&&qo.has(ne),j=!!e&&!e.isDirectory&&Jo.has(ne),ie=!!e&&!e.isDirectory&&Zo.has(ne),ae=!!e&&!e.isDirectory&&Qo.has(ne),N=!!e&&!e.isDirectory&&ne===`pdf`,oe=Me(re?A:null,512,e?.modified??0),P=ie&&Yo.has(ne),se=Me(ie&&!P?A:null,1024,e?.modified??0),ce=Re(P?A:null,e?.modified??0,ne),le=Re(re||j?A:null,e?.modified??0,ne),ue=Xe(N?A:null,e?.modified??0),de=qe(!re&&!j&&!ie&&!ae&&!N?A:null,e?.isDirectory??!1);if((0,q.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[te]),(0,q.useEffect)(()=>{if(!A||!ae){b(null),S(!1);return}let e=!0;return S(!0),b(null),ge(A).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[A,ae]),!e&&!s)return null;let F=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},fe=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},pe=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},I=e=>{O.current={y:e.clientY,height:k},e.currentTarget.setPointerCapture(e.pointerId)},me=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ee(n),en(`yafm.preview.media.height`,n)},he=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(ns,{$open:r,children:[r&&(0,Q.jsx)(rs,{onPointerDown:F,onPointerMove:fe,onPointerUp:pe,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(is,{$open:r,ref:E,style:{width:r?t:0},children:(0,Q.jsxs)(as,{children:[(0,Q.jsx)(ar,{size:56}),(0,Q.jsx)(`span`,{children:s})]})})]});let _e=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(ns,{$open:r,children:[r&&(0,Q.jsx)(rs,{onPointerDown:F,onPointerMove:fe,onPointerUp:pe,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(is,{$open:r,ref:E,style:{width:r?t:0},children:[(0,Q.jsx)(os,{style:{height:k},children:re&&le&&!l?(0,Q.jsxs)(ls,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Q.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:_e,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:oe??void 0,preload:`metadata`,ref:T,src:le}),(0,Q.jsx)(us,{$visible:!d,onClick:_e,title:c(`play`),type:`button`,children:(0,Q.jsx)(ur,{size:28})}),(0,Q.jsxs)(ds,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(fs,{children:[(0,Q.jsx)(`span`,{children:ts(_)}),(0,Q.jsx)(`span`,{children:ts(h)})]}),(0,Q.jsx)(Ga,{$fill:Wa(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):j&&le?(0,Q.jsx)(`audio`,{controls:!0,src:le}):ie&&(ce??se)?(0,Q.jsx)(ss,{children:(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ce??se})}):N&&ue&&!C?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:ue}):N?(0,Q.jsx)(rr,{size:64}):ae?(0,Q.jsx)(ps,{children:x||!y?(0,Q.jsx)(hs,{children:c(`loading`)}):y.error?(0,Q.jsx)(hs,{children:y.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ms,{children:y.text}),y.truncated&&(0,Q.jsx)(hs,{children:c(`showing_the_first_256_kb`)})]})}):re&&oe?(0,Q.jsx)(`img`,{alt:``,src:oe}):de?(0,Q.jsx)(`img`,{alt:``,src:de}):e.isDirectory?(0,Q.jsx)(ar,{size:64}):(0,Q.jsx)(rr,{size:64})}),(0,Q.jsx)(cs,{onDoubleClick:()=>{ee(210),en(`yafm.preview.media.height`,210)},onPointerDown:I,onPointerMove:me,onPointerUp:he,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(gs,{children:[(0,Q.jsx)(_s,{title:e.path,children:e.name}),o&&(0,Q.jsx)(vs,{children:o}),(0,Q.jsx)(ys,{children:e.fields.map(e=>(0,Q.jsxs)(bs,{children:[(0,Q.jsx)(xs,{children:e.label}),(0,Q.jsx)(Ss,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)(ha,{value:e.time})})]},e.label))})]})]})]})}function es(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ts(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ns=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,rs=A.div`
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
`,is=A.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Tr}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,as=A.div`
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
`,os=A.div`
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
`,ss=A.div`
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
`,cs=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ls=A.div`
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
`,us=A.button`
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
`,ds=A.div`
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
`,fs=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ps=A.div`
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
`,ms=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,hs=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,gs=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,_s=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,vs=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ys=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,bs=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,xs=A.span`
    color: var(--text-muted);
`,Ss=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Cs=`yafm.overview.sizes`,ws=120;function Ts(){return{iconSize:ke().iconSize,gridSize:ws}}function Es(){let e=$t(Cs),t=Ts(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:Os(i?.iconSize,t.iconSize),gridSize:Os(i?.gridSize,t.gridSize)};return n}function Ds(e){Qt(Cs,e)}function Os(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}var ks=[`quick`,`frequent`,`recent`,`drives`,`share`,`favorites`],As=[...ks],js=`home`,Ms={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`drives`,share:`shared`,favorites:`favorites`},Ns={folder:e=>(0,Q.jsx)(ar,{size:e}),home:e=>(0,Q.jsx)(En,{size:e}),desktop:e=>(0,Q.jsx)(Yn,{size:e}),documents:e=>(0,Q.jsx)(Bn,{size:e}),downloads:e=>(0,Q.jsx)(Un,{size:e}),pictures:e=>(0,Q.jsx)(wr,{size:e}),music:e=>(0,Q.jsx)(Br,{size:e}),videos:e=>(0,Q.jsx)(Ln,{size:e}),drive:e=>(0,Q.jsx)(Qn,{size:e}),image:e=>(0,Q.jsx)(Hr,{size:e}),video:e=>(0,Q.jsx)(Xn,{size:e}),audio:e=>(0,Q.jsx)(Gr,{size:e}),text:e=>(0,Q.jsx)(G,{size:e}),code:e=>(0,Q.jsx)(qn,{size:e}),clock:e=>(0,Q.jsx)(tr,{size:e}),star:e=>(0,Q.jsx)(Fn,{size:e}),file:e=>(0,Q.jsx)(rr,{size:e}),archive:e=>(0,Q.jsx)(Ar,{size:e}),pdf:e=>(0,Q.jsx)(Fr,{size:e}),executable:e=>(0,Q.jsx)(kn,{size:e}),font:e=>(0,Q.jsx)(Rn,{size:e}),database:e=>(0,Q.jsx)(Kn,{size:e}),config:e=>(0,Q.jsx)(K,{size:e}),spreadsheet:e=>(0,Q.jsx)(nr,{size:e}),presentation:e=>(0,Q.jsx)(Qr,{size:e}),document:e=>(0,Q.jsx)(In,{size:e}),app:e=>(0,Q.jsx)(Pr,{size:e}),gear:e=>(0,Q.jsx)(Ir,{size:e}),pin:e=>(0,Q.jsx)(Sr,{size:e}),trash:e=>(0,Q.jsx)(Gn,{size:e}),overview:e=>(0,Q.jsx)(gr,{size:e}),book:e=>(0,Q.jsx)(Zr,{size:e}),briefcase:e=>(0,Q.jsx)(pr,{size:e}),cloud:e=>(0,Q.jsx)(Mn,{size:e}),gamepad:e=>(0,Q.jsx)(Hn,{size:e}),camera:e=>(0,Q.jsx)(Yr,{size:e}),terminal:e=>(0,Q.jsx)(On,{size:e}),server:e=>(0,Q.jsx)(er,{size:e}),package:e=>(0,Q.jsx)(kr,{size:e}),globe:e=>(0,Q.jsx)(sr,{size:e}),heart:e=>(0,Q.jsx)(cr,{size:e}),share:e=>(0,Q.jsx)(er,{size:e}),favorites:e=>(0,Q.jsx)(cr,{size:e})};function Ps(e){return e.split(`:`)[0]===js}function Fs(e){return e.startsWith(`folder:`)||Ps(e)?`folder`:e.split(`:`)[0]}function Is(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=[...new Set(n??ks)].filter(e=>!r.includes(e)&&(e.startsWith(`folder:`)||Ps(e)||As.some(t=>e===t||e.startsWith(`${t}:`)))),a=e?.overviewTitles??{},o=e?.overviewViews??{},s=e?.overviewIcons??{},c=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return i.map(n=>{let r=Fs(n);return{id:n,kind:r,path:r===`folder`?Ps(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:a[n]??Ls(n,r),view:o[n]===`grid`?`grid`:o[n]===`list`?`list`:r===`quick`?`grid`:`list`,icon:s[n],pinned:c.includes(n)}})}function Ls(e,t){return Ps(e)?`home`:t===`folder`?g(e.slice(7))||e:`${Ms[t]??t}${Rs(e)}`}function Rs(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function zs(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>b(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(g(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}function Bs({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);if(r)return(0,Q.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ns[e.icon]:void 0;if(i)return(0,Q.jsx)(Q.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Q.jsx)(ar,{size:t});case`recent`:return(0,Q.jsx)(tr,{size:t});case`frequent`:return(0,Q.jsx)(Fn,{size:t});case`drives`:return(0,Q.jsx)(Qn,{size:t});case`share`:return(0,Q.jsx)(er,{size:t});case`favorites`:return(0,Q.jsx)(cr,{size:t});default:return(0,Q.jsx)(ar,{size:t})}}function Vs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ns[e.icon]?(0,Q.jsx)(Q.Fragment,{children:Ns[e.icon](t)}):(0,Q.jsx)(ar,{size:t})}var Hs=`yafm.colors.saved`,Us=`yafm.colors.history`,Ws=24,Gs=16,Ks=0,qs=new Set;function Js(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Ys(e,t){let n=$t(e),r=new Set,i=[];for(let e of n??[]){let n=Js(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Xs(){return Ys(Hs,Ws)}function Zs(){return Ys(Us,Gs)}function Qs(){Ks+=1;for(let e of qs)e()}function $s(e){let t=Js(e);if(!t)return;let n=[t,...Zs().filter(e=>e!==t)].slice(0,Gs);Qt(Us,n),Qs()}function ec(e){let t=Js(e);if(!t)return;let n=[t,...Xs().filter(e=>e!==t)].slice(0,Ws);Qt(Hs,n),Qs()}function tc(e){let t=Js(e);t&&(Qt(Hs,Xs().filter(e=>e!==t)),Qs())}function nc(e){return qs.add(e),()=>{qs.delete(e)}}function rc(){let e=(0,q.useSyncExternalStore)(nc,()=>Ks);return(0,q.useMemo)(()=>({saved:Xs(),history:Zs()}),[e])}function ic(e){let t=Js(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ac({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function oc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function sc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function cc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=M(),s=(0,q.useRef)(null),c=(0,q.useRef)(null),l=(0,q.useRef)(null),u=(0,q.useRef)(!1),d=(0,q.useRef)(!1),[f,p]=(0,q.useState)(!1),[m,h]=(0,q.useState)(null),g=ic(e)??{r:0,g:0,b:0},[_,v]=(0,q.useState)(()=>oc(g)),[y,b]=(0,q.useState)(e),{saved:x,history:S}=rc(),C=ac(sc(_)),w=sc(_),[T,E]=(0,q.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,q.useRef)(C);D.current=C;let O=(0,q.useCallback)(()=>{p(!1),d.current&&=($s(D.current),!1)},[]),k=e=>{v(e);let n=ac(sc(e));b(n),d.current=!0,t(n)},ee=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||k(oc({...w,[e]:n}))},te=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,q.useEffect)(()=>{if(f)return;let t=ic(e);t&&(v(oc(t)),b(e))},[e,f]),(0,q.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,q.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,q.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let A=()=>{if(n)return;if(f){O();return}let t=ic(e);t&&(v(oc(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));k({..._,s:n,v:r})},re=e=>{let n=ic(e);n&&(v(oc(n)),b(e),D.current=e,d.current=!1,t(e),$s(e),p(!1))},j=Js(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(lc,{$variant:a,"aria-label":i??r,disabled:n,onClick:A,ref:s,title:r,type:`button`,children:(0,Q.jsx)(uc,{$color:j})}),f&&m&&(0,Ua.createPortal)((0,Q.jsxs)(dc,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(fc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(pc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,Q.jsx)(mc,{$fill:Wa(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>k({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(hc,{children:[(0,Q.jsx)(gc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Js(n),i=r?ic(r):null;i&&(v(oc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(xc,{onClick:()=>ec(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(Kr,{size:11})})]}),(0,Q.jsx)(_c,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(vc,{children:[(0,Q.jsx)(yc,{children:e.toUpperCase()}),(0,Q.jsx)(bc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>te(e),onChange:t=>ee(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,Q.jsxs)(Sc,{children:[(0,Q.jsx)(Cc,{children:o(`saved_colors`)}),(0,Q.jsx)(wc,{children:x.map(e=>(0,Q.jsxs)(Tc,{children:[(0,Q.jsx)(Ec,{$color:e,onClick:()=>re(e),title:e,type:`button`}),(0,Q.jsx)(Dc,{onClick:t=>{t.stopPropagation(),tc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(Dr,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(Sc,{children:[(0,Q.jsx)(Cc,{children:o(`color_history`)}),(0,Q.jsx)(wc,{children:S.map(e=>(0,Q.jsx)(Ec,{$color:e,onClick:()=>re(e),title:e,type:`button`},e))})]})]}),document.body)]})}var lc=A.button`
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
    ${Lr}
    ${Ur}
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
`,mc=A(Ga)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,hc=A.div`
    display: flex;
    gap: 5px;
`,gc=A(Ja)`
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
`,Oc=`#64748b`;function kc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ac({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=M(),[c,l]=(0,q.useState)(``),[u,d]=(0,q.useState)(`#2dd4bf`),f=(0,q.useRef)(null);Wt(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ua.createPortal)((0,Q.jsxs)(jc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(Mc,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(Nc,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:11})})]}),(0,Q.jsxs)(Pc,{children:[p.length===0&&(0,Q.jsx)(Lc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Fc,{children:[(0,Q.jsx)(cc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(Ic,{$color:t,$ink:kc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(An,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(Rc,{children:[(0,Q.jsx)(cc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(zc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(Bc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var jc=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Ur}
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
`,zc=A(Ja)`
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
`;function Vc({path:e,name:t,isDirectory:n,size:r=18}){let i=qe(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(ar,{size:r}):(0,Q.jsx)(sa,{name:oa(t),size:r})}var Hc=`application/x-yafm-paths`,Uc=[Hc,`text/uri-list`];function Wc(e){return e?.types.some(e=>Uc.includes(e.toLowerCase()))??!1}function Gc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Hc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(qc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Kc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function qc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Kc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Jc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Yc(e,t,n=!0){e.dataTransfer.setData(Hc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Jc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Xc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=M(),[h,g]=(0,q.useState)(()=>new Set),[_,v]=(0,q.useState)(!1),y=(0,q.useRef)(null),b=(0,q.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),x=(0,q.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),S=(0,q.useRef)(null);if((0,q.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Wc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Gc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},k=e=>{let t=y.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},ee=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&(c(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,a,!0),r.length>0&&p(r,a,!1),g(new Set)},re=(e,t)=>{let n=h.has(e.path);return(0,Q.jsxs)(sl,{$checked:n,draggable:!0,onClick:()=>E(e.path),onDragStart:r=>{Yc(r,n&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,Q.jsx)(cl,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:n&&(0,Q.jsx)(An,{size:8})}),(0,Q.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,Q.jsxs)(ll,{children:[(0,Q.jsx)(ul,{children:e.name}),(0,Q.jsx)(dl,{children:l(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},j=e=>{Wc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(Zc,{$dragging:_,"data-tray":`true`,ref:S,style:{left:i.x,top:i.y},onDragEnter:j,onDragOver:j,onDrop:e=>{let{paths:t}=Gc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,Q.jsxs)(Qc,{onPointerDown:O,onPointerMove:k,onPointerUp:ee,children:[(0,Q.jsxs)($c,{children:[(0,Q.jsx)(kr,{size:12}),m(`tray`),(0,Q.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,Q.jsxs)(el,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(tl,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Q.jsx)(tl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Q.jsx)(nl,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]})]}),(0,Q.jsxs)(rl,{children:[(0,Q.jsxs)(al,{children:[m(`in_this_app`),(0,Q.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,Q.jsx)(il,{children:m(`drag_files_or_folders_here`)}),e.map(e=>re(e,!0)),t.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(al,{$clipboard:!0,children:[m(`clipboard`),(0,Q.jsx)(It,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,Q.jsx)(ol,{children:m(`cut`)})]}),t.map(e=>re(e,n))]})]}),(0,Q.jsxs)(fl,{children:[(0,Q.jsx)(pl,{$plain:!0,disabled:b.length===0,onClick:A,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Q.jsx)(pl,{disabled:h.size===0||!a,onClick:ne,type:`button`,children:m(`move_here`)}),(0,Q.jsx)(pl,{$danger:!0,disabled:b.length===0,onClick:te,type:`button`,children:m(`remove`)})]})]})}var Zc=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Lr}
    ${Ur}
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
`,ml={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function hl(){return j.available?await j.request(`share.list`):ml}async function gl(e,t){return j.available?await j.request(`share.add`,{path:e,mode:t}):ml}async function _l(e){return j.available?await j.request(`share.remove`,{id:e}):ml}async function vl(e,t){return j.available?await j.request(`share.mode`,{id:e,mode:t}):ml}async function yl(){return j.available?(await j.request(`share.peers`)).peers??[]:[]}async function bl(){return j.available?(await j.request(`share.peers.refresh`)).peers??[]:[]}async function xl(e,t){j.available&&await j.request(`share.pair.start`,{host:e,port:t})}async function Sl(e,t){j.available&&await j.request(`share.pair.respond`,{requestId:e,accept:t})}async function Cl(e,t){j.available&&await j.request(`share.port`,{mode:t,port:e})}async function wl(e,t=0){let n=u(e);if(!n||!j.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await j.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:i(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:i(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Tl(e){let t=u(e);if(!t||!j.available)throw Error(`This shared file is only available in the desktop app.`);let n=await j.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function El(e){await Ce(await Tl(e))}async function Dl(){return j.available?await j.request(`share.certificate`):null}async function Ol(e,t){return await j.request(`share.certificate.import`,{path:e,password:t})}async function kl(){return await j.request(`share.certificate.reset`)}async function Al(){return j.available?(await j.request(`share.devices.clear`)).devices??[]:[]}async function jl(){return j.available?(await j.request(`share.devices.list`)).devices??[]:[]}async function Ml(e,t,n){return j.available?(await j.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Nl(e){return j.available?(await j.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Pl(){return j.available?(await j.request(`share.access.status`)).hasPassword:!1}async function Fl(e){return j.available?(await j.request(`share.access.password`,{password:e})).hasPassword:!1}function Il(e,t){let[n,r]=(0,q.useState)(e);(0,q.useEffect)(()=>{r(e)},[e]);let i=yn({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var Ll=200,Rl=3e3,zl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Bl=new Set,Vl={},Hl=`yafm.columnWidths`,Ul=`yafm.reset-column-widths`,Wl=64,Gl=720,Kl=160;function ql({listing:e,loading:t,error:n,find:r=_n,view:i,showImages:a,imageStripHeight:o=190,onImageStripHeight:s,onSort:l,onSetTags:u,onOpen:d,onOpenFile:f,onSelectEntry:p,onOpenExternally:h,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:y=zi(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=Bl,onTransfer:O,onAddToTray:k,platform:ee,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:j,onOpenAsArchive:ie,onAddToStartMenu:ae,onPaste:N,confirmDelete:oe=!1,previewVideoAudio:P=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:F,gridFooter:fe,allowBackgroundMenu:pe=!0,readOnly:I=!1,onSelectionChange:me,onSelectionCountChange:he,selectionMenuRequest:ge,selectionMenuId:_e,singleSelect:L=!1,pendingRename:R=null,pendingRenameToken:ve=0,selectMatchesToken:ye=0,selectRequest:be=null,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,busyPaths:z=Vl}){let B=M(),we=ta(),Te=(0,q.useRef)(null),Ee=(0,q.useRef)(null),De=(0,q.useRef)(null),Oe=(0,q.useRef)(0),ke=(0,q.useRef)(null),Ae=(0,q.useRef)(null),je=(0,q.useRef)(0),Me=(0,q.useRef)(null),[Ne,Pe]=(0,q.useState)({top:0,height:640}),V=(0,q.useRef)(null),Fe=(0,q.useRef)(!1),Ie=(0,q.useRef)(!1),Re=(0,q.useRef)(null),ze=(0,q.useRef)(null),[Be,Ve]=(0,q.useState)(null),He=Il(o,s),[Ue,We]=(0,q.useState)(Ll),[Ge,Ke]=(0,q.useState)(()=>new Set),[qe,Je]=(0,q.useState)(()=>$t(Hl)??{}),Ye=(0,q.useRef)(Ge),Xe=(0,q.useRef)([]);Ye.current=Ge,(0,q.useEffect)(()=>me?.([...Ge]),[Ge,me]),(0,q.useEffect)(()=>he?.(Ge.size),[Ge,he]),(0,q.useEffect)(()=>{let e=ge;if(!e||e.token===$e.current)return;$e.current=e.token;let t=[...Ye.current].filter(e=>!Li(z,e));t.length!==0&&(Qe({x:e.x,y:e.y,paths:t,background:!1}),gt().then(vt,()=>vt(!1)))},[z,ge]);let[Ze,Qe]=(0,q.useState)(null),$e=(0,q.useRef)(0),[et,tt]=(0,q.useState)(null),[nt,it]=(0,q.useState)(null),[at,ot]=(0,q.useState)(null),[st,ct]=(0,q.useState)(null),lt=(0,q.useRef)(st);lt.current=st;let ut=(0,q.useRef)(0),dt=(0,q.useRef)(ue);dt.current=ue;let[pt,mt]=(0,q.useState)(()=>{let e=Ht(`yafm.preview.width`,320);return e>=220?e:320}),ht=(0,q.useCallback)(e=>{mt(e),en(`yafm.preview.width`,e)},[]),[_t,vt]=(0,q.useState)(!1),xt=(0,q.useCallback)((e,t)=>{let n=[...Ye.current];n.length!==0&&(Qe({x:e,y:t,paths:n,background:!1}),gt().then(vt,()=>vt(!1)))},[]);(0,q.useEffect)(()=>{if(_e)return rn(_e,Ge.size>0?xt:null),()=>rn(_e,null)},[_e,Ge,xt]),(0,q.useEffect)(()=>{Ke(new Set),ct(null),Qe(null),V.current=null},[e?.path]),(0,q.useEffect)(()=>{Ke(new Set),ct(null),V.current=null},[C]);let St=r.query.length>0,Ct=(0,q.useMemo)(()=>zl.filter(e=>i.columns?.includes(e.id)),[i.columns]),wt=i.columns?.includes(`linkTarget`)??!1,Ot=(0,q.useCallback)(e=>Math.min(Gl,Math.max(Wl,qe[e.id]??e.width)),[qe]),At=(0,q.useMemo)(()=>`minmax(160px, 1fr) ${Ct.map(e=>`${Ot(e)}px`).join(` `)}`.trim(),[Ct,Ot]),jt=(0,q.useRef)(null),H=(0,q.useRef)(null),Mt=()=>Math.floor(H.current?.getBoundingClientRect().width??Kl),Nt=e=>{let t=Ct[0];t&&(e.preventDefault(),e.stopPropagation(),jt.current={left:{id:t.id,start:Ot(t)},startX:e.clientX,nameStart:Mt()})},It=(e,t)=>{let n=Ct[t],r=Ct[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),jt.current={left:{id:n.id,start:Ot(n)},right:{id:r.id,start:Ot(r)},startX:e.clientX,nameStart:0})},Lt=e=>Je(t=>{let n={...t};return delete n[e],Qt(Hl,n),n});(0,q.useEffect)(()=>{let e=e=>{let t=jt.current;if(!t)return;let n=e.clientX-t.startX;Je(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Kl),i=Math.min(Math.min(Gl,t.left.start+r),Math.max(Wl,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Gl,Math.max(Wl,t.left.start+n)),a=Math.min(Math.min(Gl,r-Wl),Math.max(Math.max(Wl,r-Gl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{jt.current&&(jt.current=null,Je(e=>(Qt(Hl,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,q.useEffect)(()=>{let e=()=>Je(()=>(Qt(Hl,{}),{}));return window.addEventListener(Ul,e),()=>window.removeEventListener(Ul,e)},[]);let U=(0,q.useMemo)(()=>({query:r?.query??``,matchCase:r?.matchCase??!1,regex:r?.regex??!1}),[r?.query,r?.matchCase,r?.regex]),zt=r?.mode??`dim`,Bt=(0,q.useDeferredValue)(U),Ut=(0,q.useRef)(null),W=(0,q.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,i.sort===`size`||i.sort===`items`?e.folderSizes:null,i.sort===`size`||i.sort===`items`?e.counts:null,St,Bt,zt,we,i.sort,i.sortDescending,B,D],a=r=>{let i=r.isDirectory?na(we,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:St?tn(a,Bt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Ut.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(i.sort===`modified`||i.sort===`created`),u=eu(i,e,B),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=a(e.entries[n]);St&&zt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?tu([...o.rows,...t],i,e,B):nu(o.rows,t,u)}else{let t=e.entries.map(a).filter(e=>!St||zt===`dim`||e.ranges!==null);d=l?t:tu(t,i,e,B)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,i.sort===`size`||i.sort===`items`?e?.folderSizes:null,i.sort===`size`||i.sort===`items`?e?.counts:null,St,Bt,zt,we,i.sort,i.sortDescending,B,D]);Xe.current=W,(0,q.useEffect)(()=>{ye!==0&&Ke(new Set(Xe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[ye]);let Wt=Math.max(40,i.iconSize+20),Gt=(xe!==void 0||Se!==void 0)&&!St?Math.max(W.length,e?.total??0):W.length,Kt=Math.min(Math.max(0,Math.floor(Ne.top/Wt)-4),Gt),qt=Math.min(Gt,Kt+Math.ceil(Ne.height/Wt)+10),Jt=Math.min(qt,W.length),Yt=(0,q.useMemo)(()=>W.slice(Math.min(Kt,W.length),Jt),[W,Kt,Jt]),Xt=Math.max(0,qt-Math.max(Kt,W.length));(0,q.useEffect)(()=>{W.length===0||Gt<=W.length||(Kt>=W.length?Se?Se():xe?.():qt>=W.length&&xe?.())},[xe,Se,W.length,Gt,Kt,qt]),(0,q.useEffect)(()=>{let e=Ae.current;if(!e||i.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[i.mode]),(0,q.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&Ae.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,q.useEffect)(()=>{if(r.currentPath){if(i.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===r.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Te.current?.scrollIntoView({block:`nearest`})}},[r.currentPath,i.mode,W,Wt]);let[Zt,sn]=(0,q.useState)({section:0,line:0}),[cn,ln]=(0,q.useState)({columns:0,header:44,gap:10,margin:22}),fn=(0,q.useRef)(null),gn=i.mode===`grid`,yn=(0,q.useMemo)(()=>{if(!gn)return[];if(!de)return dn(W,hn,e=>e.entry);let e=[];for(let t of W){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,gn,de]);(0,q.useLayoutEffect)(()=>{let e=Re.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:cn.margin;ln(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,bn]=(0,q.useState)(0);(0,q.useEffect)(()=>{let e=Re.current;if(!e||i.mode!==`grid`)return;let t=new ResizeObserver(()=>bn(e=>e+1));return t.observe(e),()=>t.disconnect()},[i.mode]);let Sn=(0,q.useMemo)(()=>{let e=i.gridSize,t=Math.max(1,cn.columns),{header:n,gap:r,margin:a}=cn,o=0;return{items:yn.map((i,s)=>{let c=Math.ceil(i.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:i,start:o,height:n+l};return o=u.start+u.height+(s===yn.length-1?0:a),u}),tile:e,columns:t,header:n,gap:r,margin:a,total:o}},[yn,cn,i.gridSize]),Cn=(0,q.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Sn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Zt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Zt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Sn,Zt]),Tn=(0,q.useRef)(null);(0,q.useLayoutEffect)(()=>{let e=Re.current,t=fn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=mu(Sn,Math.max(0,r-e.clientHeight/2));sn(e=>e.section===i.section&&e.line===i.line?e:i)},[Sn.columns,Sn.tile,Sn.header,Sn.gap,Sn.margin]),(0,q.useLayoutEffect)(()=>{let e=Tn.current,t=Re.current,n=fn.current;if(Tn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Zt]);let En=(0,q.useRef)(0),Dn=(0,q.useCallback)(e=>{En.current===0&&(En.current=requestAnimationFrame(()=>{En.current=0;let t=fn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Cn;if(r<a-2||r+i*1.5>a+o){let e=mu(Sn,Math.max(0,r-i));sn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[Sn,Cn,xe]);(0,q.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),En.current!==0&&cancelAnimationFrame(En.current)},[]);let On=(0,q.useCallback)(e=>{for(let t=0;t<Sn.items.length;t++){let n=Sn.items[t].section.items.findIndex(t=>b(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/Sn.columns),i=Sn.items[t].start+(r>0?Sn.header+r*(Sn.tile+Sn.gap):0);return Tn.current={top:i},sn({section:t,line:r}),!0}return!1},[Sn]),kn=(0,q.useCallback)(e=>{let t=e.filter(e=>W.some(t=>b(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=W.findIndex(e=>b(e.entry.fullPath,n));return Ke(new Set(t)),V.current=n,i.mode===`list`&&Ae.current&&r>=0?Ae.current.scrollTo({top:Math.max(0,r*Wt-Ae.current.clientHeight/2),behavior:`instant`}):On(n),!0},[W,Wt,i.mode,On]);(0,q.useEffect)(()=>{let e=Ee.current;e&&e.length!==0&&kn(e)&&(Ee.current=null)},[kn]);let jn=(0,q.useRef)(0);(0,q.useEffect)(()=>{be&&b(be.directory,e?.path??``)&&be.token!==jn.current&&kn(be.paths)&&(jn.current=be.token)},[be,e?.path,kn]),(0,q.useEffect)(()=>{Tn.current=null,sn({section:0,line:0}),Re.current&&Re.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,q.useEffect)(()=>{Zt.section<yn.length||(Tn.current=null,sn({section:0,line:0}),Re.current&&Re.current.scrollTo({top:0,behavior:`instant`}))},[yn.length,Zt.section]),(0,q.useEffect)(()=>{r.currentPath&&i.mode===`grid`&&On(r.currentPath)},[r.currentPath,On,i.mode]);let Mn=(0,q.useMemo)(()=>a?W.filter(e=>!e.entry.isDirectory&&Vt(e.entry.name)):[],[W,a]),Nn=Mn.length,Pn=(0,q.useMemo)(()=>Mn.map(e=>e.entry.fullPath),[Mn]),Fn=(0,q.useMemo)(()=>Mn.slice(0,Ue),[Mn,Ue]),In=(0,q.useMemo)(()=>a?dn(Fn,vn,e=>e.entry):[],[Fn,a]),Ln=(0,q.useMemo)(()=>In.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[In]),Rn=Pn.filter(e=>Ge.has(e)).length,zn=Pn.length>0&&Rn===Pn.length,Bn=Rn>0&&!zn;(0,q.useEffect)(()=>{We(Ll),De.current=null,window.clearTimeout(Oe.current)},[e?.path]),(0,q.useEffect)(()=>{a&&i.mode===`list`||(Fe.current=!1)},[a,i.mode]);let Vn=(0,q.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),Hn=(0,q.useMemo)(()=>gn?yn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Vn,[Vn,gn,yn]),Un=W.length>0&&Ge.size>=W.length,Wn=Ge.size>0&&!Un,Gn=!Ce||St||(e?.entries.length??0)>=(e?.total??0),Kn=e=>{if(L)return;if(!Gn){De.current=e,Ce?.(),window.clearTimeout(Oe.current),Oe.current=window.setTimeout(()=>{De.current&&(De.current=null,Ke(new Set(Xe.current.map(e=>e.entry.fullPath))))},Rl);return}let t=e===`rows`?Vn:Pn;window.clearTimeout(Oe.current),De.current=null,Ke(new Set(t)),V.current=t[0]??null};(0,q.useEffect)(()=>{let e=De.current;if(!e||!Gn)return;window.clearTimeout(Oe.current),De.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):Pn;Ke(new Set(t)),V.current=t[0]??null},[Pn,W,Gn]);let qn=()=>{L||(Un?er():Kn(`rows`))},Jn=(0,q.useCallback)((e,t)=>{L||e.length===0||(Ke(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(V.current=e[0]??null))},[L]),Yn=e?.path??``,Xn=(0,q.useCallback)((e,t)=>{if(L){V.current=t,Ke(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ke(r=>{if(e.shiftKey&&V.current!==null){let e=Vn.indexOf(V.current),i=Vn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Vn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),V.current=t,e}return V.current=t,new Set([t])})},[Vn,L]),Zn=(0,q.useCallback)((e,t)=>{Ie.current=!1,Xn(e,t)},[Xn]),Qn=(0,q.useCallback)((e,t)=>{Ie.current=!0,Xn(e,t)},[Xn]),$n=(0,q.useCallback)(e=>{L?(V.current=e,Ke(new Set([e]))):(V.current=e,Ke(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[L]),er=(0,q.useCallback)(()=>{V.current=null,Ie.current=!1,De.current=null,window.clearTimeout(Oe.current),Ke(new Set)},[]);(0,q.useEffect)(()=>{if(ve===0||!R||ut.current===ve||!e?.entries.some(e=>e.fullPath===R))return;ut.current=ve,V.current=R,Ke(new Set([R])),ct({path:R,value:g(R)});let t=W.findIndex(e=>e.entry.fullPath===R),n=Ae.current;if(!(t<0||!n)){if(i.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(R)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,e,R,ve,Wt,W,i.mode]),(0,q.useEffect)(()=>{if(!st)return;let e=W.findIndex(e=>e.entry.fullPath===st.path),t=Ae.current;if(!(e<0||!t)){if(i.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(st.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,st,Wt,W,i.mode]);let tr=(0,q.useCallback)(()=>Qe(null),[]),nr=(0,q.useCallback)((e,t)=>{Li(z,e.fullPath)||(e.isDirectory?d(e.fullPath,qi(t)):f?.(e.fullPath,qi(t)))},[z,d,f]),rr=(0,q.useCallback)((e,t,n)=>{Li(z,e.fullPath)||Ve({entry:e,x:t,y:n})},[z]),ir=(0,q.useRef)(null),ar=(0,q.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=Ge.has(n)?[...Ge]:[n];r.some(e=>Li(z,e))?e.preventDefault():Yc(e,r)},[z,Ge]),or=(0,q.useCallback)(e=>{if(!Wc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);ir.current=t?.dataset.directory===`true`?t.dataset.path??Yn:Yn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Yn]),sr=(0,q.useCallback)(e=>{if(I)return;let{paths:t,move:n}=Gc(e),r=ir.current??Yn;ir.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[Yn,O,I]),cr=(0,q.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),I||Li(z,t??Yn)||!t&&!pe||t&&Li(z,t))return;let n=Ye.current;t&&!n.has(t)&&Ke(new Set([t])),t&&(V.current=t);let r=t?n.has(t)?[...n]:[t]:[];Qe({x:e.clientX,y:e.clientY,paths:r,background:!t}),gt().then(vt,()=>vt(!1))},[pe,z,Yn]),lr=(0,q.useCallback)(()=>w?.(),[w]),ur=(e,t)=>{V.current=e,Ke(new Set([e])),t&&ct({path:e,value:g(e)}),lr()},dr=et&&(0,Q.jsx)(fo,{initialDirectory:Yn,initialName:et.name,onCancel:()=>tt(null),onCompress:async e=>{let t=await Et(et.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Le(t.error??B(`could_not_create_the_archive`)),!1):(ur(t.path,!1),!0)}}),fr=nt&&(0,Q.jsx)(Do,{confirmLabel:B(`git_commit`),initial:``,onCancel:()=>it(null),onConfirm:e=>{let t=nt;it(null),Ta(Yn,e,t).then(e=>{e.ok?lr():Le(e.message??B(`git_operation_failed`))})},title:B(`git_commit_message`)}),pr=async(e,t=!1)=>{let n=e.filter(e=>!Li(z,e));if(n.length===0)return;let r=t;if(e.some(c)){let t=[];for(let n of e)if(!c(n))t.push(n);else{if(Xe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Le(B(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Tl(n))}catch(e){Le(e instanceof Error?e.message:B(`the_file_could_not_be_copied`));return}}n=t,r=!1}await kt(n,r)&&(vt(!0),E?.())},mr=async e=>{if(!e||Li(z,e))return;let t=await Ft(e);t.cancelled||(t.ok?(Ee.current=t.created,lr(),N?.()):Le(B(`nothing_on_the_clipboard_could_be_pasted_here`)))},hr=async(e,t=!1)=>{if(!Yn)return;let n=e===null?await bt(Yn,t):await Tt(Yn,e);!n.ok||n.path===null?Le(n.error??B(`could_not_create_the_item`)):(V.current=n.path,Ke(new Set([n.path])),ct({path:n.path,value:g(n.path)}),lr())},gr=e=>{Li(z,e.fullPath)||(Ke(new Set([e.fullPath])),V.current=e.fullPath,ct({path:e.fullPath,value:e.name}))},_r=(0,q.useCallback)(e=>ct(t=>t&&{...t,value:e}),[]),vr=(0,q.useCallback)(()=>ct(null),[]),yr=(0,q.useCallback)(async()=>{let e=lt.current;if(ct(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Li(z,e.path))return;let r=await Pt(e.path,t);r.ok?(er(),r.path&&T?.(e.path,r.path),lr(),window.setTimeout(()=>lr(),250)):Le(r.error??B(`could_not_rename_the_entry`))},[z,er,T,lr,B]),br=async(e,t=!1)=>{let n=e.filter(e=>!Li(z,e));if(n.length===0||(t||oe)&&!await xr(n,t))return;let r=t,i=await Dt(n,r);if(!i.ok&&i.needsPermanent){if(!await xr(n,!0))return;r=!0,i=await Dt(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Sr(n,r,i.running??[],!1))return;i=await Dt(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Sr(n,r,i.running??[],!0);else if(i.ok)er(),lr();else{if(i.cancelled){lr();return}Le(i.error??B(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},xr=(0,q.useCallback)((e,t)=>new Promise(n=>ot({paths:e,permanent:t,resolve:n})),[]),Sr=(0,q.useCallback)((e,t,n,r)=>new Promise(i=>ot({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Cr=(0,q.useCallback)(e=>{ot(t=>(t?.resolve(e),null))},[]),wr=(0,q.useCallback)(()=>Ie.current&&ze.current!==null,[]),Tr=(0,q.useCallback)(()=>wr()?Ln:Hn,[wr,Ln,Hn]),Er=(0,q.useCallback)(e=>{let t=wr(),n=t?ze.current:i.mode===`grid`?Re.current:Ae.current;if(!n||!t&&i.mode===`list`&&(e===`left`||e===`right`))return;let r=Tr();if(r.length===0)return;let a=V.current&&r.includes(V.current)?V.current:Ge.size===1?[...Ge][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=a?o.find(e=>e.dataset.path===a):void 0,c=a?r.indexOf(a):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Yl(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ke(new Set([u])),V.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Tr,Ge,wr,i.mode]);(0,q.useEffect)(()=>{if(!S||Ze)return;let e=e=>{if(Qi(e.target))return;dt.current?.();let t=Ji(e),n=[...Ge],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Er(t.slice(5));else if(t===`home`||t===`end`){let n=Tr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ke(new Set([r])),V.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Z(y,`copy`,t)&&i(()=>{n.length>0&&pr(n)}),!I&&Z(y,`duplicate`,t)&&i(()=>{n.length!==0&&Yn&&rt(n,Yn,!1).then(e=>{e.ok&&(e.created.length>0&&Ke(new Set(e.created)),lr())})}),Z(y,`cut`,t)&&i(()=>{n.length>0&&pr(n,!0)}),!I&&Z(y,`paste`,t)&&i(()=>void mr(Yn)),!I&&Z(y,`delete`,t)&&i(()=>{n.length>0&&br(n)}),!I&&Z(y,`deletePermanently`,t)&&i(()=>{n.length>0&&br(n,!0)}),Z(y,`selectAll`,t)&&i(()=>{Kn(Fe.current&&a&&Pn.length>0?`previews`:`rows`)}),Z(y,`invertSelection`,t)&&i(()=>{Ke(new Set(Vn.filter(e=>!Ge.has(e)))),V.current=Vn[0]??null}),!I&&Z(y,`rename`,t)&&r&&i(()=>void gr(r)),Z(y,`open`,t)&&r&&!Li(z,r.fullPath)&&i(()=>{r.isDirectory?d(r.fullPath):f?.(r.fullPath)}),!I&&Z(y,`newFolder`,t)&&i(()=>void hr(null)),!I&&Z(y,`terminal`,t)&&i(()=>void yt(Yn)),!I&&Z(y,`properties`,t)&&i(()=>void ft(n.length>0?n:Yn?[Yn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Vn,z,pr,hr,Yn,S,Ze,d,f,Tr,mr,Pn,I,br,gr,W,Ge,y,a,Er]);let Dr=at?.running?(0,Q.jsx)(Fo,{confirmLabel:at.permanent?B(`delete`):B(`move`),message:at.blocked?B(`programs_are_using_target_close_them_and_try_again`,{programs:gu(at.programs),target:at.paths.length===1?B(`this_item`):B(`count_items`,{count:at.paths.length})}):B(`programs_are_using_target_continue`,{programs:gu(at.programs),target:at.paths.length===1?B(`this_item`):B(`count_items`,{count:at.paths.length})}),onCancel:()=>Cr(!1),onConfirm:at.blocked?void 0:()=>Cr(!0),programs:at.programs??[]}):at?(0,Q.jsx)(wo,{confirmLabel:at.permanent?B(`delete`):B(`move`),danger:at.permanent,message:at.permanent?B(`permanently_delete_target_this_cannot_be_undone`,{target:at.paths.length===1?B(`this_item`):B(`count_items`,{count:at.paths.length})}):B(`move_target_to_the_recycle_bin`,{target:at.paths.length===1?B(`this_item`):B(`count_items`,{count:at.paths.length})}),onCancel:()=>Cr(!1),onConfirm:()=>Cr(!0),open:!0,title:at.permanent?B(`delete_permanently`):B(`move_to_the_recycle_bin`)}):null,G=(0,q.useMemo)(()=>{if(!e||Ge.size===0)return null;let t=Vn.find(e=>Ge.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Vn,e,W,Ge]),K=(0,q.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:g(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:B(`type`),value:B(`folder`)},{label:B(`location`),value:e.parent??`—`},{label:B(`path`),value:e.path},{label:B(`size`),value:m(t)},{label:B(`items`),value:x(B,n,`k_1_item`,`count_items`)},{label:B(`modified`),value:`—`},{label:B(`created`),value:`—`},{label:B(`attributes`),value:`—`}]}},[e,B]),Or=(0,q.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:B(`type`),value:$(G.name,G.isDirectory,G.linkTarget,B)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:B(`git`),value:B(`git_repository`)}]:[],...G.isEncrypted?[{label:B(`encryption`),value:B(`password_required`)}]:[],{label:B(`extension`),value:G.isDirectory?`—`:i},{label:B(`location`),value:e.path},{label:B(`full_path`),value:G.fullPath},{label:B(`size`),value:G.isDirectory?t===void 0?`—`:m(t):m(G.size)},...G.isDirectory?[{label:B(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:B(`modified`),value:te(G.modified),time:G.modified},{label:B(`created`),value:te(G.created),time:G.created},{label:B(`link_status`),value:G.linkTarget==null?G.linkCount>1?B(`hard_link`):`—`:G.linkValid?`ok`:B(`broken`)},...G.linkTarget?[{label:B(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:B(`links`),value:String(G.linkCount)}]:[],{label:B(`attributes`),value:[G.isHidden?B(`hidden`):``,G.isSystem?B(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:B(`tags`),value:n.join(`, `)}]:[]]}},[e,G,B]),kr=Ze?.paths.length===1?Ze.paths[0]:null,Ar=kr?W.find(e=>e.entry.fullPath===kr)?.entry:void 0,jr=Ar?{path:Ar.fullPath,isDirectory:Ar.isDirectory}:null,Mr=(0,q.useMemo)(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Ze?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Ze,W]),Nr=Or??K,Pr=(0,q.useRef)(le);Pr.current=le,(0,q.useEffect)(()=>{Pr.current?.(Nr)},[le,Nr]);let Fr=ce&&Nr&&(0,Q.jsx)($o,{info:Nr,onWidth:ht,selectionNote:Ge.size>1?x(B,Ge.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:P,videoAutoplay:se,width:pt});return n&&!e?(0,Q.jsx)(ud,{children:(0,Q.jsx)(fd,{children:n})}):!e&&!t?(0,Q.jsx)(ud,{children:(0,Q.jsx)(dd,{children:B(`nothing_selected`)})}):i.mode===`grid`?(0,Q.jsxs)(Nu,{onPointerDown:ue,children:[(0,Q.jsxs)(Pu,{children:[(0,Q.jsxs)(pn,{ref:Re,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||er()},onContextMenu:e=>cr(e),onDragOver:or,onDragStart:ar,onDrop:sr,onScroll:e=>{let t=e.currentTarget;F?.(t),Dn(t)},children:[_&&W.length>0&&(0,Q.jsxs)(mn,{children:[(0,Q.jsx)(un,{$checked:!L&&Un,$partial:!L&&Wn,"aria-label":B(Un?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),qn()},title:B(Un?`select_none`:`select_all`),type:`button`,children:Un?(0,Q.jsx)(An,{size:10}):Wn?(0,Q.jsx)(on,{}):null}),(0,Q.jsx)(`span`,{children:B(Un?`select_none`:`select_all`)})]}),t&&!e?(0,Q.jsx)(Rt,{$size:i.gridSize,children:(0,Q.jsx)(xu,{size:i.gridSize})}):(0,Q.jsxs)(`div`,{ref:fn,children:[(0,Q.jsx)(Ru,{"aria-hidden":`true`,style:{height:Cn.top}}),(0,Q.jsx)(Cu,{busyPaths:z,counts:e?.counts,currentPath:St?r.currentPath:null,groups:Cn.parts,gridSize:i.gridSize,innerRef:Te,onContextMenu:cr,onOpen:d,onOpenFile:f,onRenameCancel:vr,onRenameChange:_r,onRenameCommit:yr,onSelect:Zn,onToggle:$n,onTogglePaths:L?void 0:Jn,openOnSingleClick:v,renaming:st,searching:St,selected:Ge,showCheckboxes:_,showTarget:wt}),(0,Q.jsx)(Ru,{"aria-hidden":`true`,style:{height:Math.max(0,Cn.total-Cn.top-Cn.height)}})]}),!t&&e&&W.length===0&&(0,Q.jsx)(ld,{children:(0,Q.jsx)(dd,{children:n??(St&&r.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`))})}),fe]}),Ze&&(0,Q.jsx)(Ba,{canPaste:_t,directory:Yn,platform:ee,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:j,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:ur,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:lr,onGitCommit:it,onClose:tr,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:pr,onCreateFile:e=>void hr(e),onCreateFolder:e=>void hr(null,e),onDelete:br,onOpen:d,onOpenFile:f,onPaste:mr,onRefresh:lr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&gr(t)},shortcuts:y,target:jr,targets:Mr}),dr,fr,Dr]}),Fr]}):(0,Q.jsxs)(Nu,{onPointerDown:ue,children:[(0,Q.jsxs)(Pu,{children:[(0,Q.jsxs)(Fu,{"data-scrollbar":`none`,onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:At},children:[(0,Q.jsxs)(Ou,{ref:H,children:[_&&(0,Q.jsx)(un,{$checked:!L&&Un,$partial:!L&&Wn,"aria-label":B(Un?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),qn()},title:B(Un?`select_none`:`select_all`),type:`button`,children:Un?(0,Q.jsx)(An,{size:10}):Wn?(0,Q.jsx)(on,{}):null}),(0,Q.jsxs)(Iu,{onClick:()=>l(`name`),type:`button`,children:[B(`name`),Jl(i,`name`)]}),(0,Q.jsx)(Au,{"aria-label":B(`resize_column`),onDoubleClick:()=>Ct[0]&&Lt(Ct[0].id),onPointerDown:Nt,role:`separator`})]}),Ct.map((e,t)=>(0,Q.jsxs)(ku,{children:[(0,Q.jsxs)(Iu,{onClick:()=>l(e.id),type:`button`,children:[B(e.label),Jl(i,e.id)]}),t<Ct.length-1&&(0,Q.jsx)(Au,{"aria-label":B(`resize_column`),onDoubleClick:()=>Lt(e.id),onPointerDown:e=>It(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(Lu,{onClick:e=>{e.target===e.currentTarget&&er()},onContextMenu:e=>cr(e),onDragOver:or,onDragStart:ar,onDrop:sr,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[t&&!e?(0,Q.jsx)(yu,{template:At,columns:Ct.length}):(0,Q.jsxs)(Q.Fragment,{children:[Kt>0&&(0,Q.jsx)(`div`,{style:{height:Kt*Wt}}),Yt.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(Tu,{busy:Li(z,n),current:St&&n===r.currentPath,dim:St&&t.ranges===null,height:Wt,iconSize:i.iconSize,innerRef:Te,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:cr,onOpen:nr,onRenameCancel:vr,onRenameChange:_r,onRenameCommit:yr,onSelect:Zn,onTagEdit:rr,onToggle:$n,openOnSingleClick:v,renaming:st?.path===n?{value:st.value}:null,row:t,selected:Ge.has(n),showCheckboxes:_,showTarget:wt,template:At,visible:Ct},n)}),Xt>0&&Array.from({length:Xt},(e,t)=>(0,Q.jsx)(bu,{height:Wt},`pending-${t}`)),qt<Gt&&(0,Q.jsx)(`div`,{style:{height:(Gt-qt)*Wt}})]}),!t&&e&&W.length===0&&(0,Q.jsx)(ud,{children:(0,Q.jsx)(dd,{children:n??(St&&r.mode===`hide`?B(`no_entries_match_the_search`):B(`this_folder_is_empty`))})})]}),a&&Mn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(nn,{onDoubleClick:He.reset,onPointerDown:He.onPointerDown,onPointerMove:He.onPointerMove,onPointerUp:He.onPointerUp,title:B(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(xn,{onPointerEnter:()=>{Fe.current=!0},onPointerLeave:()=>{Fe.current=!1},style:{height:He.height},children:[(0,Q.jsxs)(an,{children:[_&&!L&&Pn.length>0&&(0,Q.jsx)(un,{$checked:zn,$partial:Bn,"aria-label":B(zn?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),zn?(De.current=null,Jn(Pn,!1)):Kn(`previews`)},title:B(zn?`select_none`:`select_all`),type:`button`,children:zn?(0,Q.jsx)(An,{size:10}):Bn?(0,Q.jsx)(on,{}):null}),B(`preview`),(0,Q.jsx)(wn,{children:Nn>Ue?`${Fn.length} / ${Nn}`:Nn})]}),(0,Q.jsx)(pn,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||er()},onContextMenu:e=>cr(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||We(e=>e<Nn?Math.min(Nn,e+Ll):e)},children:(0,Q.jsx)(Cu,{busyPaths:z,counts:e?.counts,currentPath:St?r.currentPath:null,groups:In,gridSize:i.gridSize,onContextMenu:cr,onOpen:d,onOpenFile:f,onSelect:Qn,onToggle:$n,onTogglePaths:L?void 0:Jn,openOnSingleClick:v,searching:St,selected:Ge,showCheckboxes:_,showTarget:wt})})]})]}),Be&&e&&(0,Q.jsx)(Ac,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Be.entry.name,e,t),onClose:()=>Ve(null),tags:e.tags[Be.entry.name]??[],x:Be.x,y:Be.y}),Ze&&(0,Q.jsx)(Ba,{canPaste:_t,directory:Yn,platform:ee,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:j,onOpenAsArchive:ie,onAddToStartMenu:ae,onArchiveCreated:ur,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:lr,onGitCommit:it,onClose:tr,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:pr,onCreateFile:e=>void hr(e),onCreateFolder:e=>void hr(null,e),onDelete:br,onOpen:d,onOpenExternally:h,onOpenFile:f,onSelectEntry:p,onPaste:mr,onRefresh:lr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&gr(t)},shortcuts:y,target:jr,targets:Mr}),dr,fr,Dr]}),Fr]})}function Jl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Yl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Xl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Zl(e,t,n,r){switch(t.sort){case`type`:return $(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Ql(e,t){return e(t===`move`?`moving`:`deleting`)}function $l(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function eu(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Zl(r.entry,e,t,n),o=Zl(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Xl.compare(String(a),String(o));return e.sortDescending?-s:s}}function tu(e,t,n,r){let i=new Map(e.map(e=>[e,Zl(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Xl.compare(String(r),String(a));return t.sortDescending?-o:o})}function nu(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function ru(e,t,n,r,i){switch(e){case`type`:return $(t.name,t.isDirectory,t.linkTarget,i);case`size`:return _u(t,n);case`modified`:return te(t.modified);case`created`:return te(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function iu(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function au(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(iu(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function ou(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function su(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function cu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(iu(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${su(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${su(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function lu(e,t){return`${e(`git_changes_inside`)}\n${cu(e,t)}`}function uu({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(cd,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var du=new WeakMap,fu=new Map;function pu(e){let t=fu.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=du.get(n.target);du.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),fu.set(e,t)),t}function mu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function hu(e,t,n){let r=pu(n);return du.set(e,t),r.observe(e),()=>{du.delete(e),r.unobserve(e)}}function gu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function _u(e,t){if(!e.isDirectory)return m(e.size);let n=t[e.name];return n===void 0?`—`:m(n)}function vu({entry:e,size:t=18}){let n=M(),r=(0,q.useRef)(null),[i,a]=(0,q.useState)(!1);(0,q.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return hu(e,()=>a(!0),`250px`)}},[i]);let o=qe(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Ae(s);return(0,Q.jsxs)(Eu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(sa,{name:e.iconSource.slice(5),size:t}):c?(0,Q.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Q.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Q.jsx)(ar,{size:t}):(0,Q.jsx)(sa,{name:oa(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(Du,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(fr,{size:Math.max(8,Math.round(t*.52))})})]})}function yu({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(zu,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(Uu,{children:[(0,Q.jsx)(Vu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Vu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(Vu,{style:{width:t%2==0?44:92}},t))]},r))})}function bu({height:e}){return(0,Q.jsxs)(Bu,{style:{height:e},children:[(0,Q.jsx)(Vu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Vu,{style:{width:`34%`}})]})}function xu({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(Cn,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(Sn,{children:(0,Q.jsx)(Vu,{style:{height:e,width:e}})}),(0,Q.jsx)(Xt,{children:(0,Q.jsx)(Vu,{style:{height:9,width:`${t}%`}})})]},n))})}var Su=(0,q.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onOpenFile:b}){let x=M(),S=ta(),C=!e.entry.isDirectory&&Vt(e.entry.name),w=(0,q.useRef)(null),[T,E]=(0,q.useState)(!1);(0,q.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return hu(e,()=>E(!0),`400px`)}},[C,T]);let D=Me(C&&T?e.entry.fullPath:null,192,e.entry.modified),[O,k]=(0,q.useState)(!1),ee=C&&D!==null&&!O,te=e.entry.fullPath,A=n=>{t||(e.entry.isDirectory?y(te,qi(n)):b?.(te,qi(n)))};return(0,Q.jsxs)(Cn,{$busy:t!==null,$current:n,$dim:r,$image:ee,$selected:c,onClick:e=>{g(e,te),u&&A(e)},onContextMenu:e=>v(e,te),onDoubleClick:e=>{u||A(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":te,draggable:!d&&!t,children:[l&&(0,Q.jsx)(ju,{$checked:c,onClick:e=>{e.stopPropagation(),_(te)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,Q.jsx)(An,{size:10})}),(0,Q.jsxs)(Sn,{children:[ee?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>k(!0),src:D}):(0,Q.jsx)(U,{children:e.place&&S.useIcons?(0,Q.jsx)(Vs,{place:e.place,size:i}):(0,Q.jsx)(vu,{entry:e.entry,size:i})}),e.git&&(0,Q.jsx)(Xu,{code:e.git,mark:!0,title:e.entry.isDirectory?lu(x,e.git):cu(x,e.git)}),e.repository&&(0,Q.jsx)(Ku,{title:x(`git_repository`),children:(0,Q.jsx)(Vn,{size:9})})]}),(0,Q.jsxs)(Mu,{children:[d?(0,Q.jsx)(wu,{onCancel:()=>h?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,Q.jsx)(zt,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Gt,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(fr,{size:9}),x(`encrypted`)]}),t&&(0,Q.jsxs)(Gt,{gap:4,tone:`danger`,title:$l(x,t),children:[(0,Q.jsx)(Gu,{}),Ql(x,t)]}),e.cut&&(0,Q.jsxs)(ed,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Wn,{size:9}),x(`cut`)]}),(0,Q.jsx)(Zt,{children:e.entry.isDirectory?a===void 0?$(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:$(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:$(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:m(e.entry.size)})}),o&&e.entry.linkTarget&&(0,Q.jsxs)(nd,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(Rr,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Cu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=M();return(0,Q.jsx)(Q.Fragment,{children:t.map(t=>{let S=t.items.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.items.length<t.total;return(0,Q.jsxs)(gn,{children:[t.headerShown!==!1&&(0,Q.jsxs)(sn,{children:[l&&m&&!E&&S.length>0&&(0,Q.jsx)(un,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,Q.jsx)(An,{size:10}):T?(0,Q.jsx)(on,{}):null}),x(t.label),(0,Q.jsx)(bn,{children:t.total??t.items.length}),(0,Q.jsx)(cn,{})]}),(0,Q.jsx)(Rt,{$size:n,children:t.items.map(t=>(0,Q.jsx)(Su,{busy:Li(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:qt(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function wu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,q.useRef)(null);return(0,q.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(td,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Tu=(0,q.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=M(),E=ta(),D=e.entry.fullPath;return(0,Q.jsxs)(Hu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,Q.jsxs)(Uu,{children:[a&&(0,Q.jsx)(ln,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,Q.jsx)(An,{size:10})}),e.place&&E.useIcons?(0,Q.jsx)(Eu,{children:(0,Q.jsx)(Vs,{place:e.place,size:c})}):(0,Q.jsx)(vu,{entry:e.entry,size:c}),g?(0,Q.jsx)(wu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,Q.jsx)(Wu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(uu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Gt,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(fr,{size:9}),T(`encrypted`)]}),t&&(0,Q.jsxs)(Gt,{gap:4,tone:`danger`,title:$l(T,t),children:[(0,Q.jsx)(Gu,{}),Ql(T,t)]}),e.git&&(0,Q.jsx)(Xu,{code:e.git,title:e.entry.isDirectory?lu(T,e.git):cu(T,e.git)}),e.repository&&(0,Q.jsxs)(Gt,{tone:`violet`,title:T(`git_repository`),children:[(0,Q.jsx)(Vn,{size:9}),T(`git`)]}),e.cut&&(0,Q.jsxs)(ed,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Wn,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,Q.jsxs)(nd,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(Rr,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,Q.jsx)(rd,{children:t.id===`tags`?(0,Q.jsx)(id,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,Q.jsx)(ad,{$color:t,$ink:kc(t),children:e},e)}):(0,Q.jsx)(od,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(sd,{children:T(`broken`)}):t.id===`modified`?(0,Q.jsx)(ha,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)(ha,{value:e.entry.created}):ru(t.id,e.entry,f,p,T)},t.id))]})}),Eu=A.span`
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
`,Du=A.span`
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
`,Ou=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ku=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Au=A.span`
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
`,ju=A(ln)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Mu=A(Xt)`
    user-select: none;
`,Nu=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Pu=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Fu=A.div`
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
`,Iu=A.button`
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
`,Lu=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ru=A.div`
    flex: none;
`,zu=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Bu=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Vu=A.span`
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
`,Hu=A.div`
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
`,Uu=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Wu=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Gu(){return(0,Q.jsx)(Kt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Ku=A.span`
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
`;function qu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ju(e){return`color-mix(in srgb, ${qu(e)} 62%, var(--text-primary))`}function Yu(e,t){return`color-mix(in srgb, ${qu(e)} ${t}%, transparent)`}function Xu({code:e,title:t,mark:n=!1}){let r=n?$u:Qu;return(0,Q.jsx)(Zu,{$mark:n,title:t,children:au(e).map(t=>(0,Q.jsx)(r,{$tone:ou(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Zu=A.span`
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
`,Qu=A.span`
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
`,$u=A.span`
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
`,ed=A(Gt)`
    opacity: 0.85;
`,td=A.input`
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
`,nd=A.span`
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
`,rd=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,id=A.button`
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
`,ad=A.span`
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
`,od=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,sd=A.span`
    color: #fca5a5;
`,cd=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ld=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ud=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,dd=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,fd=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,pd=A.button`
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
`,md=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${Lr}
    ${Or}
`,hd=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,gd=A.span`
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
`,_d=A.button`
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
`,vd=A.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,yd=50,bd=160;function xd({git:e}){let t=M(),n=(0,q.useRef)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(0),a=(0,q.useRef)(!1),[o,s]=(0,q.useState)(!1),[c,l]=(0,q.useState)(null),[u,d]=(0,q.useState)([]),[f,p]=(0,q.useState)(!1),[m,h]=(0,q.useState)(!1),[g,_]=(0,q.useState)(null),v=Sd(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,q.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await ba(e,n,yd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},C=(0,q.useCallback)(()=>s(!1),[]),w=(0,q.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);Wt(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,q.useEffect)(()=>{s(!1)},[e.root]),(0,q.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(kd,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,T,e.changed>0?x(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(Vn,{size:11}),(0,Q.jsx)(Ad,{children:y}),v===`synced`&&(0,Q.jsx)(Md,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(An,{size:9})}),v===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(Md,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(Md,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Q.jsx)(jd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(Nd,{children:e.changed})]}),o&&c&&(0,Ua.createPortal)((0,Q.jsxs)(Pd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Fd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(Vn,{size:12}),t(`git`)]}),(0,Q.jsx)(_d,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsx)(Id,{title:e.root,children:e.root}),(0,Q.jsxs)(Ld,{children:[(0,Q.jsxs)(Rd,{title:y,children:[(0,Q.jsx)(Vn,{size:10}),y]}),e.upstream&&(0,Q.jsxs)(zd,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(Bd,{$state:v,children:[v===`synced`&&(0,Q.jsx)(An,{size:9}),T]})]}),e.changed>0&&(0,Q.jsxs)(Vd,{children:[(0,Q.jsx)(Hd,{}),x(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(Ud,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(Wd,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(Gd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-bd&&w()},ref:r,children:[u.length===0&&!g&&(0,Q.jsx)(tf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(wd,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(af,{children:t(`git_loading_commits`)}),g&&(0,Q.jsxs)(nf,{children:[(0,Q.jsx)(`span`,{children:g}),(0,Q.jsx)(rf,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Sd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Cd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function wd({commit:e}){let t=Cd(e),n=t.slice(0,2);return(0,Q.jsxs)(Kd,{children:[(0,Q.jsxs)(qd,{children:[(0,Q.jsx)(Jd,{title:e.hash,children:e.short}),(0,Q.jsx)(Yd,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Xd,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(Zd,{children:`·`}),(0,Q.jsx)(ha,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Qd,{children:[n.map(e=>(0,Q.jsx)($d,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(ef,{children:[`+`,t.length-n.length]})]})]})]})}function Td(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Ed(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Dd=`#58c982`,Od=`#e7b341`,kd=A.button`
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
`,Ad=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jd=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Td(Od)};
`,Md=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
`,Nd=A.span`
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
`,Pd=A(md)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Fd=A(hd)`
    gap: 10px;
    padding: 10px 12px;
`,Id=A.div`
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
`,Ld=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Rd=A.span`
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
`,zd=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bd=A.span`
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
`,Vd=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Hd=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Ud=A.div`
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
`,Wd=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Gd=A(vd)`
    flex: 1;
    padding: 0 6px;
`,Kd=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,qd=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Jd=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Yd=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xd=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Zd=A.span`
    opacity: 0.6;
`,Qd=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,$d=A.span`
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
`,ef=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,tf=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,nf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,rf=A.button`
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
`,af=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,of=1500,sf=40;function cf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function lf(){let e=M(),t=(0,q.useRef)(null),[n,r]=(0,q.useState)(null),[i,a]=(0,q.useState)(!1),[o,s]=(0,q.useState)(null);(0,q.useEffect)(()=>{let e=!0,t=()=>Fe().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,of);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,q.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,q.useCallback)(()=>a(!1),[]);return Wt(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(pf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(mf,{$busy:f.length>0,children:(0,Q.jsx)(Nn,{size:11})}),(0,Q.jsx)(hf,{children:h>9?`9+`:h})]}),i&&o&&(0,Ua.createPortal)((0,Q.jsxs)(gf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(_f,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(Nn,{size:12}),e(`background_tasks`)]}),(0,Q.jsx)(vf,{children:h}),(0,Q.jsx)(_d,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsxs)(vd,{$gap:`8px`,$padding:`10px`,children:[(0,Q.jsx)(uf,{busy:!0,glyph:(0,Q.jsx)(Cf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(ar,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(ar,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(Nn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(tr,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Q.jsx)(Of,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function uf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Q.jsxs)(yf,{$tone:r,children:[(0,Q.jsxs)(bf,{$tone:r,children:[(0,Q.jsx)(xf,{$tone:r,children:n}),e,(0,Q.jsx)(Sf,{$tone:r,children:t.length})]}),t.slice(0,sf).map(e=>(0,Q.jsx)(df,{busy:i,path:e},e)),t.length>sf&&(0,Q.jsxs)(Df,{children:[`+`,t.length-sf]})]})}function df({path:e,busy:t=!1}){let{name:n,parent:r}=cf(e);return(0,Q.jsxs)(wf,{$busy:t,title:e,children:[(0,Q.jsx)(Tf,{children:n}),r&&(0,Q.jsx)(Ef,{children:r})]})}var ff=re`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,pf=A.button`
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
`,mf=A.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,hf=A.span`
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
`,gf=A(md)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,_f=A(hd)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,vf=A.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,yf=A.section`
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
`,bf=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,xf=A.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,Sf=A.span`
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
`,Cf=A.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${ff} 1.35s ease-in-out infinite;
`,wf=A.div`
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
`,Tf=A.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ef=A.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Df=A.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Of=A.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,kf={},Af=!1,jf=new Set;function Mf(e){kf=e;for(let e of jf)e()}async function Nf(){let e=await yl(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Mf(t)}function Pf(){Af||(Af=!0,Nf().catch(()=>void 0),j.on(e=>{e.type===`share.peers`&&Nf().catch(()=>void 0)}))}function Ff(e){return Pf(),jf.add(e),()=>{jf.delete(e)}}var If=()=>kf;function Lf(){return(0,q.useSyncExternalStore)(Ff,If)}var Rf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},zf=`yafm://`,Bf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Vf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Hf(e){return`${zf}${e===`home`?`overview`:e}`}function Uf(e){return Vf(e)?Bf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Wf(e){let t=e.trim();if(t.length===0)return null;if(!Vf(t))return t;let n=Bf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Hf(n):null}function Gf({location:e,size:t=13}){switch(Uf(e)){case`home`:return(0,Q.jsx)(En,{size:t});case`settings`:return(0,Q.jsx)(Ir,{size:t});case`recycle`:return(0,Q.jsx)(Gn,{size:t});case`gallery`:return(0,Q.jsx)(ar,{size:t});default:return f(e)?(0,Q.jsx)(Ar,{size:t}):(0,Q.jsx)(ar,{size:t})}}function Kf(e){return g(e)}function qf(){let e=M(),t=Lf();return n=>{let r=Uf(n);return r?e(Rf[r]):a(n,t)??Kf(n)}}var Jf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Yf=`/assets/bloom-BpfZWiaG.mp4`,Xf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Zf=`/assets/drift-BRBSQL2_.mp4`,Qf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,$f=`/assets/ember-CtSz0YxR.mp4`,ep=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],tp=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],np=[{id:`builtin:video:drift`,name:`drift`,url:Zf,poster:Xf},{id:`builtin:video:ember`,name:`ember`,url:$f,poster:Qf},{id:`builtin:video:bloom`,name:`bloom`,url:Yf,poster:Jf}],rp=tp.map(e=>({...e,variants:ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:lp(up(e.id,t,!1)),lightUrl:lp(up(e.id,t,!0))}))})),ip=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>ep.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:lp(dp(e.id,t,!1)),lightUrl:lp(dp(e.id,t,!0))}))),ap=new Map([...rp.flatMap(e=>e.variants),...ip].map(e=>[e.id,e])),op=new Map(np.map(e=>[e.id,e]));function sp(e,t=`dark`){if(op.has(e))return op.get(e).url;let n=ap.get(e)??ap.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function cp(e){return op.has(e)}function lp(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function up(e,t,n){return e===`dunes`?vp(t,n):e===`tide`?yp(t,n):_p(t,n)}function dp(e,t,n){return e===`skyline`?pp(t,n):e===`orbit`?mp(t,n):fp(t,n)}function fp({accent:e,secondary:t},n){let r=gp(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=gp(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=gp(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=gp(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=gp(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var bp=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function xp(e){return bp.test(e)}function Sp({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):k(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Re(i),o=n?.startsWith(`builtin:`)?sp(n,t):r??a,s=r===null?i===null?n!==null&&cp(n):xp(i):xp(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=`blur(${e?.backgroundBlur??et().backgroundBlur}px) saturate(${e?.backgroundSaturation??et().backgroundSaturation}%) brightness(${e?.backgroundBrightness??et().backgroundBrightness}%)`;return(0,Q.jsxs)(Cp,{"aria-hidden":!0,children:[s?(0,Q.jsx)(Tp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:c}}):(0,Q.jsx)(wp,{src:o,style:{filter:c}}),(0,Q.jsx)(Ep,{})]})}var Cp=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,wp=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Tp=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Ep=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Dp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=M(),s=(0,q.useRef)(null),[c,l]=(0,q.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Za({onCancel:i,initialFocus:s}),(0,q.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(jp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(ti,{children:o(`protected_folder`)}),(0,Q.jsx)(Mp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(Np,{children:t.map(e=>(0,Q.jsxs)(Pp,{children:[(0,Q.jsx)(Fp,{children:e.path}),(0,Q.jsx)(Ip,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(Lp,{children:Op(o,u,r??!1)}),(0,Q.jsx)(Rp,{children:kp(o,u)}),(0,Q.jsx)(zp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(oi,{children:[(0,Q.jsx)(ei,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(Bp,{disabled:c>0,onClick:a,type:`button`,children:c>0?Ap(o,u,c):Ap(o,u,0)})]})]})}),document.body)}function Op(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function kp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Ap(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var jp=A(ni)`
    width: min(560px, 100%);
`,Mp=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Np=A.div`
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
`,Pp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ip=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Lp=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Rp=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,zp=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Bp=A(ri)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Vp(){let e=M(),[t,n]=(0,q.useState)(null),r=(0,q.useRef)(null),i=(0,q.useRef)(null);(0,q.useEffect)(()=>(Be(e=>new Promise(t=>{r.current=t,n(e)})),()=>Be(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Za({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(Hp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(ti,{children:e(`notice`)}),(0,Q.jsx)(Up,{children:t}),(0,Q.jsx)(oi,{children:(0,Q.jsx)(ei,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Hp=A(ni)`
    width: min(440px, 100%);
`,Up=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Wp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=M(),a=(0,q.useRef)(null),o=(0,q.useRef)(null),[s,c]=(0,q.useState)(null);return(0,q.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,q.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,q.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ua.createPortal)((0,Q.jsxs)(Gp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ns).map(n=>(0,Q.jsx)(Kp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ns[n](16)},n)),(0,Q.jsx)(Kp,{onClick:async()=>{let e=await va(T);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(Kr,{size:13})}),r&&(0,Q.jsx)(Kp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(Dr,{size:12})})]}),document.body)]})}var Gp=A.div`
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
    ${zr}
    transform-origin: top left;
`,Kp=A.button`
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
`,qp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Jp({request:e}){let t=M(),n=(0,q.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,q.useState)(`general`),[s,c]=(0,q.useState)(e.items[0]),[l,u]=(0,q.useState)(s.name),[d,f]=(0,q.useState)(am(s,`ReadOnly`)),[p,h]=(0,q.useState)(am(s,`Hidden`)),[_,v]=(0,q.useState)(am(s,`Archive`)),[y,b]=(0,q.useState)(s.unixModeValue??0),[x,S]=(0,q.useState)(!1),[C,w]=(0,q.useState)(null),[T,E]=(0,q.useState)(null),[D,O]=(0,q.useState)(!1),k=(0,q.useRef)(!1),[ee,te]=(0,q.useState)(null),[A,ne]=(0,q.useState)(0),[re,j]=(0,q.useState)(``),[ie,ae]=(0,q.useState)([]),[N,oe]=(0,q.useState)({}),[P,se]=(0,q.useState)(!1),[ce,le]=(0,q.useState)(!1),[ue,de]=(0,q.useState)(!1),F=(0,q.useRef)(!1),fe=r&&!s.error,pe=r&&!s.directory&&!s.error,I=fe&&l.trim()!==s.name,me=fe&&i&&(d!==am(s,`ReadOnly`)||p!==am(s,`Hidden`)||!s.directory&&_!==am(s,`Archive`)),he=fe&&!i&&y!==(s.unixModeValue??0),ge=fe&&!i&&(he||P&&s.directory),_e=ee!==null&&!em(ie,ee.tags),L=ee!==null&&A!==ee.rating,R=ee!==null&&re!==(ee.comment??``),ve=ee!==null&&!tm(N,ee.colors),ye=_e||L||R||ve,be=I||me||ge||ye,xe=e=>{c(e),u(e.name),f(am(e,`ReadOnly`)),h(am(e,`Hidden`)),v(am(e,`Archive`)),b(e.unixModeValue??0)},Se=async()=>{if(!be||x)return!0;S(!0),w(null);try{let e=s.path;if(I){let n=await Pt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(me||ge){let n=await tt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?_:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?P:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(xe(n.info),e=n.info.path)}if(ye){if(!await at({path:e,tags:_e?ie:void 0,rating:L?A:void 0,comment:R?re:void 0,colors:ve?N:void 0}))return w(t(`could_not_change_the_properties`)),!1;te({tags:[...ie],rating:A,comment:re.length>0?re:null,editable:!0,allTags:(ee?.allTags??[]).map(e=>({...e,color:N[e.name]??e.color})),colors:{...N}})}if(I&&!me&&!he){let t=await ut(e);t&&xe(t)}return!0}finally{S(!1)}},Ce=()=>St(),z=async()=>{await Se()&&Ce()};(0,q.useEffect)(()=>{a===`hashes`&&!k.current&&pe&&(k.current=!0,O(!0),ct(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,pe,s.path]),(0,q.useEffect)(()=>{a===`details`&&!F.current&&r&&(F.current=!0,st(s.path).then(e=>{e&&(te(e),ne(e.rating),j(e.comment??``),ae(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let B=async()=>{let e=await ut(s.path);e&&xe(e)},Te=async e=>{if(de(!1),!fe)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=g(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await we(n,r,i)?(c(e=>({...e,iconSource:i})),Ke()):w(t(`could_not_change_the_properties`))};return Za({onCancel:St,initialFocus:n}),(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Ce()},children:(0,Q.jsxs)(sm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(cm,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(um,{disabled:!fe,onClick:()=>de(e=>!e),title:fe?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(im,{info:s})}),ue&&(0,Q.jsx)(Wp,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void Te(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Q.jsxs)(dm,{children:[(0,Q.jsx)(pm,{"aria-label":t(`name`),disabled:!fe,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&z()},spellCheck:!1,value:l}),(0,Q.jsx)(mm,{children:$(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(um,{children:(0,Q.jsx)(ar,{size:30})}),(0,Q.jsxs)(dm,{children:[(0,Q.jsx)(fm,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(mm,{children:t(`selection`)})]})]})}),(0,Q.jsx)(hm,{}),r&&(0,Q.jsxs)(gm,{role:`tablist`,children:[(0,Q.jsx)(_m,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(_m,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),pe&&(0,Q.jsx)(_m,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(_m,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(vm,{children:[r?s.error?(0,Q.jsx)(lh,{children:s.error}):a===`general`?(0,Q.jsx)(Yp,{info:s,readOnly:d,hidden:p,archive:_,windows:i,editable:fe,onRefresh:()=>void B(),onReadOnly:f,onHidden:h,onArchive:v}):a===`details`?(0,Q.jsx)(Xp,{info:s,editable:fe&&ee!==null,allTags:ee?.allTags??[],tags:ie,colors:N,rating:A,comment:re,onTags:ae,onColors:oe,onRating:ne,onComment:j}):a===`hashes`?(0,Q.jsx)(Zp,{hashes:T,hashing:D}):(0,Q.jsx)(Qp,{info:s,mode:y,recursive:P,advanced:ce,onAdvanced:le,onRecursive:se,onChange:b}):(0,Q.jsx)(ah,{children:e.items.map(e=>(0,Q.jsxs)(oh,{children:[(0,Q.jsx)(sh,{title:e.path,children:e.name}),(0,Q.jsx)(ch,{children:e.error?e.error:e.directory?t(`folder`):m(e.size)})]},e.path))}),C&&(0,Q.jsx)(lh,{children:C})]}),(0,Q.jsx)(hm,{}),(0,Q.jsxs)(uh,{children:[i&&(0,Q.jsx)(fh,{onClick:()=>void it(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(dh,{}),(0,Q.jsx)(ph,{disabled:x,onClick:()=>void z(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(ph,{disabled:x,onClick:Ce,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(ph,{disabled:x||!be,onClick:()=>void Se(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Yp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:c,onHidden:l,onArchive:u}){let d=M(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),h=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Q.jsxs)(bm,{children:[(0,Q.jsxs)(xm,{children:[(0,Q.jsx)(Sm,{children:d(`general`)}),(0,Q.jsx)(Cm,{onClick:o,title:d(`refresh`),type:`button`,children:(0,Q.jsx)(mr,{size:12})})]}),(0,Q.jsxs)(ym,{children:[(0,Q.jsx)(nm,{label:d(`type`),value:$(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(nm,{label:d(`location`),value:f,wrap:!0}),(0,Q.jsx)(nm,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:m(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(nm,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(nm,{label:d(`size_on_disk`),value:m(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(nm,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(nm,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(nm,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,Q.jsx)(nm,{label:d(`attributes`),value:(0,Q.jsxs)(Jm,{children:[(0,Q.jsx)(rm,{checked:t,disabled:!a,label:d(`read_only`),onChange:c}),(0,Q.jsx)(rm,{checked:n,disabled:!a,label:d(`hidden`),onChange:l}),!e.directory&&(0,Q.jsx)(rm,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,Q.jsx)(nm,{label:d(`attributes`),value:e.attributes.map(e=>om(d,e)).join(`, `)||`—`}),(0,Q.jsx)(nm,{label:d(`created`),value:(0,Q.jsx)($p,{value:e.created})}),(0,Q.jsx)(nm,{label:d(`modified`),value:(0,Q.jsx)($p,{value:e.modified})}),(0,Q.jsx)(nm,{label:d(`accessed`),value:(0,Q.jsx)($p,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(Tm,{children:[(0,Q.jsxs)(Em,{children:[(0,Q.jsx)(`span`,{children:d(`free_space`)}),(0,Q.jsxs)(`span`,{children:[m(e.volumeFree),` / `,m(e.volumeTotal)]})]}),(0,Q.jsx)(Jt,{height:6,radius:3,ratio:Math.round(h*100)/100,tone:s(h),track:`var(--bg-input)`}),(0,Q.jsxs)(Dm,{children:[Math.round((1-h)*100),`%`]})]})]})}function Xp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=M(),[f,p]=(0,q.useState)(``),[m,h]=(0,q.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(bm,{children:[(0,Q.jsx)(xm,{children:(0,Q.jsx)(Sm,{children:d(`details`)})}),(0,Q.jsxs)(ym,{children:[(0,Q.jsx)(nm,{label:d(`type`),value:$(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(nm,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(nm,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(nm,{label:d(`permissions`),value:(0,Q.jsx)(Xm,{children:e.unixMode})})]}),(0,Q.jsxs)(Om,{children:[(0,Q.jsx)(km,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(jm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(Mm,{children:[(0,Q.jsx)(cc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(Nm,{$color:n,$ink:kc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(An,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(Am,{children:[(0,Q.jsx)(cc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)(Pm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(Fm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(Kr,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(Om,{children:[(0,Q.jsx)(km,{children:d(`rating`)}),(0,Q.jsx)(Im,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(Lm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(Fn,{size:16})},e))})]}),(0,Q.jsxs)(Om,{children:[(0,Q.jsx)(km,{children:d(`comment`)}),(0,Q.jsx)(Rm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Zp({hashes:e,hashing:t}){let n=M(),[r,i]=(0,q.useState)(``);if(t||!e)return(0,Q.jsxs)(Zm,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(lh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(ym,{children:a.map(e=>(0,Q.jsx)(nm,{label:e.name,value:(0,Q.jsxs)(Qm,{children:[(0,Q.jsx)($m,{children:e.value}),(0,Q.jsx)(eh,{onClick:()=>void Yt(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(Dn,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(th,{children:[(0,Q.jsx)(nh,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(rh,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(ih,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Qp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=M(),c=(0,q.useMemo)(()=>qp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>qp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=qp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(bm,{children:[(0,Q.jsx)(xm,{children:(0,Q.jsx)(Sm,{children:s(`permissions`)})}),(0,Q.jsxs)(ym,{children:[(0,Q.jsx)(nm,{label:s(`permissions`),value:(0,Q.jsx)(Xm,{children:c})}),e.owner&&(0,Q.jsx)(nm,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(nm,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(Om,{children:[(0,Q.jsx)(km,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(zm,{children:[(0,Q.jsx)(Bm,{children:s(e)}),(0,Q.jsx)(Vm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(Om,{children:[(0,Q.jsxs)(Hm,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(Um,{children:[(0,Q.jsx)(Gm,{}),(0,Q.jsx)(Gm,{children:s(`read`)}),(0,Q.jsx)(Gm,{children:s(`write`)}),(0,Q.jsx)(Gm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(Wm,{children:[(0,Q.jsx)(Gm,{children:s(e)}),qp.filter(t=>t.group===e).map(e=>(0,Q.jsx)(Gm,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(Om,{children:(0,Q.jsx)(rm,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function $p({value:e}){let t=(0,q.useSyncExternalStore)(pa,ma),n=te(e),r=ee(e,t);return(0,Q.jsxs)(`span`,{children:[n,r!==n&&(0,Q.jsxs)(wm,{children:[` · `,r]})]})}function em(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function tm(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function nm({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Km,{children:e}),(0,Q.jsx)(qm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function rm({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(Ym,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function im({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ae(n),i=qe(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(sa,{name:t.slice(5),size:30}):r?(0,Q.jsx)(lm,{alt:``,src:r}):i?(0,Q.jsx)(lm,{alt:``,src:i}):e.directory?(0,Q.jsx)(ar,{size:30}):(0,Q.jsx)(rr,{size:30})}function am(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function om(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var sm=A(ni)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,cm=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,lm=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,um=A.button`    display: grid;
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
`,dm=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,fm=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pm=A(Ja)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,mm=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hm=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,gm=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,_m=A.button`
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
`,vm=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,ym=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,bm=A.div`
    display: flex;
    flex-direction: column;
`,xm=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Sm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Cm=A.button`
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
`,wm=A.span`
    color: var(--text-muted);
`,Tm=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Em=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Dm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Om=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,km=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,Am=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,jm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Mm=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Nm=A.button`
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
`,Pm=A(Ja)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Fm=A(si)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Im=A.div`
    display: flex;
    gap: 2px;
`,Lm=A.button`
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
`,Rm=A.textarea`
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
`,zm=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Bm=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Vm=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Hm=A.button`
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
`,Um=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Wm=A.div`
    display: contents;
`,Gm=A.div`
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
`,Km=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,qm=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Jm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Ym=A.label`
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
`,Xm=A.span`
    font-family: var(--font-mono);
`,Zm=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Qm=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,$m=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,eh=A.button`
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
`,th=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,nh=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,rh=A(Ja)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ih=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,ah=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,oh=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,sh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ch=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,lh=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,uh=A(oi)`
    align-items: center;
    padding: 10px 14px;
`,dh=A.div`
    flex: 1;
`,fh=A.button`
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
`,ph=A(ei)`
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
`,mh=`yafm.conflicts.last`;function hh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function gh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=M(),c=(r?hh($t(mh)):null)??hh(n),[l,u]=(0,q.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,q.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Za({onCancel:()=>i(null),initialFocus:d}),(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Q.jsxs)(vh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(yh,{children:[(0,Q.jsx)(bh,{children:a??s(`copy_conflicts`)}),(0,Q.jsx)(xh,{children:o??(0,Q.jsxs)(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(Dh,{children:[(0,Q.jsx)(Oh,{children:s(`apply_to_all`)}),(0,Q.jsx)(Lh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(Lh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,Q.jsx)(Lh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,Q.jsx)(Sh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(Ch,{children:[(0,Q.jsxs)(wh,{children:[(0,Q.jsxs)(Th,{title:e.source,children:[(0,Q.jsx)(_h,{directory:e.directory,path:e.source}),(0,Q.jsx)(kh,{children:e.name})]}),(0,Q.jsx)(Eh,{children:`→`}),(0,Q.jsxs)(Th,{title:e.destination,children:[(0,Q.jsx)(_h,{directory:e.directory,path:e.destination}),(0,Q.jsx)(kh,{children:e.name})]}),e.samePath?(0,Q.jsx)(jh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(Ah,{$older:!1,$newer:!1}):(0,Q.jsx)(Ah,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(Mh,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(Nh,{children:s(`source`)}),(0,Q.jsx)(Nh,{children:s(`destination`)}),(0,Q.jsxs)(Ph,{children:[s(`modified`),n&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(Fh,{$new:a,children:te(e.sourceModified)}),(0,Q.jsx)(Fh,{$new:i,children:e.targetModified>0?te(e.targetModified):`—`}),(0,Q.jsxs)(Ph,{children:[s(`created`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(Fh,{$new:o,children:te(e.sourceCreated)}),(0,Q.jsx)(Fh,{$new:c,children:e.targetCreated>0?te(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ph,{children:s(`size`)}),(0,Q.jsx)(Fh,{$new:e.sourceSize>e.targetSize,children:m(e.sourceSize)}),(0,Q.jsx)(Fh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?m(e.targetSize):`—`})]})]}),(0,Q.jsxs)(Ih,{children:[(0,Q.jsx)(Lh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(Lh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Q.jsx)(Lh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(Rh,{children:[(0,Q.jsx)(zh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(Bh,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(jh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(Vh,{children:[(0,Q.jsx)(Hh,{}),(0,Q.jsx)(Uh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Q.jsx)(Wh,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Qt(mh,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function _h({path:e,directory:t}){let n=qe(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(ar,{size:22}):(0,Q.jsx)(rr,{size:22})}var vh=A(ni)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,yh=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,bh=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,xh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Sh=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Ch=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,wh=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Th=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Eh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Dh=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Oh=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,kh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,jh=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Mh=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Nh=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Ph=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Fh=A.span`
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
`,Ih=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Lh=A.button`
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
`,Rh=A.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,zh=A(Ja)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Bh=A(si)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Vh=A(oi)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Hh=A.div`
    flex: 1;
`,Uh=A(ei)`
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
`,Wh=A(Uh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Gh(){let e=M(),[t,n]=(0,q.useState)(null);(0,q.useEffect)(()=>yi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&j.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(wo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Kh(){let e=M(),[t,n]=(0,q.useState)(null),[r,i]=(0,q.useState)(``),a=(0,q.useRef)(null),o=(0,q.useRef)(null);(0,q.useEffect)(()=>(Ge((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ge(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Za({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(qh,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(ti,{children:e(`archive_password`)}),(0,Q.jsx)(Jh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(Yh,{title:t.archive,children:t.archive}),(0,Q.jsx)(Xh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(Zh,{children:[(0,Q.jsx)(ei,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)($r,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var qh=A(ni)`
    width: min(430px, 100%);
`,Jh=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Yh=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xh=A(qa)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Zh=A(oi)`
    margin-top: 16px;
`;function Qh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=M(),v=(0,q.useRef)(null),y=c??_(`search_this_folder`);(0,q.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)($h,{children:[(0,Q.jsx)(Xr,{}),(0,Q.jsx)(eg,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(tg,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(ng,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(An,{size:12})}),(0,Q.jsx)(ng,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(qr,{size:12})}),(0,Q.jsx)(ng,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(qr,{size:12})})]}),(0,Q.jsx)(rg,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(rg,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(ig,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(zn,{size:12}):(0,Q.jsx)(ir,{size:12})}),(0,Q.jsx)(ng,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(Dr,{size:12})})]})}var $h=A.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Lr}
    color: var(--text-muted);
    ${_r}
`,eg=A.input`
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
`,tg=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,ng=A.button`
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
`,rg=A.button`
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
`,ig=A(rg)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function ag({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=M(),s=ta(),[c,l]=(0,q.useState)(!1),[d,f]=(0,q.useState)(``),[p,m]=(0,q.useState)([]),[h,g]=(0,q.useState)(0),[_,v]=(0,q.useState)(null),[y,b]=(0,q.useState)(null),x=Lf(),S=(0,q.useRef)(null),C=(0,q.useRef)(null),w=(0,q.useRef)(0),T=u(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,q.useEffect)(()=>{c||f(e.replace(/\\/g,`/`))},[e,c]),(0,q.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,q.useEffect)(()=>{c&&S.current?.select()},[c]),(0,q.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let D=()=>{f(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=d.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,q.useEffect)(()=>{if(!c){m([]);return}let e=lg(d);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{V(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[d,c]);let k=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,q.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(hg,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Q.jsxs)(yg,{children:[(0,Q.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?k(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(p.length>0?m([]):l(!1))},ref:S,spellCheck:!1,value:d}),(0,Q.jsx)(Xa,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(Dr,{size:12})}),(0,Q.jsx)(Xa,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(An,{size:14})})]}),p.length>0&&_&&(0,Ua.createPortal)((0,Q.jsx)(gg,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,Q.jsxs)(_g,{$active:t===h,onClick:t=>k(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,Q.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(vg,{children:e.name})]},e.path))}),document.body)]});let ee=t?[{label:t,path:e,icon:n}]:og(e,E)??cg(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ug,{onClick:D,title:o(`click_to_type_a_path`),children:ee.map((t,n)=>(0,Q.jsxs)(dg,{$last:n===ee.length-1,children:[n>0&&(0,Q.jsx)(pg,{children:(0,Q.jsx)(qr,{size:9})}),(0,Q.jsxs)(mg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(fg,{children:(0,Q.jsx)(Vs,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(fg,{children:t.icon}),t.label]})]},t.path))}),y&&(0,Q.jsx)(fn,{items:[{label:o(`open`),icon:(0,Q.jsx)(xr,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(Kr,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Yt(y.path)},...Vf(y.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(kn,{size:14}),onSelect:()=>void pt(y.path)},{label:o(`properties`),icon:(0,Q.jsx)(Ir,{size:14}),onSelect:()=>void ft([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function og(e,t){let n=u(e);if(!n)return null;let r=i(n.deviceId,n.shareId),a=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(er,{size:13})},{label:t?.share??n.shareId,path:r}],o=r;for(let e of n.path.split(`/`).filter(Boolean))o=`${o}/${encodeURIComponent(e)}`,a.push({label:e,path:o});return a}function sg(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function cg(e,t){let n=sg(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>b(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function lg(e){if(Vf(e)||c(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ug=A.div`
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
`,dg=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,fg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,pg=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,mg=A.button`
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
`,hg=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,gg=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Lr}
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
`,_g=A.button`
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
`,vg=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=A(Ya)`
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
`;function bg({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,q.useState)([]),v=M(),[y,x]=(0,q.useState)(null),S=ta();(0,q.useEffect)(()=>{B().then(e=>{x(e),_(Is(e,o).filter(e=>e.pinned))},()=>{x(null),_([])})},[c,o]),(0,q.useEffect)(()=>{if(!j.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return j.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>j.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,o]);let w=a===`files`;return(0,Q.jsxs)(Og,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(kg,{children:[!u.includes(`home`)&&(0,Q.jsxs)(Pg,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,qi(e)),title:v(`overview`),type:`button`,children:[(0,Q.jsx)(gr,{}),(0,Q.jsx)(Ig,{children:v(`overview`)})]}),!u.includes(`recycle`)&&(0,Q.jsxs)(Pg,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,qi(e)),title:v(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(Gn,{}),(0,Q.jsx)(Ig,{children:v(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,Q.jsxs)(Pg,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,qi(e)),title:v(`gallery`),type:`button`,children:[(0,Q.jsx)(Hr,{}),(0,Q.jsx)(Ig,{children:v(`gallery`)})]}),!u.includes(`history`)&&(0,Q.jsxs)(Pg,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,qi(e)),title:v(`history`),type:`button`,children:[(0,Q.jsx)(tr,{}),(0,Q.jsx)(Ig,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,Q.jsxs)(jg,{children:[(0,Q.jsxs)(Pg,{as:`div`,$active:!1,children:[(0,Q.jsx)(Fg,{children:(0,Q.jsx)(Bs,{panel:a,size:16})}),(0,Q.jsx)(Ig,{children:v(a.title)})]}),(0,Q.jsx)(Mg,{children:(0,Q.jsxs)(Ng,{"data-scrollbar":`none`,children:[a.kind===`quick`&&zs(a,e,y).map(e=>(0,Q.jsxs)(Pg,{$active:w&&b(i,e.path),"data-sidebar-active":w&&b(i,e.path)?`true`:void 0,onClick:t=>p(e.path,qi(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Vs,{place:e}),(0,Q.jsx)(Ig,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=na(S,e.path);return(0,Q.jsxs)(Pg,{$active:w&&b(i,e.path),onClick:t=>e.isDirectory?p(e.path,qi(t)):void Ce(e.path),title:e.path,type:`button`,children:[t&&S.useIcons?(0,Q.jsx)(Vs,{place:t}):(0,Q.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(Ig,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,Q.jsx)(Cg,{historyVersion:l,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)(Pg,{$active:w&&b(i,e.name),onClick:t=>p(e.name,qi(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(Qn,{}),(0,Q.jsxs)(Ig,{children:[C(e),(0,Q.jsxs)(Lg,{children:[m(e.freeSpace),` free`]}),(0,Q.jsx)(Rg,{duration:130,ratio:t,tone:s(t)})]})]},e.name)}),a.kind===`favorites`&&(0,Q.jsx)(Tg,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,Q.jsx)(wg,{onNavigate:p}),a.kind===`folder`&&(0,Q.jsx)(Eg,{onNavigate:p,path:a.path||o})]})})]},a.id)),!u.includes(`settings`)&&(0,Q.jsx)(Ag,{children:(0,Q.jsxs)(Pg,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,qi(e)),title:v(`settings`),type:`button`,children:[(0,Q.jsx)(Ir,{}),(0,Q.jsx)(Ig,{children:v(`settings`)})]})})]})}var xg=10,Sg=40;function Cg({historyVersion:e=0,onNavigate:t}){let n=M(),[r,i]=(0,q.useState)(null),a=ta();return(0,q.useEffect)(()=>{$e().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=na(a,e.path);return(0,Q.jsxs)(Pg,{$active:!1,onClick:n=>t(e.path,qi(n)),title:x(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Vs,{place:r}):(0,Q.jsx)(Vc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(Ig,{children:r?.name||e.name})]},e.path)})}function wg({onNavigate:e}){let t=M(),[n,r]=(0,q.useState)(null);(0,q.useEffect)(()=>{yl().then(r,()=>r([]))},[]),(0,q.useEffect)(()=>j.on(e=>{e.type===`share.peers`&&yl().then(r,()=>void 0)}),[]);let a=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,Q.jsx)(Pg,{as:`div`,$active:!1,children:(0,Q.jsx)(Ig,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:a.map(({peer:t,share:n})=>(0,Q.jsxs)(Pg,{$active:!1,onClick:r=>e(i(t.id,n.id),qi(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(er,{size:16}),(0,Q.jsxs)(Ig,{children:[n.name,(0,Q.jsx)(Lg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Tg({favorites:e,onNavigate:t}){let n=M(),r=ta();return e.length===0?(0,Q.jsx)(Pg,{as:`div`,$active:!1,children:(0,Q.jsx)(Ig,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=na(r,e.path);return(0,Q.jsxs)(Pg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,qi(n)):void Ce(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Vs,{place:n}):(0,Q.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(Ig,{children:n?.name||e.name})]},e.path)})})}function Eg({path:e,onNavigate:t}){let[n,r]=(0,q.useState)(null);(0,q.useEffect)(()=>{e&&(r(null),V(e,!1).then(r,()=>r(null)))},[e]),(0,q.useEffect)(()=>{if(e&&j.available)return yi(`fs.changed`,t=>{typeof t?.path==`string`&&b(t.path,e)&&V(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,xg),o=i.filter(e=>!e.isDirectory).slice(0,Sg);return(0,Q.jsxs)(Q.Fragment,{children:[a.map(e=>(0,Q.jsx)(Dg,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,Q.jsx)(Dg,{entry:e,onNavigate:t},e.fullPath))]})}function Dg({entry:e,onNavigate:t}){let n=ta(),r=na(n,e.fullPath);return(0,Q.jsxs)(Pg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,qi(n)):void Ce(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Vs,{place:r}):(0,Q.jsx)(Vc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(Ig,{children:r?.name||e.name})]})}var Og=A.aside`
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
`,kg=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Ag=A(kg)`
    margin-top: auto;
`,jg=A.div`
    display: flex;
    flex-direction: column;
`,Mg=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Og}:hover ${jg}:hover > &,
    ${Og}:focus-within ${jg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Ng=A.div`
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
`,Pg=A.button`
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
`,Fg=A.span`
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
`,Ig=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lg=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Rg=A(Jt)`
    margin-top: 1px;
`;function zg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),o=qf(),s=(0,q.useRef)(null),c=r;return Wt(s,()=>c(!1),{enabled:n}),(0,Q.jsxs)(Bg,{ref:s,children:[(0,Q.jsx)(pd,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(Pn,{size:15})}),n&&(0,Q.jsxs)(md,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(Pn,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(_d,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),e.length===0?(0,Q.jsx)(Gg,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(vd,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Uf(n);return(0,Q.jsxs)(Vg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(Gf,{location:n}),(0,Q.jsxs)(Hg,{children:[(0,Q.jsx)(Ug,{children:o(n)}),(0,Q.jsx)(Wg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Bg=A.div`
    position: relative;
    display: flex;
`,Vg=A.button`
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
`,Hg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ug=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wg=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gg=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Kg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=M(),l=(0,q.useRef)(null),u=s;return Wt(l,()=>u(!1),{enabled:o}),(0,Q.jsxs)(Jg,{ref:l,children:[(0,Q.jsx)(pd,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Q.jsx)(Jn,{size:15})}),o&&(0,Q.jsxs)(md,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(Jn,{size:12}),c(`all_tabs`)]}),(0,Q.jsx)(_d,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsxs)(vd,{children:[(0,Q.jsx)(Yg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Q.jsxs)(Xg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(Zg,{children:(0,Q.jsx)(qg,{tab:e})}),(0,Q.jsxs)(Qg,{children:[(0,Q.jsxs)($g,{children:[e.pinned&&(0,Q.jsx)(e_,{children:(0,Q.jsx)(Sr,{size:9})}),e.title]}),(0,Q.jsxs)(n_,{children:[n&&(0,Q.jsxs)(r_,{children:[(0,Q.jsx)(i_,{$color:n.color}),n.name]}),(0,Q.jsx)(t_,{children:e.path})]})]})]},e.id)}),(0,Q.jsx)(Yg,{children:c(`saved_groups`)}),n.length===0?(0,Q.jsx)(o_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Q.jsxs)(Xg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Q.jsx)(Zg,{children:(0,Q.jsx)(a_,{$color:e.color})}),(0,Q.jsxs)(Qg,{children:[(0,Q.jsx)($g,{children:e.name}),(0,Q.jsx)(t_,{children:x(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Q.jsxs)(s_,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Q.jsx)(tr,{size:14}),c(`history`)]})]})]})}function qg({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(En,{size:13});case`settings`:return(0,Q.jsx)(Ir,{size:13});case`recycle`:return(0,Q.jsx)(Gn,{size:13});case`gallery`:return(0,Q.jsx)(Hr,{size:13});case`history`:return(0,Q.jsx)(tr,{size:13});default:return e.archive?(0,Q.jsx)(Ar,{size:13}):(0,Q.jsx)(ar,{size:13})}}var Jg=A.div`
    position: relative;
    display: flex;
`,Yg=A.span`
    padding: 9px 12px 5px;
    ${Bt}
    font-size: 9px;
`,Xg=A.button`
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
`,Zg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Qg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,$g=A.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,e_=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,t_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,n_=A.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,r_=A.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,i_=A.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,a_=A.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,o_=A.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,s_=A.button`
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
`,c_=A.span`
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
`;function l_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=M(),s=(0,q.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Wt(s,()=>i(!1),{enabled:r}),(0,Q.jsxs)(d_,{ref:s,children:[(0,Q.jsxs)(f_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?x(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Q.jsx)(Nn,{size:13}),l>0&&(0,Q.jsx)(c_,{children:l>9?`9+`:l})]}),r&&(0,Q.jsxs)(md,{$maxHeight:`396px`,$width:`348px`,children:[(0,Q.jsxs)(p_,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(Nn,{size:12}),o(`status_center`)]}),(0,Q.jsxs)(m_,{children:[(0,Q.jsx)(h_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Q.jsx)(_d,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]})]}),e.length===0?(0,Q.jsx)(g_,{children:o(`no_operations_yet`)}):(0,Q.jsx)(vd,{$padding:`4px`,children:e.map(e=>(0,Q.jsx)(u_,{onCancel:n,task:e},e.id))})]})]})}function u_({task:e,onCancel:t}){let n=M(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Q.jsxs)(__,{children:[(0,Q.jsxs)(v_,{children:[(0,Q.jsx)(y_,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(An,{size:10}):e.state===`failed`?(0,Q.jsx)(Dr,{size:10}):(0,Q.jsx)(Kt,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Q.jsx)(b_,{title:e.label,children:e.label}),s&&(0,Q.jsx)(x_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Q.jsxs)(x_,{children:[m(e.bytesDone),` / `,m(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(x_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Q.jsx)(S_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Q.jsx)(Dr,{size:9})})]}),o&&(0,Q.jsx)(C_,{children:(0,Q.jsx)(w_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Q.jsx)(T_,{children:e.error})]})}var d_=A.div`
    position: relative;
    display: flex;
`,f_=A(pd)`
    position: relative;
`,p_=A(hd)`
    gap: 10px;
`,m_=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,h_=A.button`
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
`,g_=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,__=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Mr}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,v_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,y_=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,b_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,S_=A.button`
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
`,C_=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,w_=A.div`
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
`,T_=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function E_(){if(!j.available)return[];try{return(await xe.readBlock(`/history`)).rows.map(e=>{let t=O_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await j.request(`fs.history.list`)).entries}}async function D_(e){return j.available?(await j.request(`fs.history.undoTo`,{id:e})).ok:!1}function O_(e){return typeof e==`string`?e:``}function k_({open:e,onOpenChange:t,shortcut:n=``}){let r=M(),[i,a]=(0,q.useState)([]),[o,s]=(0,q.useState)(!1),c=(0,q.useRef)(null),l=t,u=()=>void E_().then(a,()=>a([]));(0,q.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),Wt(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await D_(e),u()}finally{s(!1)}};return(0,Q.jsxs)(M_,{ref:c,children:[(0,Q.jsx)(pd,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)(tr,{size:14})}),e&&(0,Q.jsxs)(md,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(tr,{size:12}),r(`history`)]}),(0,Q.jsx)(_d,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),i.length===0?(0,Q.jsx)(B_,{children:r(`no_operations_yet`)}):(0,Q.jsx)(vd,{children:i.map(e=>(0,Q.jsxs)(N_,{children:[(0,Q.jsxs)(P_,{children:[(0,Q.jsxs)(F_,{children:[(0,Q.jsx)(j_,{label:e.label}),A_(r,e.label)]}),(0,Q.jsx)(I_,{children:O(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(L_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(R_,{children:(0,Q.jsx)(z_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function A_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function j_({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(Gn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(Dn,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(jr,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(Ar,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(Kr,{size:13}):(0,Q.jsx)(xr,{size:13})}var M_=A.div`
    position: relative;
    display: flex;
`,N_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,P_=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,F_=A.span`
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
`,I_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,L_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,R_=A.div`
    display: flex;
    justify-content: flex-end;
`,z_=A(si)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,B_=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,V_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(V_||{}),H_=[0,1],U_=[1,0],W_=[2,3],G_=[3,2],K_={L:H_,M:U_,Q:W_,H:G_},q_=/^\d*$/,J_=/^[A-Z0-9 $%*+./:-]*$/,Y_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,X_=1,Z_=40,Q_=3,$_=3,ev=40,tv=10,nv=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],rv=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],iv=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<X_||e>Z_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,V_.Timing),this.setFunctionModule(e,6,e%2==0,V_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,ov(r,e));this.setFunctionModule(8,7,ov(r,6)),this.setFunctionModule(8,8,ov(r,7)),this.setFunctionModule(7,8,ov(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,ov(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,ov(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,ov(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=ov(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,V_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,V_.Alignment)}setFunctionModule(e,t,n,r=V_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==xv(t,n))throw RangeError(`Invalid argument`);let r=rv[n[0]][t],i=nv[n[0]][t],a=Math.floor(bv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Sv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Cv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(bv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=ov(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Q_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ev),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ev}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Q_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ev),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ev}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=$_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*tv,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function av(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function ov(e,t){return!!(e>>>t&1)}var sv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},cv=[1,10,12,14],lv=[2,9,11,13],uv=[4,8,16,16];function dv(e,t){return e[Math.floor((t+7)/17)+1]}function fv(e){let t=[];for(let n of e)av(n,8,t);return new sv(uv,e.length,t)}function pv(e){if(!gv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);av(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new sv(cv,e.length,t)}function mv(e){if(!_v(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Y_.indexOf(e.charAt(n))*45;r+=Y_.indexOf(e.charAt(n+1)),av(r,11,t)}return n<e.length&&av(Y_.indexOf(e.charAt(n)),6,t),new sv(lv,e.length,t)}function hv(e){return e===``?[]:gv(e)?[pv(e)]:_v(e)?[mv(e)]:[fv(yv(e))]}function gv(e){return q_.test(e)}function _v(e){return J_.test(e)}function vv(e,t){let n=0;for(let r of e){let e=dv(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function yv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function bv(e){if(e<X_||e>Z_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function xv(e,t){return Math.floor(bv(e)/8)-nv[t[0]][e]*rv[t[0]][e]}function Sv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=wv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=wv(n,2)}return t}function Cv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=wv(t,e))}return n}function wv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Tv(e,t,n=1,r=40,i=-1,a=!0){if(!(X_<=n&&n<=r&&r<=Z_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=xv(o,t)*8,i=vv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[U_,W_,G_])a&&s<=xv(o,e)*8&&(t=e);let c=[];for(let t of e){av(t.mode[0],4,c),av(t.numChars,dv(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=xv(o,t)*8;av(0,Math.min(4,l-c.length),c),av(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)av(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new iv(o,t,u,i)}function Ev(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?hv(e):Array.isArray(e)?[fv(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Tv(c,K_[n],i,a,o,r),u=Dv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Dv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=V_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Ov(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function kv(e,t={}){let n=Ev(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Ov(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Ov(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Av({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=M(),[a,o]=(0,q.useState)(null),[s,c]=(0,q.useState)(!1),l=(0,q.useRef)(null),u=n;(0,q.useEffect)(()=>{if(!t)return;let e=()=>void hl().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),Wt(l,()=>u(!1),{enabled:t}),(0,q.useEffect)(()=>{let e=()=>void hl().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>b(t.path,e))??!1;return(0,Q.jsxs)(jv,{ref:l,children:[(0,Q.jsxs)(Mv,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,Q.jsx)(er,{size:15}),a&&a.shares.length>0&&(0,Q.jsx)(c_,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,Q.jsxs)(md,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(jn,{size:12}),i(`share`)]}),(0,Q.jsx)(_d,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsxs)(vd,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Q.jsxs)(Nv,{children:[(0,Q.jsx)(Pr,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,Q.jsx)(Rv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,Q.jsx)(zv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,Q.jsxs)(Bv,{children:[(0,Q.jsxs)(Vv,{children:[(0,Q.jsx)(Hv,{title:e.path,children:e.name}),(0,Q.jsx)(Wv,{disabled:s,onClick:()=>void d(()=>_l(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsx)(Uv,{title:e.path,children:e.path}),(0,Q.jsxs)(Gv,{children:[(0,Q.jsxs)(Kv,{$active:e.mode===`client`,onClick:()=>void d(()=>vl(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(Pr,{size:11}),i(`app`)]}),(0,Q.jsxs)(Kv,{$active:e.mode===`web`,onClick:()=>void d(()=>vl(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(sr,{size:11}),i(`web`)]})]})]},e.id)),(0,Q.jsxs)(qv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>gl(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(Kr,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,Q.jsxs)(Jv,{children:[(0,Q.jsxs)(Yv,{children:[(0,Q.jsx)(sr,{size:12}),i(`browser_access`)]}),(0,Q.jsxs)(Fv,{children:[(0,Q.jsx)(Iv,{children:a.urls.map(e=>(0,Q.jsx)(Xv,{onClick:()=>void F(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,Q.jsx)(Pv,{value:a.preferredUrl})]}),(0,Q.jsx)(Rv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var jv=A.div`
    position: relative;
    display: flex;
`,Mv=A(pd)`
    position: relative;
`,Nv=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Vr}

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
`;function Pv({value:e}){let t=M(),n=(0,q.useMemo)(()=>kv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(Lv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Fv=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Iv=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Lv=A.div`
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
`,Rv=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,zv=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Bv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Vr}
`,Vv=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Hv=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uv=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wv=A.button`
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
`,Gv=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Kv=A.button`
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
`,qv=A.button`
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
`,Jv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Yv=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Xv=A.button`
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
`;function Zv(){let e=M();return(0,Q.jsx)(It,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Qv=[13,10,12],$v=6;function ey({mode:e,active:t}){return(0,Q.jsx)(ty,{$on:t,children:e===`list`?(0,Q.jsx)(ny,{children:Qv.map((e,t)=>(0,Q.jsxs)(ry,{children:[(0,Q.jsx)(iy,{style:{width:e}}),(0,Q.jsx)(ay,{})]},t))}):(0,Q.jsx)(oy,{children:Array.from({length:$v},(e,t)=>(0,Q.jsx)(sy,{},t))})})}var ty=A.span`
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
`,ny=A.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,ry=A.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,iy=A.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,ay=A.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,oy=A.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,sy=A.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,cy=[...zl,{id:`linkTarget`,label:`link_target_after_the_name`}];function ly({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=M(),[v,y]=(0,q.useState)(!1),b=m??v,x=h??y,S=(0,q.useRef)(null);Wt(S,()=>x(!1),{enabled:b,escape:!0}),(0,q.useEffect)(()=>{p&&x(!1)},[p]);let C=r??cy,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=ke(),D=f?.iconSize??E.iconSize,O=f?.gridSize??E.gridSize,k=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,Q.jsxs)(uy,{ref:S,children:[(0,Q.jsx)(pd,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,Q.jsx)(or,{size:14}):(0,Q.jsx)(Er,{size:14})}),b&&(0,Q.jsxs)(md,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,Q.jsxs)(hd,{children:[(0,Q.jsxs)(gd,{children:[(0,Q.jsx)(vr,{size:12}),_(`view`)]}),(0,Q.jsx)(_d,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,Q.jsx)(Dr,{size:10})})]}),(0,Q.jsxs)(vd,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,Q.jsxs)(Q.Fragment,{children:[u&&(0,Q.jsxs)(fy,{children:[(0,Q.jsxs)(py,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Q.jsx)(ey,{active:e.mode===`list`,mode:`list`}),_(`list`)]}),(0,Q.jsxs)(py,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Q.jsx)(ey,{active:e.mode===`grid`,mode:`grid`}),_(`grid`)]})]}),(0,Q.jsxs)(dy,{children:[l&&(0,Q.jsxs)(vy,{children:[(0,Q.jsxs)(by,{children:[(0,Q.jsx)(Er,{size:11}),_(`list_icon_size`),(0,Q.jsxs)(xy,{children:[e.iconSize,`px`]})]}),(0,Q.jsxs)(yy,{children:[(0,Q.jsx)(Ga,{$fill:Wa(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Q.jsx)(_y,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,Q.jsx)(mr,{size:11})})]})]}),(0,Q.jsxs)(vy,{children:[(0,Q.jsxs)(by,{children:[(0,Q.jsx)(or,{size:11}),_(`grid_size`),(0,Q.jsxs)(xy,{children:[e.gridSize,`px`]})]}),(0,Q.jsxs)(yy,{children:[(0,Q.jsx)(Ga,{$fill:Wa(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Q.jsx)(_y,{"aria-label":_(`reset`),disabled:e.gridSize===O,onClick:()=>t({gridSize:O}),title:_(`reset`),type:`button`,children:(0,Q.jsx)(mr,{size:11})})]})]})]})]}),d&&(0,Q.jsxs)(dy,{children:[(0,Q.jsxs)(my,{children:[(0,Q.jsxs)(hy,{children:[(0,Q.jsx)(Jr,{size:11}),_(`columns`)]}),s&&(0,Q.jsx)(Zv,{}),c&&(0,Q.jsx)(gy,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,Q.jsx)(Sy,{children:C.map(e=>(0,Q.jsxs)(Cy,{children:[(0,Q.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>k(e.id),type:`checkbox`}),(0,Q.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,Q.jsxs)(dy,{children:[(0,Q.jsxs)(my,{children:[(0,Q.jsxs)(hy,{children:[(0,Q.jsx)(ir,{size:11}),_(`preview_panel`)]}),s&&(0,Q.jsx)(Zv,{})]}),(0,Q.jsxs)(Cy,{children:[(0,Q.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,Q.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var uy=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,dy=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${Vr}
`,fy=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,py=A.button`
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
`,my=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,hy=A.span`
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
`,gy=A.button`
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
`,_y=A(gy)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,vy=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,yy=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,by=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,xy=A.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,Sy=A.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,Cy=A.label`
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
`,wy=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Ty=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Ey=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Dy=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),Oy=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),ky=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Ay({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:k,onToggleGroup:ee,onTabContextMenu:te,onGroupContextMenu:A,onTabSelect:ne,onReorderGroup:re,onReorderToEnd:j,onReorderGroupToEnd:ie,savedGroups:N=[],onRestoreSavedGroup:oe,onOpenHistory:P}){let se=M(),ce=ae(),le=pe(),[ue,de]=(0,q.useState)({left:!1,right:!1}),[F,fe]=(0,q.useState)(null),[I,me]=(0,q.useState)(null),[he,ge]=(0,q.useState)(null),[_e,L]=(0,q.useState)(null),[R,ve]=(0,q.useState)(`before`),[ye,be]=(0,q.useState)(null),[xe,Se]=(0,q.useState)(null),Ce=(0,q.useRef)(null),z=(0,q.useRef)(null),B=(0,q.useRef)(null),we=e.find(e=>e.id===t)?.kind,Te=we===`files`||we===`recycle`||we===`gallery`,Ee=(0,q.useCallback)(()=>{let e=z.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,q.useEffect)(()=>{Ee();let e=z.current;if(!e)return;let t=new ResizeObserver(Ee);return t.observe(e),()=>t.disconnect()},[Ee,e.length]),(0,q.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,q.useEffect)(()=>{B.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let De=e=>z.current?.scrollBy({left:e,behavior:`smooth`}),Oe=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,L(null)},ke=(0,q.useRef)(void 0),Ae=()=>{window.clearTimeout(ke.current),ke.current=void 0,ge(null)},je=()=>{ye||(window.clearTimeout(ke.current),ke.current=window.setTimeout(()=>ge(null),160))},Me=()=>{window.clearTimeout(ke.current),ke.current=void 0},Ne=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,q.useEffect)(()=>()=>window.clearTimeout(ke.current),[]),(0,q.useEffect)(()=>{he&&!O.find(e=>e.id===he.id)?.collapsed&&ge(null)},[O,he]);let Pe=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,V=[],Fe=new Map;for(let n of e){let e=Pe(n);if(!e){V.push({kind:`tab`,tab:n});continue}let r=Fe.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Fe.set(e.id,r),V.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Ie=e=>(0,Q.jsxs)(qy,{$active:e.id===t,$dragging:F===e.id,$dropTarget:_e===e.id,$dropAfter:R===`after`,$pinned:!!e.pinned,$selected:k?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Wc(t.dataTransfer)||!jy(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Oe(),L(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||_e===e.id)&&Oe()},onDragEnd:()=>{fe(null),Oe()},onDragOver:t=>{if(I||F){if(e.id!==F&&e.groupId!==I){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||R!==r)&&(L(e.id),ve(r))}t.preventDefault()}else Wc(t.dataTransfer)&&jy(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>fe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(I)re?.(I,e.id,r),me(null);else if(F)s(F,e.id,r,e.groupId??null);else if(jy(e)&&Wc(t.dataTransfer)){let{paths:n,move:r}=Gc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}fe(null),Oe()},onClick:t=>{ne?ne(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),te?.(e.id,t.clientX,t.clientY)},ref:e.id===t?B:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(My,{tab:e}),!e.pinned&&(0,Q.jsx)(Jy,{children:e.title}),!e.pinned&&e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Yy,{children:`|`}),(0,Q.jsx)(Ny,{place:e.partner.place}),(0,Q.jsx)(Jy,{children:e.partner.title})]}),!e.pinned&&(0,Q.jsx)(Xy,{"data-shortcut":Xi(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:se(`close_tab`),children:(0,Q.jsx)(Ey,{})})]},e.id),Le={onDragOver:e=>{(F||I)&&e.preventDefault()},onDrop:e=>{(F||I)&&(e.preventDefault(),I?(ie?.(I),me(null)):F&&(j?.(F),fe(null),Oe()))}};return(0,Q.jsxs)(Py,{children:[(0,Q.jsx)(Fy,{children:(0,Q.jsx)(Pr,{size:19})}),(0,Q.jsxs)(Iy,{children:[ue.left&&(0,Q.jsx)(Ky,{onClick:()=>De(-180),title:se(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(wy,{})}),(0,Q.jsx)(Ly,{"data-scrollbar":`none`,onScroll:Ee,onWheel:e=>{let t=z.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:z,children:V.map(t=>t.kind===`group`?(0,Q.jsxs)(Ry,{$color:t.group.color,children:[(0,Q.jsxs)(zy,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ae(),ee?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ae(),A?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>me(null),onDragOver:e=>{(I&&I!==t.group.id||F)&&e.preventDefault()},onDragStart:e=>{me(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(I){if(I===t.group.id)return;n.preventDefault(),o&&re?.(I,o.id,a),me(null)}else F&&!r.some(e=>e.id===F)&&(n.preventDefault(),o&&s(F,o.id,a,t.group.id),fe(null))},onPointerEnter:e=>Ne(t.group,e.currentTarget),onPointerLeave:je,title:t.group.collapsed?se(`expand_group`):se(`collapse_group`),type:`button`,children:[(0,Q.jsx)(By,{style:{background:t.group.color}}),(0,Q.jsx)(Vy,{children:t.group.name}),(0,Q.jsx)(Hy,{children:t.group.count}),(0,Q.jsx)(Uy,{$collapsed:t.group.collapsed,children:(0,Q.jsx)(Ty,{})})]}),t.tabs.map(Ie)]},`group-${t.group.id}`):Ie(t.tab))}),ue.right&&(0,Q.jsx)(Ky,{onClick:()=>De(180),title:se(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(Ty,{})}),(0,Q.jsx)(Qy,{"data-shortcut":Xi(E.newTab),onClick:o,title:se(`new_tab`),type:`button`,children:(0,Q.jsx)(Kr,{size:13})}),(0,Q.jsx)(Zy,{...Le})]}),he&&(()=>{let t=O.find(e=>e.id===he.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ua.createPortal)((0,Q.jsx)(Wy,{onPointerEnter:Me,onPointerLeave:je,style:{left:he.left,top:he.top},children:n.map(e=>(0,Q.jsxs)(Gy,{$drop:xe?.id===e.id?xe.after?`after`:`before`:null,$dragging:ye===e.id,draggable:!0,onClick:()=>{Ae(),i(e.id)},onDragEnd:()=>{be(null),Se(null)},onDragOver:t=>{if(!ye||ye===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(xe?.id!==e.id||xe.after!==r)&&Se({id:e.id,after:r}),Me()},onDragStart:t=>{be(e.id),t.dataTransfer.effectAllowed=`move`,Me()},onDrop:n=>{if(!ye||ye===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(ye,e.id,n.clientY>r.top+r.height/2,t.id),be(null),Se(null),Me()},type:`button`,children:[(0,Q.jsx)(My,{tab:e}),(0,Q.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Q.jsx)($y,{...le,...Le}),(0,Q.jsxs)(eb,{children:[(0,Q.jsx)(nb,{$active:b,"data-shortcut":Xi(E.splitView),disabled:!x,onClick:S,title:se(b?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(Jr,{size:15})}),(0,Q.jsx)(nb,{$active:C,"data-shortcut":Xi(E.detailsPanel),disabled:!w,onClick:T,title:se(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(vr,{size:15})}),(0,Q.jsxs)(tb,{$active:v,"data-shortcut":Xi(E.fileTray),onClick:y,title:se(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)(kr,{size:14}),_>0&&(0,Q.jsx)(c_,{children:_>9?`9+`:_})]}),(0,Q.jsx)(Kg,{tabs:e,groups:O,savedGroups:N,onSelect:e=>i(e),onRestoreGroup:e=>oe?.(e),onOpenHistory:e=>P?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Q.jsx)(zg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Xi(E.closedTabsPanel)}),(0,Q.jsx)(k_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Xi(E.historyPanel)}),(0,Q.jsx)(Av,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Xi(E.sharePanel)}),(0,Q.jsx)(l_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Xi(E.statusCenter)}),(0,Q.jsx)(ly,{...l,disabled:!Te,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Xi(E.viewMenu)}),(0,Q.jsx)(rb,{onClick:ce.minimize,title:se(`minimize`),type:`button`,children:(0,Q.jsx)(Dy,{})}),(0,Q.jsx)(rb,{onClick:ce.toggleMaximize,title:ce.maximized?se(`restore`):se(`maximize`),type:`button`,children:ce.maximized?(0,Q.jsx)(ky,{}):(0,Q.jsx)(Oy,{})}),(0,Q.jsx)(ib,{onClick:ce.close,title:se(`close`),type:`button`,children:(0,Q.jsx)(Ey,{})})]})]})}function jy(e){return e.kind===`files`&&(!f(e.path)||p(e.path))}function My({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(En,{size:13});case`settings`:return(0,Q.jsx)(Ir,{size:13});case`recycle`:return(0,Q.jsx)(Gn,{size:13});default:return e.archive?(0,Q.jsx)(Ar,{size:13}):(0,Q.jsx)(Ny,{place:e.place})}}function Ny({place:e}){return e?(0,Q.jsx)(Vs,{place:e,size:13}):(0,Q.jsx)(ar,{size:13})}var Py=A.header`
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
`,Fy=A.span`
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
`,Iy=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Ly=A.div`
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
`,Ry=A.div`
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
`,zy=A.button`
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
`,By=A.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Vy=A.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hy=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Uy=A.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Wy=A.div`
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
    ${zr}
`,Gy=A.button`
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
`,Ky=A.button`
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
`,qy=A.button`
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
`,Jy=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yy=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Xy=A.span`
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
`,Zy=A.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Qy=A.button`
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
`,$y=A.div`
    flex: 1;
    min-width: 28px;
`,eb=A.div`
    display: flex;
    flex-shrink: 0;
`,tb=A.button`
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
`,nb=A.button`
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
`,rb=A.button`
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
`,ib=A(rb)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function ab(){let[e,t]=(0,q.useState)(null),n=(0,q.useRef)(null),r=(0,q.useRef)(void 0);return(0,q.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ua.createPortal)((0,Q.jsx)(ob,{tooltip:e}),document.body):null}function ob({tooltip:e}){let t=(0,q.useRef)(null),[n,r]=(0,q.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,q.useState)(()=>e.bottom+6);return(0,q.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(sb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(cb,{children:e.text}),e.shortcut&&(0,Q.jsx)(lb,{children:e.shortcut})]})}var sb=A.div`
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
    ${Mr}
`,cb=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,lb=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ub=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function db(e){return`"${e.replaceAll(`"`,``)}"`}function fb(e){let t=document.documentElement.style;for(let n of ub){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${db(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function pb(){return j.available?(await j.request(`app.fonts`)).fonts??[]:[]}var mb=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],hb=`yafm.recycle.columns`,gb=`yafm.recycle.preview`,_b=`yafm.recycle.mode`,vb=`yafm.recycle.gridSize`,yb=`yafm.recycle.iconSize`;function bb(){let e=$t(hb),t=mb.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function xb(e){Qt(hb,e)}function Sb(){return $t(gb)??!0}function Cb(e){Qt(gb,e)}function wb(){return $t(_b)===`grid`?`grid`:`list`}function Tb(e){Qt(_b,e)}function Eb(){return Ht(vb,148)}function Db(e){en(vb,e)}function Ob(){return Ht(yb,18)}function kb(e){en(yb,e)}function Ab({deviceName:e,code:t,onAccept:n,onReject:r}){let i=M(),a=(0,q.useRef)(null);return Za({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ua.createPortal)((0,Q.jsx)(ii,{$zIndex:4500,children:(0,Q.jsxs)(jb,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(Mb,{children:[(0,Q.jsx)(er,{size:15}),i(`pair_for_sharing`)]}),(0,Q.jsx)(Nb,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Q.jsx)(Pb,{children:t}),(0,Q.jsx)(Fb,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Ib,{children:[(0,Q.jsx)(ai,{onClick:r,type:`button`,children:i(`reject`)}),(0,Q.jsx)(Lb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var jb=A(ni)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Mb=A(ti)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Nb=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Pb=A.div`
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
`,Fb=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ib=A(oi)`
    margin-top: 4px;
`,Lb=A($r)`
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
`,Rb=new Map;function zb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Bb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Vb(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=zb(e,t);if(r.length===0)return;let i=Rb.get(n);i||(i=new Map,Rb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Hb(e){Rb.delete(e)}function Ub(e,t){let n=Rb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Bb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Wb=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Gb(e){return e?e instanceof HTMLInputElement?!Wb.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Kb(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Gb(t))return t;return null}function qb(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Jb(e){e.focus(),document.execCommand(`delete`)}function Yb(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Xb(){let e=M(),[t,n]=(0,q.useState)(null);if((0,q.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Kb(e.target)??Kb(document.activeElement),r=t?qb(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,Q.jsx)(Wn,{size:14}),disabled:!t.cuttable,onSelect:()=>{Yt(t.text),r&&Jb(r)}},{label:e(`copy`),icon:(0,Q.jsx)(Dn,{size:14}),disabled:!i,onSelect:()=>void Yt(t.text)},{label:e(`paste`),icon:(0,Q.jsx)(br,{size:14}),onSelect:()=>void Ci().then(e=>{r&&e&&Yb(r,e)})}]:[{label:e(`copy`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>void Yt(t.text)}];return(0,Q.jsx)(fn,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Zb=A.button`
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
`,Qb=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,$b=`modulepreload`,ex=function(e){return`/`+e},tx={},nx=function(e){return e.pathname.endsWith(`.css`)},rx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ix=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ex(t,n);let r=s(t),i=nx(r);return rx(tx,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:$b,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ax=(0,q.lazy)(()=>ix(()=>import(`./OverviewView-eNUsTyBZ.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))),ox=(0,q.lazy)(()=>ix(()=>import(`./SettingsView-QknqlweY.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([9,1,3,4,2,5,6,7,10]))),sx=(0,q.lazy)(()=>ix(()=>import(`./GalleryView-Cjartf-C.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,6,7,2]))),cx=(0,q.lazy)(()=>ix(()=>import(`./RecycleView-z0Kw2W5p.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,6,7,5]))),lx=(0,q.lazy)(()=>ix(()=>import(`./HistoryView-nKJn3ISp.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,8,7]))),ux=0,dx=new Set;function fx(e){dx.add(e),j.send({type:`app.navigate.done`,payload:{path:e}})}var px=20,mx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],hx=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function gx(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var _x=4e3,vx=2e4,yx=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function bx(e){return e.history[e.index]??Hf(`home`)}function xx(e){return Uf(bx(e))??`files`}function Sx(e){let t=bx(e);return Uf(t)?``:e.listing?.path||t}function Cx(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||xx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function wx(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Tx(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ke().iconSize,gridSize:e.view?.gridSize||t.gridSize||ke().gridSize,sort:e.view?.sort??ke().sort,sortDescending:e.view?.sortDescending??ke().sortDescending,columns:t.columns??ke().columns??[]}}function Ex(e=Hf(`home`)){return ux+=1,{id:`tab-${ux}`,listing:null,loading:!Uf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Dx(e){let t=g(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Ox(e){return f(e)?Ue(e):void 0}function kx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return x(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:m(n)})}function Ax(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function jx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Mx(){let i=M(),[o,s]=(0,q.useState)(()=>[Ex()]),[l,u]=(0,q.useState)(()=>o[0].id),[d,m]=(0,q.useState)(()=>new Set([o[0].id])),_=(0,q.useRef)(o[0].id),[C,T]=(0,q.useState)([]),[E,O]=(0,q.useState)([]),[k,ee]=(0,q.useState)(null),[te,A]=(0,q.useState)(null),[ne,re]=(0,q.useState)(null),[ie,ae]=(0,q.useState)(()=>{let e=Ht(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[N,se]=(0,q.useState)([]),[ce,ue]=(0,q.useState)([]),[F,pe]=(0,q.useState)(null),[ge,_e]=(0,q.useState)(null),[xe,z]=(0,q.useState)(null),we=fe(),Te=ot(),[Ae,Me]=(0,q.useState)(null);(0,q.useEffect)(()=>(Ct(e=>Me(e)),()=>Ct(null)),[]),(0,q.useEffect)(()=>{if(!Ae)return;let e=null,t=!0;return Ni(Ae.move?`move`:`copy`,i(`copy_conflicts`)).then(n=>{t?e=n:Pi(n)},()=>void 0),()=>{t=!1,Pi(e)}},[Ae]);let[Fe,Re]=(0,q.useState)(W),[Be,Ve]=(0,q.useState)(0),[Ge,qe]=(0,q.useState)(0),[Xe,$e]=(0,q.useState)(0),[tt,nt]=(0,q.useState)(null),it=(0,q.useRef)(0),[at,st]=(0,q.useState)(W),[ct,ut]=(0,q.useState)(0),[dt,ft]=(0,q.useState)(0),[pt,mt]=(0,q.useState)(0),[gt,_t]=(0,q.useState)(0),vt=(0,q.useRef)(gt);vt.current=gt;let[yt,xt]=(0,q.useState)([]),[St,Ot]=(0,q.useState)(10),[H,Mt]=(0,q.useState)(null),Nt=le(w(H?.themeMode)),Pt=(0,q.useMemo)(()=>(H?.favorites??[]).map(e=>r(e.path)),[H?.favorites]),[It,Lt]=(0,q.useState)(0),[U,Rt]=(0,q.useState)(()=>zi()),[zt,Bt]=(0,q.useState)(0),[Vt,Wt]=(0,q.useState)(0),[Gt,Kt]=(0,q.useState)(0),[qt,Jt]=(0,q.useState)(!0),[Yt,Xt]=(0,q.useState)(()=>{let e=Ht(`yafm.preview.width`,320);return e>=220?e:320}),[Zt,tn]=(0,q.useState)(null),[nn,rn]=(0,q.useState)(null),[an,on]=(0,q.useState)({kind:null,info:null}),[sn,cn]=(0,q.useState)(`primary`),[ln,un]=(0,q.useState)(null),[dn,pn]=(0,q.useState)(null),[mn,hn]=(0,q.useState)(null),[gn,_n]=(0,q.useState)(null),[vn,yn]=(0,q.useState)(null),[bn,xn]=(0,q.useState)({primary:0,secondary:0}),[Sn,Cn]=(0,q.useState)({primary:null,secondary:null}),[wn,Tn]=(0,q.useState)(null),[En,On]=(0,q.useState)([]),[kn,An]=(0,q.useState)({}),[jn,Mn]=(0,q.useState)(!1),[Nn,Pn]=(0,q.useState)(null),Fn=(0,q.useRef)(null),[In,Ln]=(0,q.useState)(null),[Rn,zn]=(0,q.useState)(``),Bn=(0,q.useRef)([]),Vn=(0,q.useRef)([]),[Hn,Un]=(0,q.useState)([]),[Wn,Kn]=(0,q.useState)([]),[qn,Jn]=(0,q.useState)(!1),[Yn,Xn]=(0,q.useState)(bb),[Zn,Qn]=(0,q.useState)(Sb),[$n,er]=(0,q.useState)(wb),[nr,rr]=(0,q.useState)(Eb),[ir,ar]=(0,q.useState)(Ob),or=(0,q.useCallback)(e=>{Xn(e),xb(e)},[]),cr=(0,q.useCallback)(e=>{Qn(e),Cb(e)},[]),ur=(0,q.useCallback)(e=>{e.mode&&(er(e.mode),Tb(e.mode)),e.gridSize!==void 0&&(rr(e.gridSize),Db(e.gridSize)),e.iconSize!==void 0&&(ar(e.iconSize),kb(e.iconSize))},[]),dr=(0,q.useMemo)(()=>qn?new Set(Wn.map(e=>e.path)):new Set,[Wn,qn]),[pr,mr]=(0,q.useState)(!1),[hr,_r]=(0,q.useState)([]),[vr,yr]=(0,q.useState)(null),br=(0,q.useRef)(0),[wr,Tr]=(0,q.useState)(()=>{let e=$t(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?wx({x:e.x,y:e.y}):wx({x:Math.max(20,window.innerWidth-340),y:110})}),Er=(0,q.useCallback)(()=>{Tr(e=>wx(e)),mr(!0)},[]),G=o.find(e=>e.id===l)??o[0],K=xx(G),Or=bx(G),Mr=Sx(G),Pr=K===`files`?G.listing?.parent??n(Mr):null,Fr=G.splitWith?o.find(e=>e.id===G.splitWith):void 0,Lr=K===`files`&&Fr!==void 0,Rr=Fr?Sx(Fr):``,zr=Fr?Fr.listing?.parent??n(Rr):null,Br=Lr&&Fr&&sn===`secondary`?Fr:G,Vr=H?.defaultView??ke(),Ur=Tx(Br,Vr);(0,q.useEffect)(()=>{y(H?.accentColor,H?.secondaryColor,Nt)},[H?.accentColor,H?.secondaryColor,Nt]),(0,q.useEffect)(()=>{fb(H?.fonts)},[H?.fonts]),(0,q.useEffect)(()=>{D(H?.timeFormat,H?.timeFormatPattern),S(H?.relativeTime,H?.relativeTimeWindowMinutes)},[H?.timeFormat,H?.timeFormatPattern,H?.relativeTime,H?.relativeTimeWindowMinutes]),(0,q.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!H?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[H?.backgroundSource]),(0,q.useEffect)(()=>(De(e=>new Promise(t=>{yr({id:++br.current,prompt:e,resolve:t})})),()=>De(null)),[]),(0,q.useEffect)(()=>{cn(`primary`)},[l]),(0,q.useEffect)(()=>{st(W),ft(0),mt(0)},[K]),(0,q.useEffect)(()=>{ft(0)},[at.query,at.matchCase,at.regex]),(0,q.useEffect)(()=>{ft(e=>pt===0?0:Math.min(e,pt-1))},[pt]);let Gr=Ur.columns.includes(`linkCount`),Jr=(0,q.useMemo)(()=>{let e={},t=Is(H),n={};for(let[e,t]of Object.entries(H?.placeNames??{}))n[r(e)]=t;for(let t of N)e[r(t.path)]=t;for(let i of t)if(i.kind===`quick`&&i.id!==`quick`)for(let t of i.places??[]){let i=r(t),a=N.find(e=>r(e.path)===i);e[i]={name:n[i]??a?.name??(g(t)||t),path:t,kind:`folder`,icon:a?.icon??H?.placeIcons?.[t]??null}}return e},[N,H]),Yr=Lf(),Zr=(0,q.useMemo)(()=>({places:Jr,useIcons:H?.systemIcons===!1}),[Jr,H?.systemIcons]),Qr=H?.defaultView?.showImages??ke().showImages,$r=H?.defaultView?.imageStripHeight??ke().imageStripHeight,ei=K===`home`?(0,Q.jsx)(gr,{size:13}):K===`settings`?(0,Q.jsx)(Ir,{size:13}):K===`recycle`?(0,Q.jsx)(Gn,{size:13}):K===`gallery`?(0,Q.jsx)(Hr,{size:13}):K===`history`?(0,Q.jsx)(tr,{size:13}):void 0,ti=Fe.open&&Fe.query.length>0,ni=(0,q.useDeferredValue)(Fe),ri=(0,q.useMemo)(()=>ti&&Br.listing?Br.listing.entries.filter(e=>Ut(e.isDirectory?ra(Zr,e.fullPath,e.name):e.name,ni)).map(e=>e.fullPath):[],[ti,ni,Br.listing,Zr]);(0,q.useEffect)(()=>{Ve(0)},[Fe.query,Fe.matchCase,Fe.regex,Br.listing?.path]);let ii=ri.length===0?-1:Math.min(Be,ri.length-1);(0,q.useEffect)(()=>{m(e=>e.has(l)?e:new Set([l]))},[l]);let ai=(0,q.useRef)(null),oi=(0,q.useRef)(Br.id);oi.current=Br.id;let si=Br.id,ci=bx(Br);(0,q.useEffect)(()=>{let e=ai.current;if(!e)return;let t=t=>Vb(e,t.target,oi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let li=(0,q.useRef)(null);(0,q.useEffect)(()=>{let e=li.current;li.current={id:si,location:ci},e&&e.id===si&&e.location!==ci&&Hb(si)},[si,ci]),(0,q.useEffect)(()=>{let e=ai.current;if(e)return Ub(e,si)},[si,ci]);let ui=(0,q.useCallback)(()=>{Re(e=>({...e,open:!1,query:``})),Ve(0)},[]),pi=(0,q.useCallback)(()=>{Re(e=>({...e,open:!0})),qe(e=>e+1)},[]),mi=(0,q.useCallback)(()=>{st(e=>({...e,open:!0})),ut(e=>e+1)},[]),hi=(0,q.useCallback)(()=>{st(W),ft(0),mt(0)},[]),gi=(0,q.useCallback)(e=>{ft(t=>pt===0?0:(Math.min(t,pt-1)+e+pt)%pt)},[pt]),_i=(0,q.useCallback)(e=>{Re(t=>({...t,open:!0,query:t.open?t.query+e:e})),qe(e=>e+1)},[]),vi=(0,q.useCallback)(e=>{Ve(t=>ri.length===0?0:(Math.min(t,ri.length-1)+e+ri.length)%ri.length)},[ri.length]),J=(0,q.useRef)({tabs:o,activeId:l,activePane:sn});J.current={tabs:o,activeId:l,activePane:sn};let bi=(0,q.useRef)(H);bi.current=H;let xi=(0,q.useRef)(!1),Si=(0,q.useRef)([]),Y=(0,q.useCallback)((e,t)=>{s(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Ci=(0,q.useRef)(new Map),wi=(0,q.useCallback)(e=>{let t=(Ci.current.get(e)??0)+1;return Ci.current.set(e,t),()=>Ci.current.get(e)===t},[]),Ti=(0,q.useRef)(new Map),Ei=(0,q.useRef)(new Map),Di=(0,q.useRef)(new Map),Oi=(0,q.useCallback)((e,t)=>{let n=Di.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),ki=(0,q.useCallback)(e=>{let t=Ti.current.get(e.path),n=Ei.current.get(e.path),r=Oi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Oi]),Li=(0,q.useCallback)((e,t)=>{j.available&&t&&e===Cx(J.current)&&j.send({type:`fs.focus`,payload:{path:t}})},[]),Ri=(0,q.useCallback)(async(e,t,n)=>{if(!(t&&c(t)))try{let r=(await Ee(t,Gr)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:ki({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Gr,Y,ki]),X=(0,q.useCallback)(async(e,t,r=!1)=>{let i=wi(e);ui(),Li(e,t);let a=!r||!J.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Y(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let n=e.history[e.index],i=n!==void 0&&b(n,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{a&&Ri(e,t,i);let n=t&&c(t)?await wl(t,r?J.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await V(t,!0,Gr,vt.current,t?Ox(t):void 0,e,r);if(!i())return;if(n.unchanged){Y(e,()=>({loading:!1}));return}Y(e,e=>({listing:ki(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!c(n.path)&&ye(n.path).then(()=>Lt(e=>e+1))}catch(a){if(!i())return;let o=J.current.tabs.find(t=>t.id===e),s=t&&t.length>0?t:o?Sx(o):``,c=n(s),l=v(a);if(s&&ze(l)){let n=h(s),a=await Je(n,!!Ue(n));if(a){Ie(n,a),i()&&X(e,t,r);return}}Y(e,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...r?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[wi,Gr,Y,Li,ui,Ri,ki]),Bi=(0,q.useRef)(new Set),Vi=(0,q.useRef)(new Set),Hi=(0,q.useCallback)((e,t,n)=>Vi.current.has(e)?fi(t,n):t,[]),Gi=(0,q.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||xx(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Yi.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(Bi.current.add(i))try{let i=await Qe(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Y(e,a=>{let o=a.listing;if(!o||!b(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Oi(o.path,i.entries)],c=i.total,l=Hi(e,s,Tx(t,Vr));return c>0&&l.length>=c&&Vi.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{Bi.current.delete(i)}},[Oi,Y,Hi,Vr]),Yi=(0,q.useRef)(new Set),Zi=(0,q.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&xx(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Yi.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await Qe(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(_x,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Oi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Y(e,r=>{let a=r.listing;return!a||!b(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Vi.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Yi.current.delete(e)}},[Oi,Y]),$i=(0,q.useCallback)(async e=>{await Zi(e)},[Zi]),ta=Br.id,ia=xx(Br),aa=Br.listing?.entries.length??0,oa=Br.listing?.total??0;(0,q.useEffect)(()=>{Fe.open&&Fe.query.length!==0&&(ia!==`files`||aa>=oa||Zi(ta))},[Fe.open,Fe.query,ta,ia,aa,oa,Zi]),(0,q.useEffect)(()=>{if(Ur.mode!==`grid`||ia!==`files`||aa>=oa||oa>vx||c(Br.listing?.path??``))return;let e=window.setTimeout(()=>void Zi(ta),300);return()=>window.clearTimeout(e)},[Ur.mode,ta,ia,aa,oa,Zi,Br.listing?.path]);let sa=(0,q.useCallback)((e,t)=>{let n=Wf(t);n&&(Uf(n)?(ui(),wi(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):X(e,n))},[wi,X,Y,ui]),ca=(0,q.useCallback)(async(e,t,r)=>{if(ui(),Uf(t)){wi(e),Y(e,()=>({index:r,listing:null,loading:!1,error:null}));return}let i=wi(e);Li(e,t),Y(e,()=>({index:r,listing:null,loading:!0,error:null}));try{c(t)||Ri(e,t,i);let n=c(t)?await wl(t):await V(t,!0,Gr,vt.current,Ox(t),e);if(!i())return;Y(e,()=>({listing:ki(n),view:n.view??null,loading:!1}))}catch(a){if(!i())return;let o=v(a);if(ze(o)){let n=h(t),a=await Je(n,!!Ue(n));if(a){Ie(n,a),i()&&ca(e,t,r);return}}Y(e,()=>({listing:{path:t,parent:n(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:v(a)}))}},[wi,Gr,Y,Li,ui,Ri,ki]),$=(0,q.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=J.current,a=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,o={...Ex(e??Hf(`home`)),group:a};return s(e=>{if(!a||!e.some(e=>e.group===a))return[...e,o];let t=e.reduce((e,t,n)=>t.group===a?n:e,-1),n=[...e];return n.splice(t+1,0,o),n}),t&&u(o.id),e&&!Uf(e)&&X(o.id,e),o.id},[X]),la=(0,q.useCallback)(e=>{for(let t of J.current.tabs)xx(t)===`files`&&b(Sx(t),e)&&X(t.id,e,!0)},[X]),ua=(0,q.useCallback)((e,t)=>{let n=g(t);for(let r of J.current.tabs)r.listing?.entries.some(t=>b(t.fullPath,e))&&Y(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>b(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Y]),da=(0,q.useRef)([]);(0,q.useEffect)(()=>{let e=new Set;for(let t of o){let n=t.listing?.path??t.history[t.index]??``;n&&f(n)&&e.add(r(h(n)))}let t=da.current.filter(t=>!e.has(t));da.current=[...e],t.length>0&&me(t)},[o]);let fa=(0,q.useCallback)((e,t=!1)=>{t?$(Hf(e)):sa(J.current.activeId,Hf(e))},[$,sa]),pa=(0,q.useCallback)(()=>{let e=Fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ma=(0,q.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let a=!1;for(let e of i)e.hidden||(a=!0,Vn.current.push(bx(e)),Vn.current.length>px&&Vn.current.shift());a&&Un([...Vn.current]);let o=t.filter(e=>!r.has(e.id));if(o.length===0){let e=Ex();s([e]),u(e.id);return}let c=Math.max(t.findIndex(t=>t.id===e[0]),0);s(o),r.has(n)&&u(o[Math.min(c,o.length-1)].id)},[]),ha=(0,q.useCallback)(e=>ma([e]),[ma]),ga=(0,q.useCallback)(()=>{let e=Vn.current.pop();if(!e)return;Un([...Vn.current]);let t={...Ex(e),fresh:!1};s(e=>[...e,t]),u(t.id),xx(t)===`files`&&X(t.id,Sx(t))},[X]),va=(0,q.useCallback)(e=>{let t=Vn.current,n=t[e];if(!n)return;t.splice(e,1),Un([...t]);let r={...Ex(n),fresh:!1};s(e=>[...e,r]),u(r.id),xx(r)===`files`&&X(r.id,Sx(r))},[X]),ya=(0,q.useCallback)(e=>{let t=J.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Ex(bx(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};s(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),u(n.id),xx(n)===`files`&&X(n.id,Sx(n),!0)},[X]),ba=(e,t)=>{if(t.ctrlKey||t.metaKey)m(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),_.current=e;else{if(t.shiftKey&&_.current){let t=J.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(_.current),r=t.indexOf(e);if(n>=0&&r>=0){m(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),u(e);return}}m(new Set([e])),_.current=e,u(e)}},xa=(0,q.useCallback)((e,t)=>{s(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Sa=(e,t)=>{let n={id:gx(),name:e.trim()||i(`group`),color:t??mx[C.length%mx.length],collapsed:!1};return T(e=>[...e,n]),n},Ca=(e,t)=>{s(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},wa=(e,t)=>T(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Ta=(e,t)=>T(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ea=e=>{T(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Da=e=>{T(t=>t.filter(t=>t.id!==e)),s(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Oa=e=>{let t=J.current.tabs.filter(t=>t.group===e);T(t=>t.filter(t=>t.id!==e)),t.length>0&&ma(t.map(e=>e.id))},ka=e=>{let t=C.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:gx(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...Ex(bx(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));T(e=>[...e,r]),s(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),u(i[0].id);for(let e of i)xx(e)===`files`&&X(e.id,Sx(e),!0)},Aa=e=>{let t=C.find(t=>t.id===e);if(!t)return;let n=J.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(O(e=>[...e,{name:t.name,color:t.color,tabs:n.map(bx)}]),T(t=>t.filter(t=>t.id!==e)),ma(n.map(e=>e.id)))},ja=e=>{let t=E[e];if(!t)return;let n={id:gx(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...Ex(e),fresh:!1,group:n.id}));if(r.length!==0){T(e=>[...e,n]),s(e=>[...e,...r]),O(t=>t.filter((t,n)=>n!==e)),u(r[0].id);for(let e of r){if(xx(e)!==`files`)continue;let t=Sx(e);X(e.id,t,!0),Uf(t)||ye(t).then(()=>Lt(e=>e+1))}}},Ma=(e,t)=>{if(!E[e]||t.length===0)return;let n=new Set(t),r=J.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(bx);r.length!==0&&(O(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ma(t))},Na=e=>{let t={...Ex(),group:e};s(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),T(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),u(t.id)},Pa=(e,t,n=!1)=>{s(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Fa=e=>{s(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Ia=e=>{s(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},La=(e,t)=>{let n=te;A(null),n&&(n.kind===`rename-group`?wa(n.group,e):Ca(n.tabs,Sa(e,t).id))},Ra=e=>{let t=o.filter(e=>!e.hidden),n=t.find(t=>t.id===e);if(!n)return[];let r=t.filter(e=>d.has(e.id)).map(e=>e.id),a=r.includes(e)&&r.length>1?r:[e],s=a.length>1,c=a.every(e=>t.find(t=>t.id===e)?.pinned),l=a.filter(e=>t.find(t=>t.id===e)?.group),u=[{label:i(`new_group`),icon:(0,Q.jsx)(Kr,{size:14}),onSelect:()=>A({kind:`new-group`,tabs:a})},...C.map(e=>({label:e.name,icon:(0,Q.jsx)(Fx,{style:{background:e.color}}),checked:a.every(n=>t.find(e=>e.id===n)?.group===e.id),onSelect:()=>Ca(a,e.id)}))];l.length>0&&u.push({label:i(`remove_from_group`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,onSelect:()=>Ca(a,null)}),E.forEach((e,t)=>{u.push({label:`${e.name} (${e.tabs.length})`,icon:(0,Q.jsx)(Ix,{$color:e.color}),onSelect:()=>Ma(t,a),...t===0?{group:i(`saved_groups`)}:{}})});let f=[];return s||f.push({label:i(`duplicate`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>ya(n.id)}),f.push({label:s?`${i(c?`unpin_tabs`:`pin_tabs`)} (${a.length})`:n.pinned?i(`unpin_tab`):i(`pin_tab`),icon:(0,Q.jsx)(Sr,{size:14}),onSelect:()=>xa(a,!c)}),f.push({label:i(`group`),icon:(0,Q.jsx)(kr,{size:16}),children:u,onSelect:()=>void 0}),f.push({label:s?`${i(`close_tabs`)} (${a.length})`:i(`close_tab`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of a)ha(e)}}),f},za=(e,t,n)=>{d.has(e)||(m(new Set([e])),_.current=e),ee({x:t,y:n,tab:e})},Va=e=>{let t=C.find(t=>t.id===e);return t?[{label:i(`new_tab_in_group`),icon:(0,Q.jsx)(Kr,{size:14}),onSelect:()=>Na(t.id)},{label:i(`duplicate_group`),icon:(0,Q.jsx)(Dn,{size:14}),onSelect:()=>ka(t.id)},{label:i(`save_group`),icon:(0,Q.jsx)(Ar,{size:14}),onSelect:()=>Aa(t.id)},{label:i(`rename_group`),icon:(0,Q.jsx)(jr,{size:14}),separatorBefore:!0,onSelect:()=>A({kind:`rename-group`,group:t.id,value:t.name})},{label:t.collapsed?i(`expand_group`):i(`collapse_group`),icon:(0,Q.jsx)(qr,{size:12}),onSelect:()=>Ea(t.id)},{label:i(`color`),icon:(0,Q.jsx)(Wr,{size:16}),children:mx.map((e,n)=>({label:i(hx[n]),icon:(0,Q.jsx)(Fx,{style:{background:e}}),checked:t.color===e,onSelect:()=>Ta(t.id,e)})),onSelect:()=>void 0},{label:i(`ungroup`),icon:(0,Q.jsx)(Dr,{size:14}),separatorBefore:!0,onSelect:()=>Da(t.id)},{label:i(`delete_group`),icon:(0,Q.jsx)(Gn,{size:14}),danger:!0,onSelect:()=>Oa(t.id)}]:[]},Ha=(0,q.useCallback)((e,t=!1)=>{t?$(e):sa(Cx(J.current),e??Hf(`home`))},[sa,$]),Ua=(0,q.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;u(r[i].id)},[]),Wa=(0,q.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||xx(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){s(e=>e.filter(e=>e.id!==r.id)),Y(t,()=>({splitWith:void 0})),cn(`primary`);return}let i=Sx(n),a={...Ex(i),hidden:!0};s(e=>[...e,a]),Y(t,()=>({splitWith:a.id})),X(a.id,i),cn(`primary`)},[X,Y]),Ga=(0,q.useCallback)(e=>{Xt(e),en(`yafm.preview.width`,e)},[]),Ka=(0,q.useCallback)((e,t,n)=>on(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),qa=(0,q.useCallback)((e,t)=>Ka(`gallery`,e,t),[Ka]),Ja=(0,q.useCallback)((e,t)=>Ka(`recycle`,e,t),[Ka]),Ya=Lr?sn===`secondary`?nn??Zt:Zt??nn:Zt,Xa=Lr&&sn===`secondary`?bn.secondary:bn.primary,Za=K===`files`?Ya:an.kind===K?an.info:null,$a=K===`files`?Xa>1?x(i,Xa,`k_1_item_selected`,`count_items_selected`):void 0:an.kind===K?an.note:void 0,eo=(0,q.useMemo)(()=>K===`files`&&G.listing?kx(i,G.listing):Rn,[K,G.listing,i,Rn]),to=K===`files`?G.listing?.git??null:null,no=(0,q.useRef)(null),ro=e=>{e.preventDefault();let t=no.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ae(r),en(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},io=(e,t,n)=>{t&&un({x:e.clientX,y:e.clientY,directory:t,refresh:n})},ao=(0,q.useCallback)((e,t)=>{xn(n=>n[e]===t?n:{...n,[e]:t})},[]),oo=(0,q.useCallback)(e=>ao(`primary`,e),[ao]),so=(0,q.useCallback)(e=>ao(`secondary`,e),[ao]);(0,q.useEffect)(()=>{K!==`files`&&xn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let co=(e,t)=>{bn[e]!==0&&Cn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},lo=async(e,t=!1)=>{let n=ln;if(un(null),!n)return;let r=e===null?await bt(n.directory,t):await Tt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;ui(),Tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},uo=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Cx(J.current));t&&t.index>0&&ca(t.id,t.history[t.index-1],t.index-1)},[ca]),po=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Cx(J.current));t&&t.index<t.history.length-1&&ca(t.id,t.history[t.index+1],t.index+1)},[ca]),mo=(0,q.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Cx(J.current));t&&xx(t)===`files`&&t.listing?.parent&&Ha(t.listing.parent)},[Ha]),ho=(0,q.useRef)(null),go=(0,q.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&X(e.id,e.listing.path,!0)},[X]),_o=(0,q.useCallback)(e=>{e.length!==0&&(_r(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Er())},[Er]),vo=(0,q.useCallback)(async e=>{let t=await wt(e);t.length!==0&&_o(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[_o]),yo=(0,q.useCallback)(e=>{let t=new Set(e);_r(e=>e.filter(e=>!t.has(e.path)))},[]),bo=(0,q.useCallback)(async e=>{let t=bi.current;if(!t)return;let n=await wt(e);if(n.length===0)return;let i=new Set((t.favorites??[]).map(e=>r(e.path))),a=n.filter(e=>!i.has(r(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};Mt(o),await L(o),Bt(e=>e+1)},[]),xo=(0,q.useCallback)(async e=>{let t=bi.current;if(!t)return;let n=new Set(e.map(r)),i=(t.favorites??[]).filter(e=>!n.has(r(e.path)));if(i.length===(t.favorites??[]).length)return;let a={...t,favorites:i};Mt(a),await L(a),Bt(e=>e+1)},[]),So=(0,q.useCallback)(()=>_r([]),[]),Co=(0,q.useRef)(-1),wo=(0,q.useCallback)(e=>{Kn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Jn(e.move),e.entries.length>0&&Er()},[Er]),To=(0,q.useCallback)(async()=>{if(j.available)try{let e=await At();Co.current=e.sequence,wo(e)}catch{}},[wo]),Eo=(0,q.useCallback)(async e=>{e.length!==0&&await kt(e,!1)&&await To()},[To]),Oo=(0,q.useRef)(hr);Oo.current=hr;let ko=(0,q.useRef)(pr);ko.current=pr;let Ao=(0,q.useRef)(!1);(0,q.useEffect)(()=>{let e=H?.trayAutoShow??et().trayAutoShow,t=t=>{e&&Wc(t)&&(ko.current||(Ao.current=!0),Er())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Ao.current&&window.setTimeout(()=>{Ao.current&&Oo.current.length===0&&mr(!1),Ao.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Er,H?.trayAutoShow]),(0,q.useEffect)(()=>{let e=()=>Tr(e=>wx(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let jo=(0,q.useCallback)(async()=>{let e=Oo.current;if(e.length>0){let t=await wt(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));_r(e=>e.filter(e=>n.has(e.path)))}await To()},[To]),Mo=(0,q.useCallback)(()=>{jo(),Kt(e=>e+1),go()},[jo,go]),No=(0,q.useCallback)(e=>{let t=wx(e);Tr(t),Qt(`yafm.tray.position`,t)},[]),Po=(0,q.useCallback)(()=>{Ao.current=!1,pr?mr(!1):Er()},[Er,pr]),Fo=(0,q.useCallback)(async(e,t,n)=>{let r=await rt(e,t,n);if(r.cancelled)return;if(!r.ok){Le(r.error??i(`the_files_could_not_be_transferred`));return}n&&yo(e),Kt(e=>e+1),go(),To();let{tabs:a,activeId:o,activePane:s}=J.current,c=a.find(e=>e.id===Cx({tabs:a,activeId:o,activePane:s}));c&&r.created.length>0&&b(Sx(c),t)&&(it.current+=1,nt({directory:t,paths:r.created,token:it.current}))},[go,To,yo]);(0,q.useEffect)(()=>{if(!j.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Ai(),t=n&&e.some(e=>{let t=Bn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Bn.current=e,On(e),t&&Mn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),j.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Io=(0,q.useCallback)(()=>{ji().then(()=>Ai().then(e=>{Bn.current=e,On(e)},()=>void 0))},[]),Lo=(0,q.useCallback)(e=>{Mi(e)},[]);(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>{Fi().then(An,()=>void 0)};return e(),yi(`fs.busy.changed`,t=>{t?.entries?An(Ii(t.entries)):e()})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await At();if(!e||t.sequence===Co.current)return;Co.current=t.sequence,wo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[wo]);let Ro=(0,q.useCallback)(async e=>{let t=e?await lt():await ht();t.ok?(Kt(e=>e+1),go()):t.error&&!t.error.startsWith(`Nothing to`)&&Le(t.error)},[go]),zo=(0,q.useRef)(Gr);(0,q.useEffect)(()=>{zo.current!==Gr&&(zo.current=Gr,go())},[Gr,go]);let Bo=(0,q.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||xx(r)!==`files`)return;let i=Sx(r),a=bi.current?.defaultView??ke(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||ke().iconSize,gridSize:r.view?.gridSize||a.gridSize||ke().gridSize,sort:r.view?.sort??ke().sort,sortDescending:r.view?.sortDescending??ke().sortDescending,...t};Y(e,()=>({view:o})),ho.current!==null&&window.clearTimeout(ho.current),ho.current=window.setTimeout(()=>{ho.current=null,ve(i,o)},250)},[Y]),Vo=(0,q.useCallback)(e=>{Bo(Cx(J.current),e)},[Bo]),Ho=(0,q.useCallback)(e=>{let t=bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),columns:e}};Mt(n),L(n)},[]),Uo=(0,q.useCallback)(e=>{let t=bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),showImages:e}};Mt(n),L(n)},[]),Wo=(0,q.useCallback)(e=>{let t=bi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),imageStripHeight:e}};Mt(n),L(n)},[]),Go=(0,q.useCallback)(e=>{let t=bi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??ke(),gridSize:e.gridSize}};Mt(n),L(n)},[]),Ko=(0,q.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||xx(i)!==`files`||!i.listing)return;let a=Sx(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),be(a,t,n,r)},[Y]),qo=(0,q.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=Tx(n,bi.current?.defaultView??ke());Bo(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),X(e,Sx(n),!0)},[Bo,X]),Jo=(0,q.useCallback)((e,t,n=!1,r)=>{s(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),Yo=(0,q.useCallback)(()=>{Se().then(se,()=>se([]))},[]),Xo=(0,q.useCallback)(e=>{O(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Wf).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let i=t.map((e,t)=>t).filter(e=>r[e]),a=i.map(e=>({...Ex(t[e]),fresh:!1,pinned:n.has(e)})),o=new Map(i.map((e,t)=>[e,t])),c=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>o.get(e)).filter(e=>e!==void 0&&!a[e].pinned);if(e.length!==0){c.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)a[n]={...a[n],group:t.id}}}s(a),T(c);let l=Math.min(Math.max(o.get(e.activeTab??0)??0,0),a.length-1),d=a[l].group;if(d&&c.some(e=>e.id===d&&e.collapsed)){let e=a.findIndex(e=>!e.group||!c.some(t=>t.id===e.group&&t.collapsed));e>=0&&(l=e)}u(a[l].id);let f=a[l];return(xx(f)===`files`?X(f.id,Sx(f),!0):Promise.resolve()).then(()=>{for(let e of a)e!==f&&xx(e)===`files`&&X(e.id,Sx(e),!0)}),!0},[X]),Zo=(0,q.useCallback)(e=>{let t=Si.current;if(Si.current=[],t.length===0)return;let n=t.filter(e=>!dx.has(e));for(let e of t)n.includes(e)||fx(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){sa(r[0].id,n[0]),fx(n[0]);for(let e of n.slice(1))$(e,!0,!1),fx(e);return}let i=n.map(e=>{let t=$(e,!0,!1);return fx(e),t}).at(-1);i&&setTimeout(()=>u(i),0)},[$,sa]),Qo=(0,q.useCallback)(()=>{B().then(e=>{Mt(e),Ot(e.recentLimit);let t=Ui(e.shortcuts);Rt(t),Ki(Wi(t,`openInNewTab`)),Bt(e=>e+1),xi.current||(xi.current=!0,Zo(Xo(e)))},()=>{Ot(10),xi.current=!0,Zo(!1)})},[Zo,Xo]),es=(0,q.useCallback)(()=>{he().then(xt,()=>xt([]))},[]),ts=(0,q.useCallback)(()=>{Ze().then(ue,()=>ue([]))},[]),ns=o.filter(e=>!e.hidden),rs=ns.map(bx),is=Math.max(ns.findIndex(e=>e.id===l),0),as=ns.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),os=C.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:ns.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ss=JSON.stringify([rs,is,as,os,E]);(0,q.useEffect)(()=>{if(!H)return;let e=(H.pinnedTabs?.length??0)>0||(H.tabGroups?.length??0)>0||(H.savedTabGroups?.length??0)>0;if(!H.restoreTabs&&!e&&as.length===0&&os.length===0&&E.length===0)return;let t=setTimeout(()=>void We(rs,is,as,os,E),700);return()=>clearTimeout(t)},[ss,H?.restoreTabs]),(0,q.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&xx(n)===`files`&&X(n.id,Sx(n),!0),Yo(),Qo(),ts(),de().then(pe,()=>pe(null))},[X,Yo,Qo,ts]),(0,q.useEffect)(()=>{if(P().then(_e,()=>_e(null)),j.available)return yi(`update.checked`,()=>{P().then(_e,()=>_e(null))})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=yi(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),t=yi(`share.pair.code`,e=>{e.code&&Le(i(`pairing_code_code`,{code:e.code}))}),n=yi(`share.pair.result`,e=>{e.ok===!1&&Le(e.error??i(`pairing_failed`))});return()=>{e(),t(),n()}},[i]),(0,q.useEffect)(()=>{let e=setInterval(ts,3e4);return()=>clearInterval(e)},[ts]),(0,q.useEffect)(()=>{K===`home`&&(es(),ts())},[K,G.id,es,ts]),(0,q.useEffect)(()=>{if(j.available)return yi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;I(t).then(e=>{Object.keys(e).length!==0&&(jx(Di.current,t,e),s(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,q.useEffect)(()=>{if(!j.available)return;let e=j.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>j.send({type:`app.ready`}),200)});return j.send({type:`app.ready`}),e},[]),(0,q.useEffect)(()=>{if(j.available)return yi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=J.current,r=e.startup===!0;r&&dx.has(t)?fx(t):r&&!xi.current?Si.current.includes(t)||Si.current.push(t):(r&&n.length===1&&n[0].fresh?sa(n[0].id,t):Uf(t)?sa(Cx(J.current),t):$(t,!0,!1),r&&fx(t))})},[sa,$]),(0,q.useEffect)(()=>{if(j.available)return yi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ye(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(Ax(Ti.current,t,e),s(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(Ax(Ei.current,t,n),s(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,q.useEffect)(()=>{let e=e=>{if(Qi(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),uo();return}if(e.key===`BrowserForward`){e.preventDefault(),po();return}if(e.key===`Escape`&&Fe.open){e.preventDefault(),ui();return}let t=Ji(e);if(Z(U,`closeTab`,t)&&(e.preventDefault(),ha(Cx(J.current))),Z(U,`newTab`,t)&&(e.preventDefault(),$()),Z(U,`reopenTab`,t)&&(e.preventDefault(),ga()),Z(U,`goBack`,t)&&(e.preventDefault(),uo()),Z(U,`goForward`,t)&&(e.preventDefault(),po()),Z(U,`goUp`,t)&&(e.preventDefault(),mo()),Z(U,`find`,t)&&(e.preventDefault(),K===`files`?pi():mi()),Z(U,`location`,t)&&(e.preventDefault(),Wt(e=>e+1)),Z(U,`home`,t)){e.preventDefault();let t=N.find(e=>e.kind===`home`)?.path;t&&Ha(t)}Z(U,`iconsView`,t)&&(e.preventDefault(),K===`files`&&Vo({mode:`grid`})),Z(U,`detailsView`,t)&&(e.preventDefault(),K===`files`&&Vo({mode:`list`})),Z(U,`nextTab`,t)&&(e.preventDefault(),Ua(1)),Z(U,`previousTab`,t)&&(e.preventDefault(),Ua(-1)),Z(U,`hidden`,t)&&(e.preventDefault(),R().then(()=>{Kt(e=>e+1),go()})),Z(U,`undo`,t)&&(e.preventDefault(),Ro(!0)),Z(U,`redo`,t)&&(e.preventDefault(),Ro(!1)),Z(U,`statusCenter`,t)&&(e.preventDefault(),Pn(null),Mn(e=>!e)),Z(U,`historyPanel`,t)&&(e.preventDefault(),Mn(!1),Pn(e=>e===`history`?null:`history`)),Z(U,`sharePanel`,t)&&(e.preventDefault(),Mn(!1),Pn(e=>e===`share`?null:`share`)),Z(U,`closedTabsPanel`,t)&&(e.preventDefault(),Mn(!1),Pn(e=>e===`closedTabs`?null:`closedTabs`)),Z(U,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(Mn(!1),Pn(e=>e===`view`?null:`view`))),Z(U,`fileTray`,t)&&(e.preventDefault(),Po()),Z(U,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Jt(e=>!e)),Z(U,`overview`,t)&&(e.preventDefault(),Pn(null),Mn(!1),fa(`home`)),Z(U,`recycleBin`,t)&&(e.preventDefault(),Pn(null),Mn(!1),fa(`recycle`)),Z(U,`gallery`,t)&&(e.preventDefault(),Pn(null),Mn(!1),fa(`gallery`)),Z(U,`settings`,t)&&(e.preventDefault(),Pn(null),Mn(!1),fa(`settings`)),Z(U,`sidebar`,t)&&(e.preventDefault(),pa()),Z(U,`splitView`,t)?(e.preventDefault(),Wa()):Object.keys(U).some(e=>e!==`openInNewTab`&&Z(U,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),_i(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[U,K,Fe.open,ha,ga,$,uo,po,mo,pi,mi,ui,_i,Vo,Ua,Ha,N,go,Ro,Wa,fa,pa,Po]),(0,q.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),uo()):(e.button===4||e.button===9)&&(e.preventDefault(),po())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[uo,po]),(0,q.useEffect)(()=>{if(j.available)return yi(`app.navigation`,e=>{switch(e?.direction){case`back`:uo();break;case`forward`:po()}})},[uo,po]);let cs=(0,q.useMemo)(()=>{let e=new Set;for(let t of o){if(xx(t)!==`files`)continue;let r=Sx(t);if(r&&!c(r)){if(f(r)){let t=n(h(r));t&&e.add(t)}else e.add(r)}}return[...e]},[o]),ls=cs.join(`\0`);(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>j.send({type:`fs.watch`,payload:{paths:cs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ls,l]);let us=xx(Br)===`files`?Sx(Br):``;(0,q.useEffect)(()=>{j.available&&j.send({type:`fs.focus`,payload:{path:us||null}})},[us]);let ds=(0,q.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||xx(n)!==`files`||n.loading)return;let r=Sx(n);r&&X(n.id,r,!0)},[X]),fs=(0,q.useRef)(new Map),ps=(0,q.useRef)(l);(0,q.useEffect)(()=>{if(ps.current===l)return;ps.current=l;let e=Date.now();e-(fs.current.get(l)??0)<1e3||(fs.current.set(l,e),ds())},[l,ds]),(0,q.useEffect)(()=>{if(!j.available)return;let e=()=>{document.visibilityState===`visible`&&ds()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[ds]),(0,q.useEffect)(()=>{if(!j.available)return;let e=e=>{let{tabs:t,activeId:n}=J.current;for(let r of t){if(xx(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Sx(r);t&&c(t)&&X(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[X]);let ms=(0,q.useCallback)((e,t)=>{let n=!0;for(let r of J.current.tabs){let i=r.listing;if(xx(r)!==`files`||!i||!b(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>b(t.fullPath,e.path)))){n=!1;continue}let a=Tx(r,Vr);Y(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>b(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(di(i,l,a),0,l),(n.total??0)>i.length&&Vi.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Y,Vr]);(0,q.useEffect)(()=>{if(j.available)return yi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&ms(t,e.entries))return;let n=J.current.tabs.filter(e=>xx(e)===`files`&&b(Sx(e),t)),r=J.current.tabs.filter(e=>{let n=Sx(e);return xx(e)===`files`&&n.length>0&&f(n)&&b(h(n),t)});if(n.length!==0||r.length!==0){Oe(t);for(let e of r){let n=J.current.tabs.find(t=>t.id===e.id),r=n?Sx(n):``;n&&xx(n)===`files`&&!n.loading&&f(r)&&b(h(r),t)&&X(e.id,r,!0)}n.length!==0&&V(t,!0,Gr,0,void 0,void 0,!0).then(e=>{let t=t=>ki({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=J.current.tabs.find(e=>e.id===n);a&&xx(a)===`files`&&b(Sx(a),e.path)&&(a.loading?i>1&&r(n,i-1):Y(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=J.current.tabs.find(e=>e.id===i.id);n&&xx(n)===`files`&&b(Sx(n),e.path)&&(n.loading?r(i.id,10):Y(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[Gr,X,Y,ms,ki]);let hs=G.index>0,gs=G.index<G.history.length-1,_s=(e,n)=>{let r=Tx(e,Vr),i=e.listing?.path??e.history[e.index]??``,a=f(i),o=a&&p(i);return(0,Q.jsx)(ql,{platform:F?.platform,busyPaths:kn,confirmDelete:H?.confirmDelete??et().confirmDelete,cutPaths:dr,previewVideoAudio:H?.previewVideoAudio??et().previewVideoAudio,previewVideoAutoplay:H?.previewVideoAutoplay??et().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?tn:rn,onActivate:()=>cn(n?`primary`:`secondary`),enableShortcuts:!Lr||(n?sn===`primary`:sn===`secondary`),error:e.error,find:e.id===Br.id?{...Fe,currentPath:ii<0?null:ri[ii]}:void 0,selectMatchesToken:e.id===Br.id?Xe:0,selectRequest:e.id===Br.id?tt:null,imageStripHeight:$r,listing:e.listing,loading:e.loading,onImageStripHeight:Wo,readOnly:a&&!o||c(e.listing?.path??``),onOpen:(t,n)=>{n?$(t):X(e.id,t)},onOpenFile:(n,r)=>{c(n)?El(n).catch(e=>void Le(v(e))):t(n)?H?.archiveHandler??et().archiveHandler?r?$(n):X(e.id,n):Ce(n):f(n)?(async()=>{let e=await Ne(n,vt.current,Ox(n));if(!e.path&&ze(e.error)){let t=h(n),r=Ue(t);r&&Pe(t);let i=await Je(t,!!r);i&&(Ie(t,i),e=await Ne(n,vt.current,i))}e.path?Ce(e.path):e.error&&Le(e.error)})():Ce(n)},onRefresh:()=>{let t=e.listing?.path;t&&la(t)},onLoadMore:()=>void Gi(e.id),onLoadRest:()=>void Zi(e.id),onEnsureComplete:()=>void $i(e.id),onRename:ua,onSelectionCountChange:n?oo:so,onSetTags:(t,n,r)=>Ko(e.id,t,n,r),selectionMenuRequest:n?Sn.primary:Sn.secondary,onSort:t=>qo(e.id,t),onPaste:Mo,onClipboardChanged:()=>void To(),onTransfer:Fo,onAddToTray:e=>void vo(e),onAddFavorite:e=>void bo(e),onRemoveFavorite:e=>void xo(e),favoritePaths:Pt,onExtractArchive:(e,t)=>void ws(e,t),onOpenAsArchive:e=>void Ds(e),onAddToStartMenu:(e,t,n)=>void Es(e,t,n),openOnSingleClick:H?.openOnSingleClick??et().openOnSingleClick,pendingRename:wn&&n===(sn===`primary`)&&b(wn.directory,e.listing?.path??``)?wn.path:null,pendingRenameToken:wn?.token??0,refreshToken:Gt,shortcuts:U,showCheckboxes:H?.showCheckboxes??et().showCheckboxes,showImages:Qr,view:r})},vs=Fe.open&&(0,Q.jsx)(Qh,{current:ii,focusToken:Ge,matchCase:Fe.matchCase,mode:Fe.mode,onClose:ui,onMatchCase:()=>Re(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Re(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>vi(1),onPrevious:()=>vi(-1),onQuery:e=>Re(t=>({...t,query:e})),onRegex:()=>Re(e=>({...e,regex:!e.regex})),query:Fe.query,regex:Fe.regex,total:ri.length,onSelectMatches:ri.length>0?()=>$e(e=>e+1):void 0}),ys=K===`files`&&f(Mr),bs=ys&&p(Mr),xs=ys&&G.listing?.archiveEncrypted===!0,Ss=async(e,t,n=!1)=>{let r=h(e),i=await je(r,t,vt.current,Ox(r),n);if(!i.ok&&ze(i.error)){let e=Ue(r);e&&Pe(r);let a=await Je(r,!!e);a&&(Ie(r,a),i=await je(r,t,vt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},Cs=async(e,t)=>{let r=n(e);if(!r)return null;let i=t===`named`;if(t===`auto`){let t=b(e,Mr)?G.listing?.entries??[]:(await V(e,!1,!1,vt.current,Ox(e))).entries;i=!(t.length===1&&t[0].isDirectory)}let a=r.includes(`\\`)?`\\`:`/`;return i?`${r.replace(/[\\/]+$/,``)}${a}${Dx(e)}`:r},ws=async(e,t)=>{let r=t.endsWith(`-delete`),a=r?t.slice(0,-7):t,o=e.map(h),s=[];if(a===`choose`){let e=n(o[0]),t=e?await _a(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await Cs(e,a);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await Ss(e,t,r);n!==null&&c.push(n.length>0&&s.length>1?`${g(e)}: ${n}`:n)}Ke();for(let e of new Set([...s.map(e=>e.target),Mr]))la(e);if(c.length>0){Le(`${i(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=r&&f(Mr)?s.find(e=>b(h(Mr),e.archive)):void 0;if(l){let e=n(l.archive)??Mr;Y(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),X(G.id,e,!0)}},Ts=async(e,t)=>{await ws([e],t)},Es=async(e,t,n)=>{let r=await jt(e,t,n);r.ok?n&&!r.pinned&&Le(r.error??i(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Le(r.error??i(`could_not_add_the_shortcut`))},Ds=async t=>{await He(t)?(e(t),X(G.id,t)):Le(i(`this_file_could_not_be_opened_as_an_archive`))},Os=async e=>{ys&&await Ts(Mr,e)},ks=async()=>{ys&&await Ts(Mr,`choose`)},As=e=>{let t=Number(e);_t(t),vt.current=t,ys&&X(G.id,Mr,!0)},js=K===`home`&&!!H?.overviewBanner,Ms=(0,Q.jsxs)(zx,{children:[(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goBack),disabled:!hs,onClick:e=>{G.index>0&&qi(e)?$(G.history[G.index-1]):uo()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:i(`back`),type:`button`,children:(0,Q.jsx)(Cr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goForward),disabled:!gs,onClick:e=>{G.index<G.history.length-1&&qi(e)?$(G.history[G.index+1]):po()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goUp),disabled:K!==`files`||!Pr,onClick:e=>{Pr&&(qi(e)?$(Pr):Ha(Pr))},title:i(`up_one_level`),type:`button`,children:(0,Q.jsx)(lr,{})}),(0,Q.jsx)(ag,{focusToken:Vt,icon:ei,label:K===`files`?void 0:i(Rf[K]),onContextMenu:K===`files`?(e,t,n)=>_n({x:t,y:n,path:e}):void 0,onNavigate:Ha,path:K===`files`?Mr:Or}),K===`files`&&(!ys||bs)&&(0,Q.jsx)(Vx,{onClick:e=>io(e,Mr,()=>void X(G.id,Mr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Kr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.find),onClick:()=>K===`files`?pi():mi(),title:i(`search`),type:`button`,children:(0,Q.jsx)(Xr,{})}),K===`files`&&bn.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Qb,{}),(0,Q.jsx)(Vx,{onClick:e=>co(`primary`,e),title:i(`selection_menu`),type:`button`,children:(0,Q.jsx)(Nr,{})})]}),(0,Q.jsx)(`span`,{ref:Ln,style:{display:`contents`}}),ys&&(0,Q.jsxs)(Hx,{children:[(0,Q.jsx)(Qb,{}),xs&&(0,Q.jsxs)(Ux,{title:i(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(fr,{size:12}),i(`encrypted`)]}),(0,Q.jsx)(Vx,{onClick:()=>void ks(),onContextMenu:e=>{e.preventDefault(),pn({x:e.clientX,y:e.clientY})},title:i(`extract_archive`),type:`button`,children:(0,Q.jsx)(Ar,{})}),(0,Q.jsx)(Qa,{icon:(0,Q.jsx)(sr,{size:15}),onChange:As,options:yx.map(e=>({...e,label:i(e.label)})),tooltip:`${i(`archive_encoding`)}: ${i(yx.find(e=>e.value===String(gt))?.label??`auto`)}`,value:String(gt)})]})]}),Ns=at.open?{...at,index:dt}:null,Ps=e=>{let t=Uf(e);return t?i(Rf[t]):a(e,Yr)??ra(Zr,e,Kf(e)||i(`files`))},Fs=(0,q.useMemo)(()=>({columns:Yn,gridSize:nr,iconSize:ir,mode:$n,sort:`name`,sortDescending:!1}),[Yn,nr,ir,$n]),Ls=(0,q.useMemo)(()=>({...Ur,columns:[],mode:`grid`}),[Ur]),Rs=(0,q.useMemo)(()=>K===`recycle`?{columnList:mb,columns:Yn,global:!1,onChange:ur,onColumns:or,onShowImages:cr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Zn,view:Fs}:K===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:Go,view:Ls}:{onChange:Vo,onColumns:Ho,onShowImages:Uo,showImages:Qr,view:Ur},[K,Yn,Zn,Fs,or,cr,ur,Ls,Go,Ur,Vo,Ho,Qr,Uo]);return(0,Q.jsx)(ea,{value:Zr,children:(0,Q.jsxs)(Nx,{$rounded:we,children:[(0,Q.jsx)(Sp,{settings:H,theme:Nt}),(0,Q.jsx)(Ay,{activeId:G.id,closedTabs:Hn,groups:C.map(e=>({...e,count:ns.filter(t=>t.group===e.id).length})),selectedTabs:d,onClose:ha,onGroupContextMenu:(e,t,n)=>ee({x:t,y:n,group:e}),onNewTab:()=>$(),onReorder:Jo,onReorderGroup:Pa,onReorderGroupToEnd:Ia,onReorderToEnd:Fa,savedGroups:E.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ja,onOpenHistory:e=>fa(`history`,e),onRestoreClosed:va,onTabContextMenu:za,onTabSelect:ba,onToggleGroup:Ea,onTransferToTab:Fo,onSelect:u,viewMenu:Rs,tasks:En,onClearTasks:Io,onCancelTask:Lo,activityOpen:jn,onActivityOpenChange:Mn,panel:Nn,onPanelChange:Pn,trayCount:hr.length+Wn.length,trayVisible:pr,onToggleTray:Po,split:Lr,canSplit:K===`files`,onToggleSplit:Wa,details:qt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Jt(e=>!e),currentFolder:K===`files`&&!c(Mr)?Mr:``,shortcuts:U,tabs:o.filter(e=>!e.hidden).map(e=>{let t=xx(e),n=Sx(e),r=e.splitWith?o.find(t=>t.id===e.splitWith):void 0,s=r?Sx(r):``;return{id:e.id,kind:t,path:r?`${n}  |  ${s}`:n,place:t===`files`?na(Zr,n):void 0,archive:t===`files`&&f(n),split:!!r,pinned:e.pinned,groupId:e.group,title:t===`files`?a(n,Yr)??ra(Zr,n,g(n)||i(`files`)):i(Rf[t]),partner:r?{title:a(s,Yr)??ra(Zr,s,g(s)||i(`files`)),place:na(Zr,s)}:void 0}})}),(0,Q.jsxs)(Px,{children:[(0,Q.jsx)(bg,{activeKind:K,asideRef:Fn,currentPath:K===`files`?Or:``,drives:ce,historyVersion:It,onNavigate:Ha,onOpenView:fa,homePath:N.find(e=>e.kind===`home`)?.path??``,places:N,recent:yt,recentLimit:St,version:zt}),(0,Q.jsxs)(Lx,{ref:ai,children:[(0,Q.jsxs)(Yx,{children:[(0,Q.jsxs)(Xx,{children:[K!==`files`&&(js?(0,Q.jsx)(Bx,{children:Ms}):Ms),(0,Q.jsx)(Rx,{children:(0,Q.jsxs)(q.Suspense,{fallback:null,children:[K!==`files`&&at.open&&(0,Q.jsx)(Qh,{current:dt,focusToken:ct,matchCase:at.matchCase,mode:at.mode,onClose:hi,onMatchCase:()=>st(e=>({...e,matchCase:!e.matchCase})),onMode:()=>st(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>gi(1),onPrevious:()=>gi(-1),onQuery:e=>st(t=>({...t,query:e})),onRegex:()=>st(e=>({...e,regex:!e.regex})),placeholder:i(`search`),query:at.query,regex:at.regex,total:pt,onSelectMatches:K===`gallery`||K===`recycle`?()=>$e(e=>e+1):void 0}),K===`files`?Lr&&Fr?(0,Q.jsxs)(Gx,{ref:no,children:[(0,Q.jsxs)(Kx,{style:{flex:ie},children:[(0,Q.jsxs)(Wx,{$active:sn===`primary`,onPointerDown:()=>cn(`primary`),children:[(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goBack),disabled:!hs,onClick:e=>{let t=G.index-1;t<0||(qi(e)?$(G.history[t]):ca(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:i(`back`),type:`button`,children:(0,Q.jsx)(Cr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goForward),disabled:!gs,onClick:e=>{let t=G.index+1;t>=G.history.length||(qi(e)?$(G.history[t]):ca(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goUp),disabled:!Pr,onClick:e=>{Pr&&(qi(e)?$(Pr):X(G.id,Pr))},title:i(`up_one_level`),type:`button`,children:(0,Q.jsx)(lr,{})}),(0,Q.jsx)(ag,{focusToken:sn===`primary`?Vt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?$(e):void X(G.id,e),path:Mr}),(0,Q.jsx)(Vx,{onClick:e=>io(e,Mr,()=>void X(G.id,Mr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Kr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.find),onClick:pi,title:i(`search`),type:`button`,children:(0,Q.jsx)(Xr,{})}),bn.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Qb,{}),(0,Q.jsx)(Vx,{onClick:e=>co(`primary`,e),title:i(`selection_menu`),type:`button`,children:(0,Q.jsx)(Nr,{})})]})]}),_s(G,!0),sn===`primary`&&vs]}),(0,Q.jsx)(qx,{onDoubleClick:()=>ae(.5),onPointerDown:ro,title:i(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Kx,{$enter:!0,style:{flex:1-ie},children:[(0,Q.jsxs)(Wx,{$active:sn===`secondary`,onPointerDown:()=>cn(`secondary`),children:[(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goBack),disabled:Fr.index<=0,onClick:e=>{let t=Fr.index-1;t<0||(qi(e)?$(Fr.history[t]):ca(Fr.id,Fr.history[t],t))},onContextMenu:e=>{Fr.index<=0||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:Fr,direction:`back`}))},title:i(`back`),type:`button`,children:(0,Q.jsx)(Cr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goForward),disabled:Fr.index>=Fr.history.length-1,onClick:e=>{let t=Fr.index+1;t>=Fr.history.length||(qi(e)?$(Fr.history[t]):ca(Fr.id,Fr.history[t],t))},onContextMenu:e=>{Fr.index>=Fr.history.length-1||(e.preventDefault(),hn({x:e.clientX,y:e.clientY,tab:Fr,direction:`forward`}))},title:i(`forward`),type:`button`,children:(0,Q.jsx)(xr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.goUp),disabled:!zr,onClick:e=>{zr&&(qi(e)?$(zr):X(Fr.id,zr))},title:i(`up_one_level`),type:`button`,children:(0,Q.jsx)(lr,{})}),(0,Q.jsx)(ag,{focusToken:sn===`secondary`?Vt:void 0,onContextMenu:(e,t,n)=>_n({x:t,y:n,path:e}),onNavigate:(e,t)=>t?$(e):void X(Fr.id,e),path:Rr}),(0,Q.jsx)(Vx,{onClick:e=>io(e,Rr,()=>void X(Fr.id,Rr,!0)),title:i(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Kr,{})}),(0,Q.jsx)(Vx,{"data-shortcut":Xi(U.find),onClick:pi,title:i(`search`),type:`button`,children:(0,Q.jsx)(Xr,{})}),bn.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Qb,{}),(0,Q.jsx)(Vx,{onClick:e=>co(`secondary`,e),title:i(`selection_menu`),type:`button`,children:(0,Q.jsx)(Nr,{})})]})]}),_s(Fr,!1),sn===`secondary`&&vs]})]}):(0,Q.jsxs)(Q.Fragment,{children:[Ms,(0,Q.jsxs)(Jx,{children:[_s(G,!0),vs]})]}):K===`home`?(0,Q.jsx)(ax,{platform:F?.platform,drives:ce,find:Ns,historyVersion:It,onSearchMatches:mt,homePath:N.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:ts,onHistoryChanged:()=>Lt(e=>e+1),onAddToTray:e=>void vo(e),onAddFavorite:e=>void bo(e),onRemoveFavorite:e=>void xo(e),favoritePaths:Pt,onExtractArchive:(e,t)=>void ws(e,t),onOpenAsArchive:e=>void Ds(e),onAddToStartMenu:(e,t,n)=>void Es(e,t,n),settingsVersion:zt,theme:Nt,onOpen:Ha,onLayoutChanged:Qo,onPlacesChanged:se,onRecentCleared:es,places:N,recent:yt,recentLimit:St,visibilityVersion:Gt}):K===`settings`?(0,Q.jsx)(ox,{appInfo:F,find:Ns,focusSection:xe,onSearchMatches:mt,onSettingsChanged:Qo}):K===`gallery`?(0,Q.jsx)(sx,{platform:F?.platform,toolbarSlot:In,onStatusChange:zn,confirmDelete:H?.confirmDelete??et().confirmDelete,find:Ns,onSearchMatches:mt,openOnSingleClick:H?.openOnSingleClick??et().openOnSingleClick,onAddToTray:e=>void vo(e),onAddFavorite:e=>void bo(e),onRemoveFavorite:e=>void xo(e),favoritePaths:Pt,onExtractArchive:(e,t)=>void ws(e,t),onOpenAsArchive:e=>void Ds(e),onAddToStartMenu:(e,t,n)=>void Es(e,t,n),shortcuts:U,showCheckboxes:H?.showCheckboxes??et().showCheckboxes,selectMatchesToken:Xe,onPreviewChange:qa,view:Ur}):K===`history`?(0,Q.jsx)(lx,{onOpen:(e,t)=>t?$(e):Ha(e),onStatusChange:zn,toolbarSlot:In}):(0,Q.jsx)(cx,{find:Ns,toolbarSlot:In,columns:Yn,gridSize:nr,iconSize:ir,imageStripHeight:$r,mode:$n,onImageStripHeight:Wo,onStatusChange:zn,onOpenLocation:Ha,onShowDetails:()=>Jt(!0),platform:F?.platform,selectMatchesToken:Xe,showPreview:Zn,onPreviewChange:Ja})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)($o,{emptyNote:i(`nothing_selected`),info:Za,onWidth:Ga,open:qt,selectionNote:$a,videoAudio:H?.previewVideoAudio??et().previewVideoAudio,videoAutoplay:H?.previewVideoAutoplay??et().previewVideoAutoplay,width:Yt})]}),(0,Q.jsxs)(tS,{children:[(0,Q.jsx)(`span`,{children:eo}),F?(0,Q.jsxs)(Zx,{children:[(0,Q.jsx)(lf,{}),to&&(0,Q.jsx)(xd,{git:to}),(0,Q.jsxs)(`span`,{children:[`v`,F.version,` · `,F.platform]}),F.debug&&(0,Q.jsx)(eS,{children:`debug`}),ge?.available&&(0,Q.jsxs)(Qx,{onClick:e=>{z(`updates`),fa(`settings`,qi(e))},title:i(`version_version_is_available`,{version:ge.latest}),type:`button`,children:[(0,Q.jsx)($x,{}),i(`update_available`)]})]}):(0,Q.jsxs)(Zx,{children:[to&&(0,Q.jsx)(xd,{git:to}),(0,Q.jsx)(`span`,{children:i(`browser_preview`)})]})]})]})]}),(0,Q.jsx)(Xc,{clipboardItems:Wn,clipboardMove:qn,currentDirectory:K===`files`?Or:``,items:hr,onAdd:e=>void vo(e),onClear:So,onClose:()=>mr(!1),onCopyToClipboard:e=>void Eo(e),onPosition:No,onRemove:yo,onTransfer:Fo,position:wr,visible:pr}),ln&&(0,Q.jsx)(Ba,{creationOnly:!0,directory:ln.directory,menu:{x:ln.x,y:ln.y,paths:[],background:!0},onClose:()=>un(null),onCreateFile:e=>void lo(e),onCreateFolder:e=>void lo(null,e),shortcuts:U}),gn&&(0,Q.jsx)(Ba,{allowCompression:!0,directory:n(gn.path)??gn.path,menu:{x:gn.x,y:gn.y,paths:[gn.path]},onAddToTray:e=>void vo(e),onAddFavorite:e=>void bo(e),onRemoveFavorite:e=>void xo(e),favoritePaths:Pt,onExtractArchive:(e,t)=>void ws(e,t),onOpenAsArchive:e=>void Ds(e),onAddToStartMenu:(e,t,n)=>void Es(e,t,n),onArchiveCreated:e=>{e&&la(n(gn.path)??gn.path)},onClose:()=>_n(null),onCompressTo:(e,t)=>yn({paths:e,name:t}),onCopy:(e,t)=>void kt(e,t),onDelete:e=>void Dt(e,!1).then(()=>la(n(gn.path)??gn.path)),onOpen:(e,t)=>t?$(e):void X(G.id,e),onOpenFile:e=>void Ce(e),onPaste:e=>void Ft(e).then(t=>{t.ok&&la(e)}),onRefresh:()=>la(gn.path),shortcuts:U,target:{path:gn.path,isDirectory:!0}}),vn&&(0,Q.jsx)(fo,{initialDirectory:n(gn?.path??Mr)??Mr,initialName:vn.name,onCancel:()=>yn(null),onCompress:async e=>{let t=await Et(vn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Le(t.error),t.ok)}}),mn&&(0,Q.jsx)(fn,{items:[{label:Ps(mn.tab.history[mn.tab.index]??``),icon:(0,Q.jsx)(Gf,{location:mn.tab.history[mn.tab.index]??``}),tooltip:mn.tab.history[mn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...mn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>mn.direction===`back`?e<mn.tab.index:e>mn.tab.index).sort((e,t)=>mn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Ps(e),icon:(0,Q.jsx)(Gf,{location:e}),tooltip:e,onSelect:()=>{let n=mn.tab;hn(null),ca(n.id,e,t)}}))],onClose:()=>hn(null),x:mn.x,y:mn.y}),k&&`tab`in k&&(0,Q.jsx)(fn,{items:Ra(k.tab),onClose:()=>ee(null),x:k.x,y:k.y}),k&&`group`in k&&(0,Q.jsx)(fn,{items:Va(k.group),onClose:()=>ee(null),x:k.x,y:k.y}),te&&(0,Q.jsx)(Do,{colors:te.kind===`new-group`?mx.map((e,t)=>({value:e,label:i(hx[t])})):void 0,confirmLabel:i(`ok`),initial:te.kind===`rename-group`?te.value:i(`group`),initialColor:te.kind===`new-group`?mx[C.length%mx.length]:void 0,onCancel:()=>A(null),onConfirm:La,title:te.kind===`rename-group`?i(`rename_group`):i(`new_group`)}),(0,Q.jsx)(Xb,{}),dn&&(0,Q.jsx)(fn,{items:[{label:i(`extract_here`),onSelect:()=>void Os(`here`)},{label:i(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Os(`named`)},{label:i(`auto_extract_to_the_current_folder`),onSelect:()=>void Os(`auto`)},{label:i(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Os(`here-delete`)},{label:i(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Os(`named-delete`)},{label:i(`auto_extract_and_delete_archive`),onSelect:()=>void Os(`auto-delete`)}],onClose:()=>pn(null),x:dn.x,y:dn.y}),vr&&(0,Q.jsx)(Dp,{action:vr.prompt.action,delaySeconds:vr.prompt.delaySeconds,hits:vr.prompt.hits,onCancel:()=>{vr.resolve(!1),yr(null)},onConfirm:()=>{vr.resolve(!0),yr(null)},permanent:vr.prompt.permanent},vr.id),(0,Q.jsx)(Vp,{}),(0,Q.jsx)(Kh,{}),(0,Q.jsx)(Gh,{}),Te&&(0,Q.jsx)(Jp,{request:Te}),Ae&&(0,Q.jsx)(gh,{conflicts:Ae.conflicts,move:Ae.move,defaultAction:H?.conflictDefaultAction??et().conflictDefaultAction,remember:H?.conflictRememberChoice??et().conflictRememberChoice,onResolve:e=>{Ae.resolve(e),Me(null)}}),ne&&(0,Q.jsx)(Ab,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{Sl(ne.requestId,!0),re(null)},onReject:()=>{Sl(ne.requestId,!1),re(null)}}),(0,Q.jsx)(ab,{}),(0,Q.jsx)(oe,{})]})})}var Nx=A.div`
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
`,Px=A.div`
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
`,Fx=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ix=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Lx=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Rx=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${hr}
`,zx=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${dr}
`,Bx=A.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Vx=Zb,Hx=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Ux=A.span`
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
`,Wx=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${dr}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&ce`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Gx=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Kx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Mr:``}
`,qx=A.div`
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
        ${yr}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Jx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Yx=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xx=A.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Zx=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Qx=A.button`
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
`,$x=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,eS=A.span`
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
`,tS=A.footer`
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
`;async function nS(){return j.available?await j.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ue()?`dark`:`light`;var rS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,rS),E(),window.addEventListener(`pagehide`,Tn);var iS=document.getElementById(`root`),aS=new URLSearchParams(window.location.search).get(`picker`),oS=aS===`folder`||aS===`file`||aS===`save`?(0,q.lazy)(()=>ix(()=>import(`./PickerWindow-CncY_ahG.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,8,6,7,10,11,0,5]))):null,sS=oS===null?Promise.resolve(null):nS().catch(()=>null);if(iS){let e=e=>{Lt(),(0,ci.createRoot)(iS).render((0,Q.jsx)(q.StrictMode,{children:(0,Q.jsx)(N,{children:oS===null?(0,Q.jsx)(Mx,{}):(0,Q.jsx)(q.Suspense,{fallback:null,children:(0,Q.jsx)(oS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:aS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:aS===`save`})})})}))};Promise.all([z().catch(()=>null),sS]).then(([t,n])=>{t!==null&&(X(t.shortcuts),D(t.timeFormat,t.timeFormatPattern)),e(n)})}export{ks as $,gd as A,wi as At,jl as B,Gf as C,zi as Ct,_d as D,Vi as Dt,vd as E,Bi as Et,Al as F,Si as Ft,Ml as G,bl as H,Dl as I,Ei as It,Vc as J,Fl as K,Pl as L,ki as Lt,ql as M,Ti as Mt,zl as N,Oi as Nt,hd as O,Hi as Ot,Il as P,Y as Pt,Vs as Q,yl as R,xi as Rt,ep as S,Ji as St,Uf as T,Ui as Tt,Nl as U,xl as V,kl as W,cc as X,Oc as Y,$s as Z,rp as _,_a as _t,pb as a,Ds as at,sp as b,na as bt,bg as c,qa as ct,Gh as d,Wa as dt,Bs as et,gh as f,Ba as ft,xp as g,va as gt,Dp as h,Ra as ht,ub as i,Es as it,pd as j,bi as jt,md as k,qi as kt,ag as l,Ja as lt,Vp as m,La as mt,Zb as n,Ts as nt,ly as o,wo as ot,Wp as p,Ia as pt,Cl as q,Qb as r,zs as rt,Zv as s,Qa as st,ix as t,Is as tt,Qh as u,Ga as ut,np as v,$ as vt,qf as w,Yi as wt,cp as x,ta as xt,ip as y,sa as yt,Ol as z,yi as zt};