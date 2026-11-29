const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-D8KimpJP.js","assets/dist-Ct-XC0S-.js","assets/selectionMenu-BMPnnLxB.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/Icons-DVNseQq_.js","assets/textSearch-D5m7I2XR.js","assets/SettingsView-COgseh08.js","assets/GalleryView-XmIEWKTO.js","assets/RecycleView-Cn7OfWJw.js","assets/PickerWindow-CX5DChXb.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,S as T,T as E,_ as D,b as O,g as te,i as k,k as A,m as ne,p as re,r as ie,u as j,v as ae,y as M}from"./dist-Ct-XC0S-.js";import{A as oe,At as se,C as ce,Ct as le,D as ue,Dt as de,E as fe,Et as N,Ft as pe,G as me,H as he,It as ge,J as P,L as _e,Mt as ve,Nt as ye,O as be,Ot as xe,P as F,Pt as Se,Q as Ce,R as we,S as Te,T as Ee,Tt as De,U as Oe,V as I,W as ke,Y as Ae,Z as je,_ as Me,_t as Ne,a as Pe,at as Fe,b as Ie,bt as Le,c as Re,ct as ze,d as Be,et as Ve,f as He,g as Ue,h as We,ht as Ge,i as Ke,it as qe,jt as Je,k as Ye,kt as Xe,l as L,lt as R,m as Ze,mt as Qe,o as $e,p as et,q as tt,s as nt,t as z,tt as rt,u as it,ut as at,v as ot,vt as st,w as ct,wt as lt,x as ut,y as dt,z as ft}from"./selectionMenu-BMPnnLxB.js";import{$ as pt,A as B,B as mt,C as ht,E as gt,F as _t,G as vt,I as yt,J as bt,K as xt,L as St,M as V,N as Ct,O as wt,P as Tt,R as Et,S as Dt,St as Ot,T as kt,U as At,V as jt,X as Mt,Y as Nt,Z as Pt,_ as Ft,_t as It,a as H,at as Lt,b as Rt,c as zt,ct as Bt,d as U,dt as Vt,et as Ht,f as Ut,ft as Wt,g as Gt,h as Kt,ht as qt,i as Jt,it as Yt,j as Xt,k as Zt,l as Qt,lt as $t,m as en,mt as tn,n as nn,nt as rn,o as an,ot as on,p as sn,pt as cn,q as ln,r as un,rt as dn,s as fn,st as pn,t as mn,tt as hn,u as gn,ut as _n,v as vn,vt as yn,w as bn,x as xn,xt as Sn,y as Cn,yt as wn,z as Tn}from"./Icons-DVNseQq_.js";var W=ee(C(),1),En=r(),Dn={managed:0,private:0,workingSet:0,available:0};async function On(){return E.available?await E.request(`app.memory`):Dn}async function kn(){return E.available?await E.request(`app.memory.trim`):Dn}async function An(){E.available&&await E.request(`app.openCrashDumps`)}var jn={registered:!1,pathMatches:!1,registeredPath:null};async function Mn(){return E.available?await E.request(`app.scheme`):jn}async function Nn(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):jn}var Pn={supported:!1,mode:`none`,active:!1,error:null};async function Fn(){return E.available?await E.request(`app.startup`):Pn}async function G(e){return E.available?await E.request(`app.startup.set`,{mode:e}):Pn}var K=null,In=new Set;function Ln(e){K=e,In.forEach(e=>e(K))}function Rn(){K=null,In.forEach(e=>e(null))}function zn(){let[e,t]=(0,W.useState)(K);return(0,W.useEffect)(()=>(In.add(t),()=>{In.delete(t)}),[]),e}async function q(e){return E.available?(await E.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function Bn(e){return E.available?await E.request(`fs.operation.properties.hash`,{path:e}):null}async function Vn(e){return E.available?await E.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function Hn(e){return E.available?await E.request(`fs.operation.properties.details`,{path:e}):null}async function Un(e){return E.available?(await E.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Wn=null;function J(e){Wn=e}function Gn(e,t){return e.length===0||!Wn?Promise.resolve([]):new Promise(n=>Wn?.({conflicts:e,move:t,resolve:n}))}async function Kn(e,t=!1){return!E.available||e.length===0?!1:(await E.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function qn(){return E.available?(await E.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function Jn(){return E.available?await E.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function Yn(e,t,n,r){if(!E.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await Zn(e,t,n);if(i.length>0){let e=await Gn(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await Qn({action:n?`move`:`write`},i=>E.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function Xn(e,t,n){return E.available?await E.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function Zn(e,t,n){return!E.available||e.length===0?[]:(await E.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function Qn(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await pe({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function $n(e){return!E.available||e.length===0?[]:(await E.request(`fs.paths.info`,{paths:e})).entries}async function er(e,t=!1,n){if(!E.available)return{ok:!1,created:[]};if(!n){let t=await Jn(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await Zn(r,e,t.move);if(i.length>0){let e=await Gn(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await Qn({action:t?`move`:`write`},t=>E.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function tr(e,t=!1,n=!1){if(!E.available||e.length===0)return{ok:!1,error:null};let r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await pe({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function nr(e,t){return E.available?await Qn({action:`rename`},n=>E.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function rr(e,t=!1){return E.available?await E.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function ir(e){if(!E.available)return null;let t=await E.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function ar(e,t){return E.available?await E.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function or(e,t,n){return E.available?await E.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function sr(e,t){return E.available?await E.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function cr(e){if(!E.available||e.length===0)return;let t=await E.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&Ln({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function lr(e){E.available&&e.length!==0&&await E.request(`fs.operation.systemProperties`,{paths:e})}async function ur(e){return!E.available||e.length===0?{ok:!1,error:null}:await E.request(`fs.share`,{paths:e})}async function dr(e){E.available&&await E.request(`fs.operation.openWith`,{path:e})}async function fr(e){E.available&&await E.request(`fs.operation.terminal`,{path:e})}async function pr(e){return E.available?await E.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function mr(e,t){return E.available?(await E.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function hr(){return E.available?await E.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function gr(){return E.available?await E.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function _r(e){E.available&&await E.request(`fs.operation.showInExplorer`,{path:e})}async function vr(e){return!E.available||e.length===0?{verbs:[],safe:!0}:await E.request(`shell.verbs`,{paths:e})}async function yr(e,t,n,r){E.available&&e.length!==0&&await E.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function br(e,t){return!E.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await E.request(`fs.operation.compress`,{...t,paths:e})}async function xr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Sr(){E.available&&await E.request(`app.tasks.clear`)}async function Cr(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function wr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var Y={};function Tr(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Dr(r);Y=t,Mr=jr(Y,`openInNewTab`)}function Er(){return{...Y}}function Dr(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Or(e){return e.join(`|`)}function kr(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Or(r);return t}function Ar(e){let t={...Y};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Dr(r));return t}function X(e,t,n){return e[t]?.includes(n)??!1}function jr(e,t){return e[t]?.[0]??``}var Mr=``;function Nr(e){Mr=e.trim()}function Pr(e){let t=Mr.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Fr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Ir(e){return e.split(`+`).filter(Boolean).map(e=>Rr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Lr(e){return(e??[]).filter(Boolean).map(Ir).join(` / `)}var Rr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function zr(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Br=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Vr={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Hr(e){let t=Wr(e);for(let{kind:e}of Br)if(Vr[e].has(t))return e;return null}function Ur(e){return Hr(e)!==null}function Wr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Gr=(0,W.createContext)({places:{},useIcons:!1}),Kr=Gr.Provider;function Z(){return(0,W.useContext)(Gr)}function qr(e,t){return e.places[i(t)]}function Jr(e,t,n){return qr(e,t)?.name||n}var Q=w(),Yr={file:Xt,folder:V,text:yn,code:Gt,image:At,video:Sn,audio:an,archive:nn,pdf:hn,executable:wt,font:Ct,database:xn,config:Ft,spreadsheet:cn,presentation:pn,document:ht},Xr={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Zr(e){let t=e.lastIndexOf(`.`);return t>0?Xr[e.slice(t).toLowerCase()]??`file`:`file`}function Qr({name:e,size:t}){let n=Yr[e??`file`]??Xt;return(0,Q.jsx)(n,{size:t})}var $r={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ei(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r($r[Zr(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}async function ti(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ni(e){return ti(`folder`,[],e??``)}function ri(e){return ti(`file`,e??[],``)}async function ii(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function ai(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var oi=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],si=null,ci=0,li=new Set;function ui(){ci+=1;for(let e of li)e()}function di(e){return li.add(e),()=>li.delete(e)}function fi(){return ci}function pi(e){si=e,ui()}function mi(){return(0,W.useSyncExternalStore)(di,fi,fi),si}function hi({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:te=!1,platform:k,onCompressTo:A,onArchiveCreated:ne,gitEntries:re,onGitChanged:ie}){let j=T(),ae=mi(),M=y(t),oe=k===`windows`,[se,ce]=(0,W.useState)({verbs:[],safe:!0,loading:!1}),[le,ue]=(0,W.useState)({recommended:[],other:[],loading:!1}),[de,fe]=(0,W.useState)(null),N=(0,W.useRef)(0),pe=(0,W.useRef)(0),me=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,W.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),ue({recommended:[],other:[],loading:!1});return}let t=++N.current;ce({verbs:[],safe:!0,loading:oe&&he.length>0&&!M}),oe&&he.length>0&&!M&&vr(he).then(e=>{N.current===t&&ce({...e,loading:!1})},()=>{N.current===t&&ce({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!M&&me&&n&&oe?(ue({recommended:[],other:[],loading:!0}),pr(n.path).then(e=>{pe.current===r&&ue({...e,loading:!1})},()=>{pe.current===r&&ue({recommended:[],other:[],loading:!1})})):ue({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,he.length,M]),(0,W.useEffect)(()=>{if(!e||M||!ge){fe(null);return}let t=!0;return ir(ge).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,ge,M]),!e)return null;let P=[],_e=[],ve=new Set((ee??[]).map(i)),ye=e.background?t?[t]:[]:e.paths,be=ye.length>0&&ye.every(e=>ve.has(i(e))),xe=()=>n?F(n.path,n.isDirectory):`Archive`,F=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Se=async(e,n=xe())=>{let r=await br(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?ne?.(r.path,!0):Me(r.error??j(`could_not_create_the_archive`))},Ce=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},we=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),Te=e=>we.get(v(e).toLowerCase())??null,Ee=async(e,t)=>{let n=await ii(e,t);n.ok?ie?.():Me(n.error??j(`git_index_change_failed`))},De=async()=>{if(!ge||de===null)return;let e=await ar(ge,!de);e.ok?(fe(e.enabled),b?.()):Me(e.error??j(`could_not_change_the_case_sensitivity`))},Oe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await or(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await or(e,t,`${a}\\${_i(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Me(o.error??j(`could_not_create_the_link`))},I=async e=>{if(!n)return;let r=await ni(t);r&&await Oe(e,n.path,r,v(n.path),e.endsWith(`-copy`))},ke=async e=>{let n=ae?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Oe(n,r.path,t,v(r.path),a&&!s)}},Ae=async()=>{let t=(await $n(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&pi({paths:t})},je=()=>{let e=ae?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,Q.jsx)(Cn,{size:14}),onSelect:()=>pi(null)},...t?[{label:j(`hard_link`),icon:(0,Q.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,Q.jsx)(Xt,{size:14}),separatorBefore:!t,onSelect:()=>void ke(`symbolic-file`)},...n?[...oe?[{label:j(`directory_junction`),icon:(0,Q.jsx)(V,{size:14}),onSelect:()=>void ke(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Q.jsx)(vn,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void ke(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void ke(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Q.jsx)(vn,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void ke(`symbolic-copy`)}]:[]]};if(e.background){if(h&&_e.push({label:j(`new_folder`),icon:(0,Q.jsx)(on,{size:16}),shortcut:Lr(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:j(`folder`),icon:(0,Q.jsx)(V,{size:14}),onSelect:()=>h(!1)}),!M&&oe&&e.push({label:j(`case_sensitive_folder`),icon:(0,Q.jsx)(gn,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...oi.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,Q.jsx)(Xt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:j(`new`),icon:(0,Q.jsx)(on,{size:14}),children:e,onSelect:()=>void 0})}if(M||P.push({label:j(`create_link`),icon:(0,Q.jsx)(Vt,{size:14}),disabled:!ae,children:je(),onSelect:()=>void 0}),_)return(0,Q.jsx)(Pe,{items:P,onClose:o,quick:_e,x:e.x,y:e.y});!M&&s&&P.push({label:j(`open_in_new_tab`),icon:(0,Q.jsx)(on,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:j(`copy_as_path`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void Ce([t])}),x&&P.push({label:j(`add_to_file_tray`),icon:(0,Q.jsx)(Pt,{size:14}),onSelect:()=>x([t])}),!M&&(be?w:C)&&P.push({label:j(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,Q.jsx)(mt,{size:14}):(0,Q.jsx)(Tn,{size:14}),onSelect:()=>be?w?.([t]):C?.([t])}),!M&&de!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,Q.jsx)(gn,{size:14}),checked:de,onSelect:()=>void De()}),!M&&te&&(P.push({label:j(`open_in_terminal`),icon:(0,Q.jsx)(It,{size:14}),onSelect:()=>void fr(t)}),P.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void _r(t)})),m&&_e.push({label:j(`paste`),icon:(0,Q.jsx)(Ht,{size:16}),disabled:!a,shortcut:Lr(r.paste),onSelect:()=>m(t)}),M||_e.push({label:j(`properties`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Lr(r.properties),onSelect:()=>void cr([t])})}else{if(l&&P.push({label:j(`choose`),icon:(0,Q.jsx)(U,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:j(`open`),icon:(0,Q.jsx)(Jt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:j(`open_in_new_tab`),icon:(0,Q.jsx)(on,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:j(`paste_into_folder`),icon:(0,Q.jsx)(Ht,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),M||P.push({label:j(`open_in_terminal`),icon:(0,Q.jsx)(It,{size:14}),onSelect:()=>void fr(n.path)})),!M&&me&&n&&!n.isDirectory&&D&&P.push({label:j(`open_as_archive`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>D(n.path)}),!M&&ie&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Te(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ee(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ee(t,!0)}),r.length>0&&P.push({label:j(`git`),icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&me&&n&&!n.isDirectory&&S(n.path)&&E&&P.push({label:j(`extract_archive`),icon:(0,Q.jsx)(nn,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>E(n.path,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>E(n.path,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,Q.jsx)(nn,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:j(`extract_to`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),k===`windows`&&!M&&me&&n&&O&&P.push({label:j(`add_to_start_menu`),icon:(0,Q.jsx)(tn,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,Q.jsx)(tn,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,Q.jsx)(Yt,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,Q.jsx)(St,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,Q.jsx)(Yt,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&oe&&me&&n){let e=[];if(le.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(wt,{size:14}),onSelect:()=>void mr(n.path,t.path).then(e=>{e||dr(n.path)})});for(let t of le.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(wt,{size:14}),onSelect:()=>void mr(n.path,t.path).then(e=>{e||dr(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,Q.jsx)(wt,{size:14}),separatorBefore:!0,onSelect:()=>void dr(n.path)}),P.push({label:j(`open_with_2`),icon:(0,Q.jsx)(wt,{size:14}),children:e,onSelect:()=>void dr(n.path)})}if(!M&&k===`windows`&&e.paths.length>0&&P.push({label:j(`share`),icon:(0,Q.jsx)(Vt,{size:14}),separatorBefore:!0,onSelect:()=>void ur(e.paths).then(e=>{e.ok||Me(e.error??j(`could_not_open_the_share_sheet`))})}),M||P.push({label:j(`compress`),icon:(0,Q.jsx)(nn,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>void Se(e.paths)},{label:j(`compress_to`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>A?.(e.paths,xe())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,Q.jsx)(Vt,{size:14}),onSelect:()=>void Ae()},...ae?[{label:j(`cancel_selected_link`),icon:(0,Q.jsx)(Cn,{size:14}),onSelect:()=>pi(null)}]:[],...me&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-folder`)},...oe?[{label:j(`directory_junction`),icon:(0,Q.jsx)(V,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,Q.jsx)(vn,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,Q.jsx)(vn,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,Q.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-file`)},{label:j(`hard_link`),icon:(0,Q.jsx)(Xt,{size:14}),onSelect:()=>void I(`hard`)}]:[]];P.push({label:j(`create_link`),icon:(0,Q.jsx)(Vt,{size:14}),children:e,onSelect:()=>void 0})}!M&&n?.isDirectory&&de!==null&&P.push({label:j(`case_sensitive_names`),icon:(0,Q.jsx)(gn,{size:14}),checked:de,onSelect:()=>void De()}),P.push({label:j(`copy_as_path`),icon:(0,Q.jsx)(vn,{size:14}),onSelect:()=>void Ce(e.paths)}),x&&P.push({label:j(`add_to_file_tray`),icon:(0,Q.jsx)(Pt,{size:14}),onSelect:()=>x(e.paths)}),!M&&(be?w:C)&&P.push({label:j(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,Q.jsx)(mt,{size:14}):(0,Q.jsx)(Tn,{size:14}),onSelect:()=>be?w?.(ye):C?.(ye)}),M||P.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void _r(ye[0])}),p&&_e.push({label:j(`cut`),icon:(0,Q.jsx)(Rt,{size:16}),shortcut:Lr(r.cut),onSelect:()=>p(e.paths,!0)},{label:j(`copy`),icon:(0,Q.jsx)(vn,{size:16}),shortcut:Lr(r.copy),onSelect:()=>p(e.paths,!1)}),me&&n&&d&&_e.push({label:j(`rename`),icon:(0,Q.jsx)(rn,{size:16}),shortcut:Lr(r.rename),onSelect:()=>d(n.path)}),f&&_e.push({label:j(`delete`),icon:(0,Q.jsx)(wn,{size:16}),danger:!0,shortcut:Lr(r.delete),onSelect:()=>f(e.paths)}),M||_e.push({label:j(`properties`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Lr(r.properties),onSelect:()=>void cr(e.paths)})}if(se.loading)P.push({label:j(`more_actions`),icon:(0,Q.jsx)(wt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(gi,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void yr(he,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(gi,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:j(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,Q.jsx)(wt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(Pe,{items:P,onClose:o,quick:_e,x:e.x,y:e.y})}function gi({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(Jt,{size:14});case`document`:return(0,Q.jsx)(ht,{size:14});case`cut`:return(0,Q.jsx)(Rt,{size:14});case`copy`:return(0,Q.jsx)(vn,{size:14});case`paste`:return(0,Q.jsx)(Ht,{size:14});case`trash`:return(0,Q.jsx)(wn,{size:14});case`pencil`:return(0,Q.jsx)(rn,{size:14});case`gear`:return(0,Q.jsx)(_t,{size:14});case`star`:return(0,Q.jsx)(tn,{size:14});case`pin`:return(0,Q.jsx)(Yt,{size:14});case`executable`:return(0,Q.jsx)(wt,{size:14});case`share`:return(0,Q.jsx)(Vt,{size:14});case`arrow`:return(0,Q.jsx)(Jt,{size:14});default:return(0,Q.jsx)(mn,{size:14})}}function _i(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var vi=f();function yi({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=T(),[l,u]=(0,W.useState)(null),d=(0,W.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,W.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(bi,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Q.jsx)(xi,{children:f?.label??``}):(0,Q.jsx)(Si,{children:a}),a===void 0&&(0,Q.jsx)(Ci,{children:(0,Q.jsx)(Ut,{size:11})})]}),l&&(0,vi.createPortal)((0,Q.jsx)(wi,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Q.jsxs)(Ti,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Q.jsx)(Ei,{children:t.label}),t.value===e&&(0,Q.jsx)(U,{size:11})]},t.value))}),document.body)]})}var bi=A.button`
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
`,xi=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Si=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ci=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,wi=A.div`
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
    ${nt}
`,Ti=A.button`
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
`,Ei=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Di=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Oi=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ki=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ai=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],ji=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Mi({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=T(),a=(0,W.useRef)(null),[o,s]=(0,W.useState)(e),[c,l]=(0,W.useState)(t),[u,d]=(0,W.useState)(`zip`),[f,p]=(0,W.useState)(`5`),[m,h]=(0,W.useState)(`default`),[g,_]=(0,W.useState)(`none`),[v,y]=(0,W.useState)(``),[b,x]=(0,W.useState)(`0`),[S,C]=(0,W.useState)(!1);(0,W.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Di.find(e=>e.value===u)??Di[0],ee=u===`zip`||u===`zipx`,E=g!==`none`,D=ee||u===`7z`,O=u===`zip`||u===`7z`,te=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});C(!1),e&&n()};return(0,vi.createPortal)((0,Q.jsx)(Ni,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)(Pi,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(Fi,{children:i(`compress_to`)}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`archive_name`)}),(0,Q.jsx)(Ri,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,Q.jsx)(zi,{children:w.extension})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`format`)}),(0,Q.jsx)(yi,{onChange:e=>d(e),options:Di.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`method`)}),(0,Q.jsx)(yi,{disabled:!ee,onChange:h,options:Oi.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`encryption`)}),(0,Q.jsx)(yi,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:ki.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`password`)}),(0,Q.jsx)(Ri,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`split_volumes`)}),(0,Q.jsx)(yi,{disabled:!O,onChange:x,options:Ai.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`compression_level`)}),(0,Q.jsx)(yi,{disabled:!w.level,onChange:p,options:ji.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{$stack:!0,children:[(0,Q.jsx)(Li,{children:i(`destination`)}),(0,Q.jsxs)(Bi,{children:[(0,Q.jsx)(Vi,{title:o,children:o}),(0,Q.jsx)(Ui,{disabled:S,onClick:()=>void ni(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(Hi,{children:[(0,Q.jsx)(Ui,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(Wi,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void te(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ni=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${$e}
`,Pi=A.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Fi=A.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ii=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Li=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Ri=A.input`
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
`,zi=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Bi=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Vi=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hi=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Ui=A.button`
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
`,Wi=A(Ui)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Gi({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),o=(0,W.useRef)(null);return(0,W.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,vi.createPortal)((0,Q.jsx)(qi,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(Ji,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Yi,{children:a(`the_program_is_running`)}),(0,Q.jsx)(Xi,{children:t}),(0,Q.jsx)(Zi,{children:e.map(e=>(0,Q.jsx)(Ki,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(aa,{children:[(0,Q.jsx)(oa,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(oa,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Ki({program:e,title:t}){let n=N(e.path,!1,!0);return(0,Q.jsxs)(Qi,{title:e.path,children:[(0,Q.jsx)($i,{children:n?(0,Q.jsx)(ea,{alt:``,src:n}):(0,Q.jsx)(ta,{})}),(0,Q.jsxs)(na,{children:[(0,Q.jsx)(ra,{children:e.name}),(0,Q.jsx)(ia,{children:t})]})]})}var qi=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${$e}
`,Ji=A.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Yi=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Xi=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Zi=A.div`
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
`,Qi=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,$i=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ea=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ta=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,na=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ra=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ia=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,aa=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,oa=A.button`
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
`,sa=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ca=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),la=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),ua=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),da=new Set([...la,...ua]),fa=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function pa({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=T(),[l,u]=(0,W.useState)(!1),[d,f]=(0,W.useState)(!1),[p,m]=(0,W.useState)(!1),[h,g]=(0,W.useState)(0),[_,v]=(0,W.useState)(0),[y,b]=(0,W.useState)(null),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(!1),ee=(0,W.useRef)(null),E=(0,W.useRef)(null),D=(0,W.useRef)(null),O=(0,W.useRef)(null),[te,k]=(0,W.useState)(()=>{let e=ut(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,ne=De(A),re=e?ma(e.name):``,ie=!!e&&!e.isDirectory&&sa.has(re),j=!!e&&!e.isDirectory&&ca.has(re),ae=!!e&&!e.isDirectory&&da.has(re),M=!!e&&!e.isDirectory&&fa.has(re),oe=!!e&&!e.isDirectory&&re===`pdf`,le=se(ie?ne:null,512,e?.modified??0),ue=ae&&la.has(re),de=se(ae&&!ue?ne:null,1024,e?.modified??0),fe=xe(ue?ne:null,e?.modified??0,re),pe=xe(ie||j?ne:null,e?.modified??0,re),me=Xe(oe?ne:null,e?.modified??0),he=N(!ie&&!j&&!ae&&!M&&!oe?ne:null,e?.isDirectory??!1);if((0,W.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,W.useEffect)(()=>{if(!ne||!M){b(null),S(!1);return}let e=!0;return S(!0),b(null),Ce(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,M]),!e&&!s)return null;let ge=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},_e=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},ye=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),ce(`yafm.preview.media.height`,n)},be=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(ga,{$open:r,children:[r&&(0,Q.jsx)(_a,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(va,{ref:E,style:{width:r?t:0},children:(0,Q.jsxs)(ya,{children:[(0,Q.jsx)(V,{size:56}),(0,Q.jsx)(`span`,{children:s})]})})]});let F=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(ga,{$open:r,children:[r&&(0,Q.jsx)(_a,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(va,{ref:E,style:{width:r?t:0},children:[(0,Q.jsx)(ba,{style:{height:te},children:ie&&pe&&!l?(0,Q.jsxs)(Sa,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Q.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:F,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:le??void 0,preload:`metadata`,ref:ee,src:pe}),(0,Q.jsx)(Ca,{$visible:!d,onClick:F,title:c(`play`),type:`button`,children:(0,Q.jsx)(Lt,{size:28})}),(0,Q.jsxs)(wa,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Ta,{children:[(0,Q.jsx)(`span`,{children:ha(_)}),(0,Q.jsx)(`span`,{children:ha(h)})]}),(0,Q.jsx)(Ea,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):j&&pe?(0,Q.jsx)(`audio`,{controls:!0,src:pe}):ae&&(fe??de)?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:fe??de}):oe&&me&&!C?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:me}):oe?(0,Q.jsx)(Xt,{size:64}):M?(0,Q.jsx)(Da,{children:x||!y?(0,Q.jsx)(ka,{children:c(`loading`)}):y.error?(0,Q.jsx)(ka,{children:y.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Oa,{children:y.text}),y.truncated&&(0,Q.jsx)(ka,{children:c(`showing_the_first_256_kb`)})]})}):ie&&le?(0,Q.jsx)(`img`,{alt:``,src:le}):he?(0,Q.jsx)(`img`,{alt:``,src:he}):e.isDirectory?(0,Q.jsx)(V,{size:64}):(0,Q.jsx)(Xt,{size:64})}),(0,Q.jsx)(xa,{onDoubleClick:()=>{k(210),ce(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:ye,onPointerUp:be,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Aa,{children:[(0,Q.jsx)(ja,{title:e.path,children:e.name}),o&&(0,Q.jsx)(Ma,{children:o}),(0,Q.jsx)(Na,{children:e.fields.map(e=>(0,Q.jsxs)(Pa,{children:[(0,Q.jsx)(Fa,{children:e.label}),(0,Q.jsx)(Ia,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)(ct,{value:e.time})})]},e.label))})]})]})]})}function ma(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ha(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ga=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,_a=A.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,va=A.aside`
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
`,ya=A.div`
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
`,ba=A.div`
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
`,xa=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Sa=A.div`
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
`,Ca=A.button`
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
`,wa=A.div`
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
`,Ta=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Ea=A.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Da=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Oa=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ka=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Aa=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,ja=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ma=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Na=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Pa=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Fa=A.span`
    color: var(--text-muted);
`,Ia=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,La=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Ra=[...La],za={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Ba={folder:e=>(0,Q.jsx)(V,{size:e}),home:e=>(0,Q.jsx)(jt,{size:e}),desktop:e=>(0,Q.jsx)(Dt,{size:e}),documents:e=>(0,Q.jsx)(bn,{size:e}),downloads:e=>(0,Q.jsx)(kt,{size:e}),pictures:e=>(0,Q.jsx)(dn,{size:e}),music:e=>(0,Q.jsx)(Nt,{size:e}),videos:e=>(0,Q.jsx)(Ot,{size:e}),drive:e=>(0,Q.jsx)(gt,{size:e}),image:e=>(0,Q.jsx)(At,{size:e}),video:e=>(0,Q.jsx)(Sn,{size:e}),audio:e=>(0,Q.jsx)(an,{size:e}),text:e=>(0,Q.jsx)(yn,{size:e}),code:e=>(0,Q.jsx)(Gt,{size:e}),clock:e=>(0,Q.jsx)(sn,{size:e}),star:e=>(0,Q.jsx)(tn,{size:e}),file:e=>(0,Q.jsx)(Xt,{size:e}),archive:e=>(0,Q.jsx)(nn,{size:e}),pdf:e=>(0,Q.jsx)(hn,{size:e}),executable:e=>(0,Q.jsx)(wt,{size:e}),font:e=>(0,Q.jsx)(Ct,{size:e}),database:e=>(0,Q.jsx)(xn,{size:e}),config:e=>(0,Q.jsx)(Ft,{size:e}),spreadsheet:e=>(0,Q.jsx)(cn,{size:e}),presentation:e=>(0,Q.jsx)(pn,{size:e}),document:e=>(0,Q.jsx)(ht,{size:e}),app:e=>(0,Q.jsx)(mn,{size:e}),gear:e=>(0,Q.jsx)(_t,{size:e}),pin:e=>(0,Q.jsx)(Yt,{size:e}),trash:e=>(0,Q.jsx)(wn,{size:e}),overview:e=>(0,Q.jsx)(Mt,{size:e}),book:e=>(0,Q.jsx)(fn,{size:e}),briefcase:e=>(0,Q.jsx)(zt,{size:e}),cloud:e=>(0,Q.jsx)(Kt,{size:e}),gamepad:e=>(0,Q.jsx)(Tt,{size:e}),camera:e=>(0,Q.jsx)(Qt,{size:e}),terminal:e=>(0,Q.jsx)(It,{size:e}),server:e=>(0,Q.jsx)(_n,{size:e}),package:e=>(0,Q.jsx)(Pt,{size:e}),globe:e=>(0,Q.jsx)(St,{size:e}),heart:e=>(0,Q.jsx)(Tn,{size:e}),share:e=>(0,Q.jsx)(_n,{size:e}),favorites:e=>(0,Q.jsx)(Tn,{size:e})};function Va(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ha(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??La)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Ra.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Va(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${za[n]??n}${Ua(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Ua(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Wa({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=de(n);if(r)return(0,Q.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ba[e.icon]:void 0;if(i)return(0,Q.jsx)(Q.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Q.jsx)(V,{size:t});case`recent`:return(0,Q.jsx)(sn,{size:t});case`frequent`:return(0,Q.jsx)(tn,{size:t});case`drives`:return(0,Q.jsx)(gt,{size:t});case`home`:return(0,Q.jsx)(jt,{size:t});case`share`:return(0,Q.jsx)(_n,{size:t});case`favorites`:return(0,Q.jsx)(Tn,{size:t});default:return(0,Q.jsx)(V,{size:t})}}function Ga({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=de(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ba[e.icon]?(0,Q.jsx)(Q.Fragment,{children:Ba[e.icon](t)}):(0,Q.jsx)(V,{size:t})}var Ka=`yafm.colors.saved`,qa=`yafm.colors.history`,Ja=24,Ya=16,Xa=0,Za=new Set;function Qa(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function $a(e,t){let n=Ie(e),r=new Set,i=[];for(let e of n??[]){let n=Qa(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function eo(){return $a(Ka,Ja)}function to(){return $a(qa,Ya)}function no(){Xa+=1;for(let e of Za)e()}function ro(e){let t=Qa(e);if(!t)return;let n=[t,...to().filter(e=>e!==t)].slice(0,Ya);Te(qa,n),no()}function io(e){let t=Qa(e);if(!t)return;let n=[t,...eo().filter(e=>e!==t)].slice(0,Ja);Te(Ka,n),no()}function ao(e){let t=Qa(e);t&&(Te(Ka,eo().filter(e=>e!==t)),no())}function oo(e){return Za.add(e),()=>{Za.delete(e)}}function so(){let e=(0,W.useSyncExternalStore)(oo,()=>Xa);return(0,W.useMemo)(()=>({saved:eo(),history:to()}),[e])}function co(e){let t=Qa(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function lo({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function uo({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function fo({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function po({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=T(),s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),g=co(e)??{r:0,g:0,b:0},[_,v]=(0,W.useState)(()=>uo(g)),[y,b]=(0,W.useState)(e),{saved:x,history:S}=so(),C=lo(fo(_)),w=fo(_),[ee,E]=(0,W.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,W.useRef)(C);D.current=C;let O=(0,W.useCallback)(()=>{p(!1),d.current&&=(ro(D.current),!1)},[]),te=e=>{v(e);let n=lo(fo(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(uo({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,W.useEffect)(()=>{if(f)return;let t=co(e);t&&(v(uo(t)),b(e))},[e,f]),(0,W.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,W.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,W.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let ne=()=>{if(n)return;if(f){O();return}let t=co(e);t&&(v(uo(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));te({..._,s:n,v:r})},ie=e=>{let n=co(e);n&&(v(uo(n)),b(e),D.current=e,d.current=!1,t(e),ro(e),p(!1))},j=Qa(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(mo,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,Q.jsx)(ho,{$color:j})}),f&&m&&(0,vi.createPortal)((0,Q.jsxs)(go,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(_o,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(vo,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,Q.jsx)(yo,{"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(bo,{children:[(0,Q.jsx)(xo,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Qa(n),i=r?co(r):null;i&&(v(uo(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(Eo,{onClick:()=>io(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(on,{size:11})})]}),(0,Q.jsx)(So,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(Co,{children:[(0,Q.jsx)(wo,{children:e.toUpperCase()}),(0,Q.jsx)(To,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,Q.jsxs)(Do,{children:[(0,Q.jsx)(Oo,{children:o(`saved_colors`)}),(0,Q.jsx)(ko,{children:x.map(e=>(0,Q.jsxs)(Ao,{children:[(0,Q.jsx)(jo,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,Q.jsx)(Mo,{onClick:t=>{t.stopPropagation(),ao(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(Cn,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(Do,{children:[(0,Q.jsx)(Oo,{children:o(`color_history`)}),(0,Q.jsx)(ko,{children:S.map(e=>(0,Q.jsx)(jo,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var mo=A.button`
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
`,ho=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,go=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${et}
    ${it}
`,_o=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,vo=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,yo=A.input`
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
`,bo=A.div`
    display: flex;
    gap: 5px;
`,xo=A.input`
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
`,So=A.div`
    display: flex;
    gap: 5px;
`,Co=A.label`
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
`,wo=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,To=A.input`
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
`,Eo=A.button`    display: grid;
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
`,Do=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Oo=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,ko=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ao=A.div`
    position: relative;
`,jo=A.button`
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
`,Mo=A.button`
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

    ${Ao}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,No=`#64748b`;function Po(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Fo({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=T(),[c,l]=(0,W.useState)(``),[u,d]=(0,W.useState)(`#2dd4bf`),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,vi.createPortal)((0,Q.jsxs)(Io,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(Lo,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(Ro,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:11})})]}),(0,Q.jsxs)(zo,{children:[p.length===0&&(0,Q.jsx)(Ho,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Bo,{children:[(0,Q.jsx)(po,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(Vo,{$color:t,$ink:Po(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(U,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(Uo,{children:[(0,Q.jsx)(po,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(Wo,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Io=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${it}
`,Lo=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Ro=A.button`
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
`,zo=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Bo=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Vo=A.button`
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
`,Ho=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,Uo=A.div`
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
`,Wo=A.button`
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
`;function Go({path:e,name:t,isDirectory:n,size:r=18}){let i=N(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(V,{size:r}):(0,Q.jsx)(Qr,{name:Zr(t),size:r})}var Ko=`application/x-yafm-paths`,qo=[Ko,`text/uri-list`];function Jo(e){return e?.types.some(e=>qo.includes(e.toLowerCase()))??!1}function Yo(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Ko);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Zo).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Xo=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Zo(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Xo?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Qo(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function $o(e,t,n=!0){e.dataTransfer.setData(Ko,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Qo).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function es({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=T(),[h,g]=(0,W.useState)(()=>new Set),[_,v]=(0,W.useState)(!1),y=(0,W.useRef)(null),b=(0,W.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,W.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,W.useRef)(null);if((0,W.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Jo(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Yo(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},te=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,Q.jsxs)(fs,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{$o(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,Q.jsx)(ps,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,Q.jsx)(U,{size:8})}),(0,Q.jsx)(Go,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,Q.jsxs)(ms,{children:[(0,Q.jsx)(hs,{children:t.name}),(0,Q.jsx)(gs,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},j=e=>{Jo(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(ts,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:j,onDragOver:j,onDrop:e=>{let{paths:t}=Yo(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Q.jsxs)(ns,{onPointerDown:O,onPointerMove:te,onPointerUp:k,children:[(0,Q.jsxs)(rs,{children:[(0,Q.jsx)(Pt,{size:12}),m(`tray`),(0,Q.jsx)(is,{children:ee})]}),(0,Q.jsxs)(as,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(os,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Q.jsx)(os,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Q.jsx)(ss,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]})]}),(0,Q.jsxs)(cs,{children:[(0,Q.jsxs)(us,{children:[m(`in_this_app`),(0,Q.jsx)(is,{children:t.length})]}),t.length===0&&(0,Q.jsx)(ls,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(us,{$clipboard:!0,children:[m(`clipboard`),(0,Q.jsx)(is,{children:n.length}),r&&(0,Q.jsx)(ds,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,Q.jsxs)(_s,{children:[(0,Q.jsx)(vs,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Q.jsx)(vs,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,Q.jsx)(vs,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var ts=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${et}
    ${it}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,ns=A.div`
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
`,rs=A.span`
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
`,is=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,as=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,os=A.button`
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
`,ss=A.button`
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
`,cs=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ls=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,us=A.div`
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
`,ds=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,fs=A.div`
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
`,ps=A.button`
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
`,ms=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,hs=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gs=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_s=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,vs=A.button`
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
`,ys={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function bs(){return E.available?await E.request(`share.list`):ys}async function xs(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):ys}async function Ss(e){return E.available?await E.request(`share.remove`,{id:e}):ys}async function Cs(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):ys}async function ws(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Ts(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Es(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function Ds(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function Os(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}var ks=`yafm://share/`;function As(e){return e.toLowerCase().startsWith(ks)}function js(e){if(!As(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ms(e,t,n=``){let r=`${ks}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Ns(e){let t=js(e);if(!t||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await E.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Ms(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Ms(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Ps(e){let t=js(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Fs(e){await je(await Ps(e))}async function Is(){return E.available?await E.request(`share.certificate`):null}async function Ls(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function Rs(){return await E.request(`share.certificate.reset`)}async function zs(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function Bs(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function Vs(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Hs(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Us(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function Ws(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var Gs=60,Ks=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],qs=new Set,Js=`yafm.columnWidths`,Ys=`yafm.reset-column-widths`,Xs=64,Zs=720,Qs=160,$s=190,ec=120;function tc({listing:e,loading:t,error:r,find:i=be,view:a,showImages:o,imageStripHeight:s=$s,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Er(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:E,cutPaths:D=qs,onTransfer:O,onAddToTray:te,platform:k,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onPaste:M,confirmDelete:se=!1,previewVideoAudio:le=!1,previewVideoAutoplay:ue=!1,showDetails:de=!0,onPreviewInfo:fe,onActivate:N,groupOf:pe,onGridScroll:me,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:P=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:ye,selectionMenuId:xe,singleSelect:F=!1,pendingRename:Se=null,pendingRenameToken:Ce=0,selectMatchesToken:we=0,onLoadMore:Ee,onEnsureComplete:De,selectAllToken:Oe=0}){let I=T(),ke=Z(),Ae=(0,W.useRef)(null),je=(0,W.useRef)(null),Ne=(0,W.useRef)(null),Pe=(0,W.useRef)(null),Fe=(0,W.useRef)(0),Le=(0,W.useRef)(null),[Re,ze]=(0,W.useState)({top:0,height:640}),Be=(0,W.useRef)(null),Ve=(0,W.useRef)(null),He=(0,W.useRef)(!1),Ue=(0,W.useRef)(!1),We=(0,W.useRef)(null),Ge=(0,W.useRef)(null),[qe,Je]=(0,W.useState)(null),[Ye,Xe]=(0,W.useState)(s),[L,R]=(0,W.useState)(()=>new Set),[Ze,Qe]=(0,W.useState)(()=>Ie(Js)??{}),$e=(0,W.useRef)(L),et=(0,W.useRef)([]);$e.current=L,(0,W.useEffect)(()=>_e?.([...L]),[L,_e]),(0,W.useEffect)(()=>ve?.(L.size),[L,ve]),(0,W.useEffect)(()=>{let e=ye;if(!e||e.token===rt.current)return;rt.current=e.token;let t=[...$e.current];t.length!==0&&(nt({x:e.x,y:e.y,paths:t,background:!1}),qn().then(_t,()=>_t(!1)))},[ye]);let[tt,nt]=(0,W.useState)(null),rt=(0,W.useRef)(0),[it,at]=(0,W.useState)(null),[ot,st]=(0,W.useState)(null),[ct,lt]=(0,W.useState)(null),dt=(0,W.useRef)(ct);dt.current=ct;let ft=(0,W.useRef)(0),pt=(0,W.useRef)(N);pt.current=N;let[B,mt]=(0,W.useState)(()=>{let e=ut(`yafm.preview.width`,320);return e>=220?e:320}),ht=(0,W.useCallback)(e=>{mt(e),ce(`yafm.preview.width`,e)},[]),[gt,_t]=(0,W.useState)(!1),vt=(0,W.useCallback)((e,t)=>{let n=[...$e.current];n.length!==0&&(nt({x:e,y:t,paths:n,background:!1}),qn().then(_t,()=>_t(!1)))},[]);(0,W.useEffect)(()=>{if(xe)return z(xe,L.size>0?vt:null),()=>z(xe,null)},[xe,L,vt]),(0,W.useEffect)(()=>{R(new Set),lt(null),nt(null),Ve.current=null},[e?.path]),(0,W.useEffect)(()=>{Xe(s)},[s]),(0,W.useEffect)(()=>{R(new Set),lt(null),Ve.current=null},[C]);let yt=e=>{Be.current={y:e.clientY,height:Ye},e.currentTarget.setPointerCapture(e.pointerId)},bt=e=>{let t=Be.current;if(!t)return;let n=Math.max(ec,Math.round(window.innerHeight*.7));Xe(Math.min(n,Math.max(ec,t.height+t.y-e.clientY)))},xt=e=>{Be.current&&(Be.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ye))},St=()=>{Xe($s),c?.($s)},V=i.query.length>0,Ct=(0,W.useMemo)(()=>Ks.filter(e=>a.columns?.includes(e.id)),[a.columns]),wt=a.columns?.includes(`linkTarget`)??!1,Tt=(0,W.useCallback)(e=>Math.min(Zs,Math.max(Xs,Ze[e.id]??e.width)),[Ze]),Et=(0,W.useMemo)(()=>`minmax(160px, 1fr) ${Ct.map(e=>`${Tt(e)}px`).join(` `)}`.trim(),[Ct,Tt]),Dt=(0,W.useRef)(null),Ot=(0,W.useRef)(null),kt=()=>Math.floor(Ot.current?.getBoundingClientRect().width??Qs),At=e=>{let t=Ct[0];t&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:t.id,start:Tt(t)},startX:e.clientX,nameStart:kt()})},jt=(e,t)=>{let n=Ct[t],r=Ct[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:n.id,start:Tt(n)},right:{id:r.id,start:Tt(r)},startX:e.clientX,nameStart:0})},Mt=e=>Qe(t=>{let n={...t};return delete n[e],Te(Js,n),n});(0,W.useEffect)(()=>{let e=e=>{let t=Dt.current;if(!t)return;let n=e.clientX-t.startX;Qe(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Qs),i=Math.min(Math.min(Zs,t.left.start+r),Math.max(Xs,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Zs,Math.max(Xs,t.left.start+n)),a=Math.min(Math.min(Zs,r-Xs),Math.max(Math.max(Xs,r-Zs),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Dt.current&&(Dt.current=null,Qe(e=>(Te(Js,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,W.useEffect)(()=>{let e=()=>Qe(()=>(Te(Js,{}),{}));return window.addEventListener(Ys,e),()=>window.removeEventListener(Ys,e)},[]);let Nt=(0,W.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Pt=i?.mode??`dim`,Ft=(0,W.useDeferredValue)(Nt),It=(0,W.useRef)(null),H=(0,W.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,V,Ft,Pt,ke,a.sort,a.sortDescending,I,D],i=r=>{let i=r.isDirectory?qr(ke,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:V?oe(a,Ft):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=It.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=oc(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);V&&Pt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?sc([...o.rows,...t],a,e,I):cc(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!V||Pt===`dim`||e.ranges!==null);d=l?t:sc(t,a,e,I)}return It.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,V,Ft,Pt,ke,a.sort,a.sortDescending,I,D]);et.current=H,(0,W.useEffect)(()=>{Oe!==0&&R(new Set(et.current.map(e=>e.entry.fullPath)))},[Oe]),(0,W.useEffect)(()=>{we!==0&&R(new Set(et.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[we]);let Lt=Math.max(40,a.iconSize+20),Rt=Math.max(0,Math.floor(Re.top/Lt)-4),zt=Math.min(H.length,Rt+Math.ceil(Re.height/Lt)+10),Bt=(0,W.useMemo)(()=>H.slice(Rt,zt),[H,Rt,zt]);(0,W.useEffect)(()=>{Ee&&H.length>0&&zt>=H.length&&Ee()},[Ee,H.length,zt]),(0,W.useEffect)(()=>{let e=Pe.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,ze({top:0,height:e.clientHeight});let t=()=>ze(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,W.useEffect)(()=>{ze(e=>({...e,top:0})),Pe.current&&(Pe.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Pe.current;if(e<0||!t)return;let n=e*Lt;(n<t.scrollTop||n+Lt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ae.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Lt]);let[Vt,Ht]=(0,W.useState)({section:0,line:0}),[Ut,Wt]=(0,W.useState)({columns:0,header:44,gap:10,margin:22}),Gt=(0,W.useRef)(null),Kt=a.mode===`grid`,qt=(0,W.useMemo)(()=>{if(!Kt)return[];if(!pe)return dc(H,uc);let e=[];for(let t of H){let n=pe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,Kt,pe]);(0,W.useLayoutEffect)(()=>{let e=We.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Ut.margin;Wt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Jt]=(0,W.useState)(0);(0,W.useEffect)(()=>{let e=We.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>Jt(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let Yt=(0,W.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Ut.columns),{header:n,gap:r,margin:i}=Ut,o=0;return{items:qt.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===qt.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[qt,Ut,a.gridSize]),Xt=(0,W.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=Yt;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Vt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Vt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[Yt,Vt]),Zt=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{let e=We.current,t=Gt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=wc(Yt,Math.max(0,r-e.clientHeight/2));Ht(e=>e.section===i.section&&e.line===i.line?e:i)},[Yt.columns,Yt.tile,Yt.header,Yt.gap,Yt.margin]),(0,W.useLayoutEffect)(()=>{let e=Zt.current,t=We.current,n=Gt.current;if(Zt.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Vt]);let Qt=(0,W.useRef)(0),$t=(0,W.useCallback)(e=>{Qt.current===0&&(Qt.current=requestAnimationFrame(()=>{Qt.current=0;let t=Gt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Xt;if(r<a-2||r+i*1.5>a+o){let e=wc(Yt,Math.max(0,r-i));Ht(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ee?.()}))},[Yt,Xt,Ee]);(0,W.useEffect)(()=>()=>{Fe.current!==0&&cancelAnimationFrame(Fe.current),Qt.current!==0&&cancelAnimationFrame(Qt.current)},[]);let en=(0,W.useCallback)(e=>{for(let t=0;t<Yt.items.length;t++){let r=Yt.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/Yt.columns),a=Yt.items[t].start+(i>0?Yt.header+i*(Yt.tile+Yt.gap):0);return Zt.current={top:a},Ht({section:t,line:i}),!0}return!1},[Yt]);(0,W.useEffect)(()=>{let e=je.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;je.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));R(new Set(t)),Ve.current=r,a.mode===`list`&&Pe.current&&i>=0?Pe.current.scrollTop=Math.max(0,i*Lt-Pe.current.clientHeight/2):en(r)},[H,Lt,a.mode,en]),(0,W.useEffect)(()=>{Zt.current=null,Ht({section:0,line:0}),We.current&&(We.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{Vt.section<qt.length||(Zt.current=null,Ht({section:0,line:0}),We.current&&(We.current.scrollTop=0))},[qt.length,Vt.section]),(0,W.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&en(i.currentPath)},[i.currentPath,en,a.mode]);let tn=(0,W.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&Ur(e.entry.name)):[],[H,o]),nn=tn.length,rn=(0,W.useMemo)(()=>tn.slice(0,Gs),[tn]),an=(0,W.useMemo)(()=>o?dc(rn,lc):[],[rn,o]),on=(0,W.useMemo)(()=>an.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[an]),sn=on.filter(e=>L.has(e)).length,cn=on.length>0&&sn===on.length,ln=sn>0&&!cn,un=(0,W.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),dn=(0,W.useMemo)(()=>Kt?qt.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):un,[un,Kt,qt]),fn=H.length>0&&L.size>=H.length,pn=L.size>0&&!fn,mn=()=>{F||(fn?xn():R(new Set(un)))},hn=(0,W.useCallback)((e,t)=>{F||e.length===0||(R(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ve.current=e[0]??null))},[F]),gn=e?.path??``,_n=(0,W.useCallback)((e,t)=>{if(F){Ve.current=t,R(new Set([t]));return}let n=e.ctrlKey||e.metaKey;R(r=>{if(e.shiftKey&&Ve.current!==null){let e=un.indexOf(Ve.current),i=un.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(un[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ve.current=t,e}return Ve.current=t,new Set([t])})},[un,F]),vn=(0,W.useCallback)((e,t)=>{Ue.current=!1,_n(e,t)},[_n]),yn=(0,W.useCallback)((e,t)=>{Ue.current=!0,_n(e,t)},[_n]),bn=(0,W.useCallback)(e=>{F?(Ve.current=e,R(new Set([e]))):(Ve.current=e,R(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),xn=(0,W.useCallback)(()=>{Ve.current=null,Ue.current=!1,R(new Set)},[]);(0,W.useEffect)(()=>{if(Ce===0||!Se||ft.current===Ce||!e?.entries.some(e=>e.fullPath===Se))return;ft.current=Ce,Ve.current=Se,R(new Set([Se])),lt({path:Se,value:v(Se)});let t=H.findIndex(e=>e.entry.fullPath===Se),n=Pe.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Lt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Se)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,e,Se,Ce,Lt,H,a.mode]),(0,W.useEffect)(()=>{if(!ct)return;let e=H.findIndex(e=>e.entry.fullPath===ct.path),t=Pe.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Lt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ct.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,ct,Lt,H,a.mode]);let Sn=(0,W.useCallback)(()=>nt(null),[]),Cn=(0,W.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,Pr(t)):p?.(e.fullPath,Pr(t))},[f,p]),wn=(0,W.useCallback)((e,t,n)=>{Je({entry:e,x:t,y:n})},[]),Tn=(0,W.useRef)(null),En=(0,W.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;$o(e,L.has(n)?[...L]:[n])},[L]),Dn=(0,W.useCallback)(e=>{if(!Jo(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Tn.current=t?.dataset.directory===`true`?t.dataset.path??gn:gn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[gn]),On=(0,W.useCallback)(e=>{if(P)return;let{paths:t,move:n}=Yo(e),r=Tn.current??gn;Tn.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[gn,O,P]),kn=(0,W.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P||!t&&!ge)return;let n=$e.current;t&&!n.has(t)&&R(new Set([t])),t&&(Ve.current=t);let r=t?n.has(t)?[...n]:[t]:[];nt({x:e.clientX,y:e.clientY,paths:r,background:!t}),qn().then(_t,()=>_t(!1))},[ge,gn]),An=(0,W.useCallback)(()=>w?.(),[w]),jn=(e,t)=>{Ve.current=e,R(new Set([e])),t&&lt({path:e,value:v(e)}),An()},Mn=it&&(0,Q.jsx)(Mi,{initialDirectory:gn,initialName:it.name,onCancel:()=>at(null),onCompress:async e=>{let t=await br(it.paths,e);return!t.ok||!t.path?(Me(t.error??I(`could_not_create_the_archive`)),!1):(jn(t.path,!1),!0)}}),Nn=async(e,t=!1)=>{let n=e,r=t;if(e.some(As)){let t=[];for(let n of e)if(!As(n))t.push(n);else{if(et.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Me(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Ps(n))}catch(e){Me(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Kn(n,r)&&(_t(!0),E?.())},Pn=async e=>{if(!e)return;let t=await er(e);t.cancelled||(t.ok?(je.current=t.created,An(),M?.()):Me(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Fn=async(e,t=!1)=>{if(!gn)return;let n=e===null?await rr(gn,t):await sr(gn,e);!n.ok||n.path===null?Me(n.error??I(`could_not_create_the_item`)):(Ve.current=n.path,R(new Set([n.path])),lt({path:n.path,value:v(n.path)}),An())},G=e=>{R(new Set([e.fullPath])),Ve.current=e.fullPath,lt({path:e.fullPath,value:e.name})},K=(0,W.useCallback)(e=>lt(t=>t&&{...t,value:e}),[]),In=(0,W.useCallback)(()=>lt(null),[]),Ln=(0,W.useCallback)(async()=>{let e=dt.current;if(lt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=et.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await nr(e.path,t);r.ok?(xn(),r.path&&ee?.(e.path,r.path),An(),window.setTimeout(()=>An(),250)):Me(r.error??I(`could_not_rename_the_entry`))},[xn,ee,An,I]),Rn=async(e,t=!1)=>{if((t||se)&&!await zn(e,t))return;let n=t,r=await tr(e,n);if(!r.ok&&r.needsPermanent){if(!await zn(e,!0))return;n=!0,r=await tr(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await q(e,n,r.running??[],!1))return;r=await tr(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await q(e,n,r.running??[],!0);else if(r.ok)xn(),An();else{if(r.cancelled)return;Me(r.error??I(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},zn=(0,W.useCallback)((e,t)=>new Promise(n=>st({paths:e,permanent:t,resolve:n})),[]),q=(0,W.useCallback)((e,t,n,r)=>new Promise(i=>st({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Bn=(0,W.useCallback)(e=>{st(t=>(t?.resolve(e),null))},[]),Vn=(0,W.useCallback)(()=>Ue.current&&Ge.current!==null,[]),Hn=(0,W.useCallback)(()=>Vn()?on:dn,[Vn,on,dn]),Un=(0,W.useCallback)(e=>{let t=Vn(),n=t?Ge.current:a.mode===`grid`?We.current:Pe.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Hn();if(r.length===0)return;let i=Ve.current&&r.includes(Ve.current)?Ve.current:L.size===1?[...L][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:rc(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(R(new Set([u])),Ve.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Hn,L,Vn,a.mode]);(0,W.useEffect)(()=>{if(!S||tt)return;let e=e=>{if(zr(e.target))return;pt.current?.();let t=Fr(e),n=[...L],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Un(t.slice(5));else if(t===`home`||t===`end`){let n=Hn();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];R(new Set([r])),Ve.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else X(x,`copy`,t)&&i(()=>{n.length>0&&Nn(n)}),X(x,`duplicate`,t)&&i(()=>{n.length!==0&&gn&&Yn(n,gn,!1).then(e=>{e.ok&&(e.created.length>0&&R(new Set(e.created)),An())})}),X(x,`cut`,t)&&i(()=>{n.length>0&&Nn(n,!0)}),X(x,`paste`,t)&&i(()=>void Pn(gn)),X(x,`delete`,t)&&i(()=>{n.length>0&&Rn(n)}),X(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Rn(n,!0)}),X(x,`selectAll`,t)&&i(()=>{let e=He.current&&o&&rn.length>0?rn.map(e=>e.entry.fullPath):un;R(new Set(e)),De?.(),Ve.current=e[0]??null}),X(x,`invertSelection`,t)&&i(()=>{R(new Set(un.filter(e=>!L.has(e)))),Ve.current=un[0]??null}),X(x,`rename`,t)&&r&&i(()=>void G(r)),X(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),X(x,`newFolder`,t)&&i(()=>void Fn(null)),X(x,`terminal`,t)&&i(()=>void fr(gn)),X(x,`properties`,t)&&i(()=>void cr(n.length>0?n:gn?[gn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[un,Nn,Fn,gn,S,tt,f,p,Hn,Pn,Rn,G,H,L,x,Un]);let Wn=ot?.running?(0,Q.jsx)(Gi,{confirmLabel:ot.permanent?I(`delete`):I(`move`),message:ot.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:Ec(ot.programs),target:ot.paths.length===1?I(`this_item`):I(`count_items`,{count:ot.paths.length})}):I(`programs_are_using_target_continue`,{programs:Ec(ot.programs),target:ot.paths.length===1?I(`this_item`):I(`count_items`,{count:ot.paths.length})}),onCancel:()=>Bn(!1),onConfirm:ot.blocked?void 0:()=>Bn(!0),programs:ot.programs??[]}):ot?(0,Q.jsx)(Ke,{confirmLabel:ot.permanent?I(`delete`):I(`move`),danger:ot.permanent,message:ot.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:ot.paths.length===1?I(`this_item`):I(`count_items`,{count:ot.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:ot.paths.length===1?I(`this_item`):I(`count_items`,{count:ot.paths.length})}),onCancel:()=>Bn(!1),onConfirm:()=>Bn(!0),open:!0,title:ot.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,J=(0,W.useMemo)(()=>{if(!e||L.size===0)return null;let t=un.find(e=>L.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[un,e,H,L]),Gn=(0,W.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),Jn=(0,W.useMemo)(()=>{if(!J||!e)return null;let t=J.isDirectory?e.folderSizes[J.name]:void 0,n=e.tags[J.name]??[],r=J.name.lastIndexOf(`.`),i=r>0&&r<J.name.length-1?J.name.slice(r+1).toUpperCase():`—`;return{name:J.name,path:J.fullPath,isDirectory:J.isDirectory,size:J.size,modified:J.modified,created:J.created,fields:[{label:I(`type`),value:ei(J.name,J.isDirectory,J.linkTarget,I)},...J.isDirectory&&e.repositories?.includes(J.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...J.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:J.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:J.fullPath},{label:I(`size`),value:J.isDirectory?t===void 0?`—`:h(t):h(J.size)},...J.isDirectory?[{label:I(`items`),value:`${e.counts[J.name]??`—`}`}]:[],{label:I(`modified`),value:d(J.modified),time:J.modified},{label:I(`created`),value:d(J.created),time:J.created},{label:I(`link_status`),value:J.linkTarget==null?J.linkCount>1?I(`hard_link`):`—`:J.linkValid?`ok`:I(`broken`)},...J.linkTarget?[{label:I(`target`),value:J.linkTarget}]:[],...J.linkCount>1?[{label:I(`links`),value:String(J.linkCount)}]:[],{label:I(`attributes`),value:[J.isHidden?I(`hidden`):``,J.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,J,I]),Xn=tt?.paths.length===1?tt.paths[0]:null,Zn=Xn?H.find(e=>e.entry.fullPath===Xn)?.entry:void 0,Qn=Zn?{path:Zn.fullPath,isDirectory:Zn.isDirectory}:null,$n=Jn??Gn,ir=(0,W.useRef)(fe);ir.current=fe,(0,W.useEffect)(()=>{ir.current?.($n)},[fe,$n]);let ar=de&&$n&&(0,Q.jsx)(pa,{info:$n,onWidth:ht,selectionNote:L.size>1?b(I,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:ue,width:B});return r&&!e?(0,Q.jsx)(Rl,{children:(0,Q.jsx)(Bl,{children:r})}):!e&&!t?(0,Q.jsx)(Rl,{children:(0,Q.jsx)(zl,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,Q.jsxs)(Gc,{onPointerDown:N,children:[(0,Q.jsxs)(Kc,{children:[(0,Q.jsxs)(el,{ref:We,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||xn()},onContextMenu:e=>kn(e),onDragOver:Dn,onDragStart:En,onDrop:On,onScroll:e=>{let t=e.currentTarget;me?.(t),$t(t)},children:[_&&H.length>0&&(0,Q.jsxs)(Hc,{children:[(0,Q.jsx)(Bc,{$checked:!F&&fn,$partial:!F&&pn,"aria-label":I(fn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),mn()},title:I(fn?`select_none`:`select_all`),type:`button`,children:fn?(0,Q.jsx)(U,{size:10}):pn?(0,Q.jsx)(Vc,{}):null}),(0,Q.jsx)(`span`,{children:I(fn?`select_none`:`select_all`)})]}),t&&!e?(0,Q.jsx)(ol,{$size:a.gridSize,children:(0,Q.jsx)(Ac,{size:a.gridSize})}):(0,Q.jsxs)(`div`,{ref:Gt,children:[(0,Q.jsx)(tl,{"aria-hidden":`true`,style:{height:Xt.top}}),(0,Q.jsx)(Mc,{counts:e?.counts,currentPath:V?i.currentPath:null,groups:Xt.parts,gridSize:a.gridSize,innerRef:Ae,onContextMenu:kn,onOpen:f,onOpenFile:p,onRenameCancel:In,onRenameChange:K,onRenameCommit:Ln,onSelect:vn,onToggle:bn,onTogglePaths:F?void 0:hn,openOnSingleClick:y,renaming:ct,searching:V,selected:L,showCheckboxes:_,showTarget:wt}),(0,Q.jsx)(tl,{"aria-hidden":`true`,style:{height:Math.max(0,Xt.total-Xt.top-Xt.height)}})]}),!t&&e&&H.length===0&&(0,Q.jsx)(Ll,{children:(0,Q.jsx)(zl,{children:r??(V&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),he]}),tt&&(0,Q.jsx)(hi,{canPaste:gt,directory:gn,platform:k,allowCompression:!0,menu:tt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:jn,gitEntries:e?.git?.entries,onGitChanged:An,onClose:Sn,onCompressTo:(e,t)=>at({paths:e,name:t}),onCopy:Nn,onCreateFile:e=>void Fn(e),onCreateFolder:e=>void Fn(null,e),onDelete:Rn,onOpen:f,onOpenFile:p,onPaste:Pn,onRefresh:An,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&G(t)},shortcuts:x,target:Qn}),Mn,Wn]}),ar]}):(0,Q.jsxs)(Gc,{onPointerDown:N,children:[(0,Q.jsxs)(Kc,{children:[(0,Q.jsxs)(qc,{onScroll:e=>{Pe.current&&Pe.current.scrollLeft!==e.currentTarget.scrollLeft&&(Pe.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ne,style:{gridTemplateColumns:Et},children:[(0,Q.jsxs)(Lc,{ref:Ot,children:[_&&(0,Q.jsx)(Bc,{$checked:!F&&fn,$partial:!F&&pn,"aria-label":I(fn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),mn()},title:I(fn?`select_none`:`select_all`),type:`button`,children:fn?(0,Q.jsx)(U,{size:10}):pn?(0,Q.jsx)(Vc,{}):null}),(0,Q.jsxs)(Jc,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),nc(a,`name`)]}),(0,Q.jsx)(zc,{"aria-label":I(`resize_column`),onDoubleClick:()=>Ct[0]&&Mt(Ct[0].id),onPointerDown:At,role:`separator`})]}),Ct.map((e,t)=>(0,Q.jsxs)(Rc,{children:[(0,Q.jsxs)(Jc,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),nc(a,e.id)]}),t<Ct.length-1&&(0,Q.jsx)(zc,{"aria-label":I(`resize_column`),onDoubleClick:()=>Mt(e.id),onPointerDown:e=>jt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(Yc,{onClick:e=>{e.target===e.currentTarget&&xn()},onContextMenu:e=>kn(e),onDragOver:Dn,onDragStart:En,onDrop:On,onScroll:e=>{let t=e.currentTarget;Ne.current&&Ne.current.scrollLeft!==t.scrollLeft&&(Ne.current.scrollLeft=t.scrollLeft),Le.current=t,Fe.current===0&&(Fe.current=requestAnimationFrame(()=>{Fe.current=0;let e=Le.current;e&&ze(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Pe,children:[t&&!e?(0,Q.jsx)(kc,{template:Et,columns:Ct.length}):(0,Q.jsxs)(Q.Fragment,{children:[Rt>0&&(0,Q.jsx)(`div`,{style:{height:Rt*Lt}}),Bt.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(Pc,{current:V&&n===i.currentPath,dim:V&&t.ranges===null,height:Lt,iconSize:a.iconSize,innerRef:Ae,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:kn,onOpen:Cn,onRenameCancel:In,onRenameChange:K,onRenameCommit:Ln,onSelect:vn,onTagEdit:wn,onToggle:bn,openOnSingleClick:y,renaming:ct?.path===n?{value:ct.value}:null,row:t,selected:L.has(n),showCheckboxes:_,showTarget:wt,template:Et,visible:Ct},n)}),zt<H.length&&(0,Q.jsx)(`div`,{style:{height:(H.length-zt)*Lt}})]}),!t&&e&&H.length===0&&(0,Q.jsx)(Rl,{children:(0,Q.jsx)(zl,{children:r??(V&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&tn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Xc,{onDoubleClick:St,onPointerDown:yt,onPointerMove:bt,onPointerUp:xt,title:I(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Zc,{onPointerEnter:()=>{He.current=!0},onPointerLeave:()=>{He.current=!1},style:{height:Ye},children:[(0,Q.jsxs)(Qc,{children:[_&&!F&&on.length>0&&(0,Q.jsx)(Bc,{$checked:cn,$partial:ln,"aria-label":I(cn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),hn(on,!cn)},title:I(cn?`select_none`:`select_all`),type:`button`,children:cn?(0,Q.jsx)(U,{size:10}):ln?(0,Q.jsx)(Vc,{}):null}),I(`preview`),(0,Q.jsx)($c,{children:nn>Gs?`${rn.length} / ${nn}`:nn})]}),(0,Q.jsx)(el,{ref:Ge,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||xn()},onContextMenu:e=>kn(e),children:(0,Q.jsx)(Mc,{counts:e?.counts,currentPath:V?i.currentPath:null,groups:an,gridSize:a.gridSize,onContextMenu:kn,onOpen:f,onOpenFile:p,onSelect:yn,onToggle:bn,onTogglePaths:F?void 0:hn,openOnSingleClick:y,searching:V,selected:L,showCheckboxes:_,showTarget:wt})})]})]}),qe&&e&&(0,Q.jsx)(Fo,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(qe.entry.name,e,t),onClose:()=>Je(null),tags:e.tags[qe.entry.name]??[],x:qe.x,y:qe.y}),tt&&(0,Q.jsx)(hi,{canPaste:gt,directory:gn,platform:k,allowCompression:!0,menu:tt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:jn,gitEntries:e?.git?.entries,onGitChanged:An,onClose:Sn,onCompressTo:(e,t)=>at({paths:e,name:t}),onCopy:Nn,onCreateFile:e=>void Fn(e),onCreateFolder:e=>void Fn(null,e),onDelete:Rn,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Pn,onRefresh:An,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&G(t)},shortcuts:x,target:Qn}),Mn,Wn]}),ar]})}function nc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function rc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ic=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ac(e,t,n,r){switch(t.sort){case`type`:return ei(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function oc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=ac(r.entry,e,t,n),o=ac(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ic.compare(String(a),String(o));return e.sortDescending?-s:s}}function sc(e,t,n,r){let i=new Map(e.map(e=>[e,ac(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ic.compare(String(r),String(a));return t.sortDescending?-o:o})}function cc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var lc=Br.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Hr(t.entry.name)===e})),uc=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...lc.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function dc(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function fc(e){return Math.max(24,Math.min(e-56,160))}function pc(e,t,n,r,i){switch(e){case`type`:return ei(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Dc(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function mc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function hc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(mc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function gc(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function _c(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function vc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(mc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${_c(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${_c(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function yc(e,t){return`${e(`git_changes_inside`)}\n${vc(e,t)}`}function bc({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(Il,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var xc=new WeakMap,Sc=new Map;function Cc(e){let t=Sc.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=xc.get(n.target);xc.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Sc.set(e,t)),t}function wc(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Tc(e,t,n){let r=Cc(n);return xc.set(e,t),r.observe(e),()=>{xc.delete(e),r.unobserve(e)}}function Ec(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Dc(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Oc({entry:e,size:t=18}){let n=T(),r=(0,W.useRef)(null),[i,a]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Tc(e,()=>a(!0),`250px`)}},[i]);let o=N(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=de(s);return(0,Q.jsxs)(Fc,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:e.iconSource.slice(5),size:t}):c?(0,Q.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Q.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Q.jsx)(V,{size:t}):(0,Q.jsx)(Qr,{name:Zr(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(Ic,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(ln,{size:Math.max(8,Math.round(t*.52))})})]})}function kc({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(sl,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(ul,{children:[(0,Q.jsx)(cl,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(cl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(cl,{style:{width:t%2==0?44:92}},t))]},r))})}function Ac({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(Al,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(jl,{children:(0,Q.jsx)(cl,{style:{height:e,width:e}})}),(0,Q.jsx)(Nl,{children:(0,Q.jsx)(cl,{style:{height:9,width:`${t}%`}})})]},n))})}var jc=(0,W.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=T(),x=Z(),S=!e.entry.isDirectory&&Ur(e.entry.name),C=(0,W.useRef)(null),[w,ee]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Tc(e,()=>ee(!0),`400px`)}},[S,w]);let E=se(S&&w?e.entry.fullPath:null,192,e.entry.modified),[D,O]=(0,W.useState)(!1),te=S&&E!==null&&!D,k=e.entry.fullPath,A=t=>{e.entry.isDirectory?v(k,Pr(t)):y?.(k,Pr(t))};return(0,Q.jsxs)(Al,{$current:t,$dim:n,$image:te,$selected:s,onClick:e=>{m(e,k),l&&A(e)},onContextMenu:e=>_(e,k),onDoubleClick:e=>{l||A(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!u,children:[c&&(0,Q.jsx)(Wc,{$checked:s,onClick:e=>{e.stopPropagation(),g(k)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,Q.jsx)(U,{size:10})}),(0,Q.jsxs)(jl,{children:[te?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:E}):(0,Q.jsx)(Ml,{children:e.place&&x.useIcons?(0,Q.jsx)(Ga,{place:e.place,size:r}):(0,Q.jsx)(Oc,{entry:e.entry,size:r})}),e.git&&(0,Q.jsx)(vl,{code:e.git,mark:!0,title:e.entry.isDirectory?yc(b,e.git):vc(b,e.git)}),e.repository&&(0,Q.jsx)(ml,{title:b(`git_repository`),children:(0,Q.jsx)(yt,{size:9})})]}),(0,Q.jsxs)(Nl,{children:[u?(0,Q.jsx)(Nc,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,Q.jsx)(Pl,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(bc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(fl,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ln,{size:9}),b(`encrypted`)]}),e.cut&&(0,Q.jsxs)(Sl,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Rt,{size:9}),b(`cut`)]}),(0,Q.jsx)(Fl,{children:e.entry.isDirectory?i===void 0?ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,Q.jsxs)(wl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(vt,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Mc({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=T();return(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,Q.jsxs)(nl,{children:[e.headerShown!==!1&&(0,Q.jsxs)(rl,{children:[c&&p&&!ee&&x.length>0&&(0,Q.jsx)(Bc,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,Q.jsx)(U,{size:10}):w?(0,Q.jsx)(Vc,{}):null}),b(e.label),(0,Q.jsx)(il,{children:e.total??e.rows.length}),(0,Q.jsx)(al,{})]}),(0,Q.jsx)(ol,{$size:t,children:e.rows.map(e=>(0,Q.jsx)(jc,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:fc(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Nc({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,W.useRef)(null);return(0,W.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(Cl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Pc=(0,W.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=T(),ee=Z(),E=e.entry.fullPath;return(0,Q.jsxs)(ll,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,Q.jsxs)(ul,{children:[i&&(0,Q.jsx)(Uc,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,Q.jsx)(U,{size:10})}),e.place&&ee.useIcons?(0,Q.jsx)(Fc,{children:(0,Q.jsx)(Ga,{place:e.place,size:s})}):(0,Q.jsx)(Oc,{entry:e.entry,size:s}),h?(0,Q.jsx)(Nc,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,Q.jsx)(dl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(bc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(fl,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ln,{size:9}),w(`encrypted`)]}),e.git&&(0,Q.jsx)(vl,{code:e.git,title:e.entry.isDirectory?yc(w,e.git):vc(w,e.git)}),e.repository&&(0,Q.jsxs)(pl,{title:w(`git_repository`),children:[(0,Q.jsx)(yt,{size:9}),w(`git`)]}),e.cut&&(0,Q.jsxs)(Sl,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(Rt,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,Q.jsxs)(wl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(vt,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,Q.jsx)(Tl,{children:t.id===`tags`?(0,Q.jsx)(El,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,Q.jsx)(Dl,{$color:t,$ink:Po(t),children:e},e)}):(0,Q.jsx)(Ol,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(kl,{children:w(`broken`)}):t.id===`modified`?(0,Q.jsx)(ct,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)(ct,{value:e.entry.created}):pc(t.id,e.entry,d,f,w)},t.id))]})}),Fc=A.span`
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
`,Ic=A.span`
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
`,Lc=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Rc=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,zc=A.span`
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
`,Bc=A.button`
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
`,Vc=A.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Hc=A.div`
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
`,Uc=A.button`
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
`,Wc=A(Uc)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Gc=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Kc=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,qc=A.div`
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
`,Jc=A.button`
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
`,Yc=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Xc=A.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Zc=A.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Qc=A.div`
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
`,$c=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,el=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,tl=A.div`
    flex: none;
`,nl=A.section`
    & + & {
        margin-top: 22px;
    }
`,rl=A.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,il=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,al=A.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,ol=A.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,sl=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,cl=A.span`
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
`,ll=A.div`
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
`,ul=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,dl=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,fl=A.span`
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
`,pl=A.span`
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
`,ml=A.span`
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
`;function hl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function gl(e){return`color-mix(in srgb, ${hl(e)} 62%, var(--text-primary))`}function _l(e,t){return`color-mix(in srgb, ${hl(e)} ${t}%, transparent)`}function vl({code:e,title:t,mark:n=!1}){let r=n?xl:bl;return(0,Q.jsx)(yl,{$mark:n,title:t,children:hc(e).map(t=>(0,Q.jsx)(r,{$tone:gc(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var yl=A.span`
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
`,bl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>_l(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>_l(e,12)};
    color: ${({$tone:e})=>gl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,xl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>_l(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>_l(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>gl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Sl=A.span`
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
`,Cl=A.input`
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
`,wl=A.span`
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
`,Tl=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,El=A.button`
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
`,Dl=A.span`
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
`,Ol=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,kl=A.span`
    color: #fca5a5;
`,Al=A.div`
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
`,jl=A.div`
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
`,Ml=A.span`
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
`,Nl=A.div`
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
`,Pl=A.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fl=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Il=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Ll=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Rl=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,zl=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Bl=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Vl=50,Hl=160;function Ul({git:e}){let t=T(),n=(0,W.useRef)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(0),a=(0,W.useRef)(!1),[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)([]),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),v=Wl(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,W.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await ai(e,n,Vl);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,W.useCallback)(()=>s(!1),[]),w=(0,W.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,W.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,W.useEffect)(()=>{s(!1)},[e.root]),(0,W.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Zl,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(yt,{size:11}),(0,Q.jsx)(Ql,{children:y}),v===`synced`&&(0,Q.jsx)(eu,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(U,{size:9})}),v===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(eu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(eu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Q.jsx)($l,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(tu,{children:e.changed})]}),o&&c&&(0,vi.createPortal)((0,Q.jsxs)(nu,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(ru,{children:[(0,Q.jsxs)(iu,{children:[(0,Q.jsx)(yt,{size:12}),t(`git`)]}),(0,Q.jsx)(au,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),(0,Q.jsx)(ou,{title:e.root,children:e.root}),(0,Q.jsxs)(su,{children:[(0,Q.jsxs)(cu,{title:y,children:[(0,Q.jsx)(yt,{size:10}),y]}),e.upstream&&(0,Q.jsxs)(lu,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(uu,{$state:v,children:[v===`synced`&&(0,Q.jsx)(U,{size:9}),ee]})]}),e.changed>0&&(0,Q.jsxs)(du,{children:[(0,Q.jsx)(fu,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(pu,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(mu,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(hu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Hl&&w()},ref:r,children:[u.length===0&&!g&&(0,Q.jsx)(Tu,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(Kl,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(Ou,{children:t(`git_loading_commits`)}),g&&(0,Q.jsxs)(Eu,{children:[(0,Q.jsx)(`span`,{children:g}),(0,Q.jsx)(Du,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Wl(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Gl(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Kl({commit:e}){let t=Gl(e),n=t.slice(0,2);return(0,Q.jsxs)(gu,{children:[(0,Q.jsxs)(_u,{children:[(0,Q.jsx)(vu,{title:e.hash,children:e.short}),(0,Q.jsx)(yu,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(bu,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(xu,{children:`·`}),(0,Q.jsx)(ct,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Su,{children:[n.map(e=>(0,Q.jsx)(Cu,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(wu,{children:[`+`,t.length-n.length]})]})]})]})}function ql(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Jl(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Yl=`#58c982`,Xl=`#e7b341`,Zl=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Jl(Yl,50):Jl(Xl,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Jl(Yl,10):Jl(Xl,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>ql(e===`synced`?Yl:Xl)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Jl(Yl,70):Jl(Xl,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Ql=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$l=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${ql(Xl)};
`,eu=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>ql(e===`synced`?Yl:Xl)};
`,tu=A.span`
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
`,nu=A.div`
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
    ${et}
    ${L}
`,ru=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,iu=A.span`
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
`,au=A.button`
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
`,ou=A.div`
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
`,su=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,cu=A.span`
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
`,lu=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uu=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Jl(Yl,50):Jl(Xl,55)};
    background: ${({$state:e})=>e===`synced`?Jl(Yl,10):Jl(Xl,12)};
    color: ${({$state:e})=>ql(e===`synced`?Yl:Xl)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,du=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,fu=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,pu=A.div`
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
`,mu=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,hu=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,gu=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,_u=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,vu=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,yu=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bu=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,xu=A.span`
    opacity: 0.6;
`,Su=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Cu=A.span`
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
`,wu=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Tu=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Eu=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Du=A.button`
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
`,Ou=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,ku=1500,Au=20;function ju(){let e=T(),t=(0,W.useRef)(null),[n,r]=(0,W.useState)(null),[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null);(0,W.useEffect)(()=>{let e=!0,t=()=>I().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,ku);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,W.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,W.useCallback)(()=>a(!1),[]);return(0,W.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Mu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(qt,{size:11}),(0,Q.jsx)(Nu,{children:u>9?`9+`:u})]}),i&&o&&(0,vi.createPortal)((0,Q.jsxs)(Pu,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Fu,{children:[(0,Q.jsxs)(Iu,{children:[(0,Q.jsx)(qt,{size:12}),e(`background_tasks`)]}),(0,Q.jsx)(Lu,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),(0,Q.jsxs)(Ru,{children:[c.length>0&&(0,Q.jsxs)(zu,{children:[(0,Q.jsxs)(Bu,{children:[e(`index_tasks`),(0,Q.jsx)(Vu,{children:c.length})]}),c.slice(0,Au).map(e=>(0,Q.jsx)(Hu,{title:e,children:e},e)),c.length>Au&&(0,Q.jsxs)(Uu,{children:[`+`,c.length-Au]})]}),l.length>0&&(0,Q.jsxs)(zu,{children:[(0,Q.jsxs)(Bu,{children:[e(`encryption`),(0,Q.jsx)(Vu,{children:l.length})]}),l.slice(0,Au).map(e=>(0,Q.jsx)(Hu,{title:e,children:e},e)),l.length>Au&&(0,Q.jsxs)(Uu,{children:[`+`,l.length-Au]})]})]})]}),document.body)]})}var Mu=A.button`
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
`,Nu=A.span`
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
`,Pu=A.div`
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
    ${et}
    ${L}
`,Fu=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Iu=A.span`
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
`,Lu=A.button`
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
`,Ru=A.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,zu=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Bu=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Vu=A.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Hu=A.div`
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
`,Uu=A.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Wu={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`},Gu=`yafm://`,Ku={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`};function qu(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Ju(e){return`${Gu}${e===`home`?`overview`:e}`}function Yu(e){return qu(e)?Ku[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Xu(e){let t=e.trim();if(t.length===0)return null;if(!qu(t))return t;let n=Ku[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Ju(n):null}function Zu({location:e,size:t=13}){switch(Yu(e)){case`home`:return(0,Q.jsx)(jt,{size:t});case`settings`:return(0,Q.jsx)(_t,{size:t});case`recycle`:return(0,Q.jsx)(wn,{size:t});case`gallery`:return(0,Q.jsx)(V,{size:t});default:return y(e)?(0,Q.jsx)(nn,{size:t}):(0,Q.jsx)(V,{size:t})}}function Qu(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function $u(){let e=T();return t=>{let n=Yu(t);return n?e(Wu[n]):Qu(t)}}var ed=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,td=`/assets/bloom-BpfZWiaG.mp4`,nd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,rd=`/assets/drift-BRBSQL2_.mp4`,id=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,ad=`/assets/ember-CtSz0YxR.mp4`,od=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],sd=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],cd=[{id:`builtin:video:drift`,name:`drift`,url:rd,poster:nd},{id:`builtin:video:ember`,name:`ember`,url:ad,poster:id},{id:`builtin:video:bloom`,name:`bloom`,url:td,poster:ed}],ld=sd.map(e=>({...e,variants:od.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:hd(gd(e.id,t,!1)),lightUrl:hd(gd(e.id,t,!0))}))})),ud=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>od.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:hd(_d(e.id,t,!1)),lightUrl:hd(_d(e.id,t,!0))}))),dd=new Map([...ld.flatMap(e=>e.variants),...ud].map(e=>[e.id,e])),fd=new Map(cd.map(e=>[e.id,e]));function pd(e,t=`dark`){if(fd.has(e))return fd.get(e).url;let n=dd.get(e)??dd.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function md(e){return fd.has(e)}function hd(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function gd(e,t,n){return e===`dunes`?Cd(t,n):e===`tide`?wd(t,n):Sd(t,n)}function _d(e,t,n){return e===`skyline`?yd(t,n):e===`orbit`?bd(t,n):vd(t,n)}function vd({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function yd({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function bd({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function xd(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=xd(e),[o,s,c]=xd(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Sd({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Cd({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function wd({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Td=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Ed(e){return Td.test(e)}function Dd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=xe(i),o=n?.startsWith(`builtin:`)?pd(n,t):r??a,s=r===null?i===null?n!==null&&md(n):Ed(i):Ed(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??at().backgroundBlur}px) saturate(${e?.backgroundSaturation??at().backgroundSaturation}%) brightness(${e?.backgroundBrightness??at().backgroundBrightness}%)`;return(0,Q.jsxs)(Od,{"aria-hidden":!0,children:[s?(0,Q.jsx)(Ad,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,Q.jsx)(kd,{src:o,style:{filter:l}}),(0,Q.jsx)(jd,{})]})}var Od=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,kd=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Ad=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,jd=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Md({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=T(),s=(0,W.useRef)(null),[c,l]=(0,W.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,W.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,vi.createPortal)((0,Q.jsx)(Id,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(Ld,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Rd,{children:o(`protected_folder`)}),(0,Q.jsx)(zd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(Bd,{children:t.map(e=>(0,Q.jsxs)(Vd,{children:[(0,Q.jsx)(Hd,{children:e.path}),(0,Q.jsx)(Ud,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(Wd,{children:Nd(o,u,r??!1)}),(0,Q.jsx)(Gd,{children:Pd(o,u)}),(0,Q.jsx)(Kd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(qd,{children:[(0,Q.jsx)(Jd,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(Yd,{disabled:c>0,onClick:a,type:`button`,children:c>0?Fd(o,u,c):Fd(o,u,0)})]})]})}),document.body)}function Nd(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Pd(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Fd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Id=A.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${$e}
`,Ld=A.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Rd=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,zd=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Bd=A.div`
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
`,Vd=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Hd=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ud=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Wd=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Gd=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Kd=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,qd=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Jd=A.button`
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
`,Yd=A.button`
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
`;function Xd(){let e=T(),[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(null);(0,W.useEffect)(()=>(We(e=>new Promise(t=>{r.current=t,n(e)})),()=>We(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,W.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,vi.createPortal)((0,Q.jsx)(Zd,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(Qd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)($d,{children:e(`notice`)}),(0,Q.jsx)(ef,{children:t}),(0,Q.jsx)(tf,{children:(0,Q.jsx)(nf,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Zd=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${$e}
`,Qd=A.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,$d=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,ef=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,tf=A.div`
    display: flex;
    justify-content: flex-end;
`,nf=A.button`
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
`;function rf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=T(),a=(0,W.useRef)(null),o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,W.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,W.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,vi.createPortal)((0,Q.jsxs)(af,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ba).map(n=>(0,Q.jsx)(of,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ba[n](16)},n)),(0,Q.jsx)(of,{onClick:async()=>{let e=await ri([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(on,{size:13})}),r&&(0,Q.jsx)(of,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(Cn,{size:12})})]}),document.body)]})}var af=A.div`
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
    ${nt}
    transform-origin: top left;
`,of=A.button`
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
`,sf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function cf({request:e}){let t=T(),n=(0,W.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,W.useState)(`general`),[s,c]=(0,W.useState)(e.items[0]),[l,u]=(0,W.useState)(s.name),[d,f]=(0,W.useState)(yf(s,`ReadOnly`)),[p,m]=(0,W.useState)(yf(s,`Hidden`)),[g,_]=(0,W.useState)(yf(s,`Archive`)),[y,b]=(0,W.useState)(s.unixModeValue??0),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(null),[ee,E]=(0,W.useState)(null),[D,O]=(0,W.useState)(!1),te=(0,W.useRef)(!1),[k,A]=(0,W.useState)(null),[ne,re]=(0,W.useState)(0),[ie,j]=(0,W.useState)(``),[ae,M]=(0,W.useState)([]),[oe,se]=(0,W.useState)({}),[ce,ue]=(0,W.useState)(!1),[de,fe]=(0,W.useState)(!1),[N,pe]=(0,W.useState)(!1),me=(0,W.useRef)(!1),he=r&&!s.error,ge=r&&!s.directory&&!s.error,P=he&&l.trim()!==s.name,_e=he&&i&&(d!==yf(s,`ReadOnly`)||p!==yf(s,`Hidden`)||!s.directory&&g!==yf(s,`Archive`)),ve=he&&!i&&y!==(s.unixModeValue??0),ye=he&&!i&&(ve||ce&&s.directory),be=k!==null&&!mf(ae,k.tags),xe=k!==null&&ne!==k.rating,F=k!==null&&ie!==(k.comment??``),Se=k!==null&&!hf(oe,k.colors),Ce=be||xe||F||Se,we=P||_e||ye||Ce,Te=e=>{c(e),u(e.name),f(yf(e,`ReadOnly`)),m(yf(e,`Hidden`)),_(yf(e,`Archive`)),b(e.unixModeValue??0)},Ee=async()=>{if(!we||x)return!0;S(!0),w(null);try{let e=s.path;if(P){let n=await nr(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||ye){let n=await Vn({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await Un({path:e,tags:be?ae:void 0,rating:xe?ne:void 0,comment:F?ie:void 0,colors:Se?oe:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...ae],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:oe[e.name]??e.color})),colors:{...oe}})}if(P&&!_e&&!ve){let t=await q(e);t&&Te(t)}return!0}finally{S(!1)}},De=()=>Rn(),Oe=async()=>{await Ee()&&De()};(0,W.useEffect)(()=>{a===`hashes`&&!te.current&&ge&&(te.current=!0,O(!0),Bn(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,ge,s.path]),(0,W.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,Hn(s.path).then(e=>{e&&(A(e),re(e.rating),j(e.comment??``),M(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let I=async()=>{let e=await q(s.path);e&&Te(e)},ke=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Le(n,r,i)?(c(e=>({...e,iconSource:i})),le()):w(t(`could_not_change_the_properties`))};return(0,W.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),Rn()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,vi.createPortal)((0,Q.jsx)(xf,{onPointerDown:e=>{e.target===e.currentTarget&&De()},children:(0,Q.jsxs)(Sf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(Cf,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Tf,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(vf,{info:s})}),N&&(0,Q.jsx)(rf,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Q.jsxs)(Ef,{children:[(0,Q.jsx)(Of,{"aria-label":t(`name`),disabled:!he,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oe()},spellCheck:!1,value:l}),(0,Q.jsx)(kf,{children:ei(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Tf,{children:(0,Q.jsx)(V,{size:30})}),(0,Q.jsxs)(Ef,{children:[(0,Q.jsx)(Df,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(kf,{children:t(`selection`)})]})]})}),(0,Q.jsx)(Af,{}),r&&(0,Q.jsxs)(jf,{role:`tablist`,children:[(0,Q.jsx)(Mf,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(Mf,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),ge&&(0,Q.jsx)(Mf,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(Mf,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(Nf,{children:[r?s.error?(0,Q.jsx)(Ep,{children:s.error}):a===`general`?(0,Q.jsx)(lf,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:he,onRefresh:()=>void I(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,Q.jsx)(uf,{info:s,editable:he&&k!==null,allTags:k?.allTags??[],tags:ae,colors:oe,rating:ne,comment:ie,onTags:M,onColors:se,onRating:re,onComment:j}):a===`hashes`?(0,Q.jsx)(df,{hashes:ee,hashing:D}):(0,Q.jsx)(ff,{info:s,mode:y,recursive:ce,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:b}):(0,Q.jsx)(Sp,{children:e.items.map(e=>(0,Q.jsxs)(Cp,{children:[(0,Q.jsx)(wp,{title:e.path,children:e.name}),(0,Q.jsx)(Tp,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,Q.jsx)(Ep,{children:C})]}),(0,Q.jsx)(Af,{}),(0,Q.jsxs)(Dp,{children:[i&&(0,Q.jsx)(kp,{onClick:()=>void lr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Op,{}),(0,Q.jsx)(Ap,{disabled:x,onClick:()=>void Oe(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Ap,{disabled:x,onClick:De,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Ap,{disabled:x||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function lf({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=T(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Q.jsxs)(Ff,{children:[(0,Q.jsxs)(If,{children:[(0,Q.jsx)(Lf,{children:d(`general`)}),(0,Q.jsx)(Rf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,Q.jsx)(Bt,{size:12})})]}),(0,Q.jsxs)(Pf,{children:[(0,Q.jsx)(gf,{label:d(`type`),value:ei(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(gf,{label:d(`location`),value:f,wrap:!0}),(0,Q.jsx)(gf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(gf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(gf,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(gf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(gf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(gf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,Q.jsx)(gf,{label:d(`attributes`),value:(0,Q.jsxs)(dp,{children:[(0,Q.jsx)(_f,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,Q.jsx)(_f,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,Q.jsx)(_f,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,Q.jsx)(gf,{label:d(`attributes`),value:e.attributes.map(e=>bf(d,e)).join(`, `)||`—`}),(0,Q.jsx)(gf,{label:d(`created`),value:(0,Q.jsx)(pf,{value:e.created})}),(0,Q.jsx)(gf,{label:d(`modified`),value:(0,Q.jsx)(pf,{value:e.modified})}),(0,Q.jsx)(gf,{label:d(`accessed`),value:(0,Q.jsx)(pf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(Bf,{children:[(0,Q.jsxs)(Vf,{children:[(0,Q.jsx)(`span`,{children:d(`free_space`)}),(0,Q.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,Q.jsx)(Hf,{children:(0,Q.jsx)(Uf,{$tone:t(m),$width:Math.round(m*100)})}),(0,Q.jsxs)(Wf,{children:[Math.round((1-m)*100),`%`]})]})]})}function uf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=T(),[f,p]=(0,W.useState)(``),[m,h]=(0,W.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(Ff,{children:[(0,Q.jsx)(If,{children:(0,Q.jsx)(Lf,{children:d(`details`)})}),(0,Q.jsxs)(Pf,{children:[(0,Q.jsx)(gf,{label:d(`type`),value:ei(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(gf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(gf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(gf,{label:d(`permissions`),value:(0,Q.jsx)(pp,{children:e.unixMode})})]}),(0,Q.jsxs)(Gf,{children:[(0,Q.jsx)(Kf,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(Jf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(Yf,{children:[(0,Q.jsx)(po,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(Xf,{$color:n,$ink:Po(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(U,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(qf,{children:[(0,Q.jsx)(po,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)(Zf,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(Qf,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(on,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(Gf,{children:[(0,Q.jsx)(Kf,{children:d(`rating`)}),(0,Q.jsx)($f,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(ep,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(tn,{size:16})},e))})]}),(0,Q.jsxs)(Gf,{children:[(0,Q.jsx)(Kf,{children:d(`comment`)}),(0,Q.jsx)(tp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function df({hashes:e,hashing:t}){let n=T(),[r,i]=(0,W.useState)(``);if(t||!e)return(0,Q.jsxs)(mp,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Ep,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(Pf,{children:a.map(e=>(0,Q.jsx)(gf,{label:e.name,value:(0,Q.jsxs)(hp,{children:[(0,Q.jsx)(gp,{children:e.value}),(0,Q.jsx)(_p,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(vn,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(vp,{children:[(0,Q.jsx)(yp,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(bp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(xp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function ff({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=T(),c=(0,W.useMemo)(()=>sf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>sf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=sf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(Ff,{children:[(0,Q.jsx)(If,{children:(0,Q.jsx)(Lf,{children:s(`permissions`)})}),(0,Q.jsxs)(Pf,{children:[(0,Q.jsx)(gf,{label:s(`permissions`),value:(0,Q.jsx)(pp,{children:c})}),e.owner&&(0,Q.jsx)(gf,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(gf,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(Gf,{children:[(0,Q.jsx)(Kf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(np,{children:[(0,Q.jsx)(rp,{children:s(e)}),(0,Q.jsx)(ip,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(Gf,{children:[(0,Q.jsxs)(ap,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(op,{children:[(0,Q.jsx)(cp,{}),(0,Q.jsx)(cp,{children:s(`read`)}),(0,Q.jsx)(cp,{children:s(`write`)}),(0,Q.jsx)(cp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(sp,{children:[(0,Q.jsx)(cp,{children:s(e)}),sf.filter(t=>t.group===e).map(e=>(0,Q.jsx)(cp,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(Gf,{children:(0,Q.jsx)(_f,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function pf({value:e}){let t=(0,W.useSyncExternalStore)(fe,Ee),n=d(e),r=o(e,t);return(0,Q.jsxs)(`span`,{children:[n,r!==n&&(0,Q.jsxs)(zf,{children:[` · `,r]})]})}function mf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function hf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function gf({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(lp,{children:e}),(0,Q.jsx)(up,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function _f({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(fp,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function vf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=de(n),i=N(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:t.slice(5),size:30}):r?(0,Q.jsx)(wf,{alt:``,src:r}):i?(0,Q.jsx)(wf,{alt:``,src:i}):e.directory?(0,Q.jsx)(V,{size:30}):(0,Q.jsx)(Xt,{size:30})}function yf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function bf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var xf=A.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${$e}
`,Sf=A.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Cf=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,wf=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Tf=A.button`    display: grid;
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
`,Ef=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Df=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Of=A.input`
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
`,kf=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Af=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,jf=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Mf=A.button`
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
`,Nf=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Pf=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Ff=A.div`
    display: flex;
    flex-direction: column;
`,If=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Lf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Rf=A.button`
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
`,zf=A.span`
    color: var(--text-muted);
`,Bf=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Vf=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Hf=A.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Uf=A.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Wf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Gf=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Kf=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,qf=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Jf=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Yf=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Xf=A.button`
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
`,Zf=A.input`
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
`,Qf=A.button`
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
`,$f=A.div`
    display: flex;
    gap: 2px;
`,ep=A.button`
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
`,tp=A.textarea`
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
`,np=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,rp=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,ip=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,ap=A.button`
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
`,op=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,sp=A.div`
    display: contents;
`,cp=A.div`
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
`,lp=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,up=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,dp=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,fp=A.label`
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
`,pp=A.span`
    font-family: var(--font-mono);
`,mp=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,hp=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,gp=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,_p=A.button`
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
`,vp=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,yp=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,bp=A.input`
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
`,xp=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Sp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Cp=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,wp=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Ep=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Dp=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Op=A.div`
    flex: 1;
`,kp=A.button`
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
`,Ap=A.button`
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
`,jp=`yafm.conflicts.last`;function Mp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Np({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=T(),c=(r?Mp(Ie(jp)):null)??Mp(n),[l,u]=(0,W.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,W.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,W.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,vi.createPortal)((0,Q.jsx)(Fp,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Q.jsxs)(Ip,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(Lp,{children:[(0,Q.jsx)(Rp,{children:a??s(`copy_conflicts`)}),(0,Q.jsx)(zp,{children:o??(0,Q.jsxs)(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(Kp,{children:s(`apply_to_all`)}),(0,Q.jsx)(tm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(tm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,Q.jsx)(tm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,Q.jsx)(Bp,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(Vp,{children:[(0,Q.jsxs)(Hp,{children:[(0,Q.jsxs)(Up,{title:e.source,children:[(0,Q.jsx)(Pp,{directory:e.directory,path:e.source}),(0,Q.jsx)(qp,{children:e.name})]}),(0,Q.jsx)(Wp,{children:`→`}),(0,Q.jsxs)(Up,{title:e.destination,children:[(0,Q.jsx)(Pp,{directory:e.directory,path:e.destination}),(0,Q.jsx)(qp,{children:e.name})]}),e.samePath?(0,Q.jsx)(Yp,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(Jp,{$older:!1,$newer:!1}):(0,Q.jsx)(Jp,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(Xp,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(Zp,{children:s(`source`)}),(0,Q.jsx)(Zp,{children:s(`destination`)}),(0,Q.jsxs)(Qp,{children:[s(`modified`),n&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)($p,{$new:a,children:d(e.sourceModified)}),(0,Q.jsx)($p,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,Q.jsxs)(Qp,{children:[s(`created`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)($p,{$new:o,children:d(e.sourceCreated)}),(0,Q.jsx)($p,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Qp,{children:s(`size`)}),(0,Q.jsx)($p,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,Q.jsx)($p,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,Q.jsxs)(em,{children:[(0,Q.jsx)(tm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(tm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Q.jsx)(tm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(nm,{children:[(0,Q.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(rm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(Yp,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(im,{children:[(0,Q.jsx)(am,{}),(0,Q.jsx)(om,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Q.jsx)(om,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Te(jp,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Pp({path:e,directory:t}){let n=N(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(V,{size:22}):(0,Q.jsx)(Xt,{size:22})}var Fp=A.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${$e}
`,Ip=A.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Lp=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Rp=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,zp=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Bp=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Vp=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Hp=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Up=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Wp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Gp=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Kp=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,qp=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jp=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Yp=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Xp=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Zp=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Qp=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,$p=A.span`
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
`,em=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,tm=A.button`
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
`,nm=A.div`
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
`,rm=A.button`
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
`,im=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,am=A.div`
    flex: 1;
`,om=A.button`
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
`;function sm(){let e=T(),[t,n]=(0,W.useState)(null);(0,W.useEffect)(()=>E.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(Ke,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function cm(){let e=T(),[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(``),a=(0,W.useRef)(null),o=(0,W.useRef)(null);(0,W.useEffect)(()=>(Ue((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ue(null)),[]),(0,W.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,vi.createPortal)((0,Q.jsx)(lm,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(um,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(dm,{children:e(`archive_password`)}),(0,Q.jsx)(fm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(pm,{title:t.archive,children:t.archive}),(0,Q.jsx)(mm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(hm,{children:[(0,Q.jsx)(gm,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(_m,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var lm=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${$e}
`,um=A.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,dm=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,fm=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,pm=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mm=A.input`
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
`,hm=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,gm=A.button`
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
`,_m=A(gm)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function vm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=T(),v=(0,W.useRef)(null),y=c??_(`search_this_folder`);(0,W.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(ym,{children:[(0,Q.jsx)($t,{}),(0,Q.jsx)(bm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(xm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(Sm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(U,{size:12})}),(0,Q.jsx)(Sm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(Ut,{size:12})}),(0,Q.jsx)(Sm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(Ut,{size:12})})]}),(0,Q.jsx)(Cm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(Cm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(wm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(B,{size:12}):(0,Q.jsx)(Zt,{size:12})}),(0,Q.jsx)(Sm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(Cn,{size:12})})]})}var ym=A.div`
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
    ${Be}
`,bm=A.input`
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
`,xm=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Sm=A.button`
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
`,Cm=A.button`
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
`,wm=A(Cm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Tm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=T(),s=Z(),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(``),[f,p]=(0,W.useState)([]),[m,h]=(0,W.useState)(0),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(!As(e)){x(null);return}let t=js(e);if(!t){x(null);return}let n=!0;return ws().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,W.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,W.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,W.useEffect)(()=>{c&&S.current?.select()},[c]),(0,W.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,W.useEffect)(()=>{if(!c){p([]);return}let e=km(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{he(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let D=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,W.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(Fm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Q.jsxs)(zm,{children:[(0,Q.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?D(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,Q.jsx)(Bm,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(Cn,{size:12})}),(0,Q.jsx)(Bm,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(U,{size:14})})]}),f.length>0&&g&&(0,vi.createPortal)((0,Q.jsx)(Im,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Q.jsxs)(Lm,{$active:t===m,onClick:t=>D(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Q.jsx)(Go,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(Rm,{children:e.name})]},e.path))}),document.body)]});let O=t?[{label:t,path:e,icon:n}]:Em(e,b)??Om(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Am,{onClick:ee,title:o(`click_to_type_a_path`),children:O.map((t,n)=>(0,Q.jsxs)(jm,{$last:n===O.length-1,children:[n>0&&(0,Q.jsx)(Nm,{children:(0,Q.jsx)(Ut,{size:9})}),(0,Q.jsxs)(Pm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(Mm,{children:(0,Q.jsx)(Ga,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(Mm,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Q.jsx)(Pe,{items:[{label:o(`open`),icon:(0,Q.jsx)(Jt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(on,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(vn,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...qu(v.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(wt,{size:14}),onSelect:()=>void dr(v.path)},{label:o(`properties`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>void cr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Em(e,t){let n=js(e);if(!n)return null;let r=Ms(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(_n,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Dm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Om(e,t){let r=Dm(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function km(e){if(qu(e)||As(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Am=A.div`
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
`,jm=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Mm=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Nm=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Pm=A.button`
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
`,Fm=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Im=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${et}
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
`,Lm=A.button`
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
`,Rm=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zm=A.div`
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
`,Bm=A.button`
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
`;function Vm({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,W.useState)([]),x=T(),[S,C]=(0,W.useState)(null),w=Z();(0,W.useEffect)(()=>{Ge().then(e=>{C(e),b(Ha(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,W.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,Q.jsxs)(Ym,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(Xm,{children:[!f.includes(`home`)&&(0,Q.jsxs)(th,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Pr(e)),title:x(`overview`),type:`button`,children:[(0,Q.jsx)(Mt,{}),(0,Q.jsx)(rh,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,Q.jsxs)(th,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Pr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(wn,{}),(0,Q.jsx)(rh,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,Q.jsxs)(th,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Pr(e)),title:x(`gallery`),type:`button`,children:[(0,Q.jsx)(At,{}),(0,Q.jsx)(rh,{children:x(`gallery`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,Q.jsxs)(Qm,{children:[(0,Q.jsxs)(th,{as:`div`,$active:!1,children:[(0,Q.jsx)(nh,{children:(0,Q.jsx)(Wa,{panel:e,size:16})}),(0,Q.jsx)(rh,{children:x(e.title)})]}),(0,Q.jsx)($m,{children:(0,Q.jsxs)(eh,{children:[e.kind===`quick`&&ee(e).map(e=>(0,Q.jsxs)(th,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Pr(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Ga,{place:e}),(0,Q.jsx)(rh,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=qr(w,e.path);return(0,Q.jsxs)(th,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Pr(t)):void je(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,Q.jsx)(Ga,{place:t}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(rh,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,Q.jsx)(Wm,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)(th,{$active:D&&n(o,e.name),onClick:t=>g(e.name,Pr(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(gt,{}),(0,Q.jsxs)(rh,{children:[u(e),(0,Q.jsxs)(ih,{children:[h(e.freeSpace),` free`]}),(0,Q.jsx)(ah,{children:(0,Q.jsx)(oh,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,Q.jsx)(Km,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,Q.jsx)(Gm,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,Q.jsx)(qm,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,Q.jsx)(Zm,{children:(0,Q.jsxs)(th,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Pr(e)),title:x(`settings`),type:`button`,children:[(0,Q.jsx)(_t,{}),(0,Q.jsx)(rh,{children:x(`settings`)})]})})]})}var Hm=10,Um=40;function Wm({historyVersion:e=0,onNavigate:t}){let n=T(),[r,i]=(0,W.useState)(null),a=Z();return(0,W.useEffect)(()=>{me().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=qr(a,e.path);return(0,Q.jsxs)(th,{$active:!1,onClick:n=>t(e.path,Pr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Ga,{place:r}):(0,Q.jsx)(Go,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(rh,{children:r?.name||e.name})]},e.path)})}function Gm({onNavigate:e}){let t=T(),[n,r]=(0,W.useState)(null);(0,W.useEffect)(()=>{ws().then(r,()=>r([]))},[]),(0,W.useEffect)(()=>E.on(e=>{let t=e;t.type===`share.peers`&&t.data?.peers&&r(t.data.peers)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)(th,{as:`div`,$active:!1,children:(0,Q.jsx)(rh,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)(th,{$active:!1,onClick:r=>e(Ms(t.id,n.id),Pr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(_n,{size:16}),(0,Q.jsxs)(rh,{children:[n.name,(0,Q.jsx)(ih,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Km({favorites:e,onNavigate:t}){let n=T(),r=Z();return e.length===0?(0,Q.jsx)(th,{as:`div`,$active:!1,children:(0,Q.jsx)(rh,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=qr(r,e.path);return(0,Q.jsxs)(th,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Pr(n)):void je(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Ga,{place:n}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(rh,{children:n?.name||e.name})]},e.path)})})}function qm({path:e,onNavigate:t}){let[r,i]=(0,W.useState)(null);(0,W.useEffect)(()=>{e&&(i(null),he(e,!1).then(i,()=>i(null)))},[e]),(0,W.useEffect)(()=>{if(e&&E.available)return E.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&he(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Hm),s=a.filter(e=>!e.isDirectory).slice(0,Um);return(0,Q.jsxs)(Q.Fragment,{children:[o.map(e=>(0,Q.jsx)(Jm,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,Q.jsx)(Jm,{entry:e,onNavigate:t},e.fullPath))]})}function Jm({entry:e,onNavigate:t}){let n=Z(),r=qr(n,e.fullPath);return(0,Q.jsxs)(th,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Pr(n)):void je(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Ga,{place:r}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(rh,{children:r?.name||e.name})]})}var Ym=A.aside`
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

    &:not(:hover):not(:focus-within) ${()=>ih},
    &:not(:hover):not(:focus-within) ${()=>ah} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Xm=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Zm=A(Xm)`
    margin-top: auto;
`,Qm=A.div`
    display: flex;
    flex-direction: column;
`,$m=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Ym}:hover ${Qm}:hover > &,
    ${Ym}:focus-within ${Qm}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,eh=A.div`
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
`,th=A.button`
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
`,nh=A.span`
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
`,rh=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ih=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ah=A.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,oh=A.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function sh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=$u(),s=(0,W.useRef)(null),c=r;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,Q.jsxs)(ch,{ref:s,children:[(0,Q.jsx)(lh,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(en,{size:15})}),n&&(0,Q.jsxs)(uh,{children:[(0,Q.jsxs)(dh,{children:[(0,Q.jsxs)(fh,{children:[(0,Q.jsx)(en,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(ph,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),e.length===0?(0,Q.jsx)(yh,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(mh,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Yu(n);return(0,Q.jsxs)(hh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(Zu,{location:n}),(0,Q.jsxs)(gh,{children:[(0,Q.jsx)(_h,{children:o(n)}),(0,Q.jsx)(vh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var ch=A.div`
    position: relative;
    display: flex;
`,lh=A.button`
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
`,uh=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${et}
    ${L}
`,dh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,fh=A.span`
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
`,ph=A.button`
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
`,mh=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,hh=A.button`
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
`,gh=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,_h=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vh=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yh=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,bh=A.span`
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
`;function xh({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=(0,W.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,Q.jsxs)(Ch,{ref:o,children:[(0,Q.jsxs)(wh,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,Q.jsx)(qt,{size:13}),c>0&&(0,Q.jsx)(bh,{children:c>9?`9+`:c})]}),n&&(0,Q.jsxs)(Th,{children:[(0,Q.jsxs)(Eh,{children:[(0,Q.jsxs)(Dh,{children:[(0,Q.jsx)(qt,{size:12}),a(`status_center`)]}),(0,Q.jsxs)(Oh,{children:[(0,Q.jsx)(kh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,Q.jsx)(Ah,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]})]}),e.length===0?(0,Q.jsx)(Mh,{children:a(`no_operations_yet`)}):(0,Q.jsx)(jh,{children:e.map(e=>(0,Q.jsx)(Sh,{task:e},e.id))})]})]})}function Sh({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,Q.jsxs)(Nh,{children:[(0,Q.jsxs)(Ph,{children:[(0,Q.jsx)(Fh,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(U,{size:10}):e.state===`failed`?(0,Q.jsx)(Cn,{size:10}):(0,Q.jsx)(Ih,{})}),(0,Q.jsx)(Lh,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,Q.jsxs)(Rh,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(Rh,{children:[e.done,` / `,e.total]})]}),i&&(0,Q.jsx)(zh,{children:(0,Q.jsx)(Bh,{$percent:r,$indeterminate:t===0})}),e.error&&(0,Q.jsx)(Vh,{children:e.error})]})}var Ch=A.div`
    position: relative;
    display: flex;
`,wh=A.button`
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
`,Th=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${et}
    ${L}
`,Eh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Dh=A.span`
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
`,Oh=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,kh=A.button`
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
`,Ah=A.button`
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
`,jh=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Mh=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Nh=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${$e}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Ph=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Fh=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Ih=A.span`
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
`,Lh=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rh=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,zh=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Bh=A.div`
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
`,Vh=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Hh(){if(!E.available)return[];try{return(await R.readBlock(`/history`)).rows.map(e=>{let t=Wh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function Uh(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function Wh(e){return typeof e==`string`?e:``}function Gh({open:e,onOpenChange:t,shortcut:n=``}){let r=T(),[i,a]=(0,W.useState)([]),[o,s]=(0,W.useState)(!1),c=(0,W.useRef)(null),l=t,u=()=>void Hh().then(a,()=>a([]));(0,W.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Uh(e),u()}finally{s(!1)}};return(0,Q.jsxs)(Jh,{ref:c,children:[(0,Q.jsx)(Yh,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)(sn,{size:14})}),e&&(0,Q.jsxs)(Xh,{children:[(0,Q.jsxs)(Zh,{children:[(0,Q.jsxs)(Qh,{children:[(0,Q.jsx)(sn,{size:12}),r(`history`)]}),(0,Q.jsx)($h,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),i.length===0?(0,Q.jsx)(cg,{children:r(`no_operations_yet`)}):(0,Q.jsx)(eg,{children:i.map(e=>(0,Q.jsxs)(tg,{children:[(0,Q.jsxs)(ng,{children:[(0,Q.jsxs)(rg,{children:[(0,Q.jsx)(qh,{label:e.label}),Kh(r,e.label)]}),(0,Q.jsx)(ig,{children:m(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(ag,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(og,{children:(0,Q.jsx)(sg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Kh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function qh({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(wn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(vn,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(rn,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(nn,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(on,{size:13}):(0,Q.jsx)(Jt,{size:13})}var Jh=A.div`
    position: relative;
    display: flex;
`,Yh=A.button`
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
`,Xh=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${et}
    ${L}
`,Zh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Qh=A.span`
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
`,$h=A.button`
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
`,eg=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,tg=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,ng=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,rg=A.span`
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
`,ig=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ag=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,og=A.div`
    display: flex;
    justify-content: flex-end;
`,sg=A.button`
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
`,cg=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,lg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(lg||{}),ug=[0,1],dg=[1,0],fg=[2,3],pg=[3,2],mg={L:ug,M:dg,Q:fg,H:pg},hg=/^\d*$/,gg=/^[A-Z0-9 $%*+./:-]*$/,_g=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,vg=1,yg=40,bg=3,xg=3,Sg=40,Cg=10,wg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Tg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Eg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<vg||e>yg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,lg.Timing),this.setFunctionModule(e,6,e%2==0,lg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Og(r,e));this.setFunctionModule(8,7,Og(r,6)),this.setFunctionModule(8,8,Og(r,7)),this.setFunctionModule(7,8,Og(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Og(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Og(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Og(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Og(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,lg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,lg.Alignment)}setFunctionModule(e,t,n,r=lg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Ug(t,n))throw RangeError(`Invalid argument`);let r=Tg[n[0]][t],i=wg[n[0]][t],a=Math.floor(Hg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Wg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Gg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Hg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Og(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=bg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Sg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Sg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=bg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Sg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Sg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=xg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Cg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Dg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Og(e,t){return!!(e>>>t&1)}var kg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Ag=[1,10,12,14],jg=[2,9,11,13],Mg=[4,8,16,16];function Ng(e,t){return e[Math.floor((t+7)/17)+1]}function Pg(e){let t=[];for(let n of e)Dg(n,8,t);return new kg(Mg,e.length,t)}function Fg(e){if(!Rg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Dg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new kg(Ag,e.length,t)}function Ig(e){if(!zg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=_g.indexOf(e.charAt(n))*45;r+=_g.indexOf(e.charAt(n+1)),Dg(r,11,t)}return n<e.length&&Dg(_g.indexOf(e.charAt(n)),6,t),new kg(jg,e.length,t)}function Lg(e){return e===``?[]:Rg(e)?[Fg(e)]:zg(e)?[Ig(e)]:[Pg(Vg(e))]}function Rg(e){return hg.test(e)}function zg(e){return gg.test(e)}function Bg(e,t){let n=0;for(let r of e){let e=Ng(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Vg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Hg(e){if(e<vg||e>yg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Ug(e,t){return Math.floor(Hg(e)/8)-wg[t[0]][e]*Tg[t[0]][e]}function Wg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Kg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Kg(n,2)}return t}function Gg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Kg(t,e))}return n}function Kg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function qg(e,t,n=1,r=40,i=-1,a=!0){if(!(vg<=n&&n<=r&&r<=yg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Ug(o,t)*8,i=Bg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[dg,fg,pg])a&&s<=Ug(o,e)*8&&(t=e);let c=[];for(let t of e){Dg(t.mode[0],4,c),Dg(t.numChars,Ng(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Ug(o,t)*8;Dg(0,Math.min(4,l-c.length),c),Dg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Dg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Eg(o,t,u,i)}function Jg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Lg(e):Array.isArray(e)?[Pg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=qg(c,mg[n],i,a,o,r),u=Yg({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Yg(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=lg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Xg(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Zg(e,t={}){let n=Jg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Xg(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Xg(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Qg({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=T(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(null),d=r;(0,W.useEffect)(()=>{if(!t)return;let e=()=>void bs().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,W.useEffect)(()=>{let e=()=>void bs().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,Q.jsxs)($g,{ref:u,children:[(0,Q.jsxs)(e_,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,Q.jsx)(_n,{size:15}),o&&o.shares.length>0&&(0,Q.jsx)(bh,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,Q.jsxs)(t_,{children:[(0,Q.jsxs)(n_,{children:[(0,Q.jsxs)(r_,{children:[(0,Q.jsx)(Vt,{size:12}),a(`share`)]}),(0,Q.jsx)(i_,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),(0,Q.jsxs)(a_,{children:[(0,Q.jsxs)(o_,{children:[(0,Q.jsx)(mn,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Q.jsx)(d_,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Q.jsx)(f_,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Q.jsxs)(p_,{children:[(0,Q.jsxs)(m_,{children:[(0,Q.jsx)(h_,{title:e.path,children:e.name}),(0,Q.jsx)(__,{disabled:c,onClick:()=>void f(()=>Ss(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Q.jsx)(Cn,{size:10})})]}),(0,Q.jsx)(g_,{title:e.path,children:e.path}),(0,Q.jsxs)(v_,{children:[(0,Q.jsxs)(y_,{$active:e.mode===`client`,onClick:()=>void f(()=>Cs(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(mn,{size:11}),a(`app`)]}),(0,Q.jsxs)(y_,{$active:e.mode===`web`,onClick:()=>void f(()=>Cs(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(St,{size:11}),a(`web`)]})]})]},e.id)),(0,Q.jsxs)(b_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>xs(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(on,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Q.jsxs)(x_,{children:[(0,Q.jsxs)(S_,{children:[(0,Q.jsx)(St,{size:12}),a(`browser_access`)]}),(0,Q.jsxs)(c_,{children:[(0,Q.jsx)(l_,{children:o.urls.map(e=>(0,Q.jsx)(C_,{onClick:()=>void j(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Q.jsx)(s_,{value:o.preferredUrl})]}),(0,Q.jsx)(d_,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var $g=A.div`
    position: relative;
    display: flex;
`,e_=A.button`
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
`,t_=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${et}
    ${L}
`,n_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,r_=A.span`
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
`,i_=A.button`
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
`,a_=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,o_=A.div`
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
`;function s_({value:e}){let t=T(),n=(0,W.useMemo)(()=>Zg(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(u_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var c_=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,l_=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,u_=A.div`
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
`,d_=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,f_=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,p_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,m_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,h_=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,g_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,__=A.button`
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
`,v_=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,y_=A.button`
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
`,b_=A.button`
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
`,x_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,S_=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,C_=A.button`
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
`;function w_(){let e=T();return(0,Q.jsx)(T_,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var T_=A.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function E_({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=T(),[u,d]=(0,W.useState)(!1),f=o??u,p=s??d,m=(0,W.useRef)(null);(0,W.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,W.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Ks.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,Q.jsxs)(D_,{ref:m,children:[(0,Q.jsx)(O_,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,Q.jsx)(Et,{size:14}):(0,Q.jsx)(xt,{size:14})}),f&&(0,Q.jsxs)(k_,{children:[(0,Q.jsxs)(A_,{children:[(0,Q.jsx)(pt,{size:11}),l(`view`)]}),(0,Q.jsxs)(M_,{children:[(0,Q.jsxs)(N_,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Q.jsx)(xt,{size:12}),` `,l(`list`)]}),(0,Q.jsxs)(N_,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Q.jsx)(Et,{size:12}),` `,l(`grid`)]})]}),(0,Q.jsxs)(A_,{children:[(0,Q.jsx)(xt,{size:11}),l(`list_icon_size`)]}),(0,Q.jsxs)(P_,{children:[(0,Q.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Q.jsxs)(F_,{children:[e.iconSize,`px`]})]}),(0,Q.jsxs)(A_,{children:[(0,Q.jsx)(Et,{size:11}),l(`grid_size`)]}),(0,Q.jsxs)(P_,{children:[(0,Q.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Q.jsxs)(F_,{children:[e.gridSize,`px`]})]}),(0,Q.jsxs)(A_,{children:[(0,Q.jsx)(Wt,{size:11}),l(`columns`),(0,Q.jsx)(w_,{}),(0,Q.jsx)(j_,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),Ks.map(e=>(0,Q.jsxs)(I_,{children:[(0,Q.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,Q.jsxs)(I_,{children:[(0,Q.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,Q.jsxs)(A_,{children:[(0,Q.jsx)(Zt,{size:11}),l(`preview_panel`),(0,Q.jsx)(w_,{})]}),(0,Q.jsxs)(I_,{children:[(0,Q.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var D_=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,O_=A.button`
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
`,k_=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${et}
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
`,A_=A.div`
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
`,j_=A.button`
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
`,M_=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,N_=A.button`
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
`,P_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,F_=A.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,I_=A.label`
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
`,L_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),R_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),z_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),B_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),V_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),H_=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function U_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:E,canDetails:O,onToggleDetails:te,shortcuts:k,currentFolder:A}){let ne=T(),re=D(),ie=M(),[j,ae]=(0,W.useState)({left:!1,right:!1}),[oe,se]=(0,W.useState)(null),[ce,le]=(0,W.useState)(null),ue=(0,W.useRef)(null),de=(0,W.useRef)(null),fe=(0,W.useRef)(null),N=(0,W.useCallback)(()=>{let e=de.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ae(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,W.useEffect)(()=>{N();let e=de.current;if(!e)return;let t=new ResizeObserver(N);return t.observe(e),()=>t.disconnect()},[N,e.length]),(0,W.useEffect)(()=>()=>{ue.current&&window.clearTimeout(ue.current.timer)},[]),(0,W.useEffect)(()=>{fe.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let pe=e=>de.current?.scrollBy({left:e,behavior:`smooth`}),me=()=>{ue.current&&window.clearTimeout(ue.current.timer),ue.current=null,le(null)};return(0,Q.jsxs)(q_,{children:[(0,Q.jsx)(J_,{children:(0,Q.jsx)(mn,{size:19})}),(0,Q.jsxs)(Y_,{children:[j.left&&(0,Q.jsx)(Z_,{onClick:()=>pe(-180),title:ne(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(L_,{})}),(0,Q.jsx)(X_,{onScroll:N,onWheel:e=>{let t=de.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:de,children:e.map(e=>(0,Q.jsxs)(Q_,{$active:e.id===t,$dragging:oe===e.id,$dropTarget:ce===e.id,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Jo(t.dataTransfer)||!W_(e)||(t.preventDefault(),ue.current?.id===e.id))return;me(),le(e.id);let n=window.setTimeout(()=>{i(e.id),ue.current=null},500);ue.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(ue.current?.id===e.id||ce===e.id)&&me()},onDragEnd:()=>{se(null),me()},onDragOver:t=>{(oe||Jo(t.dataTransfer)&&W_(e))&&(t.preventDefault(),Jo(t.dataTransfer)&&(t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`))},onDragStart:()=>se(e.id),onDrop:t=>{if(t.preventDefault(),oe)s(oe,e.id);else if(W_(e)&&Jo(t.dataTransfer)){let{paths:n,move:r}=Yo(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}se(null),me()},onClick:()=>i(e.id),ref:e.id===t?fe:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(G_,{tab:e}),(0,Q.jsx)($_,{children:e.title}),e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ev,{children:`|`}),(0,Q.jsx)(K_,{place:e.partner.place}),(0,Q.jsx)($_,{children:e.partner.title})]}),(0,Q.jsx)(tv,{"data-shortcut":Lr(k.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:ne(`close_tab`),children:(0,Q.jsx)(z_,{})})]},e.id))}),j.right&&(0,Q.jsx)(Z_,{onClick:()=>pe(180),title:ne(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(R_,{})}),(0,Q.jsx)(nv,{"data-shortcut":Lr(k.newTab),onClick:o,title:ne(`new_tab`),type:`button`,children:(0,Q.jsx)(on,{size:13})})]}),(0,Q.jsx)(rv,{...ie}),(0,Q.jsxs)(iv,{children:[(0,Q.jsx)(ov,{$active:C,"data-shortcut":Lr(k.splitView),disabled:!w,onClick:ee,title:ne(C?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(Wt,{size:15})}),(0,Q.jsx)(ov,{$active:E,"data-shortcut":Lr(k.detailsPanel),disabled:!O,onClick:te,title:ne(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(pt,{size:15})}),(0,Q.jsxs)(av,{$active:x,"data-shortcut":Lr(k.fileTray),onClick:S,title:ne(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)(Pt,{size:14}),b>0&&(0,Q.jsx)(bh,{children:b>9?`9+`:b})]}),(0,Q.jsx)(sh,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:Lr(k.closedTabsPanel)}),(0,Q.jsx)(Gh,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:Lr(k.historyPanel)}),(0,Q.jsx)(Qg,{currentFolder:A,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:Lr(k.sharePanel)}),(0,Q.jsx)(xh,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:Lr(k.statusCenter)}),(0,Q.jsx)(E_,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:Lr(k.viewMenu)}),(0,Q.jsx)(sv,{onClick:re.minimize,title:ne(`minimize`),type:`button`,children:(0,Q.jsx)(B_,{})}),(0,Q.jsx)(sv,{onClick:re.toggleMaximize,title:re.maximized?ne(`restore`):ne(`maximize`),type:`button`,children:re.maximized?(0,Q.jsx)(H_,{}):(0,Q.jsx)(V_,{})}),(0,Q.jsx)(cv,{onClick:re.close,title:ne(`close`),type:`button`,children:(0,Q.jsx)(z_,{})})]})]})}function W_(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function G_({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(jt,{size:13});case`settings`:return(0,Q.jsx)(_t,{size:13});case`recycle`:return(0,Q.jsx)(wn,{size:13});default:return e.archive?(0,Q.jsx)(nn,{size:13}):(0,Q.jsx)(K_,{place:e.place})}}function K_({place:e}){return e?(0,Q.jsx)(Ga,{place:e,size:13}):(0,Q.jsx)(V,{size:13})}var q_=A.header`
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
`,J_=A.span`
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
`,Y_=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,X_=A.div`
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
`,Z_=A.button`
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
`,Q_=A.button`
    display: flex;
    align-items: center;
    gap: 7px;
    width: ${({$split:e})=>e?`300px`:`176px`};
    height: 32px;
    flex: 0 0 auto;
    padding: 0 6px 0 10px;
    border: 1px solid ${({$dropTarget:e,$active:t})=>e?`var(--accent-primary)`:t?`var(--border-color)`:`transparent`};
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`transparent`};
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
`,$_=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ev=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,tv=A.span`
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
`,nv=A.button`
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
`,rv=A.div`
    flex: 1;
    min-width: 28px;
`,iv=A.div`
    display: flex;
    flex-shrink: 0;
`,av=A.button`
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
`,ov=A.button`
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
`,sv=A.button`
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
`,cv=A(sv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function lv(){let[e,t]=(0,W.useState)(null),n=(0,W.useRef)(null),r=(0,W.useRef)(void 0);return(0,W.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,vi.createPortal)((0,Q.jsx)(uv,{tooltip:e}),document.body):null}function uv({tooltip:e}){let t=(0,W.useRef)(null),[n,r]=(0,W.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,W.useState)(()=>e.bottom+6);return(0,W.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(dv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(fv,{children:e.text}),e.shortcut&&(0,Q.jsx)(pv,{children:e.shortcut})]})}var dv=A.div`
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
    ${$e}
`,fv=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,pv=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,mv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function hv(e){return`"${e.replaceAll(`"`,``)}"`}function gv(e){let t=document.documentElement.style;for(let n of mv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${hv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function _v(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function vv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=T(),a=(0,W.useRef)(null);return(0,W.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,vi.createPortal)((0,Q.jsx)(yv,{children:(0,Q.jsxs)(bv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(xv,{children:[(0,Q.jsx)(_n,{size:15}),i(`pair_for_sharing`)]}),(0,Q.jsx)(Sv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Q.jsx)(Cv,{children:t}),(0,Q.jsx)(wv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Tv,{children:[(0,Q.jsx)(Ev,{onClick:r,type:`button`,children:i(`reject`)}),(0,Q.jsx)(Dv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var yv=A.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${$e}
`,bv=A.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${it}
`,xv=A.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Sv=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Cv=A.div`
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
`,wv=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Tv=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Ev=A.button`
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
`,Dv=A(Ev)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Ov=A.button`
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
`,kv=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Av=`modulepreload`,jv=function(e){return`/`+e},Mv={},Nv=function(e){return e.pathname.endsWith(`.css`)},Pv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Fv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=jv(t,n);let r=s(t),i=Nv(r);return Pv(Mv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Av,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Iv=(0,W.lazy)(()=>Fv(()=>import(`./OverviewView-D8KimpJP.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),Lv=(0,W.lazy)(()=>Fv(()=>import(`./SettingsView-COgseh08.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5,6]))),Rv=(0,W.lazy)(()=>Fv(()=>import(`./GalleryView-XmIEWKTO.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2,5]))),zv=(0,W.lazy)(()=>Fv(()=>import(`./RecycleView-Cn7OfWJw.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5,6]))),Bv=0,Vv=new Set;function Hv(e){Vv.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var Uv=20,Wv=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Gv(e){return e.history[e.index]??Ju(`home`)}function Kv(e){return Yu(Gv(e))??`files`}function qv(e){let t=Gv(e);return Yu(t)?``:e.listing?.path||t}function Jv(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Kv(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Yv(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Xv(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||F().iconSize,gridSize:e.view?.gridSize||t.gridSize||F().gridSize,sort:e.view?.sort??F().sort,sortDescending:e.view?.sortDescending??F().sortDescending,columns:t.columns??F().columns??[]}}function Zv(e=Ju(`home`)){return Bv+=1,{id:`tab-${Bv}`,listing:null,loading:!Yu(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Qv(e){return e instanceof Error?e.message:String(e)}function $v(e){let t=js(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ms(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function ey(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function ty(e){return y(e)?ve(e):void 0}function ny(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function ry(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function iy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function ay(){let e=T(),[t,r]=(0,W.useState)(()=>[Zv()]),[o,c]=(0,W.useState)(()=>t[0].id),[u,d]=(0,W.useState)(null),[f,m]=(0,W.useState)(()=>{let e=ut(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[h,C]=(0,W.useState)([]),[w,ee]=(0,W.useState)([]),[D,O]=(0,W.useState)(null),[A,re]=(0,W.useState)(null),[j,M]=(0,W.useState)(null),oe=ae(),se=zn(),[de,fe]=(0,W.useState)(null);(0,W.useEffect)(()=>(J(e=>fe(e)),()=>J(null)),[]),(0,W.useEffect)(()=>{if(!de)return;let t=null,n=!0;return Cr(de.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:wr(e)},()=>void 0),()=>{n=!1,wr(t)}},[de]);let[N,pe]=(0,W.useState)(ue),[me,be]=(0,W.useState)(0),[xe,Ce]=(0,W.useState)(0),[Ee,De]=(0,W.useState)(0),[I,Le]=(0,W.useState)(ue),[Re,Be]=(0,W.useState)(0),[He,Ue]=(0,W.useState)(0),[We,Ke]=(0,W.useState)(0),[Xe,L]=(0,W.useState)(0),R=(0,W.useRef)(Xe);R.current=Xe;let[Qe,$e]=(0,W.useState)([]),[et,nt]=(0,W.useState)(10),[z,it]=(0,W.useState)(null),ot=ne(s(z?.themeMode)),ct=(0,W.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[dt,pt]=(0,W.useState)(0),[B,mt]=(0,W.useState)(()=>Er()),[ht,gt]=(0,W.useState)(0),[vt,yt]=(0,W.useState)(0),[xt,V]=(0,W.useState)(0),[Ct,wt]=(0,W.useState)(!0),[Tt,Et]=(0,W.useState)(()=>{let e=ut(`yafm.preview.width`,320);return e>=220?e:320}),[Dt,Ot]=(0,W.useState)(null),[kt,jt]=(0,W.useState)(null),[Nt,Pt]=(0,W.useState)({kind:null,info:null}),[Ft,It]=(0,W.useState)(`primary`),[Lt,Rt]=(0,W.useState)(null),[zt,Bt]=(0,W.useState)(null),[U,Vt]=(0,W.useState)(null),[Ht,Ut]=(0,W.useState)(null),[Wt,Gt]=(0,W.useState)(null),[Kt,qt]=(0,W.useState)({primary:0,secondary:0}),[Yt,Xt]=(0,W.useState)({primary:null,secondary:null}),[Zt,Qt]=(0,W.useState)(null),[en,tn]=(0,W.useState)([]),[rn,an]=(0,W.useState)(!1),[sn,cn]=(0,W.useState)(null),dn=(0,W.useRef)(null),[fn,pn]=(0,W.useState)(null),[mn,hn]=(0,W.useState)(``),gn=(0,W.useRef)([]),_n=(0,W.useRef)([]),[vn,yn]=(0,W.useState)([]),[bn,xn]=(0,W.useState)([]),[Sn,Cn]=(0,W.useState)(!1),Tn=(0,W.useMemo)(()=>Sn?new Set(bn.map(e=>e.path)):new Set,[bn,Sn]),[En,Dn]=(0,W.useState)(!1),[On,kn]=(0,W.useState)([]),[An,jn]=(0,W.useState)(null),Mn=(0,W.useRef)(0),[Nn,Pn]=(0,W.useState)(()=>{let e=Ie(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Yv({x:e.x,y:e.y}):Yv({x:Math.max(20,window.innerWidth-340),y:110})}),Fn=(0,W.useCallback)(()=>{Pn(e=>Yv(e)),Dn(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=Kv(G),In=Gv(G),Ln=qv(G),Rn=K===`files`?G.listing?.parent??$v(Ln):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Bn=K===`files`&&q!==void 0,Vn=q?qv(q):``,Hn=q?q.listing?.parent??$v(Vn):null,Un=Bn&&q&&Ft===`secondary`?q:G,Wn=z?.defaultView??F(),Gn=Xv(Un,Wn);(0,W.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,ot)},[z?.accentColor,z?.secondaryColor,ot]),(0,W.useEffect)(()=>{gv(z?.fonts)},[z?.fonts]),(0,W.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,W.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,W.useEffect)(()=>(ge(e=>new Promise(t=>{jn({id:++Mn.current,prompt:e,resolve:t})})),()=>ge(null)),[]),(0,W.useEffect)(()=>{It(`primary`)},[o]),(0,W.useEffect)(()=>{Le(ue),Ue(0),Ke(0)},[K]),(0,W.useEffect)(()=>{Ue(0)},[I.query,I.matchCase,I.regex]),(0,W.useEffect)(()=>{Ue(e=>We===0?0:Math.min(e,We-1))},[We]);let qn=Gn.columns.includes(`linkCount`),Zn=(0,W.useMemo)(()=>{let e={},t=Ha(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of h)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=h.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[h,z]),Qn=(0,W.useMemo)(()=>({places:Zn,useIcons:z?.systemIcons===!1}),[Zn,z?.systemIcons]),nr=z?.defaultView?.showImages??F().showImages,ir=z?.defaultView?.imageStripHeight??F().imageStripHeight,ar=K===`home`?(0,Q.jsx)(Mt,{size:13}):K===`settings`?(0,Q.jsx)(_t,{size:13}):K===`recycle`?(0,Q.jsx)(wn,{size:13}):K===`gallery`?(0,Q.jsx)(At,{size:13}):void 0,or=N.open&&N.query.length>0,cr=(0,W.useDeferredValue)(N),lr=(0,W.useMemo)(()=>or&&Un.listing?Un.listing.entries.filter(e=>Ye(e.isDirectory?Jr(Qn,e.fullPath,e.name):e.name,cr)).map(e=>e.fullPath):[],[or,cr,Un.listing,Qn]);(0,W.useEffect)(()=>{be(0)},[N.query,N.matchCase,N.regex,Un.listing?.path]);let ur=lr.length===0?-1:Math.min(me,lr.length-1),dr=(0,W.useCallback)(()=>{pe(e=>({...e,open:!1,query:``})),be(0)},[]),fr=(0,W.useCallback)(()=>{pe(e=>({...e,open:!0})),Ce(e=>e+1)},[]),pr=(0,W.useCallback)(()=>{Le(e=>({...e,open:!0})),Be(e=>e+1)},[]),mr=(0,W.useCallback)(()=>{Le(ue),Ue(0),Ke(0)},[]),_r=(0,W.useCallback)(e=>{Ue(t=>We===0?0:(Math.min(t,We-1)+e+We)%We)},[We]),vr=(0,W.useCallback)(e=>{pe(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ce(e=>e+1)},[]),yr=(0,W.useCallback)(e=>{be(t=>lr.length===0?0:(Math.min(t,lr.length-1)+e+lr.length)%lr.length)},[lr.length]),Y=(0,W.useRef)({tabs:t,activeId:o,activePane:Ft});Y.current={tabs:t,activeId:o,activePane:Ft};let Tr=(0,W.useRef)(z);Tr.current=z;let Dr=(0,W.useRef)(!1),Or=(0,W.useRef)([]),kr=(0,W.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Mr=(0,W.useRef)(new Map),Ir=(0,W.useCallback)(e=>{let t=(Mr.current.get(e)??0)+1;return Mr.current.set(e,t),()=>Mr.current.get(e)===t},[]),Rr=(0,W.useRef)(new Map),Br=(0,W.useRef)(new Map),Vr=(0,W.useRef)(new Map),Hr=(0,W.useCallback)((e,t)=>{let n=Vr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ur=(0,W.useCallback)(e=>{let t=Rr.current.get(e.path),n=Br.current.get(e.path),r=Hr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Hr]),Wr=(0,W.useCallback)((e,t)=>{E.available&&t&&e===Jv(Y.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),Gr=(0,W.useCallback)(async(e,t,n)=>{if(!(t&&As(t)))try{let r=(await Oe(t,qn)).listing;if(!n()||!r)return;kr(e,e=>e.loading?{listing:Ur({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[qn,kr,Ur]),Z=(0,W.useCallback)(async(e,t,r=!1)=>{let i=Ir(e);dr(),Wr(e,t);let a=!r||!Y.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;kr(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Gr(e,t,i);let n=t&&As(t)?await Ns(t):await he(t,!0,qn,R.current,t?ty(t):void 0,e);if(!i())return;kr(e,e=>({listing:Ur(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!As(n.path)&&Ve(n.path).then(()=>pt(e=>e+1))}catch(n){if(!i())return;let a=Y.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?qv(a):``,s=$v(o),c=Qv(n);if(o&&ye(c)){let n=p(o),a=await Ze(n,!!ve(n));if(a){Se(n,a),i()&&Z(e,t,r);return}}kr(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ir,qn,kr,Wr,dr,Gr,Ur]),Yr=(0,W.useRef)(new Set),Xr=(0,W.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||Kv(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Zr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Yr.current.add(a))try{let t=await tt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);kr(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Hr(a.path,t.entries)],total:t.total}}})}catch{}finally{Yr.current.delete(a)}},[Hr,kr]),Zr=(0,W.useRef)(new Set),Qr=(0,W.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&Kv(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Zr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await tt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);if(e.entries.length===0)break;t.push(Hr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;kr(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Zr.current.delete(e)}},[Hr,kr]),[$r,ei]=(0,W.useState)(0),ti=(0,W.useCallback)(async e=>{let t=Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Qr(e),(Y.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ei(e=>e+1)},[Qr]),ri=Un.id,ii=Kv(Un),ai=Un.listing?.entries.length??0,oi=Un.listing?.total??0;(0,W.useEffect)(()=>{N.open&&N.query.length!==0&&(ii!==`files`||ai>=oi||Qr(ri))},[N.open,N.query,ri,ii,ai,oi,Qr]);let si=(0,W.useCallback)((e,t)=>{let n=Xu(t);n&&(Yu(n)?(dr(),Ir(e),kr(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Ir,Z,kr,dr]),ci=(0,W.useCallback)(async(e,t,n)=>{if(dr(),Yu(t)){Ir(e),kr(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ir(e);Wr(e,t),kr(e,()=>({index:n,listing:null,loading:!0,error:null}));try{As(t)||Gr(e,t,r);let n=As(t)?await Ns(t):await he(t,!0,qn,R.current,ty(t),e);if(!r())return;kr(e,()=>({listing:Ur(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=Qv(i);if(ye(a)){let i=p(t),a=await Ze(i,!!ve(i));if(a){Se(i,a),r()&&ci(e,t,n);return}}kr(e,()=>({listing:{path:t,parent:$v(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:Qv(i)}))}},[Ir,qn,kr,Wr,dr,Gr,Ur]),li=(0,W.useCallback)((e,t=!0)=>{let n=Zv(e??Ju(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!Yu(e)&&Z(n.id,e),n.id},[Z]),ui=(0,W.useCallback)(e=>{for(let t of Y.current.tabs)Kv(t)===`files`&&n(qv(t),e)&&Z(t.id,e,!0)},[Z]),di=(0,W.useCallback)((e,t)=>{let r=v(t);for(let i of Y.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&kr(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[kr]),fi=(0,W.useRef)([]);(0,W.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=fi.current.filter(t=>!e.has(t));fi.current=[...e],n.length>0&&rt(n)},[t]);let pi=(0,W.useCallback)((e,t=!1)=>{t?li(Ju(e)):si(Y.current.activeId,Ju(e))},[li,si]),mi=(0,W.useCallback)(()=>{let e=dn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),gi=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(_n.current.push(Gv(i)),_n.current.length>Uv&&_n.current.shift(),yn([..._n.current])),a.length===0){let e=Zv();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),_i=(0,W.useCallback)(()=>{let e=_n.current.pop();if(!e)return;yn([..._n.current]);let t={...Zv(e),fresh:!1};r(e=>[...e,t]),c(t.id),Kv(t)===`files`&&Z(t.id,qv(t))},[Z]),vi=(0,W.useCallback)(e=>{let t=_n.current,n=t[e];if(!n)return;t.splice(e,1),yn([...t]);let i={...Zv(n),fresh:!1};r(e=>[...e,i]),c(i.id),Kv(i)===`files`&&Z(i.id,qv(i))},[Z]),bi=(0,W.useCallback)((e,t=!1)=>{t?li(e):si(Jv(Y.current),e??Ju(`home`))},[si,li]),xi=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=Y.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Si=(0,W.useCallback)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);if(!n||Kv(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),kr(t,()=>({splitWith:void 0})),It(`primary`);return}let a=qv(n),o={...Zv(a),hidden:!0};r(e=>[...e,o]),kr(t,()=>({splitWith:o.id})),Z(o.id,a),It(`primary`)},[Z,kr]),Ci=(0,W.useCallback)(e=>{Et(e),ce(`yafm.preview.width`,e)},[]),wi=(0,W.useCallback)((e,t,n)=>Pt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ti=(0,W.useCallback)((e,t)=>wi(`gallery`,e,t),[wi]),Ei=(0,W.useCallback)((e,t)=>wi(`recycle`,e,t),[wi]),Di=Bn?Ft===`secondary`?kt??Dt:Dt??kt:Dt,Oi=Bn&&Ft===`secondary`?Kt.secondary:Kt.primary,ki=K===`files`?Di:Nt.kind===K?Nt.info:null,Ai=K===`files`?Oi>1?b(e,Oi,`k_1_item_selected`,`count_items_selected`):void 0:Nt.kind===K?Nt.note:void 0,ji=(0,W.useMemo)(()=>K===`files`&&G.listing?ny(e,G.listing):mn,[K,G.listing,e,mn]),Ni=K===`files`?G.listing?.git??null:null,Pi=(0,W.useRef)(null),Fi=e=>{e.preventDefault();let t=Pi.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);m(r),ce(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ii=(e,t,n)=>{t&&Rt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Li=(0,W.useCallback)((e,t)=>{qt(n=>n[e]===t?n:{...n,[e]:t})},[]),Ri=(0,W.useCallback)(e=>Li(`primary`,e),[Li]),zi=(0,W.useCallback)(e=>Li(`secondary`,e),[Li]),Bi=(e,t)=>{Kt[e]!==0&&Xt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Vi=async(e,t=!1)=>{let n=Lt;if(Rt(null),!n)return;let r=e===null?await rr(n.directory,t):await sr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;dr(),Qt(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Hi=(0,W.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Jv(Y.current));t&&t.index>0&&ci(t.id,t.history[t.index-1],t.index-1)},[ci]),Ui=(0,W.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Jv(Y.current));t&&t.index<t.history.length-1&&ci(t.id,t.history[t.index+1],t.index+1)},[ci]),Wi=(0,W.useCallback)(()=>{let{tabs:e}=Y.current,t=e.find(e=>e.id===Jv(Y.current));t&&Kv(t)===`files`&&t.listing?.parent&&bi(t.listing.parent)},[bi]),Gi=(0,W.useRef)(null),Ki=(0,W.useCallback)(()=>{for(let e of Y.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),qi=(0,W.useCallback)(e=>{e.length!==0&&(kn(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Fn())},[Fn]),Ji=(0,W.useCallback)(async e=>{let t=await $n(e);t.length!==0&&qi(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[qi]),Yi=(0,W.useCallback)(e=>{let t=new Set(e);kn(e=>e.filter(e=>!t.has(e.path)))},[]),Xi=(0,W.useCallback)(async e=>{let t=Tr.current;if(!t)return;let n=await $n(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};it(o),await st(o),gt(e=>e+1)},[]),Zi=(0,W.useCallback)(async e=>{let t=Tr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};it(a),await st(a),gt(e=>e+1)},[]),Qi=(0,W.useCallback)(()=>kn([]),[]),$i=(0,W.useRef)(-1),ea=(0,W.useCallback)(e=>{xn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Cn(e.move),e.entries.length>0&&Fn()},[Fn]),ta=(0,W.useCallback)(async()=>{if(E.available)try{let e=await Jn();$i.current=e.sequence,ea(e)}catch{}},[ea]),na=(0,W.useCallback)(async e=>{e.length!==0&&await Kn(e,!1)&&await ta()},[ta]),ra=(0,W.useRef)(On);ra.current=On;let ia=(0,W.useRef)(En);ia.current=En;let aa=(0,W.useRef)(!1);(0,W.useEffect)(()=>{let e=z?.trayAutoShow??at().trayAutoShow,t=t=>{e&&Jo(t)&&(ia.current||(aa.current=!0),Fn())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{aa.current&&window.setTimeout(()=>{aa.current&&ra.current.length===0&&Dn(!1),aa.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Fn,z?.trayAutoShow]),(0,W.useEffect)(()=>{let e=()=>Pn(e=>Yv(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let oa=(0,W.useCallback)(async()=>{let e=ra.current;if(e.length>0){let t=await $n(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));kn(e=>e.filter(e=>n.has(e.path)))}await ta()},[ta]),sa=(0,W.useCallback)(()=>{oa(),V(e=>e+1),Ki()},[oa,Ki]),ca=(0,W.useCallback)(e=>{let t=Yv(e);Pn(t),Te(`yafm.tray.position`,t)},[]),la=(0,W.useCallback)(()=>{aa.current=!1,En?Dn(!1):Fn()},[Fn,En]),ua=(0,W.useCallback)(async(t,n,r)=>{let i=await Yn(t,n,r);i.cancelled||(i.ok?(r&&Yi(t),V(e=>e+1),Ki(),ta()):Me(i.error??e(`the_files_could_not_be_transferred`)))},[Ki,ta,Yi]);(0,W.useEffect)(()=>{if(E.available)return xr().then(e=>{gn.current=e,tn(e)},()=>void 0),E.on(e=>{let t=e;if(t.type!==`app.tasks.changed`||!Array.isArray(t.data?.tasks))return;let n=t.data.tasks,r=n.some(e=>{let t=gn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});gn.current=n,tn(n),r&&an(!0)})},[]);let da=(0,W.useCallback)(()=>{Sr().then(()=>xr().then(e=>{gn.current=e,tn(e)},()=>void 0))},[]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Jn();if(!e||t.sequence===$i.current)return;$i.current=t.sequence,ea(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[ea]);let fa=(0,W.useCallback)(async e=>{let t=e?await hr():await gr();t.ok?(V(e=>e+1),Ki()):t.error&&!t.error.startsWith(`Nothing to`)&&Me(t.error)},[Ki]),ma=(0,W.useRef)(qn);(0,W.useEffect)(()=>{ma.current!==qn&&(ma.current=qn,Ki())},[qn,Ki]);let ha=(0,W.useCallback)((e,t)=>{let{tabs:n}=Y.current,r=n.find(t=>t.id===e);if(!r||Kv(r)!==`files`)return;let i=qv(r),a=Tr.current?.defaultView??F(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||F().iconSize,gridSize:r.view?.gridSize||a.gridSize||F().gridSize,sort:r.view?.sort??F().sort,sortDescending:r.view?.sortDescending??F().sortDescending,...t};kr(e,()=>({view:o})),Gi.current!==null&&window.clearTimeout(Gi.current),Gi.current=window.setTimeout(()=>{Gi.current=null,qe(i,o)},250)},[kr]),ga=(0,W.useCallback)(e=>{ha(Jv(Y.current),e)},[ha]),_a=(0,W.useCallback)(e=>{let t=Tr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),columns:e}};it(n),st(n)},[]),va=(0,W.useCallback)(e=>{let t=Tr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),showImages:e}};it(n),st(n)},[]),ya=(0,W.useCallback)(e=>{let t=Tr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),imageStripHeight:e}};it(n),st(n)},[]),ba=(0,W.useCallback)((e,t,n,r)=>{let i=Y.current.tabs.find(t=>t.id===e);if(!i||Kv(i)!==`files`||!i.listing)return;let a=qv(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));kr(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Fe(a,t,n,r)},[kr]),xa=(0,W.useCallback)((e,t)=>{let n=Y.current.tabs.find(t=>t.id===e);if(!n)return;let r=Xv(n,Tr.current?.defaultView??F());ha(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,qv(n),!0)},[ha,Z]),Sa=(0,W.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),Ca=(0,W.useCallback)(()=>{P().then(C,()=>C([]))},[]),wa=(0,W.useCallback)(e=>{let t=(e.openTabs??[]).map(Xu).filter(e=>e!==null);if(t.length===0)return!1;let n=t.map(e=>({...Zv(e),fresh:!1})),i=Math.min(Math.max(e.activeTab??0,0),n.length-1);r(n),c(n[i].id);let a=n[i];return(Kv(a)===`files`?Z(a.id,qv(a),!0):Promise.resolve()).then(()=>{for(let e of n)e!==a&&Kv(e)===`files`&&Z(e.id,qv(e),!0)}),!0},[Z]),Ta=(0,W.useCallback)(e=>{let t=Or.current;if(Or.current=[],t.length===0)return;let n=t.filter(e=>!Vv.has(e));for(let e of t)n.includes(e)||Hv(e);if(n.length===0)return;let{tabs:r}=Y.current;if(!e&&r.length===1&&r[0].fresh){si(r[0].id,n[0]),Hv(n[0]);for(let e of n.slice(1))li(e),Hv(e);return}let i=n.map(e=>{let t=li(e);return Hv(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[li,si]),Ea=(0,W.useCallback)(()=>{Ge().then(e=>{it(e),nt(e.recentLimit);let t=Ar(e.shortcuts);mt(t),Nr(jr(t,`openInNewTab`)),gt(e=>e+1),Dr.current||(Dr.current=!0,Ta(e.restoreTabs&&wa(e)))},()=>{nt(10),Dr.current=!0,Ta(!1)})},[Ta,wa]),Da=(0,W.useCallback)(()=>{Ae().then($e,()=>$e([]))},[]),Oa=(0,W.useCallback)(()=>{ke().then(ee,()=>ee([]))},[]),ka=t.filter(e=>!e.hidden),Aa=ka.map(Gv),ja=Aa.join(`
`),Ma=Math.max(ka.findIndex(e=>e.id===o),0);(0,W.useEffect)(()=>{if(!z?.restoreTabs)return;let e=setTimeout(()=>void Ne(Aa,Ma),700);return()=>clearTimeout(e)},[ja,Ma,z?.restoreTabs]),(0,W.useEffect)(()=>{let{tabs:e,activeId:t}=Y.current,n=e.find(e=>e.id===t);n&&n.fresh&&Kv(n)===`files`&&Z(n.id,qv(n),!0),Ca(),Ea(),Oa(),ie().then(O,()=>O(null))},[Z,Ca,Ea,Oa]),(0,W.useEffect)(()=>{if(k().then(re,()=>re(null)),E.available)return E.on(e=>{let t=e;t.type===`update.checked`&&t.data&&re(t.data)})},[]),(0,W.useEffect)(()=>{if(E.available)return E.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&d({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Me(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Me(n.data.error??e(`pairing_failed`))}})},[e]),(0,W.useEffect)(()=>{let e=setInterval(Oa,3e4);return()=>clearInterval(e)},[Oa]),(0,W.useEffect)(()=>{K===`home`&&(Da(),Oa())},[K,G.id,Da,Oa]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`||!t.data.encrypted)return;let{path:n,encrypted:i}=t.data;iy(Vr.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>{if(e.listing?.path!==n)return e;let t=!1,r=e.listing.entries.map(e=>e.isEncrypted||i[e.name]!==!0?e:(t=!0,{...e,isEncrypted:!0}));return t?{...e,listing:{...e.listing,entries:r}}:e}):e)})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>E.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=Y.current,i=t.data.startup===!0;i&&Vv.has(n)?Hv(n):i&&!Dr.current?Or.current.includes(n)||Or.current.push(n):(i&&r.length===1&&r[0].fresh?si(r[0].id,n):Yu(n)?si(Jv(Y.current),n):li(n),i&&Hv(n))});return E.send({type:`app.ready`}),e},[si,li]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.sizes`||typeof t.data?.path!=`string`||!t.data.sizes)return;let{path:n,sizes:i}=t.data;ry(Rr.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,folderSizes:{...e.listing.folderSizes,...i}}}:e):e)})},[]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.counts`||typeof t.data?.path!=`string`||!t.data.counts)return;let{path:n,counts:i}=t.data;ry(Br.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...i}}}:e):e)})},[]),(0,W.useEffect)(()=>{let e=e=>{if(zr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Hi();return}if(e.key===`BrowserForward`){e.preventDefault(),Ui();return}if(e.key===`Escape`&&N.open){e.preventDefault(),dr();return}let t=Fr(e);if(X(B,`closeTab`,t)&&(e.preventDefault(),gi(Jv(Y.current))),X(B,`newTab`,t)&&(e.preventDefault(),li()),X(B,`reopenTab`,t)&&(e.preventDefault(),_i()),X(B,`goBack`,t)&&(e.preventDefault(),Hi()),X(B,`goForward`,t)&&(e.preventDefault(),Ui()),X(B,`goUp`,t)&&(e.preventDefault(),Wi()),X(B,`find`,t)&&(e.preventDefault(),K===`files`?fr():pr()),X(B,`location`,t)&&(e.preventDefault(),yt(e=>e+1)),X(B,`home`,t)){e.preventDefault();let t=h.find(e=>e.kind===`home`)?.path;t&&bi(t)}X(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&ga({mode:`grid`})),X(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&ga({mode:`list`})),X(B,`nextTab`,t)&&(e.preventDefault(),xi(1)),X(B,`previousTab`,t)&&(e.preventDefault(),xi(-1)),X(B,`hidden`,t)&&(e.preventDefault(),ze().then(()=>{V(e=>e+1),Ki()})),X(B,`undo`,t)&&(e.preventDefault(),fa(!0)),X(B,`redo`,t)&&(e.preventDefault(),fa(!1)),X(B,`statusCenter`,t)&&(e.preventDefault(),cn(null),an(e=>!e)),X(B,`historyPanel`,t)&&(e.preventDefault(),an(!1),cn(e=>e===`history`?null:`history`)),X(B,`sharePanel`,t)&&(e.preventDefault(),an(!1),cn(e=>e===`share`?null:`share`)),X(B,`closedTabsPanel`,t)&&(e.preventDefault(),an(!1),cn(e=>e===`closedTabs`?null:`closedTabs`)),X(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(an(!1),cn(e=>e===`view`?null:`view`))),X(B,`fileTray`,t)&&(e.preventDefault(),la()),X(B,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&wt(e=>!e)),X(B,`overview`,t)&&(e.preventDefault(),cn(null),an(!1),pi(`home`)),X(B,`recycleBin`,t)&&(e.preventDefault(),cn(null),an(!1),pi(`recycle`)),X(B,`gallery`,t)&&(e.preventDefault(),cn(null),an(!1),pi(`gallery`)),X(B,`settings`,t)&&(e.preventDefault(),cn(null),an(!1),pi(`settings`)),X(B,`sidebar`,t)&&(e.preventDefault(),mi()),X(B,`splitView`,t)?(e.preventDefault(),Si()):Object.keys(B).some(e=>e!==`openInNewTab`&&X(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),vr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,N.open,gi,_i,li,Hi,Ui,Wi,fr,pr,dr,vr,ga,xi,bi,h,Ki,fa,Si,pi,mi,la]),(0,W.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Hi()):(e.button===4||e.button===9)&&(e.preventDefault(),Ui())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Hi,Ui]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Hi();break;case`forward`:Ui()}})},[Hi,Ui]);let Na=(0,W.useMemo)(()=>{let e=new Set;for(let n of t){if(Kv(n)!==`files`)continue;let t=qv(n);if(t&&!As(t)){if(y(t)){let n=$v(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Pa=Na.join(`\0`);(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.watch`,payload:{paths:Na,owner:`app`}})},[Pa,o]);let Fa=Kv(Un)===`files`?qv(Un):``;(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:Fa||null}})},[Fa]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=Y.current.tabs.filter(e=>Kv(e)===`files`&&n(qv(e),r)),a=Y.current.tabs.filter(e=>{let t=qv(e);return Kv(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){lt(r);for(let e of a){let t=Y.current.tabs.find(t=>t.id===e.id),i=t?qv(t):``;t&&Kv(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Z(e.id,i,!0)}i.length!==0&&he(r,!1,qn).then(e=>{let t=t=>Ur({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=Y.current.tabs.find(e=>e.id===r.id);i&&Kv(i)===`files`&&n(qv(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=Y.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&Kv(i)===`files`&&n(qv(i),e.path)&&kr(r.id,()=>({listing:t(i.listing??void 0)}))},300):kr(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[qn,Z,kr,Ur]);let Ia=G.index>0,La=G.index<G.history.length-1,Ra=(e,t)=>{let r=Xv(e,Wn),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,Q.jsx)(tc,{platform:D?.platform,confirmDelete:z?.confirmDelete??at().confirmDelete,cutPaths:Tn,previewVideoAudio:z?.previewVideoAudio??at().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??at().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Ot:jt,onActivate:()=>It(t?`primary`:`secondary`),enableShortcuts:(!Bn||(t?Ft===`primary`:Ft===`secondary`))&&(!a||o),error:e.error,find:e.id===Un.id?{...N,currentPath:ur<0?null:lr[ur]}:void 0,selectMatchesToken:e.id===Un.id?Ee:0,imageStripHeight:ir,listing:e.listing,loading:e.loading,onImageStripHeight:ya,readOnly:a&&!o||As(e.listing?.path??``),onOpen:(t,n)=>{n?li(t):Z(e.id,t)},onOpenFile:(t,n)=>{As(t)?Fs(t).catch(e=>void Me(Qv(e))):S(t)?z?.archiveHandler??at().archiveHandler?n?li(t):Z(e.id,t):je(t):y(t)?(async()=>{let e=await we(t,R.current,ty(t));if(!e.path&&ye(e.error)){let n=p(t),r=ve(n);r&&Je(n);let i=await Ze(n,!!r);i&&(Se(n,i),e=await we(t,R.current,i))}e.path?je(e.path):e.error&&Me(e.error)})():je(t)},onRefresh:()=>{let t=e.listing?.path;t&&ui(t)},onLoadMore:()=>void Xr(e.id),onEnsureComplete:()=>void ti(e.id),selectAllToken:e.id===Un.id?$r:0,onRename:di,onSelectionCountChange:t?Ri:zi,onSetTags:(t,n,r)=>ba(e.id,t,n,r),selectionMenuRequest:t?Yt.primary:Yt.secondary,onSort:t=>xa(e.id,t),onPaste:sa,onClipboardChanged:()=>void ta(),onTransfer:ua,onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),openOnSingleClick:z?.openOnSingleClick??at().openOnSingleClick,pendingRename:Zt&&t===(Ft===`primary`)&&n(Zt.directory,e.listing?.path??``)?Zt.path:null,pendingRenameToken:Zt?.token??0,refreshToken:xt,shortcuts:B,showCheckboxes:z?.showCheckboxes??at().showCheckboxes,showImages:nr,view:r})},za=N.open&&(0,Q.jsx)(vm,{current:ur,focusToken:xe,matchCase:N.matchCase,mode:N.mode,onClose:dr,onMatchCase:()=>pe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>pe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>yr(1),onPrevious:()=>yr(-1),onQuery:e=>pe(t=>({...t,query:e})),onRegex:()=>pe(e=>({...e,regex:!e.regex})),query:N.query,regex:N.regex,total:lr.length,onSelectMatches:lr.length>0?()=>De(e=>e+1):void 0}),Ba=K===`files`&&y(Ln),Va=Ba&&x(Ln),Ua=Ba&&G.listing?.archiveEncrypted===!0,Wa=async(t,n,r=!1)=>{let i=p(t),a=await _e(i,n,R.current,ty(i),r);if(!a.ok&&ye(a.error)){let e=ve(i);e&&Je(i);let t=await Ze(i,!!e);t&&(Se(i,t),a=await _e(i,n,R.current,t,r))}a.ok?(ui(n),le(),Z(G.id,n,!0)):Me(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Ga=async(t,n,r)=>{let i=await Xn(t,n,r);i.ok?r&&!i.pinned&&Me(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Me(i.error??e(`could_not_add_the_shortcut`))},Ka=async t=>{await ft(t)?(a(t),Z(G.id,t)):Me(e(`this_file_could_not_be_opened_as_an_archive`))},qa=async(e,t)=>{let r=p(e),i=$v(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await ni(i);e&&await Wa(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,Ln)?G.listing?.entries??[]:(await he(r,!1,!1,R.current,ty(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${ey(r)}`:i;await Wa(r,l,a)},Ja=async e=>{Ba&&await qa(Ln,e)},Ya=async()=>{Ba&&await qa(Ln,`choose`)},Xa=(0,Q.jsxs)(uy,{children:[(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goBack),disabled:!Ia,onClick:e=>{G.index>0&&Pr(e)?li(G.history[G.index-1]):Hi()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(un,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goForward),disabled:!La,onClick:e=>{G.index<G.history.length-1&&Pr(e)?li(G.history[G.index+1]):Ui()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Jt,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goUp),disabled:K!==`files`||!Rn,onClick:e=>{Rn&&(Pr(e)?li(Rn):bi(Rn))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(H,{})}),(0,Q.jsx)(Tm,{focusToken:vt,icon:ar,label:K===`files`?void 0:e(Wu[K]),onContextMenu:K===`files`?(e,t,n)=>Ut({x:t,y:n,path:e}):void 0,onNavigate:bi,path:K===`files`?Ln:In}),K===`files`&&(!Ba||Va)&&(0,Q.jsx)(dy,{onClick:e=>Ii(e,Ln,()=>void Z(G.id,Ln,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(on,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.find),onClick:()=>K===`files`?fr():pr(),title:e(`search`),type:`button`,children:(0,Q.jsx)($t,{})}),Kt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kv,{}),(0,Q.jsx)(dy,{onClick:e=>Bi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]}),(0,Q.jsx)(`span`,{ref:pn,style:{display:`contents`}}),Ba&&(0,Q.jsxs)(fy,{children:[(0,Q.jsx)(kv,{}),Ua&&(0,Q.jsxs)(py,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(ln,{size:12}),e(`encrypted`)]}),(0,Q.jsx)(dy,{onClick:()=>void Ya(),onContextMenu:e=>{e.preventDefault(),Bt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Q.jsx)(nn,{})}),(0,Q.jsx)(yi,{icon:(0,Q.jsx)(St,{size:15}),onChange:e=>{let t=Number(e);L(t),R.current=t,Ba&&Z(G.id,Ln,!0)},options:Wv.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Wv.find(e=>e.value===String(Xe))?.label??`auto`)}`,value:String(Xe)})]})]}),Za=I.open?{...I,index:He}:null,Qa=t=>{let n=Yu(t);return n?e(Wu[n]):Jr(Qn,t,Qu(t)||e(`files`))};return(0,Q.jsx)(Kr,{value:Qn,children:(0,Q.jsxs)(oy,{$rounded:oe,children:[(0,Q.jsx)(Dd,{settings:z,theme:ot}),(0,Q.jsx)(U_,{activeId:G.id,closedTabs:vn,onClose:gi,onNewTab:()=>li(),onRestoreClosed:vi,onReorder:Sa,onTransferToTab:ua,onSelect:c,onViewChange:ga,onColumns:_a,onShowImages:va,showImages:nr,tasks:en,onClearTasks:da,activityOpen:rn,onActivityOpenChange:an,panel:sn,onPanelChange:cn,trayCount:On.length+bn.length,trayVisible:En,onToggleTray:la,split:Bn,canSplit:K===`files`,onToggleSplit:Si,details:Ct,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>wt(e=>!e),currentFolder:K===`files`&&!As(Ln)?Ln:``,shortcuts:B,view:Gn,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Kv(n),i=qv(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?qv(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?qr(Qn,i):void 0,archive:r===`files`&&y(i),split:!!a,title:r===`files`?Jr(Qn,i,v(i)||e(`files`)):e(Wu[r]),partner:a?{title:Jr(Qn,o,v(o)||e(`files`)),place:qr(Qn,o)}:void 0}})}),(0,Q.jsxs)(sy,{children:[(0,Q.jsx)(Vm,{activeKind:K,asideRef:dn,currentPath:K===`files`?In:``,drives:w,historyVersion:dt,onNavigate:bi,onOpenView:pi,homePath:h.find(e=>e.kind===`home`)?.path??``,places:h,recent:Qe,recentLimit:et,version:ht}),(0,Q.jsxs)(cy,{children:[(0,Q.jsxs)(yy,{children:[(0,Q.jsxs)(by,{children:[K!==`files`&&Xa,(0,Q.jsx)(ly,{children:(0,Q.jsxs)(W.Suspense,{fallback:null,children:[K!==`files`&&I.open&&(0,Q.jsx)(vm,{current:He,focusToken:Re,matchCase:I.matchCase,mode:I.mode,onClose:mr,onMatchCase:()=>Le(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Le(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>_r(1),onPrevious:()=>_r(-1),onQuery:e=>Le(t=>({...t,query:e})),onRegex:()=>Le(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:I.query,regex:I.regex,total:We,onSelectMatches:K===`gallery`||K===`recycle`?()=>De(e=>e+1):void 0}),K===`files`?Bn&&q?(0,Q.jsxs)(hy,{ref:Pi,children:[(0,Q.jsxs)(gy,{style:{flex:f},children:[(0,Q.jsxs)(my,{$active:Ft===`primary`,onPointerDown:()=>It(`primary`),children:[(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goBack),disabled:!Ia,onClick:e=>{let t=G.index-1;t<0||(Pr(e)?li(G.history[t]):ci(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(un,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goForward),disabled:!La,onClick:e=>{let t=G.index+1;t>=G.history.length||(Pr(e)?li(G.history[t]):ci(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Jt,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goUp),disabled:!Rn,onClick:e=>{Rn&&(Pr(e)?li(Rn):Z(G.id,Rn))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(H,{})}),(0,Q.jsx)(Tm,{focusToken:Ft===`primary`?vt:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?li(e):void Z(G.id,e),path:Ln}),(0,Q.jsx)(dy,{onClick:e=>Ii(e,Ln,()=>void Z(G.id,Ln,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(on,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.find),onClick:fr,title:e(`search`),type:`button`,children:(0,Q.jsx)($t,{})}),Kt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kv,{}),(0,Q.jsx)(dy,{onClick:e=>Bi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]})]}),Ra(G,!0),Ft===`primary`&&za]}),(0,Q.jsx)(_y,{onDoubleClick:()=>m(.5),onPointerDown:Fi,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(gy,{$enter:!0,style:{flex:1-f},children:[(0,Q.jsxs)(my,{$active:Ft===`secondary`,onPointerDown:()=>It(`secondary`),children:[(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||(Pr(e)?li(q.history[t]):ci(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(un,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||(Pr(e)?li(q.history[t]):ci(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Vt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Jt,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.goUp),disabled:!Hn,onClick:e=>{Hn&&(Pr(e)?li(Hn):Z(q.id,Hn))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(H,{})}),(0,Q.jsx)(Tm,{focusToken:Ft===`secondary`?vt:void 0,onContextMenu:(e,t,n)=>Ut({x:t,y:n,path:e}),onNavigate:(e,t)=>t?li(e):void Z(q.id,e),path:Vn}),(0,Q.jsx)(dy,{onClick:e=>Ii(e,Vn,()=>void Z(q.id,Vn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(on,{})}),(0,Q.jsx)(dy,{"data-shortcut":Lr(B.find),onClick:fr,title:e(`search`),type:`button`,children:(0,Q.jsx)($t,{})}),Kt.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kv,{}),(0,Q.jsx)(dy,{onClick:e=>Bi(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]})]}),Ra(q,!1),Ft===`secondary`&&za]})]}):(0,Q.jsxs)(Q.Fragment,{children:[Xa,(0,Q.jsxs)(vy,{children:[Ra(G,!0),za]})]}):K===`home`?(0,Q.jsx)(Iv,{platform:D?.platform,drives:w,find:Za,historyVersion:dt,onSearchMatches:Ke,homePath:h.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Oa,onHistoryChanged:()=>pt(e=>e+1),onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),settingsVersion:ht,theme:ot,onOpen:bi,onLayoutChanged:Ea,onPlacesChanged:C,onRecentCleared:Da,places:h,recent:Qe,recentLimit:et,visibilityVersion:xt}):K===`settings`?(0,Q.jsx)(Lv,{appInfo:D,find:Za,focusSection:j,onSearchMatches:Ke,onSettingsChanged:Ea}):K===`gallery`?(0,Q.jsx)(Rv,{platform:D?.platform,toolbarSlot:fn,onStatusChange:hn,confirmDelete:z?.confirmDelete??at().confirmDelete,find:Za,onSearchMatches:Ke,openOnSingleClick:z?.openOnSingleClick??at().openOnSingleClick,onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??at().showCheckboxes,selectMatchesToken:Ee,onPreviewChange:Ti,view:Gn}):(0,Q.jsx)(zv,{find:Za,toolbarSlot:fn,onStatusChange:hn,onOpenLocation:bi,onShowDetails:()=>wt(!0),platform:D?.platform,selectMatchesToken:Ee,onPreviewChange:Ei})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)(pa,{emptyNote:e(`nothing_selected`),info:ki,onWidth:Ci,open:Ct,selectionNote:Ai,videoAudio:z?.previewVideoAudio??at().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??at().previewVideoAutoplay,width:Tt})]}),(0,Q.jsxs)(Ty,{children:[(0,Q.jsx)(`span`,{children:ji}),D?(0,Q.jsxs)(xy,{children:[(0,Q.jsx)(ju,{}),Ni&&(0,Q.jsx)(Ul,{git:Ni}),(0,Q.jsxs)(`span`,{children:[`v`,D.version,` · `,D.platform]}),D.debug&&(0,Q.jsx)(wy,{children:`debug`}),A?.available&&(0,Q.jsxs)(Sy,{onClick:e=>{M(`updates`),pi(`settings`,Pr(e))},title:e(`version_version_is_available`,{version:A.latest}),type:`button`,children:[(0,Q.jsx)(Cy,{}),e(`update_available`)]})]}):(0,Q.jsxs)(xy,{children:[Ni&&(0,Q.jsx)(Ul,{git:Ni}),(0,Q.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Q.jsx)(es,{clipboardItems:bn,clipboardMove:Sn,currentDirectory:K===`files`?In:``,items:On,onAdd:e=>void Ji(e),onClear:Qi,onClose:()=>Dn(!1),onCopyToClipboard:e=>void na(e),onPosition:ca,onRemove:Yi,onTransfer:ua,position:Nn,visible:En}),Lt&&(0,Q.jsx)(hi,{creationOnly:!0,directory:Lt.directory,menu:{x:Lt.x,y:Lt.y,paths:[],background:!0},onClose:()=>Rt(null),onCreateFile:e=>void Vi(e),onCreateFolder:e=>void Vi(null,e),shortcuts:B}),Ht&&(0,Q.jsx)(hi,{allowCompression:!0,directory:$v(Ht.path)??Ht.path,menu:{x:Ht.x,y:Ht.y,paths:[Ht.path]},onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),onArchiveCreated:e=>{e&&ui($v(Ht.path)??Ht.path)},onClose:()=>Ut(null),onCompressTo:(e,t)=>Gt({paths:e,name:t}),onCopy:(e,t)=>void Kn(e,t),onDelete:e=>void tr(e,!1).then(()=>ui($v(Ht.path)??Ht.path)),onOpen:(e,t)=>t?li(e):void Z(G.id,e),onOpenFile:e=>void je(e),onPaste:e=>void er(e).then(t=>{t.ok&&ui(e)}),onRefresh:()=>ui(Ht.path),shortcuts:B,target:{path:Ht.path,isDirectory:!0}}),Wt&&(0,Q.jsx)(Mi,{initialDirectory:$v(Ht?.path??Ln)??Ln,initialName:Wt.name,onCancel:()=>Gt(null),onCompress:async e=>{let t=await br(Wt.paths,e);return!t.ok&&t.error&&Me(t.error),t.ok}}),U&&(0,Q.jsx)(Pe,{items:[{label:Qa(U.tab.history[U.tab.index]??``),icon:(0,Q.jsx)(Zu,{location:U.tab.history[U.tab.index]??``}),tooltip:U.tab.history[U.tab.index]??``,disabled:!0,onSelect:()=>void 0},...U.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>U.direction===`back`?e<U.tab.index:e>U.tab.index).sort((e,t)=>U.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Qa(e),icon:(0,Q.jsx)(Zu,{location:e}),tooltip:e,onSelect:()=>{let n=U.tab;Vt(null),ci(n.id,e,t)}}))],onClose:()=>Vt(null),x:U.x,y:U.y}),zt&&(0,Q.jsx)(Pe,{items:[{label:e(`extract_here`),onSelect:()=>void Ja(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ja(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ja(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ja(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ja(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ja(`auto-delete`)}],onClose:()=>Bt(null),x:zt.x,y:zt.y}),An&&(0,Q.jsx)(Md,{action:An.prompt.action,delaySeconds:An.prompt.delaySeconds,hits:An.prompt.hits,onCancel:()=>{An.resolve(!1),jn(null)},onConfirm:()=>{An.resolve(!0),jn(null)},permanent:An.prompt.permanent},An.id),(0,Q.jsx)(Xd,{}),(0,Q.jsx)(cm,{}),(0,Q.jsx)(sm,{}),se&&(0,Q.jsx)(cf,{request:se}),de&&(0,Q.jsx)(Np,{conflicts:de.conflicts,move:de.move,defaultAction:z?.conflictDefaultAction??at().conflictDefaultAction,remember:z?.conflictRememberChoice??at().conflictRememberChoice,onResolve:e=>{de.resolve(e),fe(null)}}),u&&(0,Q.jsx)(vv,{code:u.code,deviceName:u.deviceName,onAccept:()=>{Ds(u.requestId,!0),d(null)},onReject:()=>{Ds(u.requestId,!1),d(null)}}),(0,Q.jsx)(lv,{}),(0,Q.jsx)(te,{})]})})}var oy=A.div`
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
`,sy=A.div`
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
`,cy=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,ly=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Re}
`,uy=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,dy=Ov,fy=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,py=A.span`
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
`,my=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,hy=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,gy=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?$e:``}
`,_y=A.div`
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
        ${He}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,vy=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,yy=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,by=A.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,xy=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Sy=A.button`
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
`,Cy=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,wy=A.span`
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
`,Ty=A.footer`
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
`;async function Ey(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=re()?`dark`:`light`;var Dy=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Dy),window.addEventListener(`pagehide`,ot);var Oy=document.getElementById(`root`),ky=new URLSearchParams(window.location.search).get(`picker`),Ay=ky===`folder`||ky===`file`||ky===`save`?(0,W.lazy)(()=>Fv(()=>import(`./PickerWindow-CX5DChXb.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,5,8,0,6]))):null,jy=Ay===null?Promise.resolve(null):Ey().catch(()=>null);if(Oy){let e=e=>{dt(),(0,En.createRoot)(Oy).render((0,Q.jsx)(W.StrictMode,{children:(0,Q.jsx)(O,{children:Ay===null?(0,Q.jsx)(ay,{}):(0,Q.jsx)(W.Suspense,{fallback:null,children:(0,Q.jsx)(Ay,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:ky===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:ky===`save`})})})}))};Promise.all([Qe().catch(()=>null),jy]).then(([t,n])=>{t!==null&&(Tr(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{qr as $,Ls as A,Go as B,Zu as C,zs as D,Ks as E,Rs as F,La as G,po as H,Vs as I,yi as J,Wa as K,Ws as L,Es as M,Ts as N,Is as O,Hs as P,Qr as Q,Os as R,od as S,tc as T,ro as U,No as V,Ga as W,ri as X,hi as Y,ni as Z,ld as _,An as _t,_v as a,Dr as at,pd as b,kn as bt,Vm as c,Pr as ct,sm as d,sr as dt,Z as et,Np as f,rr as ft,Ed as g,Fn as gt,Md as h,Mn as ht,mv as i,Ar as it,Bs as j,Us as k,Tm as l,Kn as lt,Xd as m,On as mt,Ov as n,Er as nt,E_ as o,Or as ot,rf as p,jn as pt,Ha as q,kv as r,Ir as rt,w_ as s,kr as st,Fv as t,Fr as tt,vm as u,$n as ut,cd as v,Nn as vt,$u as w,md as x,ud as y,G as yt,Ms as z};