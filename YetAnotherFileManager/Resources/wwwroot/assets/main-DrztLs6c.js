const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BzIhRax4.js","assets/dist-CYaT4qoF.js","assets/dialogs-CKZo4q-c.js","assets/theme-CNMNQP2Z.js","assets/theme-AJWR2fu_.css","assets/textSearch-C0HsLUG_.js","assets/dragResize-TosuRhCY.js","assets/panel-B7GEJYAG.js","assets/operations-BU04R09A.js","assets/SettingsView-C-cLmbCz.js","assets/dialog-BAjBwiua.js","assets/GalleryView-BIYnkF8P.js","assets/RecycleView-T8_wxnZL.js","assets/HistoryView-DHE__tZI.js","assets/PickerWindow-C8C1VxNd.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,g as v,h as y,j as b,k as x,l as S,m as C,o as w,p as T,r as E,u as D,v as O,w as ee,x as k}from"./theme-CNMNQP2Z.js";import{A,C as te,D as ne,E as j,P as re,S as M,_ as N,b as ie,g as P,i as ae,j as oe,k as se,m as ce,p as le,r as ue,u as de,v as fe,y as pe}from"./dist-CYaT4qoF.js";import{$ as me,A as F,C as he,E as ge,G as _e,J as I,L,N as ve,O as ye,P as be,R as xe,S as Se,T as Ce,U as R,W as z,X as we,Z as Te,_ as Ee,_t as De,at as Oe,c as ke,ct as Ae,d as je,dt as Me,f as Ne,ft as Pe,g as B,h as Fe,ht as Ie,i as Le,lt as Re,mt as ze,n as Be,ot as Ve,p as He,pt as Ue,q as We,r as Ge,rt as Ke,st as qe,t as Je,tt as Ye,ut as Xe,v as Ze,x as Qe,y as $e,z as et}from"./dialogs-CKZo4q-c.js";import{A as tt,C as nt,D as rt,E as it,F as at,I as ot,M as st,N as ct,O as lt,P as ut,S as dt,T as ft,_ as pt,a as mt,b as ht,c as gt,d as _t,f as vt,g as yt,h as bt,i as xt,j as V,k as St,l as Ct,m as wt,n as Tt,o as Et,p as Dt,r as Ot,s as kt,t as At,u as jt,v as Mt,w as Nt,x as Pt,y as Ft}from"./operations-BU04R09A.js";import{A as H,B as It,C as Lt,D as Rt,E as zt,F as U,G as Bt,H as Vt,J as Ht,K as Ut,L as Wt,M as Gt,N as Kt,O as qt,P as Jt,R as Yt,S as Xt,T as Zt,U as Qt,V as $t,W as en,Y as tn,_ as nn,a as rn,b as an,c as on,d as sn,f as cn,g as ln,h as un,i as dn,k as fn,l as pn,m as mn,n as hn,p as gn,q as _n,r as vn,t as yn,u as bn,v as xn,w as Sn,x as Cn,y as wn,z as Tn}from"./dragResize-TosuRhCY.js";import{$ as En,A as Dn,At as On,B as kn,C as An,Ct as jn,D as Mn,Dt as Nn,E as Pn,Et as Fn,F as In,Ft as Ln,G as Rn,H as zn,I as Bn,J as Vn,K as Hn,L as Un,M as Wn,Mt as Gn,N as Kn,O as qn,Ot as Jn,P as Yn,Pt as Xn,Q as Zn,R as Qn,S as $n,St as er,T as tr,Tt as nr,U as rr,V as ir,W,X as ar,Y as or,Z as sr,_ as cr,_t as lr,a as ur,at as dr,b as fr,bt as pr,c as mr,ct as hr,d as gr,dt as _r,f as vr,ft as yr,g as br,gt as xr,h as G,ht as Sr,i as K,it as q,j as Cr,jt as wr,k as Tr,l as Er,lt as Dr,m as Or,mt as kr,o as Ar,ot as jr,p as Mr,pt as Nr,q as Pr,r as Fr,rt as Ir,s as Lr,st as Rr,t as zr,tt as Br,u as Vr,ut as Hr,v as Ur,vt as Wr,w as Gr,wt as Kr,x as qr,xt as Jr,y as Yr,yt as Xr}from"./panel-B7GEJYAG.js";import{c as Zr,d as Qr,i as $r,n as ei,o as ti,r as ni,s as ri,t as ii,u as ai}from"./dialog-BAjBwiua.js";var J=re(oe(),1),oi=a();function si(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function ci(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?si(y(e.name),y(t.name)):si(e.name,t.name);return i===0&&n!==`name`&&(i=si(e.name,t.name)),r?-i:i}function li(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;ci(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function ui(e,t){return[...e].sort((e,n)=>ci(e,n,t.sort,t.sortDescending))}var di=new Map,fi=new Map,pi=new Set,mi=new Set,Y=new Map;async function hi(e){if(j.available){if(pi.has(e))mi.add(e);else{pi.add(e);try{let t=fi.get(e)??0,n=await j.request(`app.ping.pending`,{type:e,since:t});fi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...di.get(e)??[]])try{t(n)}catch{}}}catch{}finally{pi.delete(e),mi.delete(e)&&hi(e)}}}}function gi(e,t){let n=di.get(e);n||(n=new Set,di.set(e,n));let r=e=>t(e);return n.add(r),!Y.has(e)&&j.available&&Y.set(e,j.on(t=>{t.type===e&&hi(e)})),n.size===1&&hi(e),()=>{n.delete(r),n.size>0||(di.delete(e),Y.get(e)?.(),Y.delete(e))}}var _i={managed:0,private:0,workingSet:0,available:0};async function vi(){return j.available?await j.request(`app.memory`):_i}async function X(){return j.available?await j.request(`app.memory.trim`):_i}async function yi(){return j.available?(await j.request(`app.memory.webview`)).ok===!0:!1}async function bi(){j.available&&await j.request(`app.openCrashDumps`)}async function xi(){return j.available?(await j.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Si={registered:!1,pathMatches:!1,registeredPath:null};async function Ci(){return j.available?await j.request(`app.scheme`):Si}async function wi(e){return j.available?await j.request(`app.scheme.set`,{enabled:e}):Si}var Ti={supported:!1,mode:`none`,active:!1,error:null};async function Ei(){return j.available?await j.request(`app.startup`):Ti}async function Di(e){return j.available?await j.request(`app.startup.set`,{mode:e}):Ti}async function Oi(){return j.available?(await j.request(`app.tasks`)).tasks:[]}async function ki(){j.available&&await j.request(`app.tasks.clear`)}async function Ai(e){return j.available?(await j.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ji(e,t){return j.available?(await j.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Mi(e,t=null){j.available&&e&&await j.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Ni(){return j.available?Pi((await j.request(`fs.busy`)).entries??[]):{}}function Pi(e){let t={};for(let n of e)t[f(n.path)]=n.kind;return t}function Z(e,t){let n=f(t);for(;n.length>0;){let t=e[n];if(t)return t;let i=r(n);if(i===null)return null;n=f(i)}return null}var Fi={};function Ii(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Ri(r);Fi=t,Ui=Hi(Fi,`openInNewTab`)}function Li(){return{...Fi}}function Ri(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function zi(e){return e.join(`|`)}function Bi(e){let t={};for(let[n,r]of Object.entries(e))t[n]=zi(r);return t}function Vi(e){let t={...Fi};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Ri(r));return t}function Q(e,t,n){return e[t]?.includes(n)??!1}function Hi(e,t){return e[t]?.[0]??``}var Ui=``;function Wi(e){Ui=e.trim()}function Gi(e){let t=Ui.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Ki(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function qi(e){return e.split(`+`).filter(Boolean).map(e=>Yi[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Ji(e){return(e??[]).filter(Boolean).map(qi).join(` / `)}var Yi={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Xi(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Zi=(0,J.createContext)({places:{},useIcons:!1}),Qi=Zi.Provider;function $i(){return(0,J.useContext)(Zi)}function ea(e,t){return e.places[f(t)]}function ta(e,t,n){return ea(e,t)?.name||n}var $=te(),na={file:rr,folder:W,text:wr,code:qn,image:Br,video:Xn,audio:Ur,archive:Or,pdf:Nr,executable:kn,font:Rn,database:Kn,config:Tr,spreadsheet:nr,presentation:Xr,document:In},ra={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ia(e){return ra[y(e)]??`file`}function aa({name:e,size:t}){let n=na[e??`file`]??rr;return(0,$.jsx)(n,{size:t})}var oa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=y(e),o=r(oa[ia(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var ca=Date.now(),la=new Set,ua=null,da=()=>{ca=Date.now();for(let e of la)e()};function fa(e){return la.add(e),ua===null&&(ua=window.setInterval(da,1e3)),()=>{la.delete(e),la.size===0&&ua!==null&&(window.clearInterval(ua),ua=null)}}function pa(){return ca}function ma({value:e}){let t=(0,J.useSyncExternalStore)(fa,pa);return(0,$.jsx)($.Fragment,{children:h(e,t)})}async function ha(e,t,n){return j.available?(await j.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ga(e){return ha(`folder`,[],e??``)}function _a(e){return ha(`file`,e??[],``)}async function va(e,t){if(!j.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await j.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:C(e)}}}async function ya(e,t=0,n=50){if(!j.available)throw Error(`Git is unavailable in the browser preview.`);return await j.request(`git.log`,{path:e,skip:t,limit:n})}var ba=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],xa=null,Sa=0,Ca=new Set;function wa(){Sa+=1;for(let e of Ca)e()}function Ta(e){return Ca.add(e),()=>Ca.delete(e)}function Ea(){return Sa}function Da(e){xa=e,wa()}function Oa(){return(0,J.useSyncExternalStore)(Ta,Ea,Ea),xa}var ka=[{id:`new`,label:`new`,scope:`folder`,submenu:!0,icon:(0,$.jsx)(Wr,{size:14})},{id:`open`,label:`open`,scope:`file`,icon:(0,$.jsx)(br,{size:14})},{id:`open_in_new_tab`,label:`open_in_new_tab`,scope:`both`,icon:(0,$.jsx)(Wr,{size:14})},{id:`paste_into_folder`,label:`paste_into_folder`,scope:`file`,icon:(0,$.jsx)(yr,{size:14})},{id:`open_in_terminal`,label:`open_in_terminal`,scope:`both`,icon:(0,$.jsx)(On,{size:14})},{id:`open_as_archive`,label:`open_as_archive`,scope:`file`,icon:(0,$.jsx)(Or,{size:14})},{id:`git`,label:`git`,scope:`file`,submenu:!0,icon:(0,$.jsx)(Vn,{size:14})},{id:`extract_archive`,label:`extract_archive`,scope:`file`,submenu:!0,icon:(0,$.jsx)(Or,{size:14})},{id:`add_to_start_menu`,label:`add_to_start_menu`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,$.jsx)(Fn,{size:14})},{id:`open_with_2`,label:`open_with_2`,scope:`file`,submenu:!0,windowsOnly:!0,icon:(0,$.jsx)(kn,{size:14})},{id:`share`,label:`share`,scope:`file`,windowsOnly:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`compress`,label:`compress`,scope:`file`,submenu:!0,icon:(0,$.jsx)(Or,{size:14})},{id:`create_link`,label:`create_link`,scope:`both`,submenu:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`create_shortcut`,label:`create_shortcut`,scope:`file`,windowsOnly:!0,icon:(0,$.jsx)(jn,{size:14})},{id:`case_sensitive_names`,label:`case_sensitive_names`,scope:`both`,windowsOnly:!0,icon:(0,$.jsx)($n,{size:14})},{id:`copy_as_path`,label:`copy_as_path`,scope:`both`,icon:(0,$.jsx)(Dn,{size:14})},{id:`add_to_file_tray`,label:`add_to_file_tray`,scope:`both`,icon:(0,$.jsx)(Dr,{size:14})},{id:`add_to_favorites`,label:`add_to_favorites`,scope:`both`,icon:(0,$.jsx)(sr,{size:14})},{id:`show_in_explorer`,label:`show_in_explorer`,labelWithoutExplorer:`show_in_file_manager`,scope:`both`,icon:(0,$.jsx)(W,{size:14})},{id:`more_actions`,label:`more_actions`,scope:`both`,submenu:!0,icon:(0,$.jsx)(kn,{size:14})}],Aa=[{id:`both`,label:`general`},{id:`file`,label:`items`},{id:`folder`,label:`folder`}];function ja(e){return ka.filter(t=>e||!t.windowsOnly)}function Ma(e,t){return!t&&e.labelWithoutExplorer?e.labelWithoutExplorer:e.label}function Na(e,t){return e.flatMap(e=>{if(e.id&&t.has(e.id))return[];if(!e.children?.length)return[e];let n=Na(e.children,t);return n.length>0?[{...e,children:n}]:[]})}function Pa({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:p,onDelete:m,onCopy:h,onPaste:g,onCreateFolder:v,onCreateFile:y,creationOnly:b=!1,onRefresh:x,onAddToTray:S,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:T,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:ee=!1,platform:A,onCompressTo:te,onArchiveCreated:ne,gitEntries:j,onGitChanged:re}){let N=M(),ie=Oa(),P=k(t),ae=new Set((0,J.useSyncExternalStore)(Te,_e)?.contextMenuHidden??[]),oe=A===`windows`,[se,ce]=(0,J.useState)({verbs:[],safe:!0,loading:!1}),[le,ue]=(0,J.useState)({recommended:[],other:[],loading:!1}),[de,fe]=(0,J.useState)(null),pe=(0,J.useRef)(0),me=(0,J.useRef)(0),F=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:F&&n?.isDirectory?n.path:null;if((0,J.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),ue({recommended:[],other:[],loading:!1});return}let t=++pe.current;ce({verbs:[],safe:!0,loading:oe&&he.length>0&&!P}),oe&&he.length>0&&!P&&Dt(he).then(e=>{pe.current===t&&ce({...e,loading:!1})},()=>{pe.current===t&&ce({verbs:[],safe:!0,loading:!1})});let r=++me.current;!P&&F&&n&&oe?(ue({recommended:[],other:[],loading:!0}),vt(n.path).then(e=>{me.current===r&&ue({...e,loading:!1})},()=>{me.current===r&&ue({recommended:[],other:[],loading:!1})})):ue({recommended:[],other:[],loading:!1})},[e,F,n?.path,n?.isDirectory,he.length,P]),(0,J.useEffect)(()=>{if(!e||P||!ge){fe(null);return}let t=!0;return _t(ge).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,ge,P]),!e)return null;let I=[],L=[],ve=()=>b||l?I:Na(I,ae),ye=new Set((T??[]).map(f)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>ye.has(f(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&d(e.path)).map(e=>e.path),Ce=()=>n?R(n.path,n.isDirectory):`Archive`,R=(e,t)=>{let n=_(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},z=async(e,n=Ce())=>{let r=await Tt(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Le(r.error??N(`could_not_create_the_archive`)))},we=e=>Yt(e.join(`
`)),Ee=new Map(Object.entries(j??{}).map(([e,t])=>[e.toLowerCase(),t])),De=e=>Ee.get(_(e).toLowerCase())??null,Oe=async(e,t)=>{let n=await va(e,t);n.ok?re?.():Le(n.error??N(`git_index_change_failed`))},ke=async()=>{if(!ge||de===null)return;let e=await dt(ge,!de);e.ok?(fe(e.enabled),x?.()):Le(e.error??N(`could_not_change_the_case_sensitivity`))},Ae=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await xt(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await xt(e,t,`${a}\\${Ia(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?x?.():Le(o.error??N(`could_not_create_the_link`))},je=async e=>{if(!n)return;let r=await ga(t);r&&await Ae(e,n.path,r,_(n.path),e.endsWith(`-copy`))},Me=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=f(a)===f(t);await Ae(n,r.path,t,_(r.path),i&&!o)}},Ne=async e=>{let t=null;for(let n of e)t??=(await mt(n)).error;t?Le(t):x?.()},Pe=async e=>{let n=e===`file`?await _a():await ga();if(!n)return;let r=await mt(n,t);r.ok?x?.():Le(r.error??N(`could_not_create_the_shortcut`))},B=async()=>{let t=(await Ct(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Da({paths:t})},Fe=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:N(`cancel_selected_link`),icon:(0,$.jsx)(Cr,{size:14}),onSelect:()=>Da(null)},...t?[{label:N(`hard_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard`)}]:[],{label:N(`symbolic_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!t,onSelect:()=>void Me(`symbolic-file`)},...n?[...oe?[{label:N(`directory_junction`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Me(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Me(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Me(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Me(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Me(`symbolic-copy`)}]:[]]};if(e.background){if(v&&L.push({label:N(`new_folder`),icon:(0,$.jsx)(Wr,{size:16}),shortcut:Ji(i.newFolder),onSelect:v}),y||v){let e=[];v&&(e.push({label:N(`folder`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>v(!1)}),!P&&oe&&e.push({label:N(`case_sensitive_folder`),icon:(0,$.jsx)($n,{size:14}),onSelect:()=>v(!0)})),y&&e.push(...ba.map((e,t)=>({label:`${N(e.label)} (${e.extension})`,icon:(0,$.jsx)(rr,{size:14}),separatorBefore:t===0,onSelect:()=>y(e.extension)}))),!P&&oe&&e.push({label:N(`shortcut_to_a_file`),icon:(0,$.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`file`)},{label:N(`shortcut_to_a_folder`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Pe(`folder`)}),I.push({id:`new`,label:N(`new`),icon:(0,$.jsx)(Wr,{size:14}),children:e,onSelect:()=>void 0})}if(P||I.push({id:`create_link`,label:N(`create_link`),icon:(0,$.jsx)(jn,{size:14}),disabled:!ie,children:Fe(),onSelect:()=>void 0}),b)return(0,$.jsx)(fn,{items:ve(),onClose:o,quick:L,x:e.x,y:e.y});!P&&s&&I.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:(0,$.jsx)(Wr,{size:14}),onSelect:()=>s(t,!0)}),I.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void we([t])}),S&&I.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:(0,$.jsx)(Dr,{size:14}),onSelect:()=>S([t])}),!P&&(xe?w:C)&&I.push({id:`add_to_favorites`,label:N(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,$.jsx)(Zn,{size:14}):(0,$.jsx)(sr,{size:14}),onSelect:()=>xe?w?.([t]):C?.([t])}),!P&&de!==null&&I.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:(0,$.jsx)($n,{size:14}),checked:de,onSelect:()=>void ke()}),!P&&ee&&(I.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:(0,$.jsx)(On,{size:14}),onSelect:()=>void yt(t)}),I.push({id:`show_in_explorer`,label:N(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(t)})),g&&L.push({label:N(`paste`),icon:(0,$.jsx)(yr,{size:16}),disabled:!a,shortcut:Ji(i.paste),onSelect:()=>g(t)}),P||L.push({label:N(`properties`),icon:(0,$.jsx)(Pr,{size:16}),shortcut:Ji(i.properties),onSelect:()=>void ft([t])})}else{if(l&&I.push({label:N(`choose`),icon:(0,$.jsx)(An,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&I.push({id:`open`,label:N(`open`),icon:(0,$.jsx)(br,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&I.push({id:`open_in_new_tab`,label:N(`open_in_new_tab`),icon:(0,$.jsx)(Wr,{size:14}),onSelect:()=>s(n.path,!0)}),g&&I.push({id:`paste_into_folder`,label:N(`paste_into_folder`),icon:(0,$.jsx)(yr,{size:14}),disabled:!a,onSelect:()=>g(n.path)}),P||I.push({id:`open_in_terminal`,label:N(`open_in_terminal`),icon:(0,$.jsx)(On,{size:14}),onSelect:()=>void yt(n.path)})),!P&&F&&n&&!n.isDirectory&&D&&I.push({id:`open_as_archive`,label:N(`open_as_archive`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>D(n.path)}),!P&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=De(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:N(`git_stage`),icon:(0,$.jsx)(Vn,{size:14}),onSelect:()=>void Oe(n,!1)}),t.length>0&&r.push({label:N(`git_unstage`),icon:(0,$.jsx)(Vn,{size:14}),onSelect:()=>void Oe(t,!0)}),r.length>0&&I.push({id:`git`,label:N(`git`),icon:(0,$.jsx)(Vn,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!P&&Se.length>0&&E&&I.push({id:`extract_archive`,label:N(`extract_archive`),icon:(0,$.jsx)(Or,{size:14}),separatorBefore:!0,children:[{label:N(`extract_here`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>E(Se,`here`)},{label:N(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>E(Se,`named`)},{label:N(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>E(Se,`auto`)},{label:N(`extract_here_and_delete`),icon:(0,$.jsx)(Or,{size:14}),separatorBefore:!0,onSelect:()=>E(Se,`here-delete`)},{label:N(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>E(Se,`named-delete`)},{label:N(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>E(Se,`auto-delete`)},{label:N(`extract_to`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>E(Se,`choose`)}],onSelect:()=>void 0}),A===`windows`&&!P&&F&&n&&O&&I.push({id:`add_to_start_menu`,label:N(`add_to_start_menu`),icon:(0,$.jsx)(Fn,{size:14}),separatorBefore:!0,children:[{label:N(`add_to_user_start_menu`),icon:(0,$.jsx)(Fn,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:N(`pin_to_user_start_menu`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:N(`add_to_global_start_menu`),icon:(0,$.jsx)(or,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:N(`pin_to_global_start_menu`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!P&&oe&&F&&n){let e=[];if(le.loading)e.push({label:N(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:N(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(kn,{size:14}),onSelect:()=>void Mt(n.path,t.path).then(e=>{e||pt(n.path)})});for(let t of le.other)e.push({label:t.name,group:N(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(kn,{size:14}),onSelect:()=>void Mt(n.path,t.path).then(e=>{e||pt(n.path)})})}e.push({label:N(`choose_another_app`),icon:(0,$.jsx)(kn,{size:14}),separatorBefore:!0,onSelect:()=>void pt(n.path)}),I.push({id:`open_with_2`,label:N(`open_with_2`),icon:(0,$.jsx)(kn,{size:14}),children:e,onSelect:()=>void pt(n.path)})}if(!P&&A===`windows`&&e.paths.length>0&&I.push({id:`share`,label:N(`share`),icon:(0,$.jsx)(jn,{size:14}),separatorBefore:!0,onSelect:()=>void nt(e.paths).then(e=>{e.ok||Le(e.error??N(`could_not_open_the_share_sheet`))})}),P||I.push({id:`compress`,label:N(`compress`),icon:(0,$.jsx)(Or,{size:14}),separatorBefore:!0,children:[{label:N(`compress_to_zip`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>void z(e.paths)},{label:N(`compress_to`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>te?.(e.paths,Ce())}],onSelect:()=>void 0}),!P&&(e?.paths.length??0)>0){let e=[{label:N(`select_link_source`),icon:(0,$.jsx)(jn,{size:14}),onSelect:()=>void B()},...ie?[{label:N(`cancel_selected_link`),icon:(0,$.jsx)(Cr,{size:14}),onSelect:()=>Da(null)}]:[],...F&&n?n.isDirectory?[{label:N(`symbolic_link`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-folder`)},...oe?[{label:N(`directory_junction`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void je(`junction`)}]:[],{label:N(`smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void je(`smart-copy`)},{label:N(`smart_mirror`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void je(`smart-mirror`)},{label:N(`multi_version_smart_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void je(`multi-version-smart-copy`)},{label:N(`hardlink_copy`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void je(`hard-copy`)},{label:N(`symbolic_link_copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void je(`symbolic-copy`)}]:[{label:N(`symbolic_link`),icon:(0,$.jsx)(rr,{size:14}),separatorBefore:!0,onSelect:()=>void je(`symbolic-file`)},{label:N(`hard_link`),icon:(0,$.jsx)(rr,{size:14}),onSelect:()=>void je(`hard`)}]:[]];I.push({id:`create_link`,label:N(`create_link`),icon:(0,$.jsx)(jn,{size:14}),children:e,onSelect:()=>void 0})}!P&&oe&&e.paths.length>0&&I.push({id:`create_shortcut`,label:N(`create_shortcut`),icon:(0,$.jsx)(jn,{size:14}),onSelect:()=>void Ne(e.paths)}),!P&&n?.isDirectory&&de!==null&&I.push({id:`case_sensitive_names`,label:N(`case_sensitive_names`),icon:(0,$.jsx)($n,{size:14}),checked:de,onSelect:()=>void ke()}),I.push({id:`copy_as_path`,label:N(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void we(e.paths)}),S&&I.push({id:`add_to_file_tray`,label:N(`add_to_file_tray`),icon:(0,$.jsx)(Dr,{size:14}),onSelect:()=>S(e.paths)}),!P&&(xe?w:C)&&I.push({id:`add_to_favorites`,label:N(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,$.jsx)(Zn,{size:14}):(0,$.jsx)(sr,{size:14}),onSelect:()=>xe?w?.(be):C?.(be)}),P||I.push({id:`show_in_explorer`,label:N(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Nt(be[0])}),h&&L.push({label:N(`cut`),icon:(0,$.jsx)(Wn,{size:16}),shortcut:Ji(i.cut),onSelect:()=>h(e.paths,!0)},{label:N(`copy`),icon:(0,$.jsx)(Dn,{size:16}),shortcut:Ji(i.copy),onSelect:()=>h(e.paths,!1)}),F&&n&&p&&L.push({label:N(`rename`),icon:(0,$.jsx)(kr,{size:16}),shortcut:Ji(i.rename),onSelect:()=>p(n.path)}),m&&L.push({label:N(`delete`),icon:(0,$.jsx)(Gn,{size:16}),danger:!0,shortcut:Ji(i.delete),onSelect:()=>m(e.paths)}),P||L.push({label:N(`properties`),icon:(0,$.jsx)(Pr,{size:16}),shortcut:Ji(i.properties),onSelect:()=>void ft(e.paths)})}if(se.loading)I.push({id:`more_actions`,label:N(`more_actions`),icon:(0,$.jsx)(kn,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Fa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void jt(he,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Fa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];I.push({id:`more_actions`,label:N(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(kn,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(fn,{items:ve(),onClose:o,quick:L,x:e.x,y:e.y})}function Fa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(br,{size:14});case`document`:return(0,$.jsx)(In,{size:14});case`cut`:return(0,$.jsx)(Wn,{size:14});case`copy`:return(0,$.jsx)(Dn,{size:14});case`paste`:return(0,$.jsx)(yr,{size:14});case`trash`:return(0,$.jsx)(Gn,{size:14});case`pencil`:return(0,$.jsx)(kr,{size:14});case`gear`:return(0,$.jsx)(Pr,{size:14});case`star`:return(0,$.jsx)(Fn,{size:14});case`pin`:return(0,$.jsx)(xr,{size:14});case`executable`:return(0,$.jsx)(kn,{size:14});case`share`:return(0,$.jsx)(jn,{size:14});case`arrow`:return(0,$.jsx)(br,{size:14});default:return(0,$.jsx)(Mr,{size:14})}}function Ia(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var La=o(),Ra=(e,t,n)=>n<=t?0:Math.min(100,Math.max(0,(e-t)/(n-t)*100)),za=A.input`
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
`,Ba=se`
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
`,Va=A.input`
    ${Ba}

    &:focus {
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,Ha=A.input`
    ${Ba}
`,Ua=A.span`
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
`,Wa=A.button`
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
`;function Ga({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,J.useRef)(e);a.current=e;let o=(0,J.useRef)(t);o.current=t;let s=t!==void 0;(0,J.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}function Ka({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=M(),[l,u]=(0,J.useState)(null),d=(0,J.useRef)(null),f=t.find(t=>t.value===e)??t[0];return Wt(d,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-select-menu]`],resize:!0,scroll:!0,capture:!0}),(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(qa,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,$.jsx)(Ja,{children:f?.label??``}):(0,$.jsx)(Ya,{children:a}),a===void 0&&(0,$.jsx)(Xa,{children:(0,$.jsx)(Gr,{size:11})})]}),l&&(0,La.createPortal)((0,$.jsx)(Za,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,$.jsxs)(Qa,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,$.jsx)($a,{children:t.label}),t.value===e&&(0,$.jsx)(An,{size:11})]},t.value))}),document.body)]})}var qa=A.button`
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
`,Ja=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ya=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Xa=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Za=A.div`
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
    ${Lr}
`,Qa=A.button`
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
`,$a=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eo=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],to=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],no=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ro=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],io=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function ao({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=M(),a=(0,J.useRef)(null),[o,s]=(0,J.useState)(e),[c,l]=(0,J.useState)(t),[u,d]=(0,J.useState)(`zip`),[f,p]=(0,J.useState)(`5`),[m,h]=(0,J.useState)(`default`),[g,_]=(0,J.useState)(`none`),[v,y]=(0,J.useState)(``),[b,x]=(0,J.useState)(`0`),[S,C]=(0,J.useState)(!1);Ga({onCancel:n,initialFocus:a}),(0,J.useEffect)(()=>{a.current?.select()},[]);let w=eo.find(e=>e.value===u)??eo[0],T=u===`zip`||u===`zipx`,E=g!==`none`,D=T||u===`7z`,O=u===`zip`||u===`7z`,ee=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:T?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});n(),await e};return(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(oo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(so,{children:i(`compress_to`)}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`archive_name`)}),(0,$.jsx)(uo,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ee()}}),(0,$.jsx)(fo,{children:w.extension})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`format`)}),(0,$.jsx)(Ka,{onChange:e=>d(e),options:eo.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`method`)}),(0,$.jsx)(Ka,{disabled:!T,onChange:h,options:to.map(e=>({...e,label:i(e.label)})),value:T?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`encryption`)}),(0,$.jsx)(Ka,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:no.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`password`)}),(0,$.jsx)(uo,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`split_volumes`)}),(0,$.jsx)(Ka,{disabled:!O,onChange:x,options:ro.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(co,{children:[(0,$.jsx)(lo,{children:i(`compression_level`)}),(0,$.jsx)(Ka,{disabled:!w.level,onChange:p,options:io.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(co,{$stack:!0,children:[(0,$.jsx)(lo,{children:i(`destination`)}),(0,$.jsxs)(po,{children:[(0,$.jsx)(mo,{title:o,children:o}),(0,$.jsx)(go,{disabled:S,onClick:()=>void ga(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(_o,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ee(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var oo=A(ei)`
    width: min(490px, 100%);
    padding: 18px;
`,so=A($r)`
    margin: 0 0 18px;
`,co=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,lo=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,uo=A(Ha)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,fo=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,po=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,mo=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ho=A(ii)`
    margin-top: 20px;
`,go=A(Qr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,_o=A(Zr)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function vo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=M(),c=(0,J.useRef)(null);if(Ga({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ti:Qr;return(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(yo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)($r,{children:t}),(0,$.jsx)(bo,{children:n}),(0,$.jsxs)(ii,{children:[(0,$.jsx)(Qr,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var yo=A(ei)`
    width: min(420px, 100%);
`,bo=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function xo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=M(),o=(0,J.useRef)(null);return Ga({onCancel:r,initialFocus:o}),(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(Co,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)($r,{children:a(`the_program_is_running`)}),(0,$.jsx)(wo,{children:t}),(0,$.jsx)(To,{children:e.map(e=>(0,$.jsx)(So,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(ii,{children:[(0,$.jsx)(Qr,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(ti,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function So({program:e,title:t}){let n=qe(e.path,!1,!0);return(0,$.jsxs)(Eo,{title:e.path,children:[(0,$.jsx)(Do,{children:n?(0,$.jsx)(Oo,{alt:``,src:n}):(0,$.jsx)(ko,{})}),(0,$.jsxs)(Ao,{children:[(0,$.jsx)(jo,{children:e.name}),(0,$.jsx)(Mo,{children:t})]})]})}var Co=A(ei)`
    width: min(520px, 100%);
`,wo=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,To=A.div`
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
`,Eo=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Do=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Oo=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ko=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Ao=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,jo=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mo=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,No=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Po=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Fo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Io=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Lo=new Set([...Fo,...Io]),Ro=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function zo({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=M(),[l,u]=(0,J.useState)(!1),[d,f]=(0,J.useState)(!1),[p,m]=(0,J.useState)(!1),[h,g]=(0,J.useState)(0),[_,v]=(0,J.useState)(0),[y,b]=(0,J.useState)(null),[x,S]=(0,J.useState)(!1),[C,w]=(0,J.useState)(!1),T=(0,J.useRef)(null),E=(0,J.useRef)(null),D=(0,J.useRef)(null),O=(0,J.useRef)(null),[ee,k]=(0,J.useState)(()=>{let e=Vt(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,te=Ve(A),ne=e?Bo(e.name):``,j=!!e&&!e.isDirectory&&No.has(ne),re=!!e&&!e.isDirectory&&Po.has(ne),N=!!e&&!e.isDirectory&&Lo.has(ne),ie=!!e&&!e.isDirectory&&Ro.has(ne),P=!!e&&!e.isDirectory&&ne===`pdf`,ae=Me(j?te:null,512,e?.modified??0),oe=N&&Fo.has(ne),se=Me(N&&!oe?te:null,1024,e?.modified??0),ce=Re(oe?te:null,e?.modified??0,ne),le=Re(j||re?te:null,e?.modified??0,ne),ue=Xe(P?te:null,e?.modified??0),de=qe(!j&&!re&&!N&&!ie&&!P?te:null,e?.isDirectory??!1);if((0,J.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,J.useEffect)(()=>{if(!te||!ie){b(null),S(!1);return}let e=!0;return S(!0),b(null),ge(te).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[te,ie]),!e&&!s)return null;let fe=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},pe=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},me=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},F=e=>{O.current={y:e.clientY,height:ee},e.currentTarget.setPointerCapture(e.pointerId)},he=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),en(`yafm.preview.media.height`,n)},_e=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Ho,{$open:r,children:[r&&(0,$.jsx)(Uo,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Wo,{$open:r,ref:E,style:{width:r?t:0},children:(0,$.jsxs)(Go,{children:[(0,$.jsx)(W,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let I=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Ho,{$open:r,children:[r&&(0,$.jsx)(Uo,{onPointerDown:fe,onPointerMove:pe,onPointerUp:me,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Wo,{$open:r,ref:E,style:{width:r?t:0},children:[(0,$.jsx)(Ko,{style:{height:ee},children:j&&le&&!l?(0,$.jsxs)(Yo,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:I,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ae??void 0,preload:`metadata`,ref:T,src:le}),(0,$.jsx)(Xo,{$visible:!d,onClick:I,title:c(`play`),type:`button`,children:(0,$.jsx)(lr,{size:28})}),(0,$.jsxs)(Zo,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Qo,{children:[(0,$.jsx)(`span`,{children:Vo(_)}),(0,$.jsx)(`span`,{children:Vo(h)})]}),(0,$.jsx)(za,{$fill:Ra(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):re&&le?(0,$.jsx)(`audio`,{controls:!0,src:le}):N&&(ce??se)?(0,$.jsx)(qo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ce??se})}):P&&ue&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:ue}):P?(0,$.jsx)(rr,{size:64}):ie?(0,$.jsx)($o,{children:x||!y?(0,$.jsx)(ts,{children:c(`loading`)}):y.error?(0,$.jsx)(ts,{children:y.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(es,{children:y.text}),y.truncated&&(0,$.jsx)(ts,{children:c(`showing_the_first_256_kb`)})]})}):j&&ae?(0,$.jsx)(`img`,{alt:``,src:ae}):de?(0,$.jsx)(`img`,{alt:``,src:de}):e.isDirectory?(0,$.jsx)(W,{size:64}):(0,$.jsx)(rr,{size:64})}),(0,$.jsx)(Jo,{onDoubleClick:()=>{k(210),en(`yafm.preview.media.height`,210)},onPointerDown:F,onPointerMove:he,onPointerUp:_e,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(ns,{children:[(0,$.jsx)(rs,{title:e.path,children:e.name}),o&&(0,$.jsx)(is,{children:o}),(0,$.jsx)(as,{children:e.fields.map(e=>(0,$.jsxs)(os,{children:[(0,$.jsx)(ss,{children:e.label}),(0,$.jsx)(cs,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ma,{value:e.time})})]},e.label))})]})]})]})}function Bo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Vo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ho=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Uo=A.div`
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
`,Wo=A.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${K}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Go=A.div`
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
`,Ko=A.div`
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
`,qo=A.div`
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
`,Jo=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Yo=A.div`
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
`,Xo=A.button`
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
`,Zo=A.div`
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
`,Qo=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,$o=A.div`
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
`,es=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ts=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,ns=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,rs=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,is=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,as=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,os=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ss=A.span`
    color: var(--text-muted);
`,cs=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,ls=`yafm.overview.sizes`,us=120;function ds(){return{iconSize:ke().iconSize,gridSize:us}}function fs(){let e=$t(ls),t=ds(),n={};for(let[r,i]of Object.entries(e??{}))n[r]={iconSize:ms(i?.iconSize,t.iconSize),gridSize:ms(i?.gridSize,t.gridSize)};return n}function ps(e){Qt(ls,e)}function ms(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}var hs=[`quick`,`frequent`,`recent`,`drives`,`share`,`favorites`],gs=[...hs],_s=`home`,vs={quick:`quick_access`,recent:`recent`,frequent:`frequent`,drives:`drives`,share:`shared`,favorites:`favorites`},ys={folder:e=>(0,$.jsx)(W,{size:e}),home:e=>(0,$.jsx)(En,{size:e}),desktop:e=>(0,$.jsx)(Yn,{size:e}),documents:e=>(0,$.jsx)(Bn,{size:e}),downloads:e=>(0,$.jsx)(Un,{size:e}),pictures:e=>(0,$.jsx)(Sr,{size:e}),music:e=>(0,$.jsx)(Rr,{size:e}),videos:e=>(0,$.jsx)(Ln,{size:e}),drive:e=>(0,$.jsx)(Qn,{size:e}),image:e=>(0,$.jsx)(Br,{size:e}),video:e=>(0,$.jsx)(Xn,{size:e}),audio:e=>(0,$.jsx)(Ur,{size:e}),text:e=>(0,$.jsx)(wr,{size:e}),code:e=>(0,$.jsx)(qn,{size:e}),clock:e=>(0,$.jsx)(tr,{size:e}),star:e=>(0,$.jsx)(Fn,{size:e}),file:e=>(0,$.jsx)(rr,{size:e}),archive:e=>(0,$.jsx)(Or,{size:e}),pdf:e=>(0,$.jsx)(Nr,{size:e}),executable:e=>(0,$.jsx)(kn,{size:e}),font:e=>(0,$.jsx)(Rn,{size:e}),database:e=>(0,$.jsx)(Kn,{size:e}),config:e=>(0,$.jsx)(Tr,{size:e}),spreadsheet:e=>(0,$.jsx)(nr,{size:e}),presentation:e=>(0,$.jsx)(Xr,{size:e}),document:e=>(0,$.jsx)(In,{size:e}),app:e=>(0,$.jsx)(Mr,{size:e}),gear:e=>(0,$.jsx)(Pr,{size:e}),pin:e=>(0,$.jsx)(xr,{size:e}),trash:e=>(0,$.jsx)(Gn,{size:e}),overview:e=>(0,$.jsx)(hr,{size:e}),book:e=>(0,$.jsx)(Yr,{size:e}),briefcase:e=>(0,$.jsx)(fr,{size:e}),cloud:e=>(0,$.jsx)(Mn,{size:e}),gamepad:e=>(0,$.jsx)(Hn,{size:e}),camera:e=>(0,$.jsx)(qr,{size:e}),terminal:e=>(0,$.jsx)(On,{size:e}),server:e=>(0,$.jsx)(er,{size:e}),package:e=>(0,$.jsx)(Dr,{size:e}),globe:e=>(0,$.jsx)(or,{size:e}),heart:e=>(0,$.jsx)(sr,{size:e}),share:e=>(0,$.jsx)(er,{size:e}),favorites:e=>(0,$.jsx)(sr,{size:e})};function bs(e){return e.split(`:`)[0]===_s}function xs(e){return e.startsWith(`folder:`)||bs(e)?`folder`:e.split(`:`)[0]}function Ss(e,t=``){let n=e?.overviewPanels,r=e?.overviewHidden??[],i=[...new Set(n??hs)].filter(e=>!r.includes(e)&&(e.startsWith(`folder:`)||bs(e)||gs.some(t=>e===t||e.startsWith(`${t}:`)))),a=e?.overviewTitles??{},o=e?.overviewViews??{},s=e?.overviewIcons??{},c=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return i.map(n=>{let r=xs(n);return{id:n,kind:r,path:r===`folder`?bs(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:a[n]??Cs(n,r),view:o[n]===`grid`?`grid`:o[n]===`list`?`list`:r===`quick`?`grid`:`list`,icon:s[n],pinned:c.includes(n)}})}function Cs(e,t){return bs(e)?`home`:t===`folder`?_(e.slice(7))||e:`${vs[t]??t}${ws(e)}`}function ws(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Ts(t,n,r){return t.id===`quick`?n:(t.places??[]).map(t=>{let i=n.find(n=>e(n.path,t));return{name:r?.placeNames?.[t]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??r?.placeIcons?.[t]??null}})}function Es({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);if(r)return(0,$.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?ys[e.icon]:void 0;if(i)return(0,$.jsx)($.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,$.jsx)(W,{size:t});case`recent`:return(0,$.jsx)(tr,{size:t});case`frequent`:return(0,$.jsx)(Fn,{size:t});case`drives`:return(0,$.jsx)(Qn,{size:t});case`share`:return(0,$.jsx)(er,{size:t});case`favorites`:return(0,$.jsx)(sr,{size:t});default:return(0,$.jsx)(W,{size:t})}}function Ds({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ae(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&ys[e.icon]?(0,$.jsx)($.Fragment,{children:ys[e.icon](t)}):(0,$.jsx)(W,{size:t})}var Os=`yafm.colors.saved`,ks=`yafm.colors.history`,As=24,js=16,Ms=0,Ns=new Set;function Ps(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Fs(e,t){let n=$t(e),r=new Set,i=[];for(let e of n??[]){let n=Ps(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Is(){return Fs(Os,As)}function Ls(){return Fs(ks,js)}function Rs(){Ms+=1;for(let e of Ns)e()}function zs(e){let t=Ps(e);if(!t)return;let n=[t,...Ls().filter(e=>e!==t)].slice(0,js);Qt(ks,n),Rs()}function Bs(e){let t=Ps(e);if(!t)return;let n=[t,...Is().filter(e=>e!==t)].slice(0,As);Qt(Os,n),Rs()}function Vs(e){let t=Ps(e);t&&(Qt(Os,Is().filter(e=>e!==t)),Rs())}function Hs(e){return Ns.add(e),()=>{Ns.delete(e)}}function Us(){let e=(0,J.useSyncExternalStore)(Hs,()=>Ms);return(0,J.useMemo)(()=>({saved:Is(),history:Ls()}),[e])}function Ws(e){let t=Ps(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Gs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Ks({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function qs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Js({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=M(),s=(0,J.useRef)(null),c=(0,J.useRef)(null),l=(0,J.useRef)(null),u=(0,J.useRef)(!1),d=(0,J.useRef)(!1),[f,p]=(0,J.useState)(!1),[m,h]=(0,J.useState)(null),g=Ws(e)??{r:0,g:0,b:0},[_,v]=(0,J.useState)(()=>Ks(g)),[y,b]=(0,J.useState)(e),{saved:x,history:S}=Us(),C=Gs(qs(_)),w=qs(_),[T,E]=(0,J.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,J.useRef)(C);D.current=C;let O=(0,J.useCallback)(()=>{p(!1),d.current&&=(zs(D.current),!1)},[]),ee=e=>{v(e);let n=Gs(qs(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ee(Ks({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,J.useEffect)(()=>{if(f)return;let t=Ws(e);t&&(v(Ks(t)),b(e))},[e,f]),(0,J.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,J.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,J.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let te=()=>{if(n)return;if(f){O();return}let t=Ws(e);t&&(v(Ks(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ee({..._,s:n,v:r})},j=e=>{let n=Ws(e);n&&(v(Ks(n)),b(e),D.current=e,d.current=!1,t(e),zs(e),p(!1))},re=Ps(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ys,{$variant:a,"aria-label":i??r,disabled:n,onClick:te,ref:s,title:r,type:`button`,children:(0,$.jsx)(Xs,{$color:re})}),f&&m&&(0,La.createPortal)((0,$.jsxs)(Zs,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(Qs,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)($s,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:re}})}),(0,$.jsx)(ec,{$fill:Ra(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ee({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(tc,{children:[(0,$.jsx)(nc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Ps(n),i=r?Ws(r):null;i&&(v(Ks(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(sc,{onClick:()=>Bs(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(Wr,{size:11})})]}),(0,$.jsx)(rc,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(ic,{children:[(0,$.jsx)(ac,{children:e.toUpperCase()}),(0,$.jsx)(oc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,$.jsxs)(cc,{children:[(0,$.jsx)(lc,{children:o(`saved_colors`)}),(0,$.jsx)(uc,{children:x.map(e=>(0,$.jsxs)(dc,{children:[(0,$.jsx)(fc,{$color:e,onClick:()=>j(e),title:e,type:`button`}),(0,$.jsx)(pc,{onClick:t=>{t.stopPropagation(),Vs(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(Cr,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(cc,{children:[(0,$.jsx)(lc,{children:o(`color_history`)}),(0,$.jsx)(uc,{children:S.map(e=>(0,$.jsx)(fc,{$color:e,onClick:()=>j(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ys=A.button`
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
`,Xs=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Zs=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Fr}
    ${Vr}
`,Qs=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,$s=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,ec=A(za)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,tc=A.div`
    display: flex;
    gap: 5px;
`,nc=A(Ha)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,rc=A.div`
    display: flex;
    gap: 5px;
`,ic=A.label`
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
`,ac=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,oc=A.input`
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
`,sc=A.button`    display: grid;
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
`,cc=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,lc=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,uc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,dc=A.div`
    position: relative;
`,fc=A.button`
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
`,pc=A.button`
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

    ${dc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,mc=`#64748b`;function hc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function gc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=M(),[c,l]=(0,J.useState)(``),[u,d]=(0,J.useState)(`#2dd4bf`),f=(0,J.useRef)(null);Wt(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,La.createPortal)((0,$.jsxs)(_c,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(vc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(yc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:11})})]}),(0,$.jsxs)(bc,{children:[p.length===0&&(0,$.jsx)(Cc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(xc,{children:[(0,$.jsx)(Js,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Sc,{$color:t,$ink:hc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(An,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(wc,{children:[(0,$.jsx)(Js,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(Tc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(Ec,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var _c=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Vr}
`,vc=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,yc=A.button`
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
`,bc=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,xc=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Sc=A.button`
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
`,Cc=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,wc=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Tc=A(Ha)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Ec=A.button`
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
`;function Dc({path:e,name:t,isDirectory:n,size:r=18}){let i=qe(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(W,{size:r}):(0,$.jsx)(aa,{name:ia(t),size:r})}var Oc=`application/x-yafm-paths`,kc=[Oc,`text/uri-list`];function Ac(e){return e?.types.some(e=>kc.includes(e.toLowerCase()))??!1}function jc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Oc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Nc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Mc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Nc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Mc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Pc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Fc(e,t,n=!0){e.dataTransfer.setData(Oc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Pc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Ic({items:e,clipboardItems:t,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=M(),[h,g]=(0,J.useState)(()=>new Set),[_,v]=(0,J.useState)(!1),y=(0,J.useRef)(null),b=(0,J.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),x=(0,J.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),S=(0,J.useRef)(null);if((0,J.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Ac(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=jc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...e,...t].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),T=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ee=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},te=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},j=(e,t)=>{let r=h.has(e.path);return(0,$.jsxs)(qc,{$checked:r,draggable:!0,onClick:()=>E(e.path),onDragStart:n=>{Fc(n,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Jc,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.path)},type:`button`,children:r&&(0,$.jsx)(An,{size:8})}),(0,$.jsx)(Dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Yc,{children:[(0,$.jsx)(Xc,{children:e.name}),(0,$.jsx)(Zc,{children:n(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},re=e=>{Ac(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(Lc,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:re,onDragOver:re,onDrop:e=>{let{paths:t}=jc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,$.jsxs)(Rc,{onPointerDown:O,onPointerMove:ee,onPointerUp:k,children:[(0,$.jsxs)(zc,{children:[(0,$.jsx)(Dr,{size:12}),m(`tray`),(0,$.jsx)(H,{filled:!0,padding:`0 5px`,tone:`count`,children:T})]}),(0,$.jsxs)(Bc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(Vc,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,$.jsx)(Vc,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,$.jsx)(Hc,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]})]}),(0,$.jsxs)(Uc,{children:[(0,$.jsxs)(Gc,{children:[m(`in_this_app`),(0,$.jsx)(H,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Wc,{children:m(`drag_files_or_folders_here`)}),e.map(e=>j(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Gc,{$clipboard:!0,children:[m(`clipboard`),(0,$.jsx)(H,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),r&&(0,$.jsx)(Kc,{children:m(`cut`)})]}),t.map(e=>j(e,r))]})]}),(0,$.jsxs)(Qc,{children:[(0,$.jsx)($c,{$plain:!0,disabled:b.length===0,onClick:te,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,$.jsx)($c,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,$.jsx)($c,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var Lc=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Fr}
    ${Vr}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Rc=A.div`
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
`,zc=A.span`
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
`,Bc=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Vc=A.button`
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
`,Hc=A.button`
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
`,Uc=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Wc=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Gc=A.div`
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
`,Kc=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,qc=A.div`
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
`,Jc=A.button`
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
`,Yc=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Xc=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zc=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qc=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,$c=A.button`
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
`,el={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function tl(){return j.available?await j.request(`share.list`):el}async function nl(e,t){return j.available?await j.request(`share.add`,{path:e,mode:t}):el}async function rl(e){return j.available?await j.request(`share.remove`,{id:e}):el}async function il(e,t){return j.available?await j.request(`share.mode`,{id:e,mode:t}):el}async function al(){return j.available?(await j.request(`share.peers`)).peers??[]:[]}async function ol(){return j.available?(await j.request(`share.peers.refresh`)).peers??[]:[]}async function sl(e,t){j.available&&await j.request(`share.pair.start`,{host:e,port:t})}async function cl(e,t){j.available&&await j.request(`share.pair.respond`,{requestId:e,accept:t})}async function ll(e,t){j.available&&await j.request(`share.port`,{mode:t,port:e})}async function ul(e,t=0){let n=c(e);if(!n||!j.available)throw Error(`This shared folder is only available in the desktop app.`);let r=await j.request(`share.browse`,{deviceId:n.deviceId,shareId:n.shareId,path:n.path,since:t});return{path:u(n.deviceId,n.shareId,r.path??n.path),parent:r.parent===null||r.parent===void 0?null:u(n.deviceId,n.shareId,r.parent),total:r.entries?.length??0,signature:r.signature??0,unchanged:r.unchanged??!1,entries:r.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function dl(e){let t=c(e);if(!t||!j.available)throw Error(`This shared file is only available in the desktop app.`);let n=await j.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function fl(e){await Ce(await dl(e))}async function pl(){return j.available?await j.request(`share.certificate`):null}async function ml(e,t){return await j.request(`share.certificate.import`,{path:e,password:t})}async function hl(){return await j.request(`share.certificate.reset`)}async function gl(){return j.available?(await j.request(`share.devices.clear`)).devices??[]:[]}async function _l(){return j.available?(await j.request(`share.devices.list`)).devices??[]:[]}async function vl(e,t,n){return j.available?(await j.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function yl(e){return j.available?(await j.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function bl(){return j.available?(await j.request(`share.access.status`)).hasPassword:!1}async function xl(e){return j.available?(await j.request(`share.access.password`,{password:e})).hasPassword:!1}function Sl(e,t){let[n,r]=(0,J.useState)(e);(0,J.useEffect)(()=>{r(e)},[e]);let i=yn({axis:`y`,inverted:!0,min:120,max:Math.max(120,Math.round(window.innerHeight*.7)),value:n,onChange:r,onCommit:t}),a=()=>{r(190),t?.(190)};return{...i,height:n,reset:a}}var Cl=200,wl=3e3,Tl=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],El=new Set,Dl={},Ol=`yafm.columnWidths`,kl=`yafm.reset-column-widths`,Al=64,jl=720,Ml=160;function Nl({listing:t,loading:n,error:r,find:i=_n,view:a,showImages:o,imageStripHeight:c=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=Li(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:D=El,onTransfer:ee,onAddToTray:k,platform:A,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onPaste:P,confirmDelete:ae=!1,previewVideoAudio:oe=!1,previewVideoAutoplay:se=!1,showDetails:ce=!0,onPreviewInfo:le,onActivate:ue,groupOf:de,onGridScroll:fe,gridFooter:pe,allowBackgroundMenu:me=!0,readOnly:F=!1,onSelectionChange:he,onSelectionCountChange:ge,selectionMenuRequest:_e,selectionMenuId:I,singleSelect:L=!1,pendingRename:ve=null,pendingRenameToken:ye=0,selectMatchesToken:be=0,onLoadMore:xe,onLoadRest:Se,onEnsureComplete:Ce,busyPaths:R=Dl}){let z=M(),we=$i(),Te=(0,J.useRef)(null),Ee=(0,J.useRef)(null),De=(0,J.useRef)(null),Oe=(0,J.useRef)(0),ke=(0,J.useRef)(null),Ae=(0,J.useRef)(null),je=(0,J.useRef)(0),Me=(0,J.useRef)(null),[Ne,Pe]=(0,J.useState)({top:0,height:640}),B=(0,J.useRef)(null),Fe=(0,J.useRef)(!1),Ie=(0,J.useRef)(!1),Re=(0,J.useRef)(null),ze=(0,J.useRef)(null),[Be,Ve]=(0,J.useState)(null),He=Sl(c,u),[Ue,We]=(0,J.useState)(Cl),[Ge,Ke]=(0,J.useState)(()=>new Set),[qe,Je]=(0,J.useState)(()=>$t(Ol)??{}),Ye=(0,J.useRef)(Ge),Xe=(0,J.useRef)([]);Ye.current=Ge,(0,J.useEffect)(()=>he?.([...Ge]),[Ge,he]),(0,J.useEffect)(()=>ge?.(Ge.size),[Ge,ge]),(0,J.useEffect)(()=>{let e=_e;if(!e||e.token===$e.current)return;$e.current=e.token;let t=[...Ye.current].filter(e=>!Z(R,e));t.length!==0&&(Qe({x:e.x,y:e.y,paths:t,background:!1}),gt().then(ht,()=>ht(!1)))},[R,_e]);let[Ze,Qe]=(0,J.useState)(null),$e=(0,J.useRef)(0),[et,tt]=(0,J.useState)(null),[nt,it]=(0,J.useState)(null),[at,ot]=(0,J.useState)(null),st=(0,J.useRef)(at);st.current=at;let ct=(0,J.useRef)(0),lt=(0,J.useRef)(ue);lt.current=ue;let[ut,dt]=(0,J.useState)(()=>{let e=Vt(`yafm.preview.width`,320);return e>=220?e:320}),pt=(0,J.useCallback)(e=>{dt(e),en(`yafm.preview.width`,e)},[]),[mt,ht]=(0,J.useState)(!1),_t=(0,J.useCallback)((e,t)=>{let n=[...Ye.current];n.length!==0&&(Qe({x:e,y:t,paths:n,background:!1}),gt().then(ht,()=>ht(!1)))},[]);(0,J.useEffect)(()=>{if(I)return rn(I,Ge.size>0?_t:null),()=>rn(I,null)},[I,Ge,_t]),(0,J.useEffect)(()=>{Ke(new Set),ot(null),Qe(null),B.current=null},[t?.path]),(0,J.useEffect)(()=>{Ke(new Set),ot(null),B.current=null},[C]);let vt=i.query.length>0,xt=(0,J.useMemo)(()=>Tl.filter(e=>a.columns?.includes(e.id)),[a.columns]),V=a.columns?.includes(`linkTarget`)??!1,St=(0,J.useCallback)(e=>Math.min(jl,Math.max(Al,qe[e.id]??e.width)),[qe]),Ct=(0,J.useMemo)(()=>`minmax(160px, 1fr) ${xt.map(e=>`${St(e)}px`).join(` `)}`.trim(),[xt,St]),Dt=(0,J.useRef)(null),kt=(0,J.useRef)(null),At=()=>Math.floor(kt.current?.getBoundingClientRect().width??Ml),jt=e=>{let t=xt[0];t&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:t.id,start:St(t)},startX:e.clientX,nameStart:At()})},Mt=(e,t)=>{let n=xt[t],r=xt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:n.id,start:St(n)},right:{id:r.id,start:St(r)},startX:e.clientX,nameStart:0})},Nt=e=>Je(t=>{let n={...t};return delete n[e],Qt(Ol,n),n});(0,J.useEffect)(()=>{let e=e=>{let t=Dt.current;if(!t)return;let n=e.clientX-t.startX;Je(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Ml),i=Math.min(Math.min(jl,t.left.start+r),Math.max(Al,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(jl,Math.max(Al,t.left.start+n)),a=Math.min(Math.min(jl,r-Al),Math.max(Math.max(Al,r-jl),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Dt.current&&(Dt.current=null,Je(e=>(Qt(Ol,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,J.useEffect)(()=>{let e=()=>Je(()=>(Qt(Ol,{}),{}));return window.addEventListener(kl,e),()=>window.removeEventListener(kl,e)},[]);let H=(0,J.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),It=i?.mode??`dim`,Lt=(0,J.useDeferredValue)(H),zt=(0,J.useRef)(null),U=(0,J.useMemo)(()=>{if(!t)return[];let e=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=t.repositories?new Set(t.repositories):null,r=[t.path,t.signature,t.ordered??!1,t.tags,t.git,t.repositories,a.sort===`size`||a.sort===`items`?t.folderSizes:null,a.sort===`size`||a.sort===`items`?t.counts:null,vt,Lt,It,we,a.sort,a.sortDescending,z,D],i=r=>{let i=r.isDirectory?ea(we,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:vt?tn(a,Lt):null,tags:t.tags[r.name]??[],git:e?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=zt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=t.entries.length&&(o.entries.length===0||o.entries[0]===t.entries[0]&&o.entries[o.entries.length-1]===t.entries[o.entries.length-1]),l=t.ordered&&(a.sort===`modified`||a.sort===`created`),u=Bl(a,t,z),d;if(c&&o!==null){let e=[];for(let n=o.entries.length;n<t.entries.length;n++){let r=i(t.entries[n]);vt&&It!==`dim`&&r.ranges===null||e.push(r)}d=l?e.length===0?o.rows:[...o.rows,...e]:e.length>4e3?Vl([...o.rows,...e],a,t,z):Hl(o.rows,e,u)}else{let e=t.entries.map(i).filter(e=>!vt||It===`dim`||e.ranges!==null);d=l?e:Vl(e,a,t,z)}return zt.current={shape:r,entries:t.entries,rows:d},d},[t?.entries,t?.tags,t?.path,t?.signature,t?.ordered,t?.git,a.sort===`size`||a.sort===`items`?t?.folderSizes:null,a.sort===`size`||a.sort===`items`?t?.counts:null,vt,Lt,It,we,a.sort,a.sortDescending,z,D]);Xe.current=U,(0,J.useEffect)(()=>{be!==0&&Ke(new Set(Xe.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[be]);let Ht=Math.max(40,a.iconSize+20),Ut=(xe!==void 0||Se!==void 0)&&!vt?Math.max(U.length,t?.total??0):U.length,Wt=Math.min(Math.max(0,Math.floor(Ne.top/Ht)-4),Ut),Gt=Math.min(Ut,Wt+Math.ceil(Ne.height/Ht)+10),Kt=Math.min(Gt,U.length),qt=(0,J.useMemo)(()=>U.slice(Math.min(Wt,U.length),Kt),[U,Wt,Kt]),Jt=Math.max(0,Gt-Math.max(Wt,U.length));(0,J.useEffect)(()=>{U.length===0||Ut<=U.length||(Wt>=U.length?Se?Se():xe?.():Gt>=U.length&&xe?.())},[xe,Se,U.length,Ut,Wt,Gt]),(0,J.useEffect)(()=>{let e=Ae.current;if(!e||a.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Pe({top:0,height:e.clientHeight});let t=()=>Pe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,J.useEffect)(()=>{Pe(e=>({...e,top:0})),Ae.current&&Ae.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,J.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ae.current;if(e<0||!t)return;let n=e*Ht;(n<t.scrollTop||n+Ht>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Te.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,U,Ht]);let[Yt,Xt]=(0,J.useState)({section:0,line:0}),[Zt,sn]=(0,J.useState)({columns:0,header:44,gap:10,margin:22}),cn=(0,J.useRef)(null),ln=a.mode===`grid`,fn=(0,J.useMemo)(()=>{if(!ln)return[];if(!de)return dn(U,hn,e=>e.entry);let e=[];for(let t of U){let n=de(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,ln,de]);(0,J.useLayoutEffect)(()=>{let e=Re.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;sn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,gn]=(0,J.useState)(0);(0,J.useEffect)(()=>{let e=Re.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>gn(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let yn=(0,J.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,o=0;return{items:fn.map((a,s)=>{let c=Math.ceil(a.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===fn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[fn,Zt,a.gridSize]),bn=(0,J.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=yn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[yn,Yt]),Sn=(0,J.useRef)(null);(0,J.useLayoutEffect)(()=>{let e=Re.current,t=cn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=eu(yn,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[yn.columns,yn.tile,yn.header,yn.gap,yn.margin]),(0,J.useLayoutEffect)(()=>{let e=Sn.current,t=Re.current,n=cn.current;if(Sn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Yt]);let Cn=(0,J.useRef)(0),Tn=(0,J.useCallback)(e=>{Cn.current===0&&(Cn.current=requestAnimationFrame(()=>{Cn.current=0;let t=cn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=bn;if(r<a-2||r+i*1.5>a+o){let e=eu(yn,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&xe?.()}))},[yn,bn,xe]);(0,J.useEffect)(()=>()=>{je.current!==0&&cancelAnimationFrame(je.current),Cn.current!==0&&cancelAnimationFrame(Cn.current)},[]);let En=(0,J.useCallback)(t=>{for(let n=0;n<yn.items.length;n++){let r=yn.items[n].section.items.findIndex(n=>e(n.entry.fullPath,t));if(r<0)continue;let i=Math.floor(r/yn.columns),a=yn.items[n].start+(i>0?yn.header+i*(yn.tile+yn.gap):0);return Sn.current={top:a},Xt({section:n,line:i}),!0}return!1},[yn]);(0,J.useEffect)(()=>{let t=Ee.current;if(!t||t.length===0)return;let n=t.filter(t=>U.some(n=>e(n.entry.fullPath,t)));if(n.length===0)return;Ee.current=null;let r=n[0],i=U.findIndex(t=>e(t.entry.fullPath,r));Ke(new Set(n)),B.current=r,a.mode===`list`&&Ae.current&&i>=0?Ae.current.scrollTop=Math.max(0,i*Ht-Ae.current.clientHeight/2):En(r)},[U,Ht,a.mode,En]),(0,J.useEffect)(()=>{Sn.current=null,Xt({section:0,line:0}),Re.current&&Re.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,J.useEffect)(()=>{Yt.section<fn.length||(Sn.current=null,Xt({section:0,line:0}),Re.current&&Re.current.scrollTo({top:0,behavior:`instant`}))},[fn.length,Yt.section]),(0,J.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&En(i.currentPath)},[i.currentPath,En,a.mode]);let Dn=(0,J.useMemo)(()=>o?U.filter(e=>!e.entry.isDirectory&&Bt(e.entry.name)):[],[U,o]),On=Dn.length,kn=(0,J.useMemo)(()=>Dn.map(e=>e.entry.fullPath),[Dn]),jn=(0,J.useMemo)(()=>Dn.slice(0,Ue),[Dn,Ue]),Mn=(0,J.useMemo)(()=>o?dn(jn,vn,e=>e.entry):[],[jn,o]),Nn=(0,J.useMemo)(()=>Mn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Mn]),Pn=kn.filter(e=>Ge.has(e)).length,Fn=kn.length>0&&Pn===kn.length,In=Pn>0&&!Fn;(0,J.useEffect)(()=>{We(Cl),De.current=null,window.clearTimeout(Oe.current)},[t?.path]),(0,J.useEffect)(()=>{o&&a.mode===`list`||(Fe.current=!1)},[o,a.mode]);let Ln=(0,J.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Rn=(0,J.useMemo)(()=>ln?fn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Ln,[Ln,ln,fn]),zn=U.length>0&&Ge.size>=U.length,Bn=Ge.size>0&&!zn,Vn=!Ce||vt||(t?.entries.length??0)>=(t?.total??0),Hn=e=>{if(L)return;if(!Vn){De.current=e,Ce?.(),window.clearTimeout(Oe.current),Oe.current=window.setTimeout(()=>{De.current&&(De.current=null,Ke(new Set(Xe.current.map(e=>e.entry.fullPath))))},wl);return}let t=e===`rows`?Ln:kn;window.clearTimeout(Oe.current),De.current=null,Ke(new Set(t)),B.current=t[0]??null};(0,J.useEffect)(()=>{let e=De.current;if(!e||!Vn)return;window.clearTimeout(Oe.current),De.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):kn;Ke(new Set(t)),B.current=t[0]??null},[kn,U,Vn]);let Un=()=>{L||(zn?Xn():Hn(`rows`))},Wn=(0,J.useCallback)((e,t)=>{L||e.length===0||(Ke(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(B.current=e[0]??null))},[L]),Gn=t?.path??``,Kn=(0,J.useCallback)((e,t)=>{if(L){B.current=t,Ke(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ke(r=>{if(e.shiftKey&&B.current!==null){let e=Ln.indexOf(B.current),i=Ln.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Ln[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),B.current=t,e}return B.current=t,new Set([t])})},[Ln,L]),qn=(0,J.useCallback)((e,t)=>{Ie.current=!1,Kn(e,t)},[Kn]),Jn=(0,J.useCallback)((e,t)=>{Ie.current=!0,Kn(e,t)},[Kn]),Yn=(0,J.useCallback)(e=>{L?(B.current=e,Ke(new Set([e]))):(B.current=e,Ke(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[L]),Xn=(0,J.useCallback)(()=>{B.current=null,Ie.current=!1,De.current=null,window.clearTimeout(Oe.current),Ke(new Set)},[]);(0,J.useEffect)(()=>{if(ye===0||!ve||ct.current===ye||!t?.entries.some(e=>e.fullPath===ve))return;ct.current=ye,B.current=ve,Ke(new Set([ve])),ot({path:ve,value:_(ve)});let e=U.findIndex(e=>e.entry.fullPath===ve),n=Ae.current;if(!(e<0||!n)){if(a.mode===`list`){let t=e*Ht;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ve)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,t,ve,ye,Ht,U,a.mode]),(0,J.useEffect)(()=>{if(!at)return;let e=U.findIndex(e=>e.entry.fullPath===at.path),t=Ae.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Ht;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(at.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ae,at,Ht,U,a.mode]);let Zn=(0,J.useCallback)(()=>Qe(null),[]),Qn=(0,J.useCallback)((e,t)=>{Z(R,e.fullPath)||(e.isDirectory?p(e.fullPath,Gi(t)):m?.(e.fullPath,Gi(t)))},[R,p,m]),$n=(0,J.useCallback)((e,t,n)=>{Z(R,e.fullPath)||Ve({entry:e,x:t,y:n})},[R]),er=(0,J.useRef)(null),tr=(0,J.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=Ge.has(n)?[...Ge]:[n];r.some(e=>Z(R,e))?e.preventDefault():Fc(e,r)},[R,Ge]),nr=(0,J.useCallback)(e=>{if(!Ac(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);er.current=t?.dataset.directory===`true`?t.dataset.path??Gn:Gn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Gn]),rr=(0,J.useCallback)(e=>{if(F)return;let{paths:t,move:n}=jc(e),r=er.current??Gn;er.current=null,t.length!==0&&ee&&(e.preventDefault(),ee(t,r,!e.ctrlKey&&n))},[Gn,ee,F]),ir=(0,J.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||Z(R,t??Gn)||!t&&!me||t&&Z(R,t))return;let n=Ye.current;t&&!n.has(t)&&Ke(new Set([t])),t&&(B.current=t);let r=t?n.has(t)?[...n]:[t]:[];Qe({x:e.clientX,y:e.clientY,paths:r,background:!t}),gt().then(ht,()=>ht(!1))},[me,R,Gn]),W=(0,J.useCallback)(()=>w?.(),[w]),ar=(e,t)=>{B.current=e,Ke(new Set([e])),t&&ot({path:e,value:_(e)}),W()},or=et&&(0,$.jsx)(ao,{initialDirectory:Gn,initialName:et.name,onCancel:()=>tt(null),onCompress:async e=>{let t=await Tt(et.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Le(t.error??z(`could_not_create_the_archive`)),!1):(ar(t.path,!1),!0)}}),sr=async(e,t=!1)=>{let n=e.filter(e=>!Z(R,e));if(n.length===0)return;let r=t;if(e.some(s)){let t=[];for(let n of e)if(!s(n))t.push(n);else{if(Xe.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Le(z(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await dl(n))}catch(e){Le(e instanceof Error?e.message:z(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Ot(n,r)&&(ht(!0),E?.())},cr=async e=>{if(!e||Z(R,e))return;let t=await Ft(e);t.cancelled||(t.ok?(Ee.current=t.created,W(),P?.()):Le(z(`nothing_on_the_clipboard_could_be_pasted_here`)))},lr=async(e,t=!1)=>{if(!Gn)return;let n=e===null?await bt(Gn,t):await wt(Gn,e);!n.ok||n.path===null?Le(n.error??z(`could_not_create_the_item`)):(B.current=n.path,Ke(new Set([n.path])),ot({path:n.path,value:_(n.path)}),W())},ur=e=>{Z(R,e.fullPath)||(Ke(new Set([e.fullPath])),B.current=e.fullPath,ot({path:e.fullPath,value:e.name}))},dr=(0,J.useCallback)(e=>ot(t=>t&&{...t,value:e}),[]),fr=(0,J.useCallback)(()=>ot(null),[]),pr=(0,J.useCallback)(async()=>{let e=st.current;if(ot(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=Xe.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Z(R,e.path))return;let r=await Pt(e.path,t);r.ok?(Xn(),r.path&&T?.(e.path,r.path),W(),window.setTimeout(()=>W(),250)):Le(r.error??z(`could_not_rename_the_entry`))},[R,Xn,T,W,z]),mr=async(e,t=!1)=>{let n=e.filter(e=>!Z(R,e));if(n.length===0||(t||ae)&&!await hr(n,t))return;let r=t,i=await Et(n,r);if(!i.ok&&i.needsPermanent){if(!await hr(n,!0))return;r=!0,i=await Et(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await gr(n,r,i.running??[],!1))return;i=await Et(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await gr(n,r,i.running??[],!0);else if(i.ok)Xn(),W();else{if(i.cancelled){W();return}Le(i.error??z(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},hr=(0,J.useCallback)((e,t)=>new Promise(n=>it({paths:e,permanent:t,resolve:n})),[]),gr=(0,J.useCallback)((e,t,n,r)=>new Promise(i=>it({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),_r=(0,J.useCallback)(e=>{it(t=>(t?.resolve(e),null))},[]),vr=(0,J.useCallback)(()=>Ie.current&&ze.current!==null,[]),yr=(0,J.useCallback)(()=>vr()?Nn:Rn,[vr,Nn,Rn]),br=(0,J.useCallback)(e=>{let t=vr(),n=t?ze.current:a.mode===`grid`?Re.current:Ae.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=yr();if(r.length===0)return;let i=B.current&&r.includes(B.current)?B.current:Ge.size===1?[...Ge][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Fl(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ke(new Set([u])),B.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[yr,Ge,vr,a.mode]);(0,J.useEffect)(()=>{if(!S||Ze)return;let e=e=>{if(Xi(e.target))return;lt.current?.();let t=Ki(e),n=[...Ge],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),br(t.slice(5));else if(t===`home`||t===`end`){let n=yr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ke(new Set([r])),B.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Q(x,`copy`,t)&&i(()=>{n.length>0&&sr(n)}),!F&&Q(x,`duplicate`,t)&&i(()=>{n.length!==0&&Gn&&rt(n,Gn,!1).then(e=>{e.ok&&(e.created.length>0&&Ke(new Set(e.created)),W())})}),Q(x,`cut`,t)&&i(()=>{n.length>0&&sr(n,!0)}),!F&&Q(x,`paste`,t)&&i(()=>void cr(Gn)),!F&&Q(x,`delete`,t)&&i(()=>{n.length>0&&mr(n)}),!F&&Q(x,`deletePermanently`,t)&&i(()=>{n.length>0&&mr(n,!0)}),Q(x,`selectAll`,t)&&i(()=>{Hn(Fe.current&&o&&kn.length>0?`previews`:`rows`)}),Q(x,`invertSelection`,t)&&i(()=>{Ke(new Set(Ln.filter(e=>!Ge.has(e)))),B.current=Ln[0]??null}),!F&&Q(x,`rename`,t)&&r&&i(()=>void ur(r)),Q(x,`open`,t)&&r&&!Z(R,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!F&&Q(x,`newFolder`,t)&&i(()=>void lr(null)),!F&&Q(x,`terminal`,t)&&i(()=>void yt(Gn)),!F&&Q(x,`properties`,t)&&i(()=>void ft(n.length>0?n:Gn?[Gn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Ln,R,sr,lr,Gn,S,Ze,p,m,yr,cr,kn,F,mr,ur,U,Ge,x,o,br]);let xr=nt?.running?(0,$.jsx)(xo,{confirmLabel:nt.permanent?z(`delete`):z(`move`),message:nt.blocked?z(`programs_are_using_target_close_them_and_try_again`,{programs:nu(nt.programs),target:nt.paths.length===1?z(`this_item`):z(`count_items`,{count:nt.paths.length})}):z(`programs_are_using_target_continue`,{programs:nu(nt.programs),target:nt.paths.length===1?z(`this_item`):z(`count_items`,{count:nt.paths.length})}),onCancel:()=>_r(!1),onConfirm:nt.blocked?void 0:()=>_r(!0),programs:nt.programs??[]}):nt?(0,$.jsx)(vo,{confirmLabel:nt.permanent?z(`delete`):z(`move`),danger:nt.permanent,message:nt.permanent?z(`permanently_delete_target_this_cannot_be_undone`,{target:nt.paths.length===1?z(`this_item`):z(`count_items`,{count:nt.paths.length})}):z(`move_target_to_the_recycle_bin`,{target:nt.paths.length===1?z(`this_item`):z(`count_items`,{count:nt.paths.length})}),onCancel:()=>_r(!1),onConfirm:()=>_r(!0),open:!0,title:nt.permanent?z(`delete_permanently`):z(`move_to_the_recycle_bin`)}):null,G=(0,J.useMemo)(()=>{if(!t||Ge.size===0)return null;let e=Ln.find(e=>Ge.has(e));return e?U.find(t=>t.entry.fullPath===e)?.entry??null:null},[Ln,t,U,Ge]),Sr=(0,J.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:_(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:z(`type`),value:z(`folder`)},{label:z(`location`),value:t.parent??`—`},{label:z(`path`),value:t.path},{label:z(`size`),value:v(e)},{label:z(`items`),value:l(z,n,`k_1_item`,`count_items`)},{label:z(`modified`),value:`—`},{label:z(`created`),value:`—`},{label:z(`attributes`),value:`—`}]}},[t,z]),K=(0,J.useMemo)(()=>{if(!G||!t)return null;let e=G.isDirectory?t.folderSizes[G.name]:void 0,n=t.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:z(`type`),value:sa(G.name,G.isDirectory,G.linkTarget,z)},...G.isDirectory&&t.repositories?.includes(G.name)?[{label:z(`git`),value:z(`git_repository`)}]:[],...G.isEncrypted?[{label:z(`encryption`),value:z(`password_required`)}]:[],{label:z(`extension`),value:G.isDirectory?`—`:i},{label:z(`location`),value:t.path},{label:z(`full_path`),value:G.fullPath},{label:z(`size`),value:G.isDirectory?e===void 0?`—`:v(e):v(G.size)},...G.isDirectory?[{label:z(`items`),value:`${t.counts[G.name]??`—`}`}]:[],{label:z(`modified`),value:O(G.modified),time:G.modified},{label:z(`created`),value:O(G.created),time:G.created},{label:z(`link_status`),value:G.linkTarget==null?G.linkCount>1?z(`hard_link`):`—`:G.linkValid?`ok`:z(`broken`)},...G.linkTarget?[{label:z(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:z(`links`),value:String(G.linkCount)}]:[],{label:z(`attributes`),value:[G.isHidden?z(`hidden`):``,G.isSystem?z(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:z(`tags`),value:n.join(`, `)}]:[]]}},[t,G,z]),q=Ze?.paths.length===1?Ze.paths[0]:null,Cr=q?U.find(e=>e.entry.fullPath===q)?.entry:void 0,wr=Cr?{path:Cr.fullPath,isDirectory:Cr.isDirectory}:null,Tr=(0,J.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(Ze?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[Ze,U]),Er=K??Sr,Dr=(0,J.useRef)(le);Dr.current=le,(0,J.useEffect)(()=>{Dr.current?.(Er)},[le,Er]);let Or=ce&&Er&&(0,$.jsx)(zo,{info:Er,onWidth:pt,selectionNote:Ge.size>1?l(z,Ge.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:oe,videoAutoplay:se,width:ut});return r&&!t?(0,$.jsx)(Xu,{children:(0,$.jsx)(Qu,{children:r})}):!t&&!n?(0,$.jsx)(Xu,{children:(0,$.jsx)(Zu,{children:z(`nothing_selected`)})}):a.mode===`grid`?(0,$.jsxs)(yu,{onPointerDown:ue,children:[(0,$.jsxs)(bu,{children:[(0,$.jsxs)(pn,{ref:Re,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Xn()},onContextMenu:e=>ir(e),onDragOver:nr,onDragStart:tr,onDrop:rr,onScroll:e=>{let t=e.currentTarget;fe?.(t),Tn(t)},children:[y&&U.length>0&&(0,$.jsxs)(mn,{children:[(0,$.jsx)(un,{$checked:!L&&zn,$partial:!L&&Bn,"aria-label":z(zn?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Un()},title:z(zn?`select_none`:`select_all`),type:`button`,children:zn?(0,$.jsx)(An,{size:10}):Bn?(0,$.jsx)(on,{}):null}),(0,$.jsx)(`span`,{children:z(zn?`select_none`:`select_all`)})]}),n&&!t?(0,$.jsx)(Rt,{$size:a.gridSize,children:(0,$.jsx)(su,{size:a.gridSize})}):(0,$.jsxs)(`div`,{ref:cn,children:[(0,$.jsx)(wu,{"aria-hidden":`true`,style:{height:bn.top}}),(0,$.jsx)(lu,{busyPaths:R,counts:t?.counts,currentPath:vt?i.currentPath:null,groups:bn.parts,gridSize:a.gridSize,innerRef:Te,onContextMenu:ir,onOpen:p,onOpenFile:m,onRenameCancel:fr,onRenameChange:dr,onRenameCommit:pr,onSelect:qn,onToggle:Yn,onTogglePaths:L?void 0:Wn,openOnSingleClick:b,renaming:at,searching:vt,selected:Ge,showCheckboxes:y,showTarget:V}),(0,$.jsx)(wu,{"aria-hidden":`true`,style:{height:Math.max(0,bn.total-bn.top-bn.height)}})]}),!n&&t&&U.length===0&&(0,$.jsx)(Yu,{children:(0,$.jsx)(Zu,{children:r??(vt&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`))})}),pe]}),Ze&&(0,$.jsx)(Pa,{canPaste:mt,directory:Gn,platform:A,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:ar,gitEntries:t?.git?.entries,onGitChanged:W,onClose:Zn,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:sr,onCreateFile:e=>void lr(e),onCreateFolder:e=>void lr(null,e),onDelete:mr,onOpen:p,onOpenFile:m,onPaste:cr,onRefresh:W,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&ur(t)},shortcuts:x,target:wr,targets:Tr}),or,xr]}),Or]}):(0,$.jsxs)(yu,{onPointerDown:ue,children:[(0,$.jsxs)(bu,{children:[(0,$.jsxs)(xu,{onScroll:e=>{Ae.current&&Ae.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ae.current.scrollLeft=e.currentTarget.scrollLeft)},ref:ke,style:{gridTemplateColumns:Ct},children:[(0,$.jsxs)(mu,{ref:kt,children:[y&&(0,$.jsx)(un,{$checked:!L&&zn,$partial:!L&&Bn,"aria-label":z(zn?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Un()},title:z(zn?`select_none`:`select_all`),type:`button`,children:zn?(0,$.jsx)(An,{size:10}):Bn?(0,$.jsx)(on,{}):null}),(0,$.jsxs)(Su,{onClick:()=>d(`name`),type:`button`,children:[z(`name`),Pl(a,`name`)]}),(0,$.jsx)(gu,{"aria-label":z(`resize_column`),onDoubleClick:()=>xt[0]&&Nt(xt[0].id),onPointerDown:jt,role:`separator`})]}),xt.map((e,t)=>(0,$.jsxs)(hu,{children:[(0,$.jsxs)(Su,{onClick:()=>d(e.id),type:`button`,children:[z(e.label),Pl(a,e.id)]}),t<xt.length-1&&(0,$.jsx)(gu,{"aria-label":z(`resize_column`),onDoubleClick:()=>Nt(e.id),onPointerDown:e=>Mt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Cu,{onClick:e=>{e.target===e.currentTarget&&Xn()},onContextMenu:e=>ir(e),onDragOver:nr,onDragStart:tr,onDrop:rr,onScroll:e=>{let t=e.currentTarget;ke.current&&ke.current.scrollLeft!==t.scrollLeft&&(ke.current.scrollLeft=t.scrollLeft),Me.current=t,je.current===0&&(je.current=requestAnimationFrame(()=>{je.current=0;let e=Me.current;e&&Pe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ae,children:[n&&!t?(0,$.jsx)(au,{template:Ct,columns:xt.length}):(0,$.jsxs)($.Fragment,{children:[Wt>0&&(0,$.jsx)(`div`,{style:{height:Wt*Ht}}),qt.map(e=>{let n=e.entry.fullPath;return(0,$.jsx)(du,{busy:Z(R,n),current:vt&&n===i.currentPath,dim:vt&&e.ranges===null,height:Ht,iconSize:a.iconSize,innerRef:Te,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:ir,onOpen:Qn,onRenameCancel:fr,onRenameChange:dr,onRenameCommit:pr,onSelect:qn,onTagEdit:$n,onToggle:Yn,openOnSingleClick:b,renaming:at?.path===n?{value:at.value}:null,row:e,selected:Ge.has(n),showCheckboxes:y,showTarget:V,template:Ct,visible:xt},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,$.jsx)(ou,{height:Ht},`pending-${t}`)),Gt<Ut&&(0,$.jsx)(`div`,{style:{height:(Ut-Gt)*Ht}})]}),!n&&t&&U.length===0&&(0,$.jsx)(Xu,{children:(0,$.jsx)(Zu,{children:r??(vt&&i.mode===`hide`?z(`no_entries_match_the_search`):z(`this_folder_is_empty`))})})]}),o&&Dn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(nn,{onDoubleClick:He.reset,onPointerDown:He.onPointerDown,onPointerMove:He.onPointerMove,onPointerUp:He.onPointerUp,title:z(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(xn,{onPointerEnter:()=>{Fe.current=!0},onPointerLeave:()=>{Fe.current=!1},style:{height:He.height},children:[(0,$.jsxs)(an,{children:[y&&!L&&kn.length>0&&(0,$.jsx)(un,{$checked:Fn,$partial:In,"aria-label":z(Fn?`select_none`:`select_all`),disabled:L,onClick:e=>{e.stopPropagation(),Fn?(De.current=null,Wn(kn,!1)):Hn(`previews`)},title:z(Fn?`select_none`:`select_all`),type:`button`,children:Fn?(0,$.jsx)(An,{size:10}):In?(0,$.jsx)(on,{}):null}),z(`preview`),(0,$.jsx)(wn,{children:On>Ue?`${jn.length} / ${On}`:On})]}),(0,$.jsx)(pn,{ref:ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Xn()},onContextMenu:e=>ir(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||We(e=>e<On?Math.min(On,e+Cl):e)},children:(0,$.jsx)(lu,{busyPaths:R,counts:t?.counts,currentPath:vt?i.currentPath:null,groups:Mn,gridSize:a.gridSize,onContextMenu:ir,onOpen:p,onOpenFile:m,onSelect:Jn,onToggle:Yn,onTogglePaths:L?void 0:Wn,openOnSingleClick:b,searching:vt,selected:Ge,showCheckboxes:y,showTarget:V})})]})]}),Be&&t&&(0,$.jsx)(gc,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>f?.(Be.entry.name,e,t),onClose:()=>Ve(null),tags:t.tags[Be.entry.name]??[],x:Be.x,y:Be.y}),Ze&&(0,$.jsx)(Pa,{canPaste:mt,directory:Gn,platform:A,allowCompression:!0,menu:Ze,onAddToTray:k,onAddFavorite:te,onRemoveFavorite:ne,favoritePaths:j,onExtractArchive:re,onOpenAsArchive:N,onAddToStartMenu:ie,onArchiveCreated:ar,gitEntries:t?.git?.entries,onGitChanged:W,onClose:Zn,onCompressTo:(e,t)=>tt({paths:e,name:t}),onCopy:sr,onCreateFile:e=>void lr(e),onCreateFolder:e=>void lr(null,e),onDelete:mr,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:cr,onRefresh:W,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&ur(t)},shortcuts:x,target:wr,targets:Tr}),or,xr]}),Or]})}function Pl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Fl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Il=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Ll(e,t,n,r){switch(t.sort){case`type`:return sa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Rl(e,t){return e(t===`move`?`moving`:`deleting`)}function zl(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Bl(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Ll(r.entry,e,t,n),o=Ll(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Il.compare(String(a),String(o));return e.sortDescending?-s:s}}function Vl(e,t,n,r){let i=new Map(e.map(e=>[e,Ll(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Il.compare(String(r),String(a));return t.sortDescending?-o:o})}function Hl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function Ul(e,t,n,r,i){switch(e){case`type`:return sa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return ru(t,n);case`modified`:return O(t.modified);case`created`:return O(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Wl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Gl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Wl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Kl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ql(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Jl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Wl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ql(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ql(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Yl(e,t){return`${e(`git_changes_inside`)}\n${Jl(e,t)}`}function Xl({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(Ju,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var Zl=new WeakMap,Ql=new Map;function $l(e){let t=Ql.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Zl.get(n.target);Zl.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Ql.set(e,t)),t}function eu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function tu(e,t,n){let r=$l(n);return Zl.set(e,t),r.observe(e),()=>{Zl.delete(e),r.unobserve(e)}}function nu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ru(e,t){if(!e.isDirectory)return v(e.size);let n=t[e.name];return n===void 0?`—`:v(n)}function iu({entry:e,size:t=18}){let n=M(),r=(0,J.useRef)(null),[i,a]=(0,J.useState)(!1);(0,J.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return tu(e,()=>a(!0),`250px`)}},[i]);let o=qe(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Ae(s);return(0,$.jsxs)(fu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(aa,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(W,{size:t}):(0,$.jsx)(aa,{name:ia(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(pu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(dr,{size:Math.max(8,Math.round(t*.52))})})]})}function au({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Tu,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(ku,{children:[(0,$.jsx)(Du,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Du,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Du,{style:{width:t%2==0?44:92}},t))]},r))})}function ou({height:e}){return(0,$.jsxs)(Eu,{style:{height:e},children:[(0,$.jsx)(Du,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Du,{style:{width:`34%`}})]})}function su({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(Cn,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(Sn,{children:(0,$.jsx)(Du,{style:{height:e,width:e}})}),(0,$.jsx)(Xt,{children:(0,$.jsx)(Du,{style:{height:9,width:`${t}%`}})})]},n))})}var cu=(0,J.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onRenameChange:f,onRenameCommit:p,onRenameCancel:m,onSelect:h,onToggle:g,onContextMenu:_,onOpen:y,onOpenFile:b}){let x=M(),S=$i(),C=!e.entry.isDirectory&&Bt(e.entry.name),w=(0,J.useRef)(null),[T,E]=(0,J.useState)(!1);(0,J.useEffect)(()=>{if(!C||T)return;let e=w.current;if(e){if(!(`IntersectionObserver`in window))E(!0);else return tu(e,()=>E(!0),`400px`)}},[C,T]);let D=Me(C&&T?e.entry.fullPath:null,192,e.entry.modified),[O,ee]=(0,J.useState)(!1),k=C&&D!==null&&!O,A=e.entry.fullPath,te=n=>{t||(e.entry.isDirectory?y(A,Gi(n)):b?.(A,Gi(n)))};return(0,$.jsxs)(Cn,{$busy:t!==null,$current:n,$dim:r,$image:k,$selected:c,onClick:e=>{h(e,A),u&&te(e)},onContextMenu:e=>_(e,A),onDoubleClick:e=>{u||te(e)},ref:e=>{w.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!d&&!t,children:[l&&(0,$.jsx)(_u,{$checked:c,onClick:e=>{e.stopPropagation(),g(A)},onDoubleClick:e=>e.stopPropagation(),title:x(c?`deselect`:`select`),type:`button`,children:c&&(0,$.jsx)(An,{size:10})}),(0,$.jsxs)(Sn,{children:[k?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ee(!0),src:D}):(0,$.jsx)(Lt,{children:e.place&&S.useIcons?(0,$.jsx)(Ds,{place:e.place,size:i}):(0,$.jsx)(iu,{entry:e.entry,size:i})}),e.git&&(0,$.jsx)(Iu,{code:e.git,mark:!0,title:e.entry.isDirectory?Yl(x,e.git):Jl(x,e.git)}),e.repository&&(0,$.jsx)(Mu,{title:x(`git_repository`),children:(0,$.jsx)(Vn,{size:9})})]}),(0,$.jsxs)(vu,{children:[d?(0,$.jsx)(uu,{onCancel:()=>m?.(),onChange:e=>f?.(e),onCommit:()=>p?.(),value:d.value}):(0,$.jsx)(zt,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(Xl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Gt,{tone:`amber`,title:x(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:9}),x(`encrypted`)]}),t&&(0,$.jsxs)(Gt,{gap:4,tone:`danger`,title:zl(x,t),children:[(0,$.jsx)(ju,{}),Rl(x,t)]}),e.cut&&(0,$.jsxs)(Bu,{tone:`accent`,title:x(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(Wn,{size:9}),x(`cut`)]}),(0,$.jsx)(Zt,{children:e.entry.isDirectory?a===void 0?sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x):x(`type_count_items`,{type:sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),count:a}):x(`type_size`,{type:sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,x),size:v(e.entry.size)})}),o&&e.entry.linkTarget&&(0,$.jsxs)(Hu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Ir,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function lu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:b}){let x=M();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let S=t.items.map(e=>e.entry.fullPath),C=S.filter(e=>c.has(e)).length,w=S.length>0&&C===S.length,T=C>0&&!w,E=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(gn,{children:[t.headerShown!==!1&&(0,$.jsxs)(sn,{children:[l&&m&&!E&&S.length>0&&(0,$.jsx)(un,{$checked:w,$partial:T,"aria-label":x(w?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(S,!w)},title:x(w?`select_none`:`select_all`),type:`button`,children:w?(0,$.jsx)(An,{size:10}):T?(0,$.jsx)(on,{}):null}),x(t.label),(0,$.jsx)(bn,{children:t.total??t.items.length}),(0,$.jsx)(cn,{})]}),(0,$.jsx)(Rt,{$size:n,children:t.items.map(t=>(0,$.jsx)(cu,{busy:Z(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:qt(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:b,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function uu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,J.useRef)(null);return(0,J.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(Vu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var du=(0,J.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=M(),E=$i(),D=e.entry.fullPath;return(0,$.jsxs)(Ou,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,D),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,D),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":D,draggable:!g&&!t,children:[(0,$.jsxs)(ku,{children:[a&&(0,$.jsx)(ln,{$checked:i,onClick:e=>{e.stopPropagation(),v(D)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(An,{size:10})}),e.place&&E.useIcons?(0,$.jsx)(fu,{children:(0,$.jsx)(Ds,{place:e.place,size:c})}):(0,$.jsx)(iu,{entry:e.entry,size:c}),g?(0,$.jsx)(uu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(Au,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(Xl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Gt,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:9}),T(`encrypted`)]}),t&&(0,$.jsxs)(Gt,{gap:4,tone:`danger`,title:zl(T,t),children:[(0,$.jsx)(ju,{}),Rl(T,t)]}),e.git&&(0,$.jsx)(Iu,{code:e.git,title:e.entry.isDirectory?Yl(T,e.git):Jl(T,e.git)}),e.repository&&(0,$.jsxs)(Gt,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(Vn,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(Bu,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(Wn,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(Hu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Ir,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(Uu,{children:t.id===`tags`?(0,$.jsx)(Wu,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(Gu,{$color:t,$ink:hc(t),children:e},e)}):(0,$.jsx)(Ku,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(qu,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(ma,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ma,{value:e.entry.created}):Ul(t.id,e.entry,f,p,T)},t.id))]})}),fu=A.span`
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
`,pu=A.span`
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
`,mu=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,hu=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,gu=A.span`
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
`,_u=A(ln)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,vu=A(Xt)`
    user-select: none;
`,yu=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,bu=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,xu=A.div`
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
`,Su=A.button`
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
`,Cu=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,wu=A.div`
    flex: none;
`,Tu=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Eu=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Du=A.span`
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
`,Ou=A.div`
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
`,ku=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Au=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function ju(){return(0,$.jsx)(Kt,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Mu=A.span`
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
`;function Nu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Pu(e){return`color-mix(in srgb, ${Nu(e)} 62%, var(--text-primary))`}function Fu(e,t){return`color-mix(in srgb, ${Nu(e)} ${t}%, transparent)`}function Iu({code:e,title:t,mark:n=!1}){let r=n?zu:Ru;return(0,$.jsx)(Lu,{$mark:n,title:t,children:Gl(e).map(t=>(0,$.jsx)(r,{$tone:Kl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Lu=A.span`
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
`,Ru=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Fu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Fu(e,12)};
    color: ${({$tone:e})=>Pu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,zu=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Fu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Fu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Pu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Bu=A(Gt)`
    opacity: 0.85;
`,Vu=A.input`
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
`,Hu=A.span`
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
`,Uu=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wu=A.button`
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
`,Gu=A.span`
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
`,Ku=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,qu=A.span`
    color: #fca5a5;
`,Ju=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Yu=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Xu=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Zu=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Qu=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,$u=A.button`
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
`,ed=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: ${({$width:e})=>e};
    max-height: ${({$maxHeight:e})=>e};
    overflow: hidden;
    ${Fr}
    ${Er}
`,td=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,nd=A.span`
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
`,rd=A.button`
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
`,id=A.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap:e})=>e??`0`};
    min-height: 0;
    overflow-y: auto;
    padding: ${({$padding:e})=>e??`0`};
`,ad=50,od=160;function sd({git:e}){let t=M(),n=(0,J.useRef)(null),r=(0,J.useRef)(null),i=(0,J.useRef)(0),a=(0,J.useRef)(!1),[o,s]=(0,J.useState)(!1),[c,u]=(0,J.useState)(null),[d,f]=(0,J.useState)([]),[p,m]=(0,J.useState)(!1),[h,g]=(0,J.useState)(!1),[_,v]=(0,J.useState)(null),y=cd(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,J.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;g(!0),v(null);try{let t=await ya(e,n,ad);if(o!==i.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,g(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),f([]),m(!1),a.current=!1,x(e.root,0,!0))},C=(0,J.useCallback)(()=>s(!1),[]),w=(0,J.useCallback)(()=>{p&&!a.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);Wt(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,J.useEffect)(()=>{s(!1)},[e.root]),(0,J.useEffect)(()=>{let e=r.current;o&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&w()},[o,d.length,p,h,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(hd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(Vn,{size:11}),(0,$.jsx)(gd,{children:b}),y===`synced`&&(0,$.jsx)(vd,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(An,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(vd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(vd,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(_d,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(yd,{children:e.changed})]}),o&&c&&(0,La.createPortal)((0,$.jsxs)(bd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(xd,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(Vn,{size:12}),t(`git`)]}),(0,$.jsx)(rd,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsx)(Sd,{title:e.root,children:e.root}),(0,$.jsxs)(Cd,{children:[(0,$.jsxs)(wd,{title:b,children:[(0,$.jsx)(Vn,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Td,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Ed,{$state:y,children:[y===`synced`&&(0,$.jsx)(An,{size:9}),T]})]}),e.changed>0&&(0,$.jsxs)(Dd,{children:[(0,$.jsx)(Od,{}),l(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(kd,{children:[t(`commits`),d.length>0&&(0,$.jsxs)(Ad,{children:[d.length,p?`+`:``]})]}),(0,$.jsxs)(jd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-od&&w()},ref:r,children:[d.length===0&&!_&&(0,$.jsx)(Vd,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,$.jsx)(ud,{commit:e},e.hash)),h&&d.length>0&&(0,$.jsx)(Wd,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(Hd,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(Ud,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function cd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ld(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function ud({commit:e}){let t=ld(e),n=t.slice(0,2);return(0,$.jsxs)(Md,{children:[(0,$.jsxs)(Nd,{children:[(0,$.jsx)(Pd,{title:e.hash,children:e.short}),(0,$.jsx)(Fd,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Id,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Ld,{children:`·`}),(0,$.jsx)(ma,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Rd,{children:[n.map(e=>(0,$.jsx)(zd,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Bd,{children:[`+`,t.length-n.length]})]})]})]})}function dd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function fd(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var pd=`#58c982`,md=`#e7b341`,hd=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?fd(pd,50):fd(md,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?fd(pd,10):fd(md,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>dd(e===`synced`?pd:md)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?fd(pd,70):fd(md,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,gd=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_d=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${dd(md)};
`,vd=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>dd(e===`synced`?pd:md)};
`,yd=A.span`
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
`,bd=A(ed)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,xd=A(td)`
    gap: 10px;
    padding: 10px 12px;
`,Sd=A.div`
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
`,Cd=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,wd=A.span`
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
`,Td=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ed=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?fd(pd,50):fd(md,55)};
    background: ${({$state:e})=>e===`synced`?fd(pd,10):fd(md,12)};
    color: ${({$state:e})=>dd(e===`synced`?pd:md)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Dd=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Od=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,kd=A.div`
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
`,Ad=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,jd=A(id)`
    flex: 1;
    padding: 0 6px;
`,Md=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Nd=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Pd=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Fd=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Id=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Ld=A.span`
    opacity: 0.6;
`,Rd=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,zd=A.span`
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
`,Bd=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Vd=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Hd=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Ud=A.button`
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
`,Wd=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Gd=1500,Kd=40;function qd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Jd(){let e=M(),t=(0,J.useRef)(null),[n,r]=(0,J.useState)(null),[i,a]=(0,J.useState)(!1),[o,s]=(0,J.useState)(null);(0,J.useEffect)(()=>{let e=!0,t=()=>Fe().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Gd);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,J.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,J.useCallback)(()=>a(!1),[]);return Wt(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Qd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)($d,{$busy:f.length>0,children:(0,$.jsx)(Nn,{size:11})}),(0,$.jsx)(ef,{children:h>9?`9+`:h})]}),i&&o&&(0,La.createPortal)((0,$.jsxs)(tf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(nf,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(Nn,{size:12}),e(`background_tasks`)]}),(0,$.jsx)(rf,{children:h}),(0,$.jsx)(rd,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsxs)(id,{$gap:`8px`,$padding:`10px`,children:[(0,$.jsx)(Yd,{busy:!0,glyph:(0,$.jsx)(lf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(Yd,{glyph:(0,$.jsx)(W,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(Yd,{glyph:(0,$.jsx)(W,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(Yd,{glyph:(0,$.jsx)(Nn,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(Yd,{glyph:(0,$.jsx)(tr,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(mf,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Yd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(af,{$tone:r,children:[(0,$.jsxs)(of,{$tone:r,children:[(0,$.jsx)(sf,{$tone:r,children:n}),e,(0,$.jsx)(cf,{$tone:r,children:t.length})]}),t.slice(0,Kd).map(e=>(0,$.jsx)(Xd,{busy:i,path:e},e)),t.length>Kd&&(0,$.jsxs)(pf,{children:[`+`,t.length-Kd]})]})}function Xd({path:e,busy:t=!1}){let{name:n,parent:r}=qd(e);return(0,$.jsxs)(uf,{$busy:t,title:e,children:[(0,$.jsx)(df,{children:n}),r&&(0,$.jsx)(ff,{children:r})]})}var Zd=ne`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Qd=A.button`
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
`,$d=A.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,ef=A.span`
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
`,tf=A(ed)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,nf=A(td)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,rf=A.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,af=A.section`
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
`,of=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,sf=A.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,cf=A.span`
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
`,lf=A.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Zd} 1.35s ease-in-out infinite;
`,uf=A.div`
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
`,df=A.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ff=A.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pf=A.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,mf=A.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hf={},gf=!1,_f=new Set;function vf(e){hf=e;for(let e of _f)e()}async function yf(){let e=await al(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};vf(t)}function bf(){gf||(gf=!0,yf().catch(()=>void 0),j.on(e=>{e.type===`share.peers`&&yf().catch(()=>void 0)}))}function xf(e){return bf(),_f.add(e),()=>{_f.delete(e)}}var Sf=()=>hf;function Cf(){return(0,J.useSyncExternalStore)(xf,Sf)}var wf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Tf=`yafm://`,Ef={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Df(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Of(e){return`${Tf}${e===`home`?`overview`:e}`}function kf(e){return Df(e)?Ef[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Af(e){let t=e.trim();if(t.length===0)return null;if(!Df(t))return t;let n=Ef[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Of(n):null}function jf({location:e,size:t=13}){switch(kf(e)){case`home`:return(0,$.jsx)(En,{size:t});case`settings`:return(0,$.jsx)(Pr,{size:t});case`recycle`:return(0,$.jsx)(Gn,{size:t});case`gallery`:return(0,$.jsx)(W,{size:t});default:return k(e)?(0,$.jsx)(Or,{size:t}):(0,$.jsx)(W,{size:t})}}function Mf(e){return _(e)}function Nf(){let e=M(),t=Cf();return n=>{let r=kf(n);return r?e(wf[r]):i(n,t)??Mf(n)}}var Pf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,Ff=`/assets/bloom-BpfZWiaG.mp4`,If=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Lf=`/assets/drift-BRBSQL2_.mp4`,Rf=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,zf=`/assets/ember-CtSz0YxR.mp4`,Bf=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Vf=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Hf=[{id:`builtin:video:drift`,name:`drift`,url:Lf,poster:If},{id:`builtin:video:ember`,name:`ember`,url:zf,poster:Rf},{id:`builtin:video:bloom`,name:`bloom`,url:Ff,poster:Pf}],Uf=Vf.map(e=>({...e,variants:Bf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Yf(Xf(e.id,t,!1)),lightUrl:Yf(Xf(e.id,t,!0))}))})),Wf=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Bf.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Yf(Zf(e.id,t,!1)),lightUrl:Yf(Zf(e.id,t,!0))}))),Gf=new Map([...Uf.flatMap(e=>e.variants),...Wf].map(e=>[e.id,e])),Kf=new Map(Hf.map(e=>[e.id,e]));function qf(e,t=`dark`){if(Kf.has(e))return Kf.get(e).url;let n=Gf.get(e)??Gf.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Jf(e){return Kf.has(e)}function Yf(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Xf(e,t,n){return e===`dunes`?ip(t,n):e===`tide`?ap(t,n):rp(t,n)}function Zf(e,t,n){return e===`skyline`?$f(t,n):e===`orbit`?ep(t,n):Qf(t,n)}function Qf({accent:e,secondary:t},n){let r=np(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=np(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=np(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=np(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=np(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1450" cy="330" r="120" fill="${np(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function $f({accent:e,secondary:t},n){let r=np(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=np(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=np(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=np(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <rect x="0" y="720" width="1920" height="360" fill="${np(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function ep({accent:e,secondary:t},n){let r=np(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=np(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=np(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${np(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${np(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${np(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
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
    <circle cx="1450" cy="300" r="18" fill="${np(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function tp(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function np(e,t,n){let[r,i,a]=tp(e),[o,s,c]=tp(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function rp({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${np(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${np(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${np(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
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
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${np(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function ip({accent:e,secondary:t},n){let r=np(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=np(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=np(e,t,.25),o=np(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=np(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=np(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1480" cy="250" r="110" fill="${np(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function ap({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${np(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${np(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${np(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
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
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${np(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var op=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function sp(e){return op.test(e)}function cp({settings:e,theme:n}){let r=e?.backgroundSource??null,i=r?.startsWith(`url:`)?r.slice(4):t(r)?r:null,a=r?.startsWith(`file:`)?r.slice(5):null,o=Re(a),s=r?.startsWith(`builtin:`)?qf(r,n):i??o,c=i===null?a===null?r!==null&&Jf(r):sp(a):sp(i.split(/[?#]/)[0]);if(!r||!s)return null;let l=`blur(${e?.backgroundBlur??et().backgroundBlur}px) saturate(${e?.backgroundSaturation??et().backgroundSaturation}%) brightness(${e?.backgroundBrightness??et().backgroundBrightness}%)`;return(0,$.jsxs)(lp,{"aria-hidden":!0,children:[c?(0,$.jsx)(dp,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:s,style:{filter:l}}):(0,$.jsx)(up,{src:s,style:{filter:l}}),(0,$.jsx)(fp,{})]})}var lp=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,up=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,dp=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,fp=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function pp({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=M(),s=(0,J.useRef)(null),[c,l]=(0,J.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Ga({onCancel:i,initialFocus:s}),(0,J.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(_p,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)($r,{children:o(`protected_folder`)}),(0,$.jsx)(vp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(yp,{children:t.map(e=>(0,$.jsxs)(bp,{children:[(0,$.jsx)(xp,{children:e.path}),(0,$.jsx)(Sp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Cp,{children:mp(o,u,r??!1)}),(0,$.jsx)(wp,{children:hp(o,u)}),(0,$.jsx)(Tp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(ii,{children:[(0,$.jsx)(Qr,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Ep,{disabled:c>0,onClick:a,type:`button`,children:c>0?gp(o,u,c):gp(o,u,0)})]})]})}),document.body)}function mp(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function hp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function gp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var _p=A(ei)`
    width: min(560px, 100%);
`,vp=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,yp=A.div`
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
`,bp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,xp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Sp=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Cp=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,wp=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Tp=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ep=A(ti)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Dp({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=M(),[c,l]=(0,J.useState)(t),[u,d]=(0,J.useState)(i??r?.[0]?.value),f=(0,J.useRef)(null);Ga({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,J.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Op,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(kp,{as:`h3`,children:e}),(0,$.jsx)(Ap,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(jp,{children:r.map(e=>(0,$.jsx)(Mp,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(Np,{children:[(0,$.jsx)(ri,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(Pp,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var Op=A(ei)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,kp=A($r)`
    margin-bottom: 14px;
    font-size: 13px;
`,Ap=A(Va)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,jp=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Mp=A.button`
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
`,Np=A(ii)`
    margin-top: 18px;
`,Pp=A(Zr)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Fp(){let e=M(),[t,n]=(0,J.useState)(null),r=(0,J.useRef)(null),i=(0,J.useRef)(null);(0,J.useEffect)(()=>(Be(e=>new Promise(t=>{r.current=t,n(e)})),()=>Be(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Ga({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Ip,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)($r,{children:e(`notice`)}),(0,$.jsx)(Lp,{children:t}),(0,$.jsx)(ii,{children:(0,$.jsx)(Qr,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Ip=A(ei)`
    width: min(440px, 100%);
`,Lp=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Rp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=M(),a=(0,J.useRef)(null),o=(0,J.useRef)(null),[s,c]=(0,J.useState)(null);return(0,J.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,J.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,J.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,La.createPortal)((0,$.jsxs)(zp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(ys).map(n=>(0,$.jsx)(Bp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:ys[n](16)},n)),(0,$.jsx)(Bp,{onClick:async()=>{let e=await _a(w);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(Wr,{size:13})}),r&&(0,$.jsx)(Bp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(Cr,{size:12})})]}),document.body)]})}var zp=A.div`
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
    ${Lr}
    transform-origin: top left;
`,Bp=A.button`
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
`,Vp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Hp({request:e}){let t=M(),n=(0,J.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,J.useState)(`general`),[s,c]=(0,J.useState)(e.items[0]),[l,u]=(0,J.useState)(s.name),[d,f]=(0,J.useState)($p(s,`ReadOnly`)),[p,m]=(0,J.useState)($p(s,`Hidden`)),[h,g]=(0,J.useState)($p(s,`Archive`)),[y,b]=(0,J.useState)(s.unixModeValue??0),[x,S]=(0,J.useState)(!1),[C,w]=(0,J.useState)(null),[T,E]=(0,J.useState)(null),[D,O]=(0,J.useState)(!1),ee=(0,J.useRef)(!1),[k,A]=(0,J.useState)(null),[te,ne]=(0,J.useState)(0),[j,re]=(0,J.useState)(``),[N,ie]=(0,J.useState)([]),[P,ae]=(0,J.useState)({}),[oe,se]=(0,J.useState)(!1),[ce,le]=(0,J.useState)(!1),[ue,de]=(0,J.useState)(!1),fe=(0,J.useRef)(!1),pe=r&&!s.error,me=r&&!s.directory&&!s.error,F=pe&&l.trim()!==s.name,he=pe&&i&&(d!==$p(s,`ReadOnly`)||p!==$p(s,`Hidden`)||!s.directory&&h!==$p(s,`Archive`)),ge=pe&&!i&&y!==(s.unixModeValue??0),_e=pe&&!i&&(ge||oe&&s.directory),I=k!==null&&!Jp(N,k.tags),L=k!==null&&te!==k.rating,ve=k!==null&&j!==(k.comment??``),ye=k!==null&&!Yp(P,k.colors),be=I||L||ve||ye,xe=F||he||_e||be,Se=e=>{c(e),u(e.name),f($p(e,`ReadOnly`)),m($p(e,`Hidden`)),g($p(e,`Archive`)),b(e.unixModeValue??0)},Ce=async()=>{if(!xe||x)return!0;S(!0),w(null);try{let e=s.path;if(F){let n=await Pt(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||_e){let n=await tt({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?oe:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Se(n.info),e=n.info.path)}if(be){if(!await at({path:e,tags:I?N:void 0,rating:L?te:void 0,comment:ve?j:void 0,colors:ye?P:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...N],rating:te,comment:j.length>0?j:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:P[e.name]??e.color})),colors:{...P}})}if(F&&!he&&!ge){let t=await ut(e);t&&Se(t)}return!0}finally{S(!1)}},R=()=>V(),z=async()=>{await Ce()&&R()};(0,J.useEffect)(()=>{a===`hashes`&&!ee.current&&me&&(ee.current=!0,O(!0),ct(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,me,s.path]),(0,J.useEffect)(()=>{a===`details`&&!fe.current&&r&&(fe.current=!0,st(s.path).then(e=>{e&&(A(e),ne(e.rating),re(e.comment??``),ie(e.tags),ae(e.colors))},()=>void 0))},[a,r,s.path]);let Te=async()=>{let e=await ut(s.path);e&&Se(e)},Ee=async e=>{if(de(!1),!pe)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=_(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await we(n,r,i)?(c(e=>({...e,iconSource:i})),Ke()):w(t(`could_not_change_the_properties`))};return Ga({onCancel:V,initialFocus:n}),(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&R()},children:(0,$.jsxs)(tm,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(nm,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(im,{disabled:!pe,onClick:()=>de(e=>!e),title:pe?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Qp,{info:s})}),ue&&(0,$.jsx)(Rp,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void Ee(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(am,{children:[(0,$.jsx)(sm,{"aria-label":t(`name`),disabled:!pe,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&z()},spellCheck:!1,value:l}),(0,$.jsx)(cm,{children:sa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(im,{children:(0,$.jsx)(W,{size:30})}),(0,$.jsxs)(am,{children:[(0,$.jsx)(om,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(cm,{children:t(`selection`)})]})]})}),(0,$.jsx)(lm,{}),r&&(0,$.jsxs)(um,{role:`tablist`,children:[(0,$.jsx)(dm,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(dm,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,$.jsx)(dm,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(dm,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(fm,{children:[r?s.error?(0,$.jsx)(rh,{children:s.error}):a===`general`?(0,$.jsx)(Up,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:pe,onRefresh:()=>void Te(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,$.jsx)(Wp,{info:s,editable:pe&&k!==null,allTags:k?.allTags??[],tags:N,colors:P,rating:te,comment:j,onTags:ie,onColors:ae,onRating:ne,onComment:re}):a===`hashes`?(0,$.jsx)(Gp,{hashes:T,hashing:D}):(0,$.jsx)(Kp,{info:s,mode:y,recursive:oe,advanced:ce,onAdvanced:le,onRecursive:se,onChange:b}):(0,$.jsx)($m,{children:e.items.map(e=>(0,$.jsxs)(eh,{children:[(0,$.jsx)(th,{title:e.path,children:e.name}),(0,$.jsx)(nh,{children:e.error?e.error:e.directory?t(`folder`):v(e.size)})]},e.path))}),C&&(0,$.jsx)(rh,{children:C})]}),(0,$.jsx)(lm,{}),(0,$.jsxs)(ih,{children:[i&&(0,$.jsx)(oh,{onClick:()=>void it(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(ah,{}),(0,$.jsx)(sh,{disabled:x,onClick:()=>void z(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(sh,{disabled:x,onClick:R,type:`button`,children:t(`cancel`)}),(0,$.jsx)(sh,{disabled:x||!xe,onClick:()=>void Ce(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Up({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=M(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,$.jsxs)(mm,{children:[(0,$.jsxs)(hm,{children:[(0,$.jsx)(gm,{children:u(`general`)}),(0,$.jsx)(_m,{onClick:o,title:u(`refresh`),type:`button`,children:(0,$.jsx)(pr,{size:12})})]}),(0,$.jsxs)(pm,{children:[(0,$.jsx)(Xp,{label:u(`type`),value:sa(e.name,e.directory,e.linkTarget,u)}),(0,$.jsx)(Xp,{label:u(`location`),value:d,wrap:!0}),(0,$.jsx)(Xp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:v(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Xp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Xp,{label:u(`size_on_disk`),value:v(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Xp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Xp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Xp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Xp,{label:u(`attributes`),value:(0,$.jsxs)(Hm,{children:[(0,$.jsx)(Zp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,$.jsx)(Zp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)(Zp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,$.jsx)(Xp,{label:u(`attributes`),value:e.attributes.map(e=>em(u,e)).join(`, `)||`—`}),(0,$.jsx)(Xp,{label:u(`created`),value:(0,$.jsx)(qp,{value:e.created})}),(0,$.jsx)(Xp,{label:u(`modified`),value:(0,$.jsx)(qp,{value:e.modified})}),(0,$.jsx)(Xp,{label:u(`accessed`),value:(0,$.jsx)(qp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(ym,{children:[(0,$.jsxs)(bm,{children:[(0,$.jsx)(`span`,{children:u(`free_space`)}),(0,$.jsxs)(`span`,{children:[v(e.volumeFree),` / `,v(e.volumeTotal)]})]}),(0,$.jsx)(Jt,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:b(p),track:`var(--bg-input)`}),(0,$.jsxs)(xm,{children:[Math.round((1-p)*100),`%`]})]})]})}function Wp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=M(),[f,p]=(0,J.useState)(``),[m,h]=(0,J.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(mm,{children:[(0,$.jsx)(hm,{children:(0,$.jsx)(gm,{children:d(`details`)})}),(0,$.jsxs)(pm,{children:[(0,$.jsx)(Xp,{label:d(`type`),value:sa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Xp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Xp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Xp,{label:d(`permissions`),value:(0,$.jsx)(Wm,{children:e.unixMode})})]}),(0,$.jsxs)(Sm,{children:[(0,$.jsx)(Cm,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(Tm,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Em,{children:[(0,$.jsx)(Js,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Dm,{$color:n,$ink:hc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(An,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(wm,{children:[(0,$.jsx)(Js,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Om,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(km,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(Wr,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(Sm,{children:[(0,$.jsx)(Cm,{children:d(`rating`)}),(0,$.jsx)(Am,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(jm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Fn,{size:16})},e))})]}),(0,$.jsxs)(Sm,{children:[(0,$.jsx)(Cm,{children:d(`comment`)}),(0,$.jsx)(Mm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Gp({hashes:e,hashing:t}){let n=M(),[r,i]=(0,J.useState)(``);if(t||!e)return(0,$.jsxs)(Gm,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(rh,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(pm,{children:a.map(e=>(0,$.jsx)(Xp,{label:e.name,value:(0,$.jsxs)(Km,{children:[(0,$.jsx)(qm,{children:e.value}),(0,$.jsx)(Jm,{onClick:()=>void Yt(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(Dn,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Ym,{children:[(0,$.jsx)(Xm,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(Zm,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Qm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Kp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=M(),c=(0,J.useMemo)(()=>Vp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Vp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Vp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(mm,{children:[(0,$.jsx)(hm,{children:(0,$.jsx)(gm,{children:s(`permissions`)})}),(0,$.jsxs)(pm,{children:[(0,$.jsx)(Xp,{label:s(`permissions`),value:(0,$.jsx)(Wm,{children:c})}),e.owner&&(0,$.jsx)(Xp,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Xp,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(Sm,{children:[(0,$.jsx)(Cm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Nm,{children:[(0,$.jsx)(Pm,{children:s(e)}),(0,$.jsx)(Fm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(Sm,{children:[(0,$.jsxs)(Im,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Lm,{children:[(0,$.jsx)(zm,{}),(0,$.jsx)(zm,{children:s(`read`)}),(0,$.jsx)(zm,{children:s(`write`)}),(0,$.jsx)(zm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Rm,{children:[(0,$.jsx)(zm,{children:s(e)}),Vp.filter(t=>t.group===e).map(e=>(0,$.jsx)(zm,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(Sm,{children:(0,$.jsx)(Zp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function qp({value:e}){let t=(0,J.useSyncExternalStore)(fa,pa),n=O(e),r=h(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(vm,{children:[` · `,r]})]})}function Jp(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Yp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Xp({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bm,{children:e}),(0,$.jsx)(Vm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Zp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Um,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Qp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ae(n),i=qe(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(aa,{name:t.slice(5),size:30}):r?(0,$.jsx)(rm,{alt:``,src:r}):i?(0,$.jsx)(rm,{alt:``,src:i}):e.directory?(0,$.jsx)(W,{size:30}):(0,$.jsx)(rr,{size:30})}function $p(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function em(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var tm=A(ei)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,nm=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,rm=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,im=A.button`    display: grid;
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
`,am=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,om=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sm=A(Ha)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,cm=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lm=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,um=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,dm=A.button`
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
`,fm=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,pm=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,mm=A.div`
    display: flex;
    flex-direction: column;
`,hm=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,gm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,_m=A.button`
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
`,vm=A.span`
    color: var(--text-muted);
`,ym=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,bm=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,xm=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Sm=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Cm=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,wm=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Tm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Em=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Dm=A.button`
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
`,Om=A(Ha)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,km=A(ai)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Am=A.div`
    display: flex;
    gap: 2px;
`,jm=A.button`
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
`,Mm=A.textarea`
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
`,Nm=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Pm=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Fm=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Im=A.button`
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
`,Lm=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Rm=A.div`
    display: contents;
`,zm=A.div`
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
`,Bm=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Vm=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Hm=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Um=A.label`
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
`,Wm=A.span`
    font-family: var(--font-mono);
`,Gm=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Km=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,qm=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Jm=A.button`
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
`,Ym=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Xm=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Zm=A(Ha)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Qm=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,$m=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,eh=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,th=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,rh=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,ih=A(ii)`
    align-items: center;
    padding: 10px 14px;
`,ah=A.div`
    flex: 1;
`,oh=A.button`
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
`,sh=A(Qr)`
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
`,ch=`yafm.conflicts.last`;function lh(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function uh({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=M(),c=(r?lh($t(ch)):null)??lh(n),[l,u]=(0,J.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,J.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Ga({onCancel:()=>i(null),initialFocus:d}),(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(fh,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(ph,{children:[(0,$.jsx)(mh,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(hh,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(xh,{children:[(0,$.jsx)(Sh,{children:s(`apply_to_all`)}),(0,$.jsx)(jh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(jh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(jh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(gh,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(_h,{children:[(0,$.jsxs)(vh,{children:[(0,$.jsxs)(yh,{title:e.source,children:[(0,$.jsx)(dh,{directory:e.directory,path:e.source}),(0,$.jsx)(Ch,{children:e.name})]}),(0,$.jsx)(bh,{children:`→`}),(0,$.jsxs)(yh,{title:e.destination,children:[(0,$.jsx)(dh,{directory:e.directory,path:e.destination}),(0,$.jsx)(Ch,{children:e.name})]}),e.samePath?(0,$.jsx)(Th,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(wh,{$older:!1,$newer:!1}):(0,$.jsx)(wh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Eh,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Dh,{children:s(`source`)}),(0,$.jsx)(Dh,{children:s(`destination`)}),(0,$.jsxs)(Oh,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(kh,{$new:a,children:O(e.sourceModified)}),(0,$.jsx)(kh,{$new:i,children:e.targetModified>0?O(e.targetModified):`—`}),(0,$.jsxs)(Oh,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(kh,{$new:o,children:O(e.sourceCreated)}),(0,$.jsx)(kh,{$new:c,children:e.targetCreated>0?O(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Oh,{children:s(`size`)}),(0,$.jsx)(kh,{$new:e.sourceSize>e.targetSize,children:v(e.sourceSize)}),(0,$.jsx)(kh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?v(e.targetSize):`—`})]})]}),(0,$.jsxs)(Ah,{children:[(0,$.jsx)(jh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(jh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(jh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Mh,{children:[(0,$.jsx)(Nh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Ph,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(Th,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Fh,{children:[(0,$.jsx)(Ih,{}),(0,$.jsx)(Lh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Rh,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Qt(ch,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function dh({path:e,directory:t}){let n=qe(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(W,{size:22}):(0,$.jsx)(rr,{size:22})}var fh=A(ei)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,ph=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,mh=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,hh=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,gh=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,_h=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,vh=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,yh=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,bh=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,xh=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Sh=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Ch=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wh=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Th=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Eh=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Dh=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Oh=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,kh=A.span`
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
`,Ah=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,jh=A.button`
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
`,Mh=A.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Nh=A(Ha)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Ph=A(ai)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Fh=A(ii)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Ih=A.div`
    flex: 1;
`,Lh=A(Qr)`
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
`,Rh=A(Lh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function zh(){let e=M(),[t,n]=(0,J.useState)(null);(0,J.useEffect)(()=>gi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&j.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(vo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Bh(){let e=M(),[t,n]=(0,J.useState)(null),[r,i]=(0,J.useState)(``),a=(0,J.useRef)(null),o=(0,J.useRef)(null);(0,J.useEffect)(()=>(Ge((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ge(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Ga({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(Vh,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)($r,{children:e(`archive_password`)}),(0,$.jsx)(Hh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Uh,{title:t.archive,children:t.archive}),(0,$.jsx)(Wh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(Gh,{children:[(0,$.jsx)(Qr,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(Zr,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Vh=A(ei)`
    width: min(430px, 100%);
`,Hh=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Uh=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wh=A(Va)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Gh=A(ii)`
    margin-top: 16px;
`;function Kh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=M(),v=(0,J.useRef)(null),y=c??_(`search_this_folder`);(0,J.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(qh,{children:[(0,$.jsx)(Jr,{}),(0,$.jsx)(Jh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Yh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Xh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(An,{size:12})}),(0,$.jsx)(Xh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(Gr,{size:12})}),(0,$.jsx)(Xh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(Gr,{size:12})})]}),(0,$.jsx)(Zh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Zh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Qh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(zn,{size:12}):(0,$.jsx)(ir,{size:12})}),(0,$.jsx)(Xh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(Cr,{size:12})})]})}var qh=A.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Fr}
    color: var(--text-muted);
    ${gr}
`,Jh=A.input`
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
`,Yh=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Xh=A.button`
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
`,Zh=A.button`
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
`,Qh=A(Zh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function $h({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=M(),s=$i(),[l,u]=(0,J.useState)(!1),[d,f]=(0,J.useState)(``),[p,m]=(0,J.useState)([]),[h,g]=(0,J.useState)(0),[_,v]=(0,J.useState)(null),[y,b]=(0,J.useState)(null),x=Cf(),S=(0,J.useRef)(null),C=(0,J.useRef)(null),w=(0,J.useRef)(0),T=c(e),E=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,J.useEffect)(()=>{l||f(e.replace(/\\/g,`/`))},[e,l]),(0,J.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),u(!0))},[r,e]),(0,J.useEffect)(()=>{l&&S.current?.select()},[l]),(0,J.useEffect)(()=>{if(!l)return;let e=()=>u(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[l]);let D=()=>{f(e.replace(/\\/g,`/`)),u(!0)},O=t=>{let n=d.trim(),r=!!(t?.ctrlKey||t?.metaKey);u(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,J.useEffect)(()=>{if(!l){m([]);return}let e=rg(d);if(!e){m([]);return}let t=!1,n=window.setTimeout(()=>{B(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));m(i),g(0)},()=>{t||m([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[d,l]);let ee=(e,t=!1)=>{u(!1),i(e.path,t)};if((0,J.useLayoutEffect)(()=>{if(!l){v(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[l]),l)return(0,$.jsxs)(lg,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(pg,{children:[(0,$.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?ee(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(p.length>0?m([]):u(!1))},ref:S,spellCheck:!1,value:d}),(0,$.jsx)(Wa,{onClick:()=>u(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(Cr,{size:12})}),(0,$.jsx)(Wa,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(An,{size:14})})]}),p.length>0&&_&&(0,La.createPortal)((0,$.jsx)(ug,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,$.jsxs)(dg,{$active:t===h,onClick:t=>ee(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(Dc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(fg,{children:e.name})]},e.path))}),document.body)]});let k=t?[{label:t,path:e,icon:n}]:eg(e,E)??ng(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ig,{onClick:D,title:o(`click_to_type_a_path`),children:k.map((t,n)=>(0,$.jsxs)(ag,{$last:n===k.length-1,children:[n>0&&(0,$.jsx)(sg,{children:(0,$.jsx)(Gr,{size:9})}),(0,$.jsxs)(cg,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(og,{children:(0,$.jsx)(Ds,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(og,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(fn,{items:[{label:o(`open`),icon:(0,$.jsx)(br,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(Wr,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(Dn,{size:14}),separatorBefore:!0,onSelect:()=>void Yt(y.path)},...Df(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(kn,{size:14}),onSelect:()=>void pt(y.path)},{label:o(`properties`),icon:(0,$.jsx)(Pr,{size:14}),onSelect:()=>void ft([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function eg(e,t){let n=c(e);if(!n)return null;let r=u(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(er,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function tg(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function ng(t,n){let r=tg(t),i=-1,a=null;for(let t of Object.values(n)){if(t.name.trim().length===0)continue;let n=r.findIndex(n=>e(n.path,t.path));n>i&&(i=n,a=t)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function rg(e){if(Df(e)||s(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var ig=A.div`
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
`,ag=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,og=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,sg=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,cg=A.button`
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
`,lg=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,ug=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Fr}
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
`,dg=A.button`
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
`,fg=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pg=A(Ua)`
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
`;function mg({places:t,drives:n,recent:r,recentLimit:i,currentPath:a,activeKind:o,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:m}){let[h,g]=(0,J.useState)([]),_=M(),[y,x]=(0,J.useState)(null),S=$i();(0,J.useEffect)(()=>{z().then(e=>{x(e),g(Ss(e,s).filter(e=>e.pinned))},()=>{x(null),g([])})},[c,s]),(0,J.useEffect)(()=>{if(!j.available)return;let e=h.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return j.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>j.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[h,s]);let C=o===`files`;return(0,$.jsxs)(Sg,{ref:f,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Cg,{children:[!u.includes(`home`)&&(0,$.jsxs)(Og,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>m(`home`,Gi(e)),title:_(`overview`),type:`button`,children:[(0,$.jsx)(hr,{}),(0,$.jsx)(Ag,{children:_(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(Og,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>m(`recycle`,Gi(e)),title:_(`recycle_bin`),type:`button`,children:[(0,$.jsx)(Gn,{}),(0,$.jsx)(Ag,{children:_(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(Og,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>m(`gallery`,Gi(e)),title:_(`gallery`),type:`button`,children:[(0,$.jsx)(Br,{}),(0,$.jsx)(Ag,{children:_(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(Og,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>m(`history`,Gi(e)),title:_(`history`),type:`button`,children:[(0,$.jsx)(tr,{}),(0,$.jsx)(Ag,{children:_(`history`)})]})]}),h.filter(e=>!d.includes(e.kind)).map(o=>(0,$.jsxs)(Tg,{children:[(0,$.jsxs)(Og,{as:`div`,$active:!1,children:[(0,$.jsx)(kg,{children:(0,$.jsx)(Es,{panel:o,size:16})}),(0,$.jsx)(Ag,{children:_(o.title)})]}),(0,$.jsx)(Eg,{children:(0,$.jsxs)(Dg,{children:[o.kind===`quick`&&Ts(o,t,y).map(t=>(0,$.jsxs)(Og,{$active:C&&e(a,t.path),"data-sidebar-active":C&&e(a,t.path)?`true`:void 0,onClick:e=>p(t.path,Gi(e)),title:t.path,type:`button`,children:[(0,$.jsx)(Ds,{place:t}),(0,$.jsx)(Ag,{children:t.name})]},t.path)),o.kind===`recent`&&r.slice(0,i).map(t=>{let n=ea(S,t.path);return(0,$.jsxs)(Og,{$active:C&&e(a,t.path),onClick:e=>t.isDirectory?p(t.path,Gi(e)):void Ce(t.path),title:t.path,type:`button`,children:[n&&S.useIcons?(0,$.jsx)(Ds,{place:n}):(0,$.jsx)(Dc,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:18}),(0,$.jsx)(Ag,{children:n?.name||t.name})]},t.path)}),o.kind===`frequent`&&(0,$.jsx)(_g,{historyVersion:l,onNavigate:p}),o.kind===`drives`&&n.map(t=>{let n=t.totalSize>0?1-t.freeSpace/t.totalSize:0;return(0,$.jsxs)(Og,{$active:C&&e(a,t.name),onClick:e=>p(t.name,Gi(e)),title:t.name,type:`button`,children:[(0,$.jsx)(Qn,{}),(0,$.jsxs)(Ag,{children:[T(t),(0,$.jsxs)(jg,{children:[v(t.freeSpace),` free`]}),(0,$.jsx)(Mg,{duration:130,ratio:n,tone:b(n)})]})]},t.name)}),o.kind===`favorites`&&(0,$.jsx)(yg,{favorites:y?.favorites??[],onNavigate:p}),o.kind===`share`&&(0,$.jsx)(vg,{onNavigate:p}),o.kind===`folder`&&(0,$.jsx)(bg,{onNavigate:p,path:o.path||s})]})})]},o.id)),!u.includes(`settings`)&&(0,$.jsx)(wg,{children:(0,$.jsxs)(Og,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>m(`settings`,Gi(e)),title:_(`settings`),type:`button`,children:[(0,$.jsx)(Pr,{}),(0,$.jsx)(Ag,{children:_(`settings`)})]})})]})}var hg=10,gg=40;function _g({historyVersion:e=0,onNavigate:t}){let n=M(),[r,i]=(0,J.useState)(null),a=$i();return(0,J.useEffect)(()=>{$e().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ea(a,e.path);return(0,$.jsxs)(Og,{$active:!1,onClick:n=>t(e.path,Gi(n)),title:l(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(Ds,{place:r}):(0,$.jsx)(Dc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ag,{children:r?.name||e.name})]},e.path)})}function vg({onNavigate:e}){let t=M(),[n,r]=(0,J.useState)(null);(0,J.useEffect)(()=>{al().then(r,()=>r([]))},[]),(0,J.useEffect)(()=>j.on(e=>{e.type===`share.peers`&&al().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(Og,{as:`div`,$active:!1,children:(0,$.jsx)(Ag,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(Og,{$active:!1,onClick:r=>e(u(t.id,n.id),Gi(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(er,{size:16}),(0,$.jsxs)(Ag,{children:[n.name,(0,$.jsx)(jg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function yg({favorites:e,onNavigate:t}){let n=M(),r=$i();return e.length===0?(0,$.jsx)(Og,{as:`div`,$active:!1,children:(0,$.jsx)(Ag,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ea(r,e.path);return(0,$.jsxs)(Og,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Gi(n)):void Ce(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(Ds,{place:n}):(0,$.jsx)(Dc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Ag,{children:n?.name||e.name})]},e.path)})})}function bg({path:t,onNavigate:n}){let[r,i]=(0,J.useState)(null);(0,J.useEffect)(()=>{t&&(i(null),B(t,!1).then(i,()=>i(null)))},[t]),(0,J.useEffect)(()=>{if(t&&j.available)return gi(`fs.changed`,n=>{typeof n?.path==`string`&&e(n.path,t)&&B(t,!1).then(i,()=>void 0)})},[t]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,hg),s=a.filter(e=>!e.isDirectory).slice(0,gg);return(0,$.jsxs)($.Fragment,{children:[o.map(e=>(0,$.jsx)(xg,{entry:e,onNavigate:n},e.fullPath)),s.map(e=>(0,$.jsx)(xg,{entry:e,onNavigate:n},e.fullPath))]})}function xg({entry:e,onNavigate:t}){let n=$i(),r=ea(n,e.fullPath);return(0,$.jsxs)(Og,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Gi(n)):void Ce(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(Ds,{place:r}):(0,$.jsx)(Dc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Ag,{children:r?.name||e.name})]})}var Sg=A.aside`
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

    &:not(:hover):not(:focus-within) ${()=>jg},
    &:not(:hover):not(:focus-within) ${()=>Mg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Cg=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,wg=A(Cg)`
    margin-top: auto;
`,Tg=A.div`
    display: flex;
    flex-direction: column;
`,Eg=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Sg}:hover ${Tg}:hover > &,
    ${Sg}:focus-within ${Tg}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Dg=A.div`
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
`,Og=A.button`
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
`,kg=A.span`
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
`,Ag=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jg=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Mg=A(Jt)`
    margin-top: 1px;
`;function Ng({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),o=Nf(),s=(0,J.useRef)(null),c=r;return Wt(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Pg,{ref:s,children:[(0,$.jsx)($u,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Pn,{size:15})}),n&&(0,$.jsxs)(ed,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(td,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(Pn,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(rd,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),e.length===0?(0,$.jsx)(zg,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(id,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=kf(n);return(0,$.jsxs)(Fg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(jf,{location:n}),(0,$.jsxs)(Ig,{children:[(0,$.jsx)(Lg,{children:o(n)}),(0,$.jsx)(Rg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Pg=A.div`
    position: relative;
    display: flex;
`,Fg=A.button`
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
`,Ig=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Lg=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rg=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zg=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Bg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=M(),u=(0,J.useRef)(null),d=s;return Wt(u,()=>d(!1),{enabled:o}),(0,$.jsxs)(Hg,{ref:u,children:[(0,$.jsx)($u,{$active:o,onClick:()=>d(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(Jn,{size:15})}),o&&(0,$.jsxs)(ed,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(td,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(Jn,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(rd,{onClick:()=>d(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsxs)(id,{children:[(0,$.jsx)(Ug,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Wg,{onClick:()=>{d(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Gg,{children:(0,$.jsx)(Vg,{tab:e})}),(0,$.jsxs)(Kg,{children:[(0,$.jsxs)(qg,{children:[e.pinned&&(0,$.jsx)(Jg,{children:(0,$.jsx)(xr,{size:9})}),e.title]}),(0,$.jsxs)(Xg,{children:[n&&(0,$.jsxs)(Zg,{children:[(0,$.jsx)(Qg,{$color:n.color}),n.name]}),(0,$.jsx)(Yg,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Ug,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(e_,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Wg,{onClick:()=>{d(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Gg,{children:(0,$.jsx)($g,{$color:e.color})}),(0,$.jsxs)(Kg,{children:[(0,$.jsx)(qg,{children:e.name}),(0,$.jsx)(Yg,{children:l(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(t_,{onClick:e=>{d(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(tr,{size:14}),c(`history`)]})]})]})}function Vg({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(En,{size:13});case`settings`:return(0,$.jsx)(Pr,{size:13});case`recycle`:return(0,$.jsx)(Gn,{size:13});case`gallery`:return(0,$.jsx)(Br,{size:13});case`history`:return(0,$.jsx)(tr,{size:13});default:return e.archive?(0,$.jsx)(Or,{size:13}):(0,$.jsx)(W,{size:13})}}var Hg=A.div`
    position: relative;
    display: flex;
`,Ug=A.span`
    padding: 9px 12px 5px;
    ${U}
    font-size: 9px;
`,Wg=A.button`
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
`,Gg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Kg=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,qg=A.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jg=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Yg=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xg=A.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Zg=A.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Qg=A.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,$g=A.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,e_=A.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,t_=A.button`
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
`,n_=A.span`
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
`;function r_({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=M(),s=(0,J.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return Wt(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(a_,{ref:s,children:[(0,$.jsxs)(o_,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?l(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(Nn,{size:13}),u>0&&(0,$.jsx)(n_,{children:u>9?`9+`:u})]}),r&&(0,$.jsxs)(ed,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(s_,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(Nn,{size:12}),o(`status_center`)]}),(0,$.jsxs)(c_,{children:[(0,$.jsx)(l_,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(rd,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]})]}),e.length===0?(0,$.jsx)(u_,{children:o(`no_operations_yet`)}):(0,$.jsx)(id,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(i_,{onCancel:n,task:e},e.id))})]})]})}function i_({task:e,onCancel:t}){let n=M(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(d_,{children:[(0,$.jsxs)(f_,{children:[(0,$.jsx)(p_,{$state:e.state,children:e.state===`done`?(0,$.jsx)(An,{size:10}):e.state===`failed`?(0,$.jsx)(Cr,{size:10}):(0,$.jsx)(Kt,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(m_,{title:e.label,children:e.label}),s&&(0,$.jsx)(h_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(h_,{children:[v(e.bytesDone),` / `,v(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(h_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(g_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(Cr,{size:9})})]}),o&&(0,$.jsx)(__,{children:(0,$.jsx)(v_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(y_,{children:e.error})]})}var a_=A.div`
    position: relative;
    display: flex;
`,o_=A($u)`
    position: relative;
`,s_=A(td)`
    gap: 10px;
`,c_=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,l_=A.button`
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
`,u_=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,d_=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Ar}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,f_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,p_=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,m_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,h_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,g_=A.button`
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
`,__=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,v_=A.div`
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
`,y_=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function b_(){if(!j.available)return[];try{return(await xe.readBlock(`/history`)).rows.map(e=>{let t=S_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await j.request(`fs.history.list`)).entries}}async function x_(e){return j.available?(await j.request(`fs.history.undoTo`,{id:e})).ok:!1}function S_(e){return typeof e==`string`?e:``}function C_({open:e,onOpenChange:t,shortcut:n=``}){let r=M(),[i,a]=(0,J.useState)([]),[o,s]=(0,J.useState)(!1),c=(0,J.useRef)(null),l=t,u=()=>void b_().then(a,()=>a([]));(0,J.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),Wt(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await x_(e),u()}finally{s(!1)}};return(0,$.jsxs)(E_,{ref:c,children:[(0,$.jsx)($u,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(tr,{size:14})}),e&&(0,$.jsxs)(ed,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(td,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(tr,{size:12}),r(`history`)]}),(0,$.jsx)(rd,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),i.length===0?(0,$.jsx)(P_,{children:r(`no_operations_yet`)}):(0,$.jsx)(id,{children:i.map(e=>(0,$.jsxs)(D_,{children:[(0,$.jsxs)(O_,{children:[(0,$.jsxs)(k_,{children:[(0,$.jsx)(T_,{label:e.label}),w_(r,e.label)]}),(0,$.jsx)(A_,{children:p(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(j_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(M_,{children:(0,$.jsx)(N_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function w_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function T_({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(Gn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(Dn,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(kr,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(Or,{size:13}):e.startsWith(`new`)?(0,$.jsx)(Wr,{size:13}):(0,$.jsx)(br,{size:13})}var E_=A.div`
    position: relative;
    display: flex;
`,D_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,O_=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,k_=A.span`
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
`,A_=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,j_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,M_=A.div`
    display: flex;
    justify-content: flex-end;
`,N_=A(ai)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,P_=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,F_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(F_||{}),I_=[0,1],L_=[1,0],R_=[2,3],z_=[3,2],B_={L:I_,M:L_,Q:R_,H:z_},V_=/^\d*$/,H_=/^[A-Z0-9 $%*+./:-]*$/,U_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,W_=1,G_=40,K_=3,q_=3,J_=40,Y_=10,X_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Z_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Q_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<W_||e>G_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,F_.Timing),this.setFunctionModule(e,6,e%2==0,F_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,ev(r,e));this.setFunctionModule(8,7,ev(r,6)),this.setFunctionModule(8,8,ev(r,7)),this.setFunctionModule(7,8,ev(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,ev(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,ev(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,ev(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=ev(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,F_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,F_.Alignment)}setFunctionModule(e,t,n,r=F_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==hv(t,n))throw RangeError(`Invalid argument`);let r=Z_[n[0]][t],i=X_[n[0]][t],a=Math.floor(mv(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=gv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=_v(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(mv(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=ev(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=K_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*J_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*J_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=K_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*J_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*J_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=q_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Y_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function $_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function ev(e,t){return!!(e>>>t&1)}var tv=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},nv=[1,10,12,14],rv=[2,9,11,13],iv=[4,8,16,16];function av(e,t){return e[Math.floor((t+7)/17)+1]}function ov(e){let t=[];for(let n of e)$_(n,8,t);return new tv(iv,e.length,t)}function sv(e){if(!uv(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);$_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new tv(nv,e.length,t)}function cv(e){if(!dv(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=U_.indexOf(e.charAt(n))*45;r+=U_.indexOf(e.charAt(n+1)),$_(r,11,t)}return n<e.length&&$_(U_.indexOf(e.charAt(n)),6,t),new tv(rv,e.length,t)}function lv(e){return e===``?[]:uv(e)?[sv(e)]:dv(e)?[cv(e)]:[ov(pv(e))]}function uv(e){return V_.test(e)}function dv(e){return H_.test(e)}function fv(e,t){let n=0;for(let r of e){let e=av(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function pv(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function mv(e){if(e<W_||e>G_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function hv(e,t){return Math.floor(mv(e)/8)-X_[t[0]][e]*Z_[t[0]][e]}function gv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=vv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=vv(n,2)}return t}function _v(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=vv(t,e))}return n}function vv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function yv(e,t,n=1,r=40,i=-1,a=!0){if(!(W_<=n&&n<=r&&r<=G_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=hv(o,t)*8,i=fv(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[L_,R_,z_])a&&s<=hv(o,e)*8&&(t=e);let c=[];for(let t of e){$_(t.mode[0],4,c),$_(t.numChars,av(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=hv(o,t)*8;$_(0,Math.min(4,l-c.length),c),$_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)$_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Q_(o,t,u,i)}function bv(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?lv(e):Array.isArray(e)?[ov(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=yv(c,B_[n],i,a,o,r),u=xv({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function xv(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=F_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Sv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Cv(e,t={}){let n=bv(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Sv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Sv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function wv({currentFolder:t,open:n,onOpenChange:r,shortcut:i=``}){let a=M(),[o,s]=(0,J.useState)(null),[c,l]=(0,J.useState)(!1),u=(0,J.useRef)(null),d=r;(0,J.useEffect)(()=>{if(!n)return;let e=()=>void tl().then(s,()=>void 0);e();let t=window.setInterval(e,2500);return()=>window.clearInterval(t)},[n]),Wt(u,()=>d(!1),{enabled:n}),(0,J.useEffect)(()=>{let e=()=>void tl().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(n=>e(n.path,t))??!1;return(0,$.jsxs)(Tv,{ref:u,children:[(0,$.jsxs)(Ev,{$active:n,"data-shortcut":i||void 0,onClick:()=>d(!n),title:a(`share_folders`),type:`button`,children:[(0,$.jsx)(er,{size:15}),o&&o.shares.length>0&&(0,$.jsx)(n_,{children:o.shares.length>9?`9+`:o.shares.length})]}),n&&(0,$.jsxs)(ed,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(td,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(jn,{size:12}),a(`share`)]}),(0,$.jsx)(rd,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsxs)(id,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(Dv,{children:[(0,$.jsx)(Mr,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,$.jsx)(Mv,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,$.jsx)(Nv,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,$.jsxs)(Pv,{children:[(0,$.jsxs)(Fv,{children:[(0,$.jsx)(Iv,{title:e.path,children:e.name}),(0,$.jsx)(Rv,{disabled:c,onClick:()=>void f(()=>rl(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsx)(Lv,{title:e.path,children:e.path}),(0,$.jsxs)(zv,{children:[(0,$.jsxs)(Bv,{$active:e.mode===`client`,onClick:()=>void f(()=>il(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(Mr,{size:11}),a(`app`)]}),(0,$.jsxs)(Bv,{$active:e.mode===`web`,onClick:()=>void f(()=>il(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(or,{size:11}),a(`web`)]})]})]},e.id)),(0,$.jsxs)(Vv,{disabled:c||t.length===0||p,onClick:()=>void f(()=>nl(t,`client`)),title:p?a(`this_folder_is_already_shared`):t,type:`button`,children:[(0,$.jsx)(Wr,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,$.jsxs)(Hv,{children:[(0,$.jsxs)(Uv,{children:[(0,$.jsx)(or,{size:12}),a(`browser_access`)]}),(0,$.jsxs)(kv,{children:[(0,$.jsx)(Av,{children:o.urls.map(e=>(0,$.jsx)(Wv,{onClick:()=>void de(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,$.jsx)(Ov,{value:o.preferredUrl})]}),(0,$.jsx)(Mv,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var Tv=A.div`
    position: relative;
    display: flex;
`,Ev=A($u)`
    position: relative;
`,Dv=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${zr}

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
`;function Ov({value:e}){let t=M(),n=(0,J.useMemo)(()=>Cv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(jv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var kv=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Av=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,jv=A.div`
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
`,Mv=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,Nv=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Pv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${zr}
`,Fv=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Iv=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lv=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rv=A.button`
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
`,zv=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Bv=A.button`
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
`,Vv=A.button`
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
`,Hv=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Uv=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,Wv=A.button`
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
`;function Gv(){let e=M();return(0,$.jsx)(H,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var Kv=[13,10,12],qv=6;function Jv({mode:e,active:t}){return(0,$.jsx)(Yv,{$on:t,children:e===`list`?(0,$.jsx)(Xv,{children:Kv.map((e,t)=>(0,$.jsxs)(Zv,{children:[(0,$.jsx)(Qv,{style:{width:e}}),(0,$.jsx)($v,{})]},t))}):(0,$.jsx)(ey,{children:Array.from({length:qv},(e,t)=>(0,$.jsx)(ty,{},t))})})}var Yv=A.span`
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
`,Xv=A.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,Zv=A.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,Qv=A.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,$v=A.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,ey=A.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,ty=A.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,ny=[...Tl,{id:`linkTarget`,label:`link_target_after_the_name`}];function ry({view:e,onChange:t,columns:n,columnList:r,onColumns:i,showImages:a,onShowImages:o,global:s=!0,resetWidths:c=!0,listIconSize:l=!0,modeSwitch:u=!0,columnsPanel:d=!0,resetSizes:f,disabled:p,open:m,onOpenChange:h,shortcut:g=``}){let _=M(),[v,y]=(0,J.useState)(!1),b=m??v,x=h??y,S=(0,J.useRef)(null);Wt(S,()=>x(!1),{enabled:b,escape:!0}),(0,J.useEffect)(()=>{p&&x(!1)},[p]);let C=r??ny,w=n??e?.columns??[],T=e!==void 0&&t!==void 0,E=ke(),D=f?.iconSize??E.iconSize,O=f?.gridSize??E.gridSize,ee=e=>{let t=new Set(w);t.has(e)?t.delete(e):t.add(e),i?.(C.map(e=>e.id).filter(e=>t.has(e)))};return(0,$.jsxs)(iy,{ref:S,children:[(0,$.jsx)($u,{$active:b,"data-shortcut":g||void 0,disabled:p,onClick:()=>x(!b),title:_(`view`),type:`button`,children:e?.mode===`grid`?(0,$.jsx)(ar,{size:14}):(0,$.jsx)(q,{size:14})}),b&&(0,$.jsxs)(ed,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,$.jsxs)(td,{children:[(0,$.jsxs)(nd,{children:[(0,$.jsx)(_r,{size:12}),_(`view`)]}),(0,$.jsx)(rd,{onClick:()=>x(!1),title:_(`close`),type:`button`,children:(0,$.jsx)(Cr,{size:10})})]}),(0,$.jsxs)(id,{$gap:`8px`,$padding:`10px 12px 12px`,children:[T&&(0,$.jsxs)($.Fragment,{children:[u&&(0,$.jsxs)(oy,{children:[(0,$.jsxs)(sy,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,$.jsx)(Jv,{active:e.mode===`list`,mode:`list`}),_(`list`)]}),(0,$.jsxs)(sy,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,$.jsx)(Jv,{active:e.mode===`grid`,mode:`grid`}),_(`grid`)]})]}),(0,$.jsxs)(ay,{children:[l&&(0,$.jsxs)(fy,{children:[(0,$.jsxs)(my,{children:[(0,$.jsx)(q,{size:11}),_(`list_icon_size`),(0,$.jsxs)(hy,{children:[e.iconSize,`px`]})]}),(0,$.jsxs)(py,{children:[(0,$.jsx)(za,{$fill:Ra(e.iconSize,16,48),"aria-label":_(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,$.jsx)(dy,{"aria-label":_(`reset`),disabled:e.iconSize===D,onClick:()=>t({iconSize:D}),title:_(`reset`),type:`button`,children:(0,$.jsx)(pr,{size:11})})]})]}),(0,$.jsxs)(fy,{children:[(0,$.jsxs)(my,{children:[(0,$.jsx)(ar,{size:11}),_(`grid_size`),(0,$.jsxs)(hy,{children:[e.gridSize,`px`]})]}),(0,$.jsxs)(py,{children:[(0,$.jsx)(za,{$fill:Ra(e.gridSize,100,260),"aria-label":_(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,$.jsx)(dy,{"aria-label":_(`reset`),disabled:e.gridSize===O,onClick:()=>t({gridSize:O}),title:_(`reset`),type:`button`,children:(0,$.jsx)(pr,{size:11})})]})]})]})]}),d&&(0,$.jsxs)(ay,{children:[(0,$.jsxs)(cy,{children:[(0,$.jsxs)(ly,{children:[(0,$.jsx)(Kr,{size:11}),_(`columns`)]}),s&&(0,$.jsx)(Gv,{}),c&&(0,$.jsx)(uy,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:_(`reset_column_widths`),type:`button`,children:_(`reset_widths`)})]}),(0,$.jsx)(gy,{children:C.map(e=>(0,$.jsxs)(_y,{children:[(0,$.jsx)(`input`,{checked:w.includes(e.id),onChange:()=>ee(e.id),type:`checkbox`}),(0,$.jsx)(`span`,{children:_(e.label)})]},e.id))})]}),a!==void 0&&o!==void 0&&(0,$.jsxs)(ay,{children:[(0,$.jsxs)(cy,{children:[(0,$.jsxs)(ly,{children:[(0,$.jsx)(ir,{size:11}),_(`preview_panel`)]}),s&&(0,$.jsx)(Gv,{})]}),(0,$.jsxs)(_y,{children:[(0,$.jsx)(`input`,{checked:a,onChange:()=>o(!a),type:`checkbox`}),(0,$.jsx)(`span`,{children:_(`preview_under_the_list`)})]})]})]})]})]})}var iy=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,ay=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${zr}
`,oy=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,sy=A.button`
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
`,cy=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,ly=A.span`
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
`,uy=A.button`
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
`,dy=A(uy)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,fy=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,py=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,my=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,hy=A.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,gy=A.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,_y=A.label`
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
`,vy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),yy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),by=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),xy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),Sy=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Cy=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function wy({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:D,groups:O=[],selectedTabs:ee,onToggleGroup:k,onTabContextMenu:A,onGroupContextMenu:te,onTabSelect:ne,onReorderGroup:j,onReorderToEnd:re,onReorderGroupToEnd:ie,savedGroups:P=[],onRestoreSavedGroup:ae,onOpenHistory:oe}){let se=M(),ce=N(),le=pe(),[ue,de]=(0,J.useState)({left:!1,right:!1}),[fe,me]=(0,J.useState)(null),[F,he]=(0,J.useState)(null),[ge,_e]=(0,J.useState)(null),[I,L]=(0,J.useState)(null),[ve,ye]=(0,J.useState)(`before`),[be,xe]=(0,J.useState)(null),[Se,Ce]=(0,J.useState)(null),R=(0,J.useRef)(null),z=(0,J.useRef)(null),we=(0,J.useRef)(null),Te=e.find(e=>e.id===t)?.kind,Ee=Te===`files`||Te===`recycle`||Te===`gallery`,De=(0,J.useCallback)(()=>{let e=z.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,J.useEffect)(()=>{De();let e=z.current;if(!e)return;let t=new ResizeObserver(De);return t.observe(e),()=>t.disconnect()},[De,e.length]),(0,J.useEffect)(()=>()=>{R.current&&window.clearTimeout(R.current.timer)},[]),(0,J.useEffect)(()=>{we.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Oe=e=>z.current?.scrollBy({left:e,behavior:`smooth`}),ke=()=>{R.current&&window.clearTimeout(R.current.timer),R.current=null,L(null)},Ae=(0,J.useRef)(void 0),je=()=>{window.clearTimeout(Ae.current),Ae.current=void 0,_e(null)},Me=()=>{be||(window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>_e(null),160))},Ne=()=>{window.clearTimeout(Ae.current),Ae.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,J.useEffect)(()=>()=>window.clearTimeout(Ae.current),[]),(0,J.useEffect)(()=>{ge&&!O.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[O,ge]);let B=e=>e.groupId?O.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=B(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,$.jsxs)(Vy,{$active:e.id===t,$dragging:fe===e.id,$dropTarget:I===e.id,$dropAfter:ve===`after`,$pinned:!!e.pinned,$selected:ee?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Ac(t.dataTransfer)||!Ty(e)||(t.preventDefault(),R.current?.id===e.id))return;ke(),L(e.id);let n=window.setTimeout(()=>{i(e.id),R.current=null},500);R.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(R.current?.id===e.id||I===e.id)&&ke()},onDragEnd:()=>{me(null),ke()},onDragOver:t=>{if(F||fe){if(e.id!==fe&&e.groupId!==F){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(I!==e.id||ve!==r)&&(L(e.id),ye(r))}t.preventDefault()}else Ac(t.dataTransfer)&&Ty(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(F)j?.(F,e.id,r),he(null);else if(fe)s(fe,e.id,r,e.groupId??null);else if(Ty(e)&&Ac(t.dataTransfer)){let{paths:n,move:r}=jc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),ke()},onClick:t=>{ne?ne(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),A?.(e.id,t.clientX,t.clientY)},ref:e.id===t?we:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Ey,{tab:e}),!e.pinned&&(0,$.jsx)(Hy,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Uy,{children:`|`}),(0,$.jsx)(Dy,{place:e.partner.place}),(0,$.jsx)(Hy,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(Wy,{"data-shortcut":Ji(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:se(`close_tab`),children:(0,$.jsx)(by,{})})]},e.id),Re={onDragOver:e=>{(fe||F)&&e.preventDefault()},onDrop:e=>{(fe||F)&&(e.preventDefault(),F?(ie?.(F),he(null)):fe&&(re?.(fe),me(null),ke()))}};return(0,$.jsxs)(Oy,{children:[(0,$.jsx)(ky,{children:(0,$.jsx)(Mr,{size:19})}),(0,$.jsxs)(Ay,{children:[ue.left&&(0,$.jsx)(By,{onClick:()=>Oe(-180),title:se(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(vy,{})}),(0,$.jsx)(jy,{onScroll:De,onWheel:e=>{let t=z.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:z,children:Fe.map(t=>t.kind===`group`?(0,$.jsxs)(My,{$color:t.group.color,children:[(0,$.jsxs)(Ny,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{je(),k?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),je(),te?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(F&&F!==t.group.id||fe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(F){if(F===t.group.id)return;n.preventDefault(),o&&j?.(F,o.id,a),he(null)}else fe&&!r.some(e=>e.id===fe)&&(n.preventDefault(),o&&s(fe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Me,title:t.group.collapsed?se(`expand_group`):se(`collapse_group`),type:`button`,children:[(0,$.jsx)(Py,{style:{background:t.group.color}}),(0,$.jsx)(Fy,{children:t.group.name}),(0,$.jsx)(Iy,{children:t.group.count}),(0,$.jsx)(Ly,{$collapsed:t.group.collapsed,children:(0,$.jsx)(yy,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),ue.right&&(0,$.jsx)(By,{onClick:()=>Oe(180),title:se(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(yy,{})}),(0,$.jsx)(Ky,{"data-shortcut":Ji(E.newTab),onClick:o,title:se(`new_tab`),type:`button`,children:(0,$.jsx)(Wr,{size:13})}),(0,$.jsx)(Gy,{...Re})]}),ge&&(()=>{let t=O.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,La.createPortal)((0,$.jsx)(Ry,{onPointerEnter:Ne,onPointerLeave:Me,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,$.jsxs)(zy,{$drop:Se?.id===e.id?Se.after?`after`:`before`:null,$dragging:be===e.id,draggable:!0,onClick:()=>{je(),i(e.id)},onDragEnd:()=>{xe(null),Ce(null)},onDragOver:t=>{if(!be||be===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Se?.id!==e.id||Se.after!==r)&&Ce({id:e.id,after:r}),Ne()},onDragStart:t=>{xe(e.id),t.dataTransfer.effectAllowed=`move`,Ne()},onDrop:n=>{if(!be||be===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(be,e.id,n.clientY>r.top+r.height/2,t.id),xe(null),Ce(null),Ne()},type:`button`,children:[(0,$.jsx)(Ey,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(qy,{...le,...Re}),(0,$.jsxs)(Jy,{children:[(0,$.jsx)(Xy,{$active:b,"data-shortcut":Ji(E.splitView),disabled:!x,onClick:S,title:se(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(Kr,{size:15})}),(0,$.jsx)(Xy,{$active:C,"data-shortcut":Ji(E.detailsPanel),disabled:!w,onClick:T,title:se(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(_r,{size:15})}),(0,$.jsxs)(Yy,{$active:v,"data-shortcut":Ji(E.fileTray),onClick:y,title:se(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Dr,{size:14}),_>0&&(0,$.jsx)(n_,{children:_>9?`9+`:_})]}),(0,$.jsx)(Bg,{tabs:e,groups:O,savedGroups:P,onSelect:e=>i(e),onRestoreGroup:e=>ae?.(e),onOpenHistory:e=>oe?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Ng,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Ji(E.closedTabsPanel)}),(0,$.jsx)(C_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Ji(E.historyPanel)}),(0,$.jsx)(wv,{currentFolder:D,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Ji(E.sharePanel)}),(0,$.jsx)(r_,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Ji(E.statusCenter)}),(0,$.jsx)(ry,{...l,disabled:!Ee,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Ji(E.viewMenu)}),(0,$.jsx)(Zy,{onClick:ce.minimize,title:se(`minimize`),type:`button`,children:(0,$.jsx)(xy,{})}),(0,$.jsx)(Zy,{onClick:ce.toggleMaximize,title:ce.maximized?se(`restore`):se(`maximize`),type:`button`,children:ce.maximized?(0,$.jsx)(Cy,{}):(0,$.jsx)(Sy,{})}),(0,$.jsx)(Qy,{onClick:ce.close,title:se(`close`),type:`button`,children:(0,$.jsx)(by,{})})]})]})}function Ty(e){return e.kind===`files`&&(!k(e.path)||ee(e.path))}function Ey({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(En,{size:13});case`settings`:return(0,$.jsx)(Pr,{size:13});case`recycle`:return(0,$.jsx)(Gn,{size:13});default:return e.archive?(0,$.jsx)(Or,{size:13}):(0,$.jsx)(Dy,{place:e.place})}}function Dy({place:e}){return e?(0,$.jsx)(Ds,{place:e,size:13}):(0,$.jsx)(W,{size:13})}var Oy=A.header`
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
`,ky=A.span`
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
`,Ay=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,jy=A.div`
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
`,My=A.div`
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
`,Ny=A.button`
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
`,Py=A.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Fy=A.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Iy=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Ly=A.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Ry=A.div`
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
    ${Lr}
`,zy=A.button`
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
`,By=A.button`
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
`,Vy=A.button`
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
`,Hy=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uy=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Wy=A.span`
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
`,Gy=A.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Ky=A.button`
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
`,qy=A.div`
    flex: 1;
    min-width: 28px;
`,Jy=A.div`
    display: flex;
    flex-shrink: 0;
`,Yy=A.button`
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
`,Xy=A.button`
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
`,Zy=A.button`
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
`,Qy=A(Zy)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function $y(){let[e,t]=(0,J.useState)(null),n=(0,J.useRef)(null),r=(0,J.useRef)(void 0);return(0,J.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,La.createPortal)((0,$.jsx)(eb,{tooltip:e}),document.body):null}function eb({tooltip:e}){let t=(0,J.useRef)(null),[n,r]=(0,J.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,J.useState)(()=>e.bottom+6);return(0,J.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(tb,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(nb,{children:e.text}),e.shortcut&&(0,$.jsx)(rb,{children:e.shortcut})]})}var tb=A.div`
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
    ${Ar}
`,nb=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,rb=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ib=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function ab(e){return`"${e.replaceAll(`"`,``)}"`}function ob(e){let t=document.documentElement.style;for(let n of ib){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${ab(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function sb(){return j.available?(await j.request(`app.fonts`)).fonts??[]:[]}var cb=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],lb=`yafm.recycle.columns`,ub=`yafm.recycle.preview`,db=`yafm.recycle.mode`,fb=`yafm.recycle.gridSize`,pb=`yafm.recycle.iconSize`;function mb(){let e=$t(lb),t=cb.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function hb(e){Qt(lb,e)}function gb(){return $t(ub)??!0}function _b(e){Qt(ub,e)}function vb(){return $t(db)===`grid`?`grid`:`list`}function yb(e){Qt(db,e)}function bb(){return Vt(fb,148)}function xb(e){en(fb,e)}function Sb(){return Vt(pb,18)}function Cb(e){en(pb,e)}function wb({deviceName:e,code:t,onAccept:n,onReject:r}){let i=M(),a=(0,J.useRef)(null);return Ga({onCancel:r,onConfirm:n,initialFocus:a}),(0,La.createPortal)((0,$.jsx)(ni,{$zIndex:4500,children:(0,$.jsxs)(Tb,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Eb,{children:[(0,$.jsx)(er,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Db,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Ob,{children:t}),(0,$.jsx)(kb,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(Ab,{children:[(0,$.jsx)(ri,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(jb,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Tb=A(ei)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Eb=A($r)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Db=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ob=A.div`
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
`,kb=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ab=A(ii)`
    margin-top: 4px;
`,jb=A(Zr)`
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
`,Mb=new Map;function Nb(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Pb(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Fb(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Nb(e,t);if(r.length===0)return;let i=Mb.get(n);i||(i=new Map,Mb.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Ib(e){Mb.delete(e)}function Lb(e,t){let n=Mb.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Pb(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Rb=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function zb(e){return e?e instanceof HTMLInputElement?!Rb.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Bb(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(zb(t))return t;return null}function Vb(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Hb(e){e.focus(),document.execCommand(`delete`)}function Ub(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Wb(){let e=M(),[t,n]=(0,J.useState)(null);if((0,J.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Bb(e.target)??Bb(document.activeElement),r=t?Vb(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(Wn,{size:14}),disabled:!t.cuttable,onSelect:()=>{Yt(t.text),r&&Hb(r)}},{label:e(`copy`),icon:(0,$.jsx)(Dn,{size:14}),disabled:!i,onSelect:()=>void Yt(t.text)},{label:e(`paste`),icon:(0,$.jsx)(yr,{size:14}),onSelect:()=>void xi().then(e=>{r&&e&&Ub(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>void Yt(t.text)}];return(0,$.jsx)(fn,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Gb=A.button`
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
`,Kb=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,qb=`modulepreload`,Jb=function(e){return`/`+e},Yb={},Xb=function(e){return e.pathname.endsWith(`.css`)},Zb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Qb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Jb(t,n);let r=s(t),i=Xb(r);return Zb(Yb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:qb,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$b=(0,J.lazy)(()=>Qb(()=>import(`./OverviewView-BzIhRax4.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))),ex=(0,J.lazy)(()=>Qb(()=>import(`./SettingsView-C-cLmbCz.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([9,1,3,4,2,5,6,7,10]))),tx=(0,J.lazy)(()=>Qb(()=>import(`./GalleryView-BIYnkF8P.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,6,7,2]))),nx=(0,J.lazy)(()=>Qb(()=>import(`./RecycleView-T8_wxnZL.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,6,7,5]))),rx=(0,J.lazy)(()=>Qb(()=>import(`./HistoryView-DHE__tZI.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,8,7]))),ix=0,ax=new Set;function ox(e){ax.add(e),j.send({type:`app.navigate.done`,payload:{path:e}})}var sx=20,cx=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],lx=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function ux(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var dx=4e3,fx=2e4,px=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function mx(e){return e.history[e.index]??Of(`home`)}function hx(e){return kf(mx(e))??`files`}function gx(e){let t=mx(e);return kf(t)?``:e.listing?.path||t}function _x(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||hx(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function vx(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function yx(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||ke().iconSize,gridSize:e.view?.gridSize||t.gridSize||ke().gridSize,sort:e.view?.sort??ke().sort,sortDescending:e.view?.sortDescending??ke().sortDescending,columns:t.columns??ke().columns??[]}}function bx(e=Of(`home`)){return ix+=1,{id:`tab-${ix}`,listing:null,loading:!kf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function xx(e){let t=_(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Sx(e){return k(e)?Ue(e):void 0}function Cx(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return l(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:v(n)})}function wx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Tx(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Ex(){let t=M(),[n,a]=(0,J.useState)(()=>[bx()]),[o,c]=(0,J.useState)(()=>n[0].id),[u,p]=(0,J.useState)(()=>new Set([n[0].id])),h=(0,J.useRef)(n[0].id),[v,y]=(0,J.useState)([]),[b,w]=(0,J.useState)([]),[T,O]=(0,J.useState)(null),[A,te]=(0,J.useState)(null),[ne,re]=(0,J.useState)(null),[N,ie]=(0,J.useState)(()=>{let e=Vt(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[oe,se]=(0,J.useState)([]),[le,de]=(0,J.useState)([]),[pe,ge]=(0,J.useState)(null),[_e,xe]=(0,J.useState)(null),[R,we]=(0,J.useState)(null),Te=fe(),Ae=ot(),[Me,Fe]=(0,J.useState)(null);(0,J.useEffect)(()=>(St(e=>Fe(e)),()=>St(null)),[]),(0,J.useEffect)(()=>{if(!Me)return;let e=null,n=!0;return ji(Me.move?`move`:`copy`,t(`copy_conflicts`)).then(t=>{n?e=t:Mi(t)},()=>void 0),()=>{n=!1,Mi(e)}},[Me]);let[Re,Be]=(0,J.useState)(Ut),[Ve,Ge]=(0,J.useState)(0),[qe,Xe]=(0,J.useState)(0),[$e,tt]=(0,J.useState)(0),[nt,it]=(0,J.useState)(Ut),[at,st]=(0,J.useState)(0),[ct,ut]=(0,J.useState)(0),[dt,ft]=(0,J.useState)(0),[pt,mt]=(0,J.useState)(0),gt=(0,J.useRef)(pt);gt.current=pt;let[_t,vt]=(0,J.useState)([]),[yt,xt]=(0,J.useState)(10),[V,Dt]=(0,J.useState)(null),jt=ce(m(V?.themeMode)),Mt=(0,J.useMemo)(()=>(V?.favorites??[]).map(e=>f(e.path)),[V?.favorites]),[Nt,Pt]=(0,J.useState)(0),[H,It]=(0,J.useState)(()=>Li()),[Lt,Rt]=(0,J.useState)(0),[zt,U]=(0,J.useState)(0),[Bt,Wt]=(0,J.useState)(0),[Gt,Kt]=(0,J.useState)(!0),[qt,Jt]=(0,J.useState)(()=>{let e=Vt(`yafm.preview.width`,320);return e>=220?e:320}),[Yt,Xt]=(0,J.useState)(null),[Zt,tn]=(0,J.useState)(null),[nn,rn]=(0,J.useState)({kind:null,info:null}),[an,on]=(0,J.useState)(`primary`),[sn,cn]=(0,J.useState)(null),[ln,un]=(0,J.useState)(null),[dn,pn]=(0,J.useState)(null),[mn,hn]=(0,J.useState)(null),[gn,_n]=(0,J.useState)(null),[vn,yn]=(0,J.useState)({primary:0,secondary:0}),[bn,xn]=(0,J.useState)({primary:null,secondary:null}),[Sn,Cn]=(0,J.useState)(null),[wn,Tn]=(0,J.useState)([]),[En,On]=(0,J.useState)({}),[kn,An]=(0,J.useState)(!1),[jn,Mn]=(0,J.useState)(null),Nn=(0,J.useRef)(null),[Pn,Fn]=(0,J.useState)(null),[In,Ln]=(0,J.useState)(``),Rn=(0,J.useRef)([]),zn=(0,J.useRef)([]),[Bn,Vn]=(0,J.useState)([]),[Hn,Un]=(0,J.useState)([]),[Wn,Kn]=(0,J.useState)(!1),[qn,Jn]=(0,J.useState)(mb),[Yn,Xn]=(0,J.useState)(gb),[Zn,Qn]=(0,J.useState)(vb),[$n,er]=(0,J.useState)(bb),[nr,rr]=(0,J.useState)(Sb),ir=(0,J.useCallback)(e=>{Jn(e),hb(e)},[]),W=(0,J.useCallback)(e=>{Xn(e),_b(e)},[]),ar=(0,J.useCallback)(e=>{e.mode&&(Qn(e.mode),yb(e.mode)),e.gridSize!==void 0&&(er(e.gridSize),xb(e.gridSize)),e.iconSize!==void 0&&(rr(e.iconSize),Cb(e.iconSize))},[]),sr=(0,J.useMemo)(()=>Wn?new Set(Hn.map(e=>e.path)):new Set,[Hn,Wn]),[lr,ur]=(0,J.useState)(!1),[fr,pr]=(0,J.useState)([]),[mr,gr]=(0,J.useState)(null),_r=(0,J.useRef)(0),[vr,yr]=(0,J.useState)(()=>{let e=$t(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?vx({x:e.x,y:e.y}):vx({x:Math.max(20,window.innerWidth-340),y:110})}),Sr=(0,J.useCallback)(()=>{yr(e=>vx(e)),ur(!0)},[]),K=n.find(e=>e.id===o)??n[0],q=hx(K),wr=mx(K),Tr=gx(K),Er=q===`files`?K.listing?.parent??r(Tr):null,Ar=K.splitWith?n.find(e=>e.id===K.splitWith):void 0,Mr=q===`files`&&Ar!==void 0,Nr=Ar?gx(Ar):``,Fr=Ar?Ar.listing?.parent??r(Nr):null,Ir=Mr&&Ar&&an===`secondary`?Ar:K,Lr=V?.defaultView??ke(),Rr=yx(Ir,Lr);(0,J.useEffect)(()=>{E(V?.accentColor,V?.secondaryColor,jt)},[V?.accentColor,V?.secondaryColor,jt]),(0,J.useEffect)(()=>{ob(V?.fonts)},[V?.fonts]),(0,J.useEffect)(()=>{S(V?.timeFormat,V?.timeFormatPattern),g(V?.relativeTime,V?.relativeTimeWindowMinutes)},[V?.timeFormat,V?.timeFormatPattern,V?.relativeTime,V?.relativeTimeWindowMinutes]),(0,J.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!V?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[V?.backgroundSource]),(0,J.useEffect)(()=>(De(e=>new Promise(t=>{gr({id:++_r.current,prompt:e,resolve:t})})),()=>De(null)),[]),(0,J.useEffect)(()=>{on(`primary`)},[o]),(0,J.useEffect)(()=>{it(Ut),ut(0),ft(0)},[q]),(0,J.useEffect)(()=>{ut(0)},[nt.query,nt.matchCase,nt.regex]),(0,J.useEffect)(()=>{ut(e=>dt===0?0:Math.min(e,dt-1))},[dt]);let zr=Rr.columns.includes(`linkCount`),Vr=(0,J.useMemo)(()=>{let e={},t=Ss(V),n={};for(let[e,t]of Object.entries(V?.placeNames??{}))n[f(e)]=t;for(let t of oe)e[f(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=f(t),i=oe.find(e=>f(e.path)===r);e[r]={name:n[r]??i?.name??(_(t)||t),path:t,kind:`folder`,icon:i?.icon??V?.placeIcons?.[t]??null}}return e},[oe,V]),Ur=Cf(),Kr=(0,J.useMemo)(()=>({places:Vr,useIcons:V?.systemIcons===!1}),[Vr,V?.systemIcons]),qr=V?.defaultView?.showImages??ke().showImages,Yr=V?.defaultView?.imageStripHeight??ke().imageStripHeight,Xr=q===`home`?(0,$.jsx)(hr,{size:13}):q===`settings`?(0,$.jsx)(Pr,{size:13}):q===`recycle`?(0,$.jsx)(Gn,{size:13}):q===`gallery`?(0,$.jsx)(Br,{size:13}):q===`history`?(0,$.jsx)(tr,{size:13}):void 0,Zr=Re.open&&Re.query.length>0,Qr=(0,J.useDeferredValue)(Re),$r=(0,J.useMemo)(()=>Zr&&Ir.listing?Ir.listing.entries.filter(e=>Ht(e.isDirectory?ta(Kr,e.fullPath,e.name):e.name,Qr)).map(e=>e.fullPath):[],[Zr,Qr,Ir.listing,Kr]);(0,J.useEffect)(()=>{Ge(0)},[Re.query,Re.matchCase,Re.regex,Ir.listing?.path]);let ei=$r.length===0?-1:Math.min(Ve,$r.length-1);(0,J.useEffect)(()=>{p(e=>e.has(o)?e:new Set([o]))},[o]);let ti=(0,J.useRef)(null),ni=(0,J.useRef)(Ir.id);ni.current=Ir.id;let ri=Ir.id,ii=mx(Ir);(0,J.useEffect)(()=>{let e=ti.current;if(!e)return;let t=t=>Fb(e,t.target,ni.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let ai=(0,J.useRef)(null);(0,J.useEffect)(()=>{let e=ai.current;ai.current={id:ri,location:ii},e&&e.id===ri&&e.location!==ii&&Ib(ri)},[ri,ii]),(0,J.useEffect)(()=>{let e=ti.current;if(e)return Lb(e,ri)},[ri,ii]);let oi=(0,J.useCallback)(()=>{Be(e=>({...e,open:!1,query:``})),Ge(0)},[]),si=(0,J.useCallback)(()=>{Be(e=>({...e,open:!0})),Xe(e=>e+1)},[]),ci=(0,J.useCallback)(()=>{it(e=>({...e,open:!0})),st(e=>e+1)},[]),di=(0,J.useCallback)(()=>{it(Ut),ut(0),ft(0)},[]),fi=(0,J.useCallback)(e=>{ut(t=>dt===0?0:(Math.min(t,dt-1)+e+dt)%dt)},[dt]),pi=(0,J.useCallback)(e=>{Be(t=>({...t,open:!0,query:t.open?t.query+e:e})),Xe(e=>e+1)},[]),mi=(0,J.useCallback)(e=>{Ge(t=>$r.length===0?0:(Math.min(t,$r.length-1)+e+$r.length)%$r.length)},[$r.length]),Y=(0,J.useRef)({tabs:n,activeId:o,activePane:an});Y.current={tabs:n,activeId:o,activePane:an};let hi=(0,J.useRef)(V);hi.current=V;let _i=(0,J.useRef)(!1),vi=(0,J.useRef)([]),X=(0,J.useCallback)((e,t)=>{a(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),yi=(0,J.useRef)(new Map),bi=(0,J.useCallback)(e=>{let t=(yi.current.get(e)??0)+1;return yi.current.set(e,t),()=>yi.current.get(e)===t},[]),xi=(0,J.useRef)(new Map),Si=(0,J.useRef)(new Map),Ci=(0,J.useRef)(new Map),wi=(0,J.useCallback)((e,t)=>{let n=Ci.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ti=(0,J.useCallback)(e=>{let t=xi.current.get(e.path),n=Si.current.get(e.path),r=wi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[wi]),Ei=(0,J.useCallback)((e,t)=>{j.available&&t&&e===_x(Y.current)&&j.send({type:`fs.focus`,payload:{path:t}})},[]),Di=(0,J.useCallback)(async(e,t,n)=>{if(!(t&&s(t)))try{let r=(await Ee(t,zr)).listing;if(!n()||!r)return;X(e,e=>e.loading?{listing:Ti({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[zr,X,Ti]),Z=(0,J.useCallback)(async(t,n,i=!1)=>{let a=bi(t);oi(),Ei(t,n);let o=!i||!Y.current.tabs.find(e=>e.id===t)?.listing,c=!i&&n!==void 0;X(t,t=>{if(!c)return{listing:i?t.listing:null,loading:!0,error:null,fresh:i&&t.fresh};let r=t.history[t.index],a=r!==void 0&&e(r,n);return{listing:null,loading:!0,error:null,fresh:!1,history:a?t.history:[...t.history.slice(0,t.index+1),n],index:a?t.index:t.index+1}});try{o&&Di(t,n,a);let e=n&&s(n)?await ul(n,i?Y.current.tabs.find(e=>e.id===t)?.listing?.signature??0:0):await B(n,!0,zr,gt.current,n?Sx(n):void 0,t,i);if(!a())return;if(e.unchanged){X(t,()=>({loading:!1}));return}X(t,t=>({listing:Ti(e),view:e.view??null,loading:!1,fresh:!1,history:c?t.history.map((n,r)=>r===t.index?e.path:n):t.history,index:t.index})),!i&&!s(e.path)&&ye(e.path).then(()=>Pt(e=>e+1))}catch(e){if(!a())return;let o=Y.current.tabs.find(e=>e.id===t),s=n&&n.length>0?n:o?gx(o):``,c=r(s),l=C(e);if(s&&ze(l)){let e=D(s),r=await Je(e,!!Ue(e));if(r){Ie(e,r),a()&&Z(t,n,i);return}}X(t,e=>({listing:{path:s,parent:c,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:l,...i?{}:{history:[...e.history.slice(0,e.index+1),s],index:e.index+1}}))}},[bi,zr,X,Ei,oi,Di,Ti]),Fi=(0,J.useRef)(new Set),Ii=(0,J.useRef)(new Set),Ri=(0,J.useCallback)((e,t,n)=>Ii.current.has(e)?ui(t,n):t,[]),zi=(0,J.useCallback)(async t=>{let n=Y.current.tabs.find(e=>e.id===t),r=n?.listing;if(!n||hx(n)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Bi.current.has(t))return;let a=`${t}|${r.path}|${i}`;if(Fi.current.add(a))try{let a=await Qe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);X(t,o=>{let s=o.listing;if(!s||!e(s.path,r.path)||s.entries.length!==i||s.view?.sort!==r.view?.sort)return{};let c=[...s.entries,...wi(s.path,a.entries)],l=a.total,u=Ri(t,c,yx(n,Lr));return l>0&&u.length>=l&&Ii.current.delete(t),{listing:{...s,entries:u,total:l}}})}catch{}finally{Fi.current.delete(a)}},[wi,X,Ri,Lr]),Bi=(0,J.useRef)(new Set),Ui=(0,J.useCallback)(async t=>{let n=Y.current.tabs.find(e=>e.id===t),r=n?.listing;if(n&&hx(n)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Bi.current.add(t))try{let n=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await Qe(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(dx,Math.max(a-i,1)));if(e.entries.length===0)break;n.push(wi(r.path,e.entries)),i+=e.entries.length,a=e.total}if(n.length===0)return;X(t,i=>{let o=i.listing;return!o||!e(o.path,r.path)||o.entries.length!==r.entries.length?{}:(Ii.current.delete(t),{listing:{...o,entries:[...o.entries,...n.flat()],total:a}})})}catch{}finally{Bi.current.delete(t)}},[wi,X]),qi=(0,J.useCallback)(async e=>{await Ui(e)},[Ui]),Yi=Ir.id,Zi=hx(Ir),$i=Ir.listing?.entries.length??0,na=Ir.listing?.total??0;(0,J.useEffect)(()=>{Re.open&&Re.query.length!==0&&(Zi!==`files`||$i>=na||Ui(Yi))},[Re.open,Re.query,Yi,Zi,$i,na,Ui]),(0,J.useEffect)(()=>{if(Rr.mode!==`grid`||Zi!==`files`||$i>=na||na>fx||s(Ir.listing?.path??``))return;let e=window.setTimeout(()=>void Ui(Yi),300);return()=>window.clearTimeout(e)},[Rr.mode,Yi,Zi,$i,na,Ui,Ir.listing?.path]);let ra=(0,J.useCallback)((e,t)=>{let n=Af(t);n&&(kf(n)?(oi(),bi(e),X(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[bi,Z,X,oi]),ia=(0,J.useCallback)(async(e,t,n)=>{if(oi(),kf(t)){bi(e),X(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let i=bi(e);Ei(e,t),X(e,()=>({index:n,listing:null,loading:!0,error:null}));try{s(t)||Di(e,t,i);let n=s(t)?await ul(t):await B(t,!0,zr,gt.current,Sx(t),e);if(!i())return;X(e,()=>({listing:Ti(n),view:n.view??null,loading:!1}))}catch(a){if(!i())return;let o=C(a);if(ze(o)){let r=D(t),a=await Je(r,!!Ue(r));if(a){Ie(r,a),i()&&ia(e,t,n);return}}X(e,()=>({listing:{path:t,parent:r(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:C(a)}))}},[bi,zr,X,Ei,oi,Di,Ti]),aa=(0,J.useCallback)((e,t=!0,n=!0)=>{let{tabs:r,activeId:i}=Y.current,o=(n?r.find(e=>e.id===i&&!e.hidden):void 0)?.group,s={...bx(e??Of(`home`)),group:o};return a(e=>{if(!o||!e.some(e=>e.group===o))return[...e,s];let t=e.reduce((e,t,n)=>t.group===o?n:e,-1),n=[...e];return n.splice(t+1,0,s),n}),t&&c(s.id),e&&!kf(e)&&Z(s.id,e),s.id},[Z]),oa=(0,J.useCallback)(t=>{for(let n of Y.current.tabs)hx(n)===`files`&&e(gx(n),t)&&Z(n.id,t,!0)},[Z]),sa=(0,J.useCallback)((t,n)=>{let r=_(n);for(let i of Y.current.tabs)i.listing?.entries.some(n=>e(n.fullPath,t))&&X(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>e(i.fullPath,t)?{...i,name:r,fullPath:n}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[X]),ca=(0,J.useRef)([]);(0,J.useEffect)(()=>{let e=new Set;for(let t of n){let n=t.listing?.path??t.history[t.index]??``;n&&k(n)&&e.add(f(D(n)))}let t=ca.current.filter(t=>!e.has(t));ca.current=[...e],t.length>0&&F(t)},[n]);let la=(0,J.useCallback)((e,t=!1)=>{t?aa(Of(e)):ra(Y.current.activeId,Of(e))},[aa,ra]),ua=(0,J.useCallback)(()=>{let e=Nn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),da=(0,J.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=new Set(e);for(let e of t)r.has(e.id)&&e.splitWith&&r.add(e.splitWith);let i=t.filter(e=>r.has(e.id));if(i.length===0)return;let o=!1;for(let e of i)e.hidden||(o=!0,zn.current.push(mx(e)),zn.current.length>sx&&zn.current.shift());o&&Vn([...zn.current]);let s=t.filter(e=>!r.has(e.id));if(s.length===0){let e=bx();a([e]),c(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);a(s),r.has(n)&&c(s[Math.min(l,s.length-1)].id)},[]),fa=(0,J.useCallback)(e=>da([e]),[da]),pa=(0,J.useCallback)(()=>{let e=zn.current.pop();if(!e)return;Vn([...zn.current]);let t={...bx(e),fresh:!1};a(e=>[...e,t]),c(t.id),hx(t)===`files`&&Z(t.id,gx(t))},[Z]),ma=(0,J.useCallback)(e=>{let t=zn.current,n=t[e];if(!n)return;t.splice(e,1),Vn([...t]);let r={...bx(n),fresh:!1};a(e=>[...e,r]),c(r.id),hx(r)===`files`&&Z(r.id,gx(r))},[Z]),ha=(0,J.useCallback)(e=>{let t=Y.current.tabs.find(t=>t.id===e);if(!t)return;let n={...bx(mx(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};a(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),hx(n)===`files`&&Z(n.id,gx(n),!0)},[Z]),_a=(e,t)=>{if(t.ctrlKey||t.metaKey)p(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),h.current=e;else{if(t.shiftKey&&h.current){let t=Y.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(h.current),r=t.indexOf(e);if(n>=0&&r>=0){p(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),c(e);return}}p(new Set([e])),h.current=e,c(e)}},va=(0,J.useCallback)((e,t)=>{a(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),ya=(e,n)=>{let r={id:ux(),name:e.trim()||t(`group`),color:n??cx[v.length%cx.length],collapsed:!1};return y(e=>[...e,r]),r},ba=(e,t)=>{a(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},xa=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Sa=(e,t)=>y(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ca=e=>{y(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},wa=e=>{y(t=>t.filter(t=>t.id!==e)),a(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ta=e=>{let t=Y.current.tabs.filter(t=>t.group===e);y(t=>t.filter(t=>t.id!==e)),t.length>0&&da(t.map(e=>e.id))},Ea=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let r={id:ux(),name:t.name,color:t.color,collapsed:!1},i=n.map(e=>({...bx(mx(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:r.id}));y(e=>[...e,r]),a(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...i),r}),c(i[0].id);for(let e of i)hx(e)===`files`&&Z(e.id,gx(e),!0)},Da=e=>{let t=v.find(t=>t.id===e);if(!t)return;let n=Y.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(w(e=>[...e,{name:t.name,color:t.color,tabs:n.map(mx)}]),y(t=>t.filter(t=>t.id!==e)),da(n.map(e=>e.id)))},Oa=e=>{let t=b[e];if(!t)return;let n={id:ux(),name:t.name,color:t.color,collapsed:!1},r=t.tabs.map(e=>({...bx(e),fresh:!1,group:n.id}));if(r.length!==0){y(e=>[...e,n]),a(e=>[...e,...r]),w(t=>t.filter((t,n)=>n!==e)),c(r[0].id);for(let e of r){if(hx(e)!==`files`)continue;let t=gx(e);Z(e.id,t,!0),kf(t)||ye(t).then(()=>Pt(e=>e+1))}}},ka=(e,t)=>{if(!b[e]||t.length===0)return;let n=new Set(t),r=Y.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(mx);r.length!==0&&(w(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),da(t))},Aa=e=>{let t={...bx(),group:e};a(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),y(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),c(t.id)},ja=(e,t,n=!1)=>{a(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Ma=e=>{a(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Na=e=>{a(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Fa=(e,t)=>{let n=A;te(null),n&&(n.kind===`rename-group`?xa(n.group,e):ba(n.tabs,ya(e,t).id))},Ia=e=>{let r=n.filter(e=>!e.hidden),i=r.find(t=>t.id===e);if(!i)return[];let a=r.filter(e=>u.has(e.id)).map(e=>e.id),o=a.includes(e)&&a.length>1?a:[e],s=o.length>1,c=o.every(e=>r.find(t=>t.id===e)?.pinned),l=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:t(`new_group`),icon:(0,$.jsx)(Wr,{size:14}),onSelect:()=>te({kind:`new-group`,tabs:o})},...v.map(e=>({label:e.name,icon:(0,$.jsx)(kx,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ba(o,e.id)}))];l.length>0&&d.push({label:t(`remove_from_group`),icon:(0,$.jsx)(Cr,{size:14}),separatorBefore:!0,onSelect:()=>ba(o,null)}),b.forEach((e,n)=>{d.push({label:`${e.name} (${e.tabs.length})`,icon:(0,$.jsx)(Ax,{$color:e.color}),onSelect:()=>ka(n,o),...n===0?{group:t(`saved_groups`)}:{}})});let f=[];return s||f.push({label:t(`duplicate`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>ha(i.id)}),f.push({label:s?`${t(c?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?t(`unpin_tab`):t(`pin_tab`),icon:(0,$.jsx)(xr,{size:14}),onSelect:()=>va(o,!c)}),f.push({label:t(`group`),icon:(0,$.jsx)(Dr,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${t(`close_tabs`)} (${o.length})`:t(`close_tab`),icon:(0,$.jsx)(Cr,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)fa(e)}}),f},La=(e,t,n)=>{u.has(e)||(p(new Set([e])),h.current=e),O({x:t,y:n,tab:e})},Ra=e=>{let n=v.find(t=>t.id===e);return n?[{label:t(`new_tab_in_group`),icon:(0,$.jsx)(Wr,{size:14}),onSelect:()=>Aa(n.id)},{label:t(`duplicate_group`),icon:(0,$.jsx)(Dn,{size:14}),onSelect:()=>Ea(n.id)},{label:t(`save_group`),icon:(0,$.jsx)(Or,{size:14}),onSelect:()=>Da(n.id)},{label:t(`rename_group`),icon:(0,$.jsx)(kr,{size:14}),separatorBefore:!0,onSelect:()=>te({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?t(`expand_group`):t(`collapse_group`),icon:(0,$.jsx)(Gr,{size:12}),onSelect:()=>Ca(n.id)},{label:t(`color`),icon:(0,$.jsx)(Hr,{size:16}),children:cx.map((e,r)=>({label:t(lx[r]),icon:(0,$.jsx)(kx,{style:{background:e}}),checked:n.color===e,onSelect:()=>Sa(n.id,e)})),onSelect:()=>void 0},{label:t(`ungroup`),icon:(0,$.jsx)(Cr,{size:14}),separatorBefore:!0,onSelect:()=>wa(n.id)},{label:t(`delete_group`),icon:(0,$.jsx)(Gn,{size:14}),danger:!0,onSelect:()=>Ta(n.id)}]:[]},za=(0,J.useCallback)((e,t=!1)=>{t?aa(e):ra(_x(Y.current),e??Of(`home`))},[ra,aa]),Ba=(0,J.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Va=(0,J.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||hx(n)!==`files`)return;let r=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(r){a(e=>e.filter(e=>e.id!==r.id)),X(t,()=>({splitWith:void 0})),on(`primary`);return}let i=gx(n),o={...bx(i),hidden:!0};a(e=>[...e,o]),X(t,()=>({splitWith:o.id})),Z(o.id,i),on(`primary`)},[Z,X]),Ha=(0,J.useCallback)(e=>{Jt(e),en(`yafm.preview.width`,e)},[]),Ua=(0,J.useCallback)((e,t,n)=>rn(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Wa=(0,J.useCallback)((e,t)=>Ua(`gallery`,e,t),[Ua]),Ga=(0,J.useCallback)((e,t)=>Ua(`recycle`,e,t),[Ua]),qa=Mr?an===`secondary`?Zt??Yt:Yt??Zt:Yt,Ja=Mr&&an===`secondary`?vn.secondary:vn.primary,Ya=q===`files`?qa:nn.kind===q?nn.info:null,Xa=q===`files`?Ja>1?l(t,Ja,`k_1_item_selected`,`count_items_selected`):void 0:nn.kind===q?nn.note:void 0,Za=(0,J.useMemo)(()=>q===`files`&&K.listing?Cx(t,K.listing):In,[q,K.listing,t,In]),Qa=q===`files`?K.listing?.git??null:null,$a=(0,J.useRef)(null),eo=e=>{e.preventDefault();let t=$a.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);ie(r),en(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},to=(e,t,n)=>{t&&cn({x:e.clientX,y:e.clientY,directory:t,refresh:n})},no=(0,J.useCallback)((e,t)=>{yn(n=>n[e]===t?n:{...n,[e]:t})},[]),ro=(0,J.useCallback)(e=>no(`primary`,e),[no]),io=(0,J.useCallback)(e=>no(`secondary`,e),[no]);(0,J.useEffect)(()=>{q!==`files`&&yn(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let oo=(e,t)=>{vn[e]!==0&&xn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},so=async(e,t=!1)=>{let n=sn;if(cn(null),!n)return;let r=e===null?await bt(n.directory,t):await wt(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;oi(),Cn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},co=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===_x(Y.current));t&&t.index>0&&ia(t.id,t.history[t.index-1],t.index-1)},[ia]),lo=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===_x(Y.current));t&&t.index<t.history.length-1&&ia(t.id,t.history[t.index+1],t.index+1)},[ia]),uo=(0,J.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===_x(Y.current));t&&hx(t)===`files`&&t.listing?.parent&&za(t.listing.parent)},[za]),fo=(0,J.useRef)(null),po=(0,J.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),mo=(0,J.useCallback)(e=>{e.length!==0&&(pr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Sr())},[Sr]),ho=(0,J.useCallback)(async e=>{let t=await Ct(e);t.length!==0&&mo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[mo]),go=(0,J.useCallback)(e=>{let t=new Set(e);pr(e=>e.filter(e=>!t.has(e.path)))},[]),_o=(0,J.useCallback)(async e=>{let t=hi.current;if(!t)return;let n=await Ct(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>f(e.path))),i=n.filter(e=>!r.has(f(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Dt(a),await I(a),Rt(e=>e+1)},[]),vo=(0,J.useCallback)(async e=>{let t=hi.current;if(!t)return;let n=new Set(e.map(f)),r=(t.favorites??[]).filter(e=>!n.has(f(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Dt(i),await I(i),Rt(e=>e+1)},[]),yo=(0,J.useCallback)(()=>pr([]),[]),bo=(0,J.useRef)(-1),xo=(0,J.useCallback)(e=>{Un(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Kn(e.move),e.entries.length>0&&Sr()},[Sr]),So=(0,J.useCallback)(async()=>{if(j.available)try{let e=await kt();bo.current=e.sequence,xo(e)}catch{}},[xo]),Co=(0,J.useCallback)(async e=>{e.length!==0&&await Ot(e,!1)&&await So()},[So]),wo=(0,J.useRef)(fr);wo.current=fr;let To=(0,J.useRef)(lr);To.current=lr;let Eo=(0,J.useRef)(!1);(0,J.useEffect)(()=>{let e=V?.trayAutoShow??et().trayAutoShow,t=t=>{e&&Ac(t)&&(To.current||(Eo.current=!0),Sr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Eo.current&&window.setTimeout(()=>{Eo.current&&wo.current.length===0&&ur(!1),Eo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Sr,V?.trayAutoShow]),(0,J.useEffect)(()=>{let e=()=>yr(e=>vx(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Do=(0,J.useCallback)(async()=>{let e=wo.current;if(e.length>0){let t=await Ct(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));pr(e=>e.filter(e=>n.has(e.path)))}await So()},[So]),Oo=(0,J.useCallback)(()=>{Do(),Wt(e=>e+1),po()},[Do,po]),ko=(0,J.useCallback)(e=>{let t=vx(e);yr(t),Qt(`yafm.tray.position`,t)},[]),Ao=(0,J.useCallback)(()=>{Eo.current=!1,lr?ur(!1):Sr()},[Sr,lr]),jo=(0,J.useCallback)(async(e,n,r)=>{let i=await rt(e,n,r);i.cancelled||(i.ok?(r&&go(e),Wt(e=>e+1),po(),So()):Le(i.error??t(`the_files_could_not_be_transferred`)))},[po,So,go]);(0,J.useEffect)(()=>{if(!j.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Oi(),t=n&&e.some(e=>{let t=Rn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Rn.current=e,Tn(e),t&&An(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),j.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Mo=(0,J.useCallback)(()=>{ki().then(()=>Oi().then(e=>{Rn.current=e,Tn(e)},()=>void 0))},[]),No=(0,J.useCallback)(e=>{Ai(e)},[]);(0,J.useEffect)(()=>{if(!j.available)return;let e=()=>{Ni().then(On,()=>void 0)};return e(),gi(`fs.busy.changed`,t=>{t?.entries?On(Pi(t.entries)):e()})},[]),(0,J.useEffect)(()=>{if(!j.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await kt();if(!e||t.sequence===bo.current)return;bo.current=t.sequence,xo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[xo]);let Po=(0,J.useCallback)(async e=>{let t=e?await lt():await ht();t.ok?(Wt(e=>e+1),po()):t.error&&!t.error.startsWith(`Nothing to`)&&Le(t.error)},[po]),Fo=(0,J.useRef)(zr);(0,J.useEffect)(()=>{Fo.current!==zr&&(Fo.current=zr,po())},[zr,po]);let Io=(0,J.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||hx(r)!==`files`)return;let i=gx(r),a=hi.current?.defaultView??ke(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||ke().iconSize,gridSize:r.view?.gridSize||a.gridSize||ke().gridSize,sort:r.view?.sort??ke().sort,sortDescending:r.view?.sortDescending??ke().sortDescending,...t};X(e,()=>({view:o})),fo.current!==null&&window.clearTimeout(fo.current),fo.current=window.setTimeout(()=>{fo.current=null,ve(i,o)},250)},[X]),Lo=(0,J.useCallback)(e=>{Io(_x(Y.current),e)},[Io]),Ro=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),columns:e}};Dt(n),I(n)},[]),Bo=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),showImages:e}};Dt(n),I(n)},[]),Vo=(0,J.useCallback)(e=>{let t=hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??ke(),imageStripHeight:e}};Dt(n),I(n)},[]),Ho=(0,J.useCallback)(e=>{let t=hi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??ke(),gridSize:e.gridSize}};Dt(n),I(n)},[]),Uo=(0,J.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||hx(i)!==`files`||!i.listing)return;let a=gx(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));X(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),be(a,t,n,r)},[X]),Wo=(0,J.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=yx(n,hi.current?.defaultView??ke());Io(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,gx(n),!0)},[Io,Z]),Go=(0,J.useCallback)((e,t,n=!1,r)=>{a(i=>{let a=i.findIndex(t=>t.id===e);if(a<0||e===t)return i;let o=r===void 0?i[a]:{...i[a],group:r??void 0,pinned:!r&&i[a].pinned},s=i.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?i:(s.splice(n?c+1:c,0,o),s)})},[]),Ko=(0,J.useCallback)(()=>{Se().then(se,()=>se([]))},[]),qo=(0,J.useCallback)(e=>{w(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Af).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),r=t.map((t,r)=>e.restoreTabs||n.has(r));if(!r.some(Boolean))return!1;let i=t.map((e,t)=>t).filter(e=>r[e]),o=i.map(e=>({...bx(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(i.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}a(o),y(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),d=o[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let f=o[u];return(hx(f)===`files`?Z(f.id,gx(f),!0):Promise.resolve()).then(()=>{for(let e of o)e!==f&&hx(e)===`files`&&Z(e.id,gx(e),!0)}),!0},[Z]),Jo=(0,J.useCallback)(e=>{let t=vi.current;if(vi.current=[],t.length===0)return;let n=t.filter(e=>!ax.has(e));for(let e of t)n.includes(e)||ox(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){ra(r[0].id,n[0]),ox(n[0]);for(let e of n.slice(1))aa(e,!0,!1),ox(e);return}let i=n.map(e=>{let t=aa(e,!0,!1);return ox(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[aa,ra]),Yo=(0,J.useCallback)(()=>{z().then(e=>{Dt(e),xt(e.recentLimit);let t=Vi(e.shortcuts);It(t),Wi(Hi(t,`openInNewTab`)),Rt(e=>e+1),_i.current||(_i.current=!0,Jo(qo(e)))},()=>{xt(10),_i.current=!0,Jo(!1)})},[Jo,qo]),Xo=(0,J.useCallback)(()=>{he().then(vt,()=>vt([]))},[]),Zo=(0,J.useCallback)(()=>{Ze().then(de,()=>de([]))},[]),Qo=n.filter(e=>!e.hidden),$o=Qo.map(mx),es=Math.max(Qo.findIndex(e=>e.id===o),0),ts=Qo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ns=v.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Qo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),rs=JSON.stringify([$o,es,ts,ns,b]);(0,J.useEffect)(()=>{if(!V)return;let e=(V.pinnedTabs?.length??0)>0||(V.tabGroups?.length??0)>0||(V.savedTabGroups?.length??0)>0;if(!V.restoreTabs&&!e&&ts.length===0&&ns.length===0&&b.length===0)return;let t=setTimeout(()=>void We($o,es,ts,ns,b),700);return()=>clearTimeout(t)},[rs,V?.restoreTabs]),(0,J.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&hx(n)===`files`&&Z(n.id,gx(n),!0),Ko(),Yo(),Zo(),ue().then(ge,()=>ge(null))},[Z,Ko,Yo,Zo]),(0,J.useEffect)(()=>{if(ae().then(xe,()=>xe(null)),j.available)return gi(`update.checked`,()=>{ae().then(xe,()=>xe(null))})},[]),(0,J.useEffect)(()=>{if(!j.available)return;let e=gi(`share.pair.request`,e=>{e.requestId&&e.code&&re({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=gi(`share.pair.code`,e=>{e.code&&Le(t(`pairing_code_code`,{code:e.code}))}),r=gi(`share.pair.result`,e=>{e.ok===!1&&Le(e.error??t(`pairing_failed`))});return()=>{e(),n(),r()}},[t]),(0,J.useEffect)(()=>{let e=setInterval(Zo,3e4);return()=>clearInterval(e)},[Zo]),(0,J.useEffect)(()=>{q===`home`&&(Xo(),Zo())},[q,K.id,Xo,Zo]),(0,J.useEffect)(()=>{if(j.available)return gi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;me(t).then(e=>{Object.keys(e).length!==0&&(Tx(Ci.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,J.useEffect)(()=>{if(!j.available)return;let e=j.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>j.send({type:`app.ready`}),200)});return j.send({type:`app.ready`}),e},[]),(0,J.useEffect)(()=>{if(j.available)return gi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Y.current,r=e.startup===!0;r&&ax.has(t)?ox(t):r&&!_i.current?vi.current.includes(t)||vi.current.push(t):(r&&n.length===1&&n[0].fresh?ra(n[0].id,t):kf(t)?ra(_x(Y.current),t):aa(t,!0,!1),r&&ox(t))})},[ra,aa]),(0,J.useEffect)(()=>{if(j.available)return gi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Ye(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(wx(xi.current,t,e),a(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(wx(Si.current,t,n),a(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,J.useEffect)(()=>{let e=e=>{if(Xi(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),co();return}if(e.key===`BrowserForward`){e.preventDefault(),lo();return}if(e.key===`Escape`&&Re.open){e.preventDefault(),oi();return}let t=Ki(e);if(Q(H,`closeTab`,t)&&(e.preventDefault(),fa(_x(Y.current))),Q(H,`newTab`,t)&&(e.preventDefault(),aa()),Q(H,`reopenTab`,t)&&(e.preventDefault(),pa()),Q(H,`goBack`,t)&&(e.preventDefault(),co()),Q(H,`goForward`,t)&&(e.preventDefault(),lo()),Q(H,`goUp`,t)&&(e.preventDefault(),uo()),Q(H,`find`,t)&&(e.preventDefault(),q===`files`?si():ci()),Q(H,`location`,t)&&(e.preventDefault(),U(e=>e+1)),Q(H,`home`,t)){e.preventDefault();let t=oe.find(e=>e.kind===`home`)?.path;t&&za(t)}Q(H,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Lo({mode:`grid`})),Q(H,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Lo({mode:`list`})),Q(H,`nextTab`,t)&&(e.preventDefault(),Ba(1)),Q(H,`previousTab`,t)&&(e.preventDefault(),Ba(-1)),Q(H,`hidden`,t)&&(e.preventDefault(),L().then(()=>{Wt(e=>e+1),po()})),Q(H,`undo`,t)&&(e.preventDefault(),Po(!0)),Q(H,`redo`,t)&&(e.preventDefault(),Po(!1)),Q(H,`statusCenter`,t)&&(e.preventDefault(),Mn(null),An(e=>!e)),Q(H,`historyPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`history`?null:`history`)),Q(H,`sharePanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`share`?null:`share`)),Q(H,`closedTabsPanel`,t)&&(e.preventDefault(),An(!1),Mn(e=>e===`closedTabs`?null:`closedTabs`)),Q(H,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(An(!1),Mn(e=>e===`view`?null:`view`))),Q(H,`fileTray`,t)&&(e.preventDefault(),Ao()),Q(H,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Kt(e=>!e)),Q(H,`overview`,t)&&(e.preventDefault(),Mn(null),An(!1),la(`home`)),Q(H,`recycleBin`,t)&&(e.preventDefault(),Mn(null),An(!1),la(`recycle`)),Q(H,`gallery`,t)&&(e.preventDefault(),Mn(null),An(!1),la(`gallery`)),Q(H,`settings`,t)&&(e.preventDefault(),Mn(null),An(!1),la(`settings`)),Q(H,`sidebar`,t)&&(e.preventDefault(),ua()),Q(H,`splitView`,t)?(e.preventDefault(),Va()):Object.keys(H).some(e=>e!==`openInNewTab`&&Q(H,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),pi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[H,q,Re.open,fa,pa,aa,co,lo,uo,si,ci,oi,pi,Lo,Ba,za,oe,po,Po,Va,la,ua,Ao]),(0,J.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),co()):(e.button===4||e.button===9)&&(e.preventDefault(),lo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[co,lo]),(0,J.useEffect)(()=>{if(j.available)return gi(`app.navigation`,e=>{switch(e?.direction){case`back`:co();break;case`forward`:lo()}})},[co,lo]);let is=(0,J.useMemo)(()=>{let e=new Set;for(let t of n){if(hx(t)!==`files`)continue;let n=gx(t);if(n&&!s(n)){if(k(n)){let t=r(D(n));t&&e.add(t)}else e.add(n)}}return[...e]},[n]),as=is.join(`\0`);(0,J.useEffect)(()=>{if(!j.available)return;let e=()=>j.send({type:`fs.watch`,payload:{paths:is,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[as,o]);let os=hx(Ir)===`files`?gx(Ir):``;(0,J.useEffect)(()=>{j.available&&j.send({type:`fs.focus`,payload:{path:os||null}})},[os]);let ss=(0,J.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||hx(n)!==`files`||n.loading)return;let r=gx(n);r&&Z(n.id,r,!0)},[Z]),cs=(0,J.useRef)(new Map),ls=(0,J.useRef)(o);(0,J.useEffect)(()=>{if(ls.current===o)return;ls.current=o;let e=Date.now();e-(cs.current.get(o)??0)<1e3||(cs.current.set(o,e),ss())},[o,ss]),(0,J.useEffect)(()=>{if(!j.available)return;let e=()=>{document.visibilityState===`visible`&&ss()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[ss]),(0,J.useEffect)(()=>{if(!j.available)return;let e=e=>{let{tabs:t,activeId:n}=Y.current;for(let r of t){if(hx(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=gx(r);t&&s(t)&&Z(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Z]);let us=(0,J.useCallback)((t,n)=>{let r=!0;for(let i of Y.current.tabs){let a=i.listing;if(hx(i)!==`files`||!a||!e(a.path,t))continue;if(!n.every(t=>a.entries.some(n=>e(n.fullPath,t.path)))){r=!1;continue}let o=yx(i,Lr);X(i.id,t=>{let r=t.listing;if(!r)return{};let a=[...r.entries],s=!1;for(let t of n){let n=a.findIndex(n=>e(n.fullPath,t.path));if(n<0)continue;let c=a[n],l=t.isDirectory?c.size:t.size;if(l===c.size&&c.modified===t.modified&&c.created===t.created&&c.isHidden===t.isHidden&&c.isSystem===t.isSystem)continue;let u={...c,size:l,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem};a.splice(n,1),o.sort===`name`?a.splice(n,0,u):(a.splice(li(a,u,o),0,u),(r.total??0)>a.length&&Ii.current.add(i.id)),s=!0}return s?{listing:{...r,entries:a,signature:r.signature+1}}:{}})}return r},[X,Lr]);(0,J.useEffect)(()=>{if(j.available)return gi(`fs.changed`,t=>{if(typeof t?.path!=`string`)return;let n=t.path;if(t.entries&&t.entries.length>0&&us(n,t.entries))return;let r=Y.current.tabs.filter(t=>hx(t)===`files`&&e(gx(t),n)),i=Y.current.tabs.filter(t=>{let r=gx(t);return hx(t)===`files`&&r.length>0&&k(r)&&e(D(r),n)});if(r.length!==0||i.length!==0){Oe(n);for(let t of i){let r=Y.current.tabs.find(e=>e.id===t.id),i=r?gx(r):``;r&&hx(r)===`files`&&!r.loading&&k(i)&&e(D(i),n)&&Z(t.id,i,!0)}r.length!==0&&B(n,!0,zr,0,void 0,void 0,!0).then(t=>{let n=e=>Ti({...t,folderSizes:{...e?.folderSizes??{},...t.folderSizes},counts:{...e?.counts??{},...t.counts}}),i=(r,a)=>{window.setTimeout(()=>{let o=Y.current.tabs.find(e=>e.id===r);o&&hx(o)===`files`&&e(gx(o),t.path)&&(o.loading?a>1&&i(r,a-1):X(r,()=>({listing:n(o.listing??void 0)})))},300)};for(let a of r){let r=Y.current.tabs.find(e=>e.id===a.id);r&&hx(r)===`files`&&e(gx(r),t.path)&&(r.loading?i(a.id,10):X(a.id,()=>({listing:n(r.listing??void 0)})))}},()=>void 0)}})},[zr,Z,X,us,Ti]);let ds=K.index>0,fs=K.index<K.history.length-1,ps=(t,n)=>{let r=yx(t,Lr),i=t.listing?.path??t.history[t.index]??``,a=k(i),o=a&&ee(i);return(0,$.jsx)(Nl,{platform:pe?.platform,busyPaths:En,confirmDelete:V?.confirmDelete??et().confirmDelete,cutPaths:sr,previewVideoAudio:V?.previewVideoAudio??et().previewVideoAudio,previewVideoAutoplay:V?.previewVideoAutoplay??et().previewVideoAutoplay,showDetails:!1,onPreviewInfo:n?Xt:tn,onActivate:()=>on(n?`primary`:`secondary`),enableShortcuts:!Mr||(n?an===`primary`:an===`secondary`),error:t.error,find:t.id===Ir.id?{...Re,currentPath:ei<0?null:$r[ei]}:void 0,selectMatchesToken:t.id===Ir.id?$e:0,imageStripHeight:Yr,listing:t.listing,loading:t.loading,onImageStripHeight:Vo,readOnly:a&&!o||s(t.listing?.path??``),onOpen:(e,n)=>{n?aa(e):Z(t.id,e)},onOpenFile:(e,n)=>{s(e)?fl(e).catch(e=>void Le(C(e))):d(e)?V?.archiveHandler??et().archiveHandler?n?aa(e):Z(t.id,e):Ce(e):k(e)?(async()=>{let t=await Ne(e,gt.current,Sx(e));if(!t.path&&ze(t.error)){let n=D(e),r=Ue(n);r&&Pe(n);let i=await Je(n,!!r);i&&(Ie(n,i),t=await Ne(e,gt.current,i))}t.path?Ce(t.path):t.error&&Le(t.error)})():Ce(e)},onRefresh:()=>{let e=t.listing?.path;e&&oa(e)},onLoadMore:()=>void zi(t.id),onLoadRest:()=>void Ui(t.id),onEnsureComplete:()=>void qi(t.id),onRename:sa,onSelectionCountChange:n?ro:io,onSetTags:(e,n,r)=>Uo(t.id,e,n,r),selectionMenuRequest:n?bn.primary:bn.secondary,onSort:e=>Wo(t.id,e),onPaste:Oo,onClipboardChanged:()=>void So(),onTransfer:jo,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),openOnSingleClick:V?.openOnSingleClick??et().openOnSingleClick,pendingRename:Sn&&n===(an===`primary`)&&e(Sn.directory,t.listing?.path??``)?Sn.path:null,pendingRenameToken:Sn?.token??0,refreshToken:Bt,shortcuts:H,showCheckboxes:V?.showCheckboxes??et().showCheckboxes,showImages:qr,view:r})},ms=Re.open&&(0,$.jsx)(Kh,{current:ei,focusToken:qe,matchCase:Re.matchCase,mode:Re.mode,onClose:oi,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>mi(1),onPrevious:()=>mi(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),query:Re.query,regex:Re.regex,total:$r.length,onSelectMatches:$r.length>0?()=>tt(e=>e+1):void 0}),hs=q===`files`&&k(Tr),gs=hs&&ee(Tr),_s=hs&&K.listing?.archiveEncrypted===!0,vs=async(e,t,n=!1)=>{let r=D(e),i=await je(r,t,gt.current,Sx(r),n);if(!i.ok&&ze(i.error)){let e=Ue(r);e&&Pe(r);let a=await Je(r,!!e);a&&(Ie(r,a),i=await je(r,t,gt.current,a,n))}return i.cancelled||i.ok?null:i.error??``},ys=async(t,n)=>{let i=r(t);if(!i)return null;let a=n===`named`;if(n===`auto`){let n=e(t,Tr)?K.listing?.entries??[]:(await B(t,!1,!1,gt.current,Sx(t))).entries;a=!(n.length===1&&n[0].isDirectory)}let o=i.includes(`\\`)?`\\`:`/`;return a?`${i.replace(/[\\/]+$/,``)}${o}${xx(t)}`:i},bs=async(n,i)=>{let a=i.endsWith(`-delete`),o=a?i.slice(0,-7):i,s=n.map(D),c=[];if(o===`choose`){let e=r(s[0]),t=e?await ga(e):null;if(!t)return;for(let e of s)c.push({archive:e,target:t})}else for(let e of s){let t=await ys(e,o);t&&c.push({archive:e,target:t})}let l=[];for(let{archive:e,target:t}of c){let n=await vs(e,t,a);n!==null&&l.push(n.length>0&&c.length>1?`${_(e)}: ${n}`:n)}Ke();for(let e of new Set([...c.map(e=>e.target),Tr]))oa(e);if(l.length>0){Le(`${t(`could_not_extract_the_archive`)}\n${l.join(`
`)}`);return}let u=a&&k(Tr)?c.find(t=>e(D(Tr),t.archive)):void 0;if(u){let e=r(u.archive)??Tr;X(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Z(K.id,e,!0)}},xs=async(e,t)=>{await bs([e],t)},Cs=async(e,n,r)=>{let i=await At(e,n,r);i.ok?r&&!i.pinned&&Le(i.error??t(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Le(i.error??t(`could_not_add_the_shortcut`))},ws=async e=>{await He(e)?(x(e),Z(K.id,e)):Le(t(`this_file_could_not_be_opened_as_an_archive`))},Ts=async e=>{hs&&await xs(Tr,e)},Es=async()=>{hs&&await xs(Tr,`choose`)},Ds=e=>{let t=Number(e);mt(t),gt.current=t,hs&&Z(K.id,Tr,!0)},Os=q===`home`&&!!V?.overviewBanner,ks=(0,$.jsxs)(Nx,{children:[(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goBack),disabled:!ds,onClick:e=>{K.index>0&&Gi(e)?aa(K.history[K.index-1]):co()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:t(`back`),type:`button`,children:(0,$.jsx)(G,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goForward),disabled:!fs,onClick:e=>{K.index<K.history.length-1&&Gi(e)?aa(K.history[K.index+1]):lo()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goUp),disabled:q!==`files`||!Er,onClick:e=>{Er&&(Gi(e)?aa(Er):za(Er))},title:t(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)($h,{focusToken:zt,icon:Xr,label:q===`files`?void 0:t(wf[q]),onContextMenu:q===`files`?(e,t,n)=>hn({x:t,y:n,path:e}):void 0,onNavigate:za,path:q===`files`?Tr:wr}),q===`files`&&(!hs||gs)&&(0,$.jsx)(Fx,{onClick:e=>to(e,Tr,()=>void Z(K.id,Tr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Wr,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.find),onClick:()=>q===`files`?si():ci(),title:t(`search`),type:`button`,children:(0,$.jsx)(Jr,{})}),q===`files`&&vn.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Kb,{}),(0,$.jsx)(Fx,{onClick:e=>oo(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,$.jsx)(jr,{})})]}),(0,$.jsx)(`span`,{ref:Fn,style:{display:`contents`}}),hs&&(0,$.jsxs)(Ix,{children:[(0,$.jsx)(Kb,{}),_s&&(0,$.jsxs)(Lx,{title:t(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dr,{size:12}),t(`encrypted`)]}),(0,$.jsx)(Fx,{onClick:()=>void Es(),onContextMenu:e=>{e.preventDefault(),un({x:e.clientX,y:e.clientY})},title:t(`extract_archive`),type:`button`,children:(0,$.jsx)(Or,{})}),(0,$.jsx)(Ka,{icon:(0,$.jsx)(or,{size:15}),onChange:Ds,options:px.map(e=>({...e,label:t(e.label)})),tooltip:`${t(`archive_encoding`)}: ${t(px.find(e=>e.value===String(pt))?.label??`auto`)}`,value:String(pt)})]})]}),As=nt.open?{...nt,index:ct}:null,js=e=>{let n=kf(e);return n?t(wf[n]):i(e,Ur)??ta(Kr,e,Mf(e)||t(`files`))},Ms=(0,J.useMemo)(()=>({columns:qn,gridSize:$n,iconSize:nr,mode:Zn,sort:`name`,sortDescending:!1}),[qn,$n,nr,Zn]),Ns=(0,J.useMemo)(()=>({...Rr,columns:[],mode:`grid`}),[Rr]),Ps=(0,J.useMemo)(()=>q===`recycle`?{columnList:cb,columns:qn,global:!1,onChange:ar,onColumns:ir,onShowImages:W,resetSizes:{iconSize:18},resetWidths:!1,showImages:Yn,view:Ms}:q===`gallery`?{columnsPanel:!1,listIconSize:!1,modeSwitch:!1,onChange:Ho,view:Ns}:{onChange:Lo,onColumns:Ro,onShowImages:Bo,showImages:qr,view:Rr},[q,qn,Yn,Ms,ir,W,ar,Ns,Ho,Rr,Lo,Ro,qr,Bo]);return(0,$.jsx)(Qi,{value:Kr,children:(0,$.jsxs)(Dx,{$rounded:Te,children:[(0,$.jsx)(cp,{settings:V,theme:jt}),(0,$.jsx)(wy,{activeId:K.id,closedTabs:Bn,groups:v.map(e=>({...e,count:Qo.filter(t=>t.group===e.id).length})),selectedTabs:u,onClose:fa,onGroupContextMenu:(e,t,n)=>O({x:t,y:n,group:e}),onNewTab:()=>aa(),onReorder:Go,onReorderGroup:ja,onReorderGroupToEnd:Na,onReorderToEnd:Ma,savedGroups:b.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Oa,onOpenHistory:e=>la(`history`,e),onRestoreClosed:ma,onTabContextMenu:La,onTabSelect:_a,onToggleGroup:Ca,onTransferToTab:jo,onSelect:c,viewMenu:Ps,tasks:wn,onClearTasks:Mo,onCancelTask:No,activityOpen:kn,onActivityOpenChange:An,panel:jn,onPanelChange:Mn,trayCount:fr.length+Hn.length,trayVisible:lr,onToggleTray:Ao,split:Mr,canSplit:q===`files`,onToggleSplit:Va,details:Gt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Kt(e=>!e),currentFolder:q===`files`&&!s(Tr)?Tr:``,shortcuts:H,tabs:n.filter(e=>!e.hidden).map(e=>{let r=hx(e),a=gx(e),o=e.splitWith?n.find(t=>t.id===e.splitWith):void 0,s=o?gx(o):``;return{id:e.id,kind:r,path:o?`${a}  |  ${s}`:a,place:r===`files`?ea(Kr,a):void 0,archive:r===`files`&&k(a),split:!!o,pinned:e.pinned,groupId:e.group,title:r===`files`?i(a,Ur)??ta(Kr,a,_(a)||t(`files`)):t(wf[r]),partner:o?{title:i(s,Ur)??ta(Kr,s,_(s)||t(`files`)),place:ea(Kr,s)}:void 0}})}),(0,$.jsxs)(Ox,{children:[(0,$.jsx)(mg,{activeKind:q,asideRef:Nn,currentPath:q===`files`?wr:``,drives:le,historyVersion:Nt,onNavigate:za,onOpenView:la,homePath:oe.find(e=>e.kind===`home`)?.path??``,places:oe,recent:_t,recentLimit:yt,version:Lt}),(0,$.jsxs)(jx,{ref:ti,children:[(0,$.jsxs)(Ux,{children:[(0,$.jsxs)(Wx,{children:[q!==`files`&&(Os?(0,$.jsx)(Px,{children:ks}):ks),(0,$.jsx)(Mx,{children:(0,$.jsxs)(J.Suspense,{fallback:null,children:[q!==`files`&&nt.open&&(0,$.jsx)(Kh,{current:ct,focusToken:at,matchCase:nt.matchCase,mode:nt.mode,onClose:di,onMatchCase:()=>it(e=>({...e,matchCase:!e.matchCase})),onMode:()=>it(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>fi(1),onPrevious:()=>fi(-1),onQuery:e=>it(t=>({...t,query:e})),onRegex:()=>it(e=>({...e,regex:!e.regex})),placeholder:t(`search`),query:nt.query,regex:nt.regex,total:dt,onSelectMatches:q===`gallery`||q===`recycle`?()=>tt(e=>e+1):void 0}),q===`files`?Mr&&Ar?(0,$.jsxs)(zx,{ref:$a,children:[(0,$.jsxs)(Bx,{style:{flex:N},children:[(0,$.jsxs)(Rx,{$active:an===`primary`,onPointerDown:()=>on(`primary`),children:[(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goBack),disabled:!ds,onClick:e=>{let t=K.index-1;t<0||(Gi(e)?aa(K.history[t]):ia(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:t(`back`),type:`button`,children:(0,$.jsx)(G,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goForward),disabled:!fs,onClick:e=>{let t=K.index+1;t>=K.history.length||(Gi(e)?aa(K.history[t]):ia(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goUp),disabled:!Er,onClick:e=>{Er&&(Gi(e)?aa(Er):Z(K.id,Er))},title:t(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)($h,{focusToken:an===`primary`?zt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void Z(K.id,e),path:Tr}),(0,$.jsx)(Fx,{onClick:e=>to(e,Tr,()=>void Z(K.id,Tr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Wr,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.find),onClick:si,title:t(`search`),type:`button`,children:(0,$.jsx)(Jr,{})}),vn.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Kb,{}),(0,$.jsx)(Fx,{onClick:e=>oo(`primary`,e),title:t(`selection_menu`),type:`button`,children:(0,$.jsx)(jr,{})})]})]}),ps(K,!0),an===`primary`&&ms]}),(0,$.jsx)(Vx,{onDoubleClick:()=>ie(.5),onPointerDown:eo,title:t(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Bx,{$enter:!0,style:{flex:1-N},children:[(0,$.jsxs)(Rx,{$active:an===`secondary`,onPointerDown:()=>on(`secondary`),children:[(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goBack),disabled:Ar.index<=0,onClick:e=>{let t=Ar.index-1;t<0||(Gi(e)?aa(Ar.history[t]):ia(Ar.id,Ar.history[t],t))},onContextMenu:e=>{Ar.index<=0||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Ar,direction:`back`}))},title:t(`back`),type:`button`,children:(0,$.jsx)(G,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goForward),disabled:Ar.index>=Ar.history.length-1,onClick:e=>{let t=Ar.index+1;t>=Ar.history.length||(Gi(e)?aa(Ar.history[t]):ia(Ar.id,Ar.history[t],t))},onContextMenu:e=>{Ar.index>=Ar.history.length-1||(e.preventDefault(),pn({x:e.clientX,y:e.clientY,tab:Ar,direction:`forward`}))},title:t(`forward`),type:`button`,children:(0,$.jsx)(br,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.goUp),disabled:!Fr,onClick:e=>{Fr&&(Gi(e)?aa(Fr):Z(Ar.id,Fr))},title:t(`up_one_level`),type:`button`,children:(0,$.jsx)(cr,{})}),(0,$.jsx)($h,{focusToken:an===`secondary`?zt:void 0,onContextMenu:(e,t,n)=>hn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?aa(e):void Z(Ar.id,e),path:Nr}),(0,$.jsx)(Fx,{onClick:e=>to(e,Nr,()=>void Z(Ar.id,Nr,!0)),title:t(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Wr,{})}),(0,$.jsx)(Fx,{"data-shortcut":Ji(H.find),onClick:si,title:t(`search`),type:`button`,children:(0,$.jsx)(Jr,{})}),vn.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Kb,{}),(0,$.jsx)(Fx,{onClick:e=>oo(`secondary`,e),title:t(`selection_menu`),type:`button`,children:(0,$.jsx)(jr,{})})]})]}),ps(Ar,!1),an===`secondary`&&ms]})]}):(0,$.jsxs)($.Fragment,{children:[ks,(0,$.jsxs)(Hx,{children:[ps(K,!0),ms]})]}):q===`home`?(0,$.jsx)($b,{platform:pe?.platform,drives:le,find:As,historyVersion:Nt,onSearchMatches:ft,homePath:oe.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Zo,onHistoryChanged:()=>Pt(e=>e+1),onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),settingsVersion:Lt,theme:jt,onOpen:za,onLayoutChanged:Yo,onPlacesChanged:se,onRecentCleared:Xo,places:oe,recent:_t,recentLimit:yt,visibilityVersion:Bt}):q===`settings`?(0,$.jsx)(ex,{appInfo:pe,find:As,focusSection:R,onSearchMatches:ft,onSettingsChanged:Yo}):q===`gallery`?(0,$.jsx)(tx,{platform:pe?.platform,toolbarSlot:Pn,onStatusChange:Ln,confirmDelete:V?.confirmDelete??et().confirmDelete,find:As,onSearchMatches:ft,openOnSingleClick:V?.openOnSingleClick??et().openOnSingleClick,onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),shortcuts:H,showCheckboxes:V?.showCheckboxes??et().showCheckboxes,selectMatchesToken:$e,onPreviewChange:Wa,view:Rr}):q===`history`?(0,$.jsx)(rx,{onOpen:(e,t)=>t?aa(e):za(e),onStatusChange:Ln,toolbarSlot:Pn}):(0,$.jsx)(nx,{find:As,toolbarSlot:Pn,columns:qn,gridSize:$n,iconSize:nr,imageStripHeight:Yr,mode:Zn,onImageStripHeight:Vo,onStatusChange:Ln,onOpenLocation:za,onShowDetails:()=>Kt(!0),platform:pe?.platform,selectMatchesToken:$e,showPreview:Yn,onPreviewChange:Ga})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(zo,{emptyNote:t(`nothing_selected`),info:Ya,onWidth:Ha,open:Gt,selectionNote:Xa,videoAudio:V?.previewVideoAudio??et().previewVideoAudio,videoAutoplay:V?.previewVideoAutoplay??et().previewVideoAutoplay,width:qt})]}),(0,$.jsxs)(Yx,{children:[(0,$.jsx)(`span`,{children:Za}),pe?(0,$.jsxs)(Gx,{children:[(0,$.jsx)(Jd,{}),Qa&&(0,$.jsx)(sd,{git:Qa}),(0,$.jsxs)(`span`,{children:[`v`,pe.version,` · `,pe.platform]}),pe.debug&&(0,$.jsx)(Jx,{children:`debug`}),_e?.available&&(0,$.jsxs)(Kx,{onClick:e=>{we(`updates`),la(`settings`,Gi(e))},title:t(`version_version_is_available`,{version:_e.latest}),type:`button`,children:[(0,$.jsx)(qx,{}),t(`update_available`)]})]}):(0,$.jsxs)(Gx,{children:[Qa&&(0,$.jsx)(sd,{git:Qa}),(0,$.jsx)(`span`,{children:t(`browser_preview`)})]})]})]})]}),(0,$.jsx)(Ic,{clipboardItems:Hn,clipboardMove:Wn,currentDirectory:q===`files`?wr:``,items:fr,onAdd:e=>void ho(e),onClear:yo,onClose:()=>ur(!1),onCopyToClipboard:e=>void Co(e),onPosition:ko,onRemove:go,onTransfer:jo,position:vr,visible:lr}),sn&&(0,$.jsx)(Pa,{creationOnly:!0,directory:sn.directory,menu:{x:sn.x,y:sn.y,paths:[],background:!0},onClose:()=>cn(null),onCreateFile:e=>void so(e),onCreateFolder:e=>void so(null,e),shortcuts:H}),mn&&(0,$.jsx)(Pa,{allowCompression:!0,directory:r(mn.path)??mn.path,menu:{x:mn.x,y:mn.y,paths:[mn.path]},onAddToTray:e=>void ho(e),onAddFavorite:e=>void _o(e),onRemoveFavorite:e=>void vo(e),favoritePaths:Mt,onExtractArchive:(e,t)=>void bs(e,t),onOpenAsArchive:e=>void ws(e),onAddToStartMenu:(e,t,n)=>void Cs(e,t,n),onArchiveCreated:e=>{e&&oa(r(mn.path)??mn.path)},onClose:()=>hn(null),onCompressTo:(e,t)=>_n({paths:e,name:t}),onCopy:(e,t)=>void Ot(e,t),onDelete:e=>void Et(e,!1).then(()=>oa(r(mn.path)??mn.path)),onOpen:(e,t)=>t?aa(e):void Z(K.id,e),onOpenFile:e=>void Ce(e),onPaste:e=>void Ft(e).then(t=>{t.ok&&oa(e)}),onRefresh:()=>oa(mn.path),shortcuts:H,target:{path:mn.path,isDirectory:!0}}),gn&&(0,$.jsx)(ao,{initialDirectory:r(mn?.path??Tr)??Tr,initialName:gn.name,onCancel:()=>_n(null),onCompress:async e=>{let t=await Tt(gn.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Le(t.error),t.ok)}}),dn&&(0,$.jsx)(fn,{items:[{label:js(dn.tab.history[dn.tab.index]??``),icon:(0,$.jsx)(jf,{location:dn.tab.history[dn.tab.index]??``}),tooltip:dn.tab.history[dn.tab.index]??``,disabled:!0,onSelect:()=>void 0},...dn.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>dn.direction===`back`?e<dn.tab.index:e>dn.tab.index).sort((e,t)=>dn.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:js(e),icon:(0,$.jsx)(jf,{location:e}),tooltip:e,onSelect:()=>{let n=dn.tab;pn(null),ia(n.id,e,t)}}))],onClose:()=>pn(null),x:dn.x,y:dn.y}),T&&`tab`in T&&(0,$.jsx)(fn,{items:Ia(T.tab),onClose:()=>O(null),x:T.x,y:T.y}),T&&`group`in T&&(0,$.jsx)(fn,{items:Ra(T.group),onClose:()=>O(null),x:T.x,y:T.y}),A&&(0,$.jsx)(Dp,{colors:A.kind===`new-group`?cx.map((e,n)=>({value:e,label:t(lx[n])})):void 0,confirmLabel:t(`ok`),initial:A.kind===`rename-group`?A.value:t(`group`),initialColor:A.kind===`new-group`?cx[v.length%cx.length]:void 0,onCancel:()=>te(null),onConfirm:Fa,title:A.kind===`rename-group`?t(`rename_group`):t(`new_group`)}),(0,$.jsx)(Wb,{}),ln&&(0,$.jsx)(fn,{items:[{label:t(`extract_here`),onSelect:()=>void Ts(`here`)},{label:t(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ts(`named`)},{label:t(`auto_extract_to_the_current_folder`),onSelect:()=>void Ts(`auto`)},{label:t(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ts(`here-delete`)},{label:t(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ts(`named-delete`)},{label:t(`auto_extract_and_delete_archive`),onSelect:()=>void Ts(`auto-delete`)}],onClose:()=>un(null),x:ln.x,y:ln.y}),mr&&(0,$.jsx)(pp,{action:mr.prompt.action,delaySeconds:mr.prompt.delaySeconds,hits:mr.prompt.hits,onCancel:()=>{mr.resolve(!1),gr(null)},onConfirm:()=>{mr.resolve(!0),gr(null)},permanent:mr.prompt.permanent},mr.id),(0,$.jsx)(Fp,{}),(0,$.jsx)(Bh,{}),(0,$.jsx)(zh,{}),Ae&&(0,$.jsx)(Hp,{request:Ae}),Me&&(0,$.jsx)(uh,{conflicts:Me.conflicts,move:Me.move,defaultAction:V?.conflictDefaultAction??et().conflictDefaultAction,remember:V?.conflictRememberChoice??et().conflictRememberChoice,onResolve:e=>{Me.resolve(e),Fe(null)}}),ne&&(0,$.jsx)(wb,{code:ne.code,deviceName:ne.deviceName,onAccept:()=>{cl(ne.requestId,!0),re(null)},onReject:()=>{cl(ne.requestId,!1),re(null)}}),(0,$.jsx)($y,{}),(0,$.jsx)(P,{})]})})}var Dx=A.div`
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
`,Ox=A.div`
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
`,kx=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ax=A.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,jx=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Mx=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${mr}
`,Nx=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${ur}
`,Px=A.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Fx=Gb,Ix=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Lx=A.span`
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
`,Rx=A.div`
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
    ${({$active:e})=>!e&&se`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,zx=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Bx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Ar:``}
`,Vx=A.div`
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
`,Hx=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ux=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Wx=A.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Gx=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Kx=A.button`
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
`,qx=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Jx=A.span`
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
`,Yx=A.footer`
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
`;async function Xx(){return j.available?await j.request(`picker.request`,void 0,5e3):null}var Zx=`yafm-scroll-active`,Qx=700,$x=10,eS=22,tS=new Set([`auto`,`scroll`,`overlay`]);function nS(e){return Number.parseFloat(e)||0}function rS(e){let t=getComputedStyle(e),n=nS(t.borderTopWidth),r=nS(t.borderRightWidth),i=nS(t.borderBottomWidth),a=nS(t.borderLeftWidth),o=e.offsetWidth-e.clientWidth-a-r,s=e.offsetHeight-e.clientHeight-n-i,c=tS.has(t.overflowY)&&o>1&&e.scrollHeight>e.clientHeight+1,l=tS.has(t.overflowX)&&s>1&&e.scrollWidth>e.clientWidth+1;return{rect:e.getBoundingClientRect(),vertical:c?o:0,horizontal:l?s:0,borderTop:n,borderRight:r,borderBottom:i,borderLeft:a}}function iS(e,t,n){let r=n===`y`,i=r?t.rect.height-t.borderTop-t.borderBottom-t.horizontal:t.rect.width-t.borderLeft-t.borderRight-t.vertical,a=r?e.clientHeight:e.clientWidth,o=r?e.scrollHeight:e.scrollWidth,s=r?e.scrollTop:e.scrollLeft,c=Math.min(i,Math.max(eS,i*a/o)),l=Math.max(0,i-c),u=Math.max(0,o-a),d=u===0?0:Math.min(1,Math.max(0,s/u));return{start:(r?t.rect.top+t.borderTop:t.rect.left+t.borderLeft)+d*l,length:c,travel:l,range:u}}function aS(e,t){e.style.left=`${t.left}px`,e.style.top=`${t.top}px`,e.style.width=`${t.width}px`,e.style.height=`${t.height}px`}function oS(e,t){t!==(e.dataset.shown===`true`)&&(t?e.dataset.shown=`true`:delete e.dataset.shown)}function sS(e){let t=document.createElement(`div`);return t.className=`yafm-scrollbar-thumb`,t.dataset.axis=e,t.setAttribute(`aria-hidden`,`true`),(document.body??document.documentElement).append(t),t}function cS(){if(window.yafmScrollbarsInstalled)return;window.yafmScrollbarsInstalled=!0;let e={y:sS(`y`),x:sS(`x`)},t=null,n=null,r=null,i=0,a=0,o=0,s=!1,c=()=>{if(t===null)return;let n=t,r=rS(n);if(r.vertical===0)oS(e.y,!1);else{let t=iS(n,r,`y`);aS(e.y,{left:r.rect.right-r.borderRight-r.vertical,top:t.start,width:r.vertical,height:t.length}),oS(e.y,!0)}if(r.horizontal===0)oS(e.x,!1);else{let t=iS(n,r,`x`);aS(e.x,{left:t.start,top:r.rect.bottom-r.borderBottom-r.horizontal,width:t.length,height:r.horizontal}),oS(e.x,!0)}},l=()=>{a=0,t!==null&&(c(),a=window.requestAnimationFrame(l))},u=()=>{a===0&&(a=window.requestAnimationFrame(l))},d=()=>{window.cancelAnimationFrame(a),a=0},f=e=>{t!==e&&(t!==null&&t.classList.remove(Zx),e.classList.add(Zx),t=e),c(),u()},p=r=>{n===r&&(n=null),t===r&&(window.clearTimeout(o),o=0,r.classList.remove(Zx),t=null,d(),oS(e.y,!1),oS(e.x,!1))},m=e=>{if(n!==null&&n!==e)return;let t=rS(e);(t.vertical!==0||t.horizontal!==0)&&(f(e),window.clearTimeout(o),o=window.setTimeout(()=>{o=0,n!==e&&p(e)},Qx))},h=(e,t,n)=>{for(let r=e;r!==null;r=r.parentElement){if(!(r instanceof HTMLElement))continue;let e=rS(r),{rect:i}=e;if(!(t<i.left||t>i.right||n<i.top||n>i.bottom)&&(e.vertical>0&&t>=i.right-$x||e.horizontal>0&&n>=i.bottom-$x))return r}return null},g=()=>{i=0;let t=r;if(r=null,t===null||s)return;let a=document.elementFromPoint(t.x,t.y);if(a===null||a===e.y||a===e.x)return;let o=h(a,t.x,t.y);if(o===n)return;let c=n;n=o,o===null?c!==null&&p(c):f(o)},_=(n,r)=>{if(t===null||n.button!==0)return;let i=t,a=iS(i,rS(i),r);if(a.travel<=0)return;n.preventDefault();let o=r===`y`?e.y:e.x,c=r===`y`?n.clientY:n.clientX,l=r===`y`?i.scrollTop:i.scrollLeft,u=i.style.scrollBehavior;i.style.scrollBehavior=`auto`,o.dataset.dragging=`true`,o.setPointerCapture(n.pointerId),s=!0;let d=e=>{let t=(r===`y`?e.clientY:e.clientX)-c,n=l+t*a.range/a.travel;r===`y`?i.scrollTop=n:i.scrollLeft=n},f=()=>{s=!1,i.style.scrollBehavior=u,delete o.dataset.dragging,o.removeEventListener(`pointermove`,d),o.removeEventListener(`pointerup`,f),o.removeEventListener(`pointercancel`,f),o.removeEventListener(`lostpointercapture`,f)};o.addEventListener(`pointermove`,d),o.addEventListener(`pointerup`,f),o.addEventListener(`pointercancel`,f),o.addEventListener(`lostpointercapture`,f)},v=e=>{if(t===null)return;e.preventDefault();let n=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?t.clientHeight:1,r=t,i=r.style.scrollBehavior;r.style.scrollBehavior=`auto`,r.scrollTop+=e.deltaY*n,r.scrollLeft+=e.deltaX*n,r.style.scrollBehavior=i};e.y.addEventListener(`pointerdown`,e=>_(e,`y`)),e.x.addEventListener(`pointerdown`,e=>_(e,`x`)),e.y.addEventListener(`wheel`,v,{passive:!1}),e.x.addEventListener(`wheel`,v,{passive:!1}),document.addEventListener(`pointermove`,e=>{s||(r={x:e.clientX,y:e.clientY},i===0&&(i=window.requestAnimationFrame(g)))},{capture:!0,passive:!0}),document.addEventListener(`pointerout`,e=>{e.relatedTarget!==null||s||(r=null,n!==null&&p(n))},!0),document.addEventListener(`scroll`,e=>{e.target instanceof HTMLElement&&m(e.target)},!0),window.addEventListener(`blur`,()=>{s||(r=null,n!==null&&p(n))})}document.documentElement.dataset.theme=le()?`dark`:`light`;var lS=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,lS),cS(),window.addEventListener(`pagehide`,Tn);var uS=document.getElementById(`root`),dS=new URLSearchParams(window.location.search).get(`picker`),fS=dS===`folder`||dS===`file`||dS===`save`?(0,J.lazy)(()=>Qb(()=>import(`./PickerWindow-C8C1VxNd.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,8,6,7,10,11,0,5]))):null,pS=fS===null?Promise.resolve(null):Xx().catch(()=>null);if(uS){let e=e=>{It(),(0,oi.createRoot)(uS).render((0,$.jsx)(J.StrictMode,{children:(0,$.jsx)(ie,{children:fS===null?(0,$.jsx)(Ex,{}):(0,$.jsx)(J.Suspense,{fallback:null,children:(0,$.jsx)(fS,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:dS===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:dS===`save`})})})}))};Promise.all([R().catch(()=>null),pS]).then(([t,n])=>{t!==null&&(Ii(t.shortcuts),S(t.timeFormat,t.timeFormatPattern)),e(n)})}export{hs as $,nd as A,Si as At,_l as B,jf as C,Li as Ct,rd as D,zi as Dt,id as E,Ri as Et,gl as F,yi as Ft,vl as G,ol as H,pl as I,wi as It,Dc as J,xl as K,bl as L,Di as Lt,Nl as M,Ci as Mt,Tl as N,Ei as Nt,td as O,Bi as Ot,Sl as P,bi as Pt,Ds as Q,al as R,X as Rt,Bf as S,Ki as St,kf as T,Vi as Tt,yl as U,sl as V,hl as W,Js as X,mc as Y,zs as Z,Uf as _,ga as _t,sb as a,ps as at,qf as b,ea as bt,mg as c,Va as ct,zh as d,Ra as dt,Es as et,uh as f,Pa as ft,sp as g,_a as gt,pp as h,Ma as ht,ib as i,fs as it,$u as j,vi as jt,ed as k,Gi as kt,$h as l,Ha as lt,Fp as m,ja as mt,Gb as n,ds as nt,ry as o,vo as ot,Rp as p,Aa as pt,ll as q,Kb as r,Ts as rt,Gv as s,Ka as st,Qb as t,Ss as tt,Kh as u,za as ut,Hf as v,sa as vt,Nf as w,qi as wt,Jf as x,$i as xt,Wf as y,aa as yt,ml as z,gi as zt};