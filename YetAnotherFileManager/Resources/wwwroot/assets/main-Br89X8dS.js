const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-HPDqyZAz.js","assets/dist-Ct-XC0S-.js","assets/selectionMenu-CUCrvkWz.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/Icons-DVNseQq_.js","assets/textSearch-C4OapS_b.js","assets/SettingsView-B9bIVMn8.js","assets/GalleryView-BjdCDMDJ.js","assets/RecycleView-B4RNWAci.js","assets/PickerWindow-DlqB5Fel.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,S as T,T as E,_ as te,b as D,g as ne,i as O,k,m as re,p as ie,r as ae,u as A,v as oe,y as j}from"./dist-Ct-XC0S-.js";import{A as M,At as se,C as ce,D as le,Dt as ue,E as de,Et as fe,Ft as pe,G as me,H as N,It as he,J as ge,L as P,Lt as _e,Mt as ve,Nt as ye,O as be,Ot as xe,P as F,Pt as Se,Q as Ce,R as we,Rt as Te,S as Ee,St as De,T as Oe,Tt as ke,U as I,V as Ae,W as je,Y as Me,Z as Ne,_ as Pe,_t as Fe,a as Ie,at as Le,b as Re,bt as ze,c as Be,ct as Ve,d as He,et as Ue,f as We,g as Ge,h as Ke,ht as qe,i as Je,it as Ye,jt as Xe,k as Ze,kt as L,l as Qe,lt as $e,m as et,mt as tt,o as nt,p as rt,q as it,s as at,t as ot,tt as st,u as ct,ut as R,v as lt,vt as ut,w as dt,wt as ft,x as pt,y as mt,z as ht}from"./selectionMenu-CUCrvkWz.js";import{$ as gt,A as z,B as _t,C as vt,E as yt,F as bt,G as xt,I as St,J as Ct,K as B,L as wt,M as V,N as Tt,O as Et,P as Dt,Q as Ot,R as kt,S as At,St as jt,T as Mt,U as Nt,V as Pt,X as Ft,Y as It,Z as Lt,_ as H,_t as Rt,a as zt,at as Bt,b as Vt,c as Ht,ct as Ut,d as Wt,dt as Gt,et as Kt,f as qt,ft as Jt,g as Yt,h as Xt,ht as Zt,i as Qt,it as $t,j as U,k as en,l as tn,lt as nn,m as rn,mt as an,n as on,nt as sn,o as cn,ot as ln,p as un,pt as dn,q as fn,r as pn,rt as mn,s as hn,st as gn,t as _n,tt as vn,u as yn,ut as bn,v as xn,vt as Sn,w as Cn,x as wn,xt as Tn,y as En,yt as Dn,z as On}from"./Icons-DVNseQq_.js";var W=ee(C(),1),kn=r(),An={managed:0,private:0,workingSet:0,available:0};async function jn(){return E.available?await E.request(`app.memory`):An}async function Mn(){return E.available?await E.request(`app.memory.trim`):An}async function Nn(){E.available&&await E.request(`app.openCrashDumps`)}var Pn={registered:!1,pathMatches:!1,registeredPath:null};async function Fn(){return E.available?await E.request(`app.scheme`):Pn}async function In(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):Pn}var Ln={supported:!1,mode:`none`,active:!1,error:null};async function Rn(){return E.available?await E.request(`app.startup`):Ln}async function zn(e){return E.available?await E.request(`app.startup.set`,{mode:e}):Ln}var Bn=null,Vn=new Set;function Hn(e){Bn=e,Vn.forEach(e=>e(Bn))}function Un(){Bn=null,Vn.forEach(e=>e(null))}function Wn(){let[e,t]=(0,W.useState)(Bn);return(0,W.useEffect)(()=>(Vn.add(t),()=>{Vn.delete(t)}),[]),e}async function Gn(e){return E.available?(await E.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function Kn(e){return E.available?await E.request(`fs.operation.properties.hash`,{path:e}):null}async function qn(e){return E.available?await E.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function Jn(e){return E.available?await E.request(`fs.operation.properties.details`,{path:e}):null}async function Yn(e){return E.available?(await E.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Xn=null;function Zn(e){Xn=e}function G(e,t){return e.length===0||!Xn?Promise.resolve([]):new Promise(n=>Xn?.({conflicts:e,move:t,resolve:n}))}async function Qn(e,t=!1){return!E.available||e.length===0?!1:(await E.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function $n(){return E.available?(await E.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function er(){return E.available?await E.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function tr(e,t,n,r){if(!E.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await K(e,t,n);if(i.length>0){let e=await G(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await q({action:n?`move`:`write`},i=>E.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function nr(e,t,n){return E.available?await E.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function K(e,t,n){return!E.available||e.length===0?[]:(await E.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function q(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await _e({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function rr(e){return!E.available||e.length===0?[]:(await E.request(`fs.paths.info`,{paths:e})).entries}async function ir(e,t=!1,n){if(!E.available)return{ok:!1,created:[]};if(!n){let t=await er(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await K(r,e,t.move);if(i.length>0){let e=await G(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await q({action:t?`move`:`write`},t=>E.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function ar(e,t=!1,n=!1){if(!E.available||e.length===0)return{ok:!1,error:null};let r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await _e({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function or(e,t){return E.available?await q({action:`rename`},n=>E.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function sr(e,t=!1){return E.available?await E.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function cr(e){if(!E.available)return null;let t=await E.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function lr(e,t){return E.available?await E.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function J(e,t,n){return E.available?await E.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function ur(e,t){return E.available?await E.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function dr(e){if(!E.available||e.length===0)return;let t=await E.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&Hn({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function fr(e){E.available&&e.length!==0&&await E.request(`fs.operation.systemProperties`,{paths:e})}async function pr(e){return!E.available||e.length===0?{ok:!1,error:null}:await E.request(`fs.share`,{paths:e})}async function mr(e){E.available&&await E.request(`fs.operation.openWith`,{path:e})}async function hr(e){E.available&&await E.request(`fs.operation.terminal`,{path:e})}async function gr(e){return E.available?await E.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function _r(e,t){return E.available?(await E.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function vr(){return E.available?await E.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function yr(){return E.available?await E.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function br(e){E.available&&await E.request(`fs.operation.showInExplorer`,{path:e})}async function xr(e){return!E.available||e.length===0?{verbs:[],safe:!0}:await E.request(`shell.verbs`,{paths:e})}async function Sr(e,t,n,r){E.available&&e.length!==0&&await E.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function Cr(e,t){return!E.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await E.request(`fs.operation.compress`,{...t,paths:e})}async function wr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Tr(){E.available&&await E.request(`app.tasks.clear`)}async function Er(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Dr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var Or={};function kr(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=jr(r);Or=t,Ir=Fr(Or,`openInNewTab`)}function Ar(){return{...Or}}function jr(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function Mr(e){return e.join(`|`)}function Nr(e){let t={};for(let[n,r]of Object.entries(e))t[n]=Mr(r);return t}function Pr(e){let t={...Or};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=jr(r));return t}function Y(e,t,n){return e[t]?.includes(n)??!1}function Fr(e,t){return e[t]?.[0]??``}var Ir=``;function Lr(e){Ir=e.trim()}function Rr(e){let t=Ir.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function zr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Br(e){return e.split(`+`).filter(Boolean).map(e=>Hr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Vr(e){return(e??[]).filter(Boolean).map(Br).join(` / `)}var Hr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Ur(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Wr=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Gr={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Kr(e){let t=Jr(e);for(let{kind:e}of Wr)if(Gr[e].has(t))return e;return null}function qr(e){return Kr(e)!==null}function Jr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Yr=(0,W.createContext)({places:{},useIcons:!1}),Xr=Yr.Provider;function Zr(){return(0,W.useContext)(Yr)}function Qr(e,t){return e.places[i(t)]}function $r(e,t,n){return Qr(e,t)?.name||n}var X=w(),ei={file:U,folder:V,text:Sn,code:Yt,image:Nt,video:Tn,audio:cn,archive:on,pdf:vn,executable:Et,font:Tt,database:wn,config:H,spreadsheet:dn,presentation:gn,document:vt},ti={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ni(e){let t=e.lastIndexOf(`.`);return t>0?ti[e.slice(t).toLowerCase()]??`file`:`file`}function Z({name:e,size:t}){let n=ei[e??`file`]??U;return(0,X.jsx)(n,{size:t})}var ri={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ii(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(ri[ni(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}async function ai(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function oi(e){return ai(`folder`,[],e??``)}function si(e){return ai(`file`,e??[],``)}async function ci(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function li(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var ui=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],di=null,fi=0,pi=new Set;function mi(){fi+=1;for(let e of pi)e()}function hi(e){return pi.add(e),()=>pi.delete(e)}function gi(){return fi}function Q(e){di=e,mi()}function _i(){return(0,W.useSyncExternalStore)(hi,gi,gi),di}function vi({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:E,onOpenAsArchive:te,onAddToStartMenu:D,allowCompression:ne=!1,platform:O,onCompressTo:k,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let A=T(),oe=_i(),j=y(t),M=O===`windows`,[se,ce]=(0,W.useState)({verbs:[],safe:!0,loading:!1}),[le,ue]=(0,W.useState)({recommended:[],other:[],loading:!1}),[de,fe]=(0,W.useState)(null),pe=(0,W.useRef)(0),me=(0,W.useRef)(0),N=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:N&&n?.isDirectory?n.path:null;if((0,W.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),ue({recommended:[],other:[],loading:!1});return}let t=++pe.current;ce({verbs:[],safe:!0,loading:M&&he.length>0&&!j}),M&&he.length>0&&!j&&xr(he).then(e=>{pe.current===t&&ce({...e,loading:!1})},()=>{pe.current===t&&ce({verbs:[],safe:!0,loading:!1})});let r=++me.current;!j&&N&&n&&M?(ue({recommended:[],other:[],loading:!0}),gr(n.path).then(e=>{me.current===r&&ue({...e,loading:!1})},()=>{me.current===r&&ue({recommended:[],other:[],loading:!1})})):ue({recommended:[],other:[],loading:!1})},[e,N,n?.path,n?.isDirectory,he.length,j]),(0,W.useEffect)(()=>{if(!e||j||!ge){fe(null);return}let t=!0;return cr(ge).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,ge,j]),!e)return null;let P=[],_e=[],ve=new Set((ee??[]).map(i)),ye=e.background?t?[t]:[]:e.paths,be=ye.length>0&&ye.every(e=>ve.has(i(e))),xe=()=>n?F(n.path,n.isDirectory):`Archive`,F=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Se=async(e,n=xe())=>{let r=await Cr(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?re?.(r.path,!0):Pe(r.error??A(`could_not_create_the_archive`))},Ce=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},we=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Te=e=>we.get(v(e).toLowerCase())??null,Ee=async(e,t)=>{let n=await ci(e,t);n.ok?ae?.():Pe(n.error??A(`git_index_change_failed`))},De=async()=>{if(!ge||de===null)return;let e=await lr(ge,!de);e.ok?(fe(e.enabled),b?.()):Pe(e.error??A(`could_not_change_the_case_sensitivity`))},Oe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await J(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await J(e,t,`${a}\\${bi(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Pe(o.error??A(`could_not_create_the_link`))},ke=async e=>{if(!n)return;let r=await oi(t);r&&await Oe(e,n.path,r,v(n.path),e.endsWith(`-copy`))},I=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Oe(n,r.path,t,v(r.path),a&&!s)}},Ae=async()=>{let t=(await rr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Q({paths:t})},je=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,X.jsx)(En,{size:14}),onSelect:()=>Q(null)},...t?[{label:A(`hard_link`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...M?[{label:A(`directory_junction`),icon:(0,X.jsx)(V,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,X.jsx)(xn,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,X.jsx)(xn,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(h&&_e.push({label:A(`new_folder`),icon:(0,X.jsx)(ln,{size:16}),shortcut:Vr(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:A(`folder`),icon:(0,X.jsx)(V,{size:14}),onSelect:()=>h(!1)}),!j&&M&&e.push({label:A(`case_sensitive_folder`),icon:(0,X.jsx)(yn,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...ui.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,X.jsx)(U,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:A(`new`),icon:(0,X.jsx)(ln,{size:14}),children:e,onSelect:()=>void 0})}if(j||P.push({label:A(`create_link`),icon:(0,X.jsx)(Gt,{size:14}),disabled:!oe,children:je(),onSelect:()=>void 0}),_)return(0,X.jsx)(Ie,{items:P,onClose:o,quick:_e,x:e.x,y:e.y});!j&&s&&P.push({label:A(`open_in_new_tab`),icon:(0,X.jsx)(ln,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:A(`copy_as_path`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void Ce([t])}),x&&P.push({label:A(`add_to_file_tray`),icon:(0,X.jsx)(Lt,{size:14}),onSelect:()=>x([t])}),!j&&(be?w:C)&&P.push({label:A(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,X.jsx)(_t,{size:14}):(0,X.jsx)(On,{size:14}),onSelect:()=>be?w?.([t]):C?.([t])}),!j&&de!==null&&P.push({label:A(`case_sensitive_names`),icon:(0,X.jsx)(yn,{size:14}),checked:de,onSelect:()=>void De()}),!j&&ne&&(P.push({label:A(`open_in_terminal`),icon:(0,X.jsx)(Rt,{size:14}),onSelect:()=>void hr(t)}),P.push({label:A(M?`show_in_explorer`:`show_in_file_manager`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void br(t)})),m&&_e.push({label:A(`paste`),icon:(0,X.jsx)(Kt,{size:16}),disabled:!a,shortcut:Vr(r.paste),onSelect:()=>m(t)}),j||_e.push({label:A(`properties`),icon:(0,X.jsx)(bt,{size:16}),shortcut:Vr(r.properties),onSelect:()=>void dr([t])})}else{if(l&&P.push({label:A(`choose`),icon:(0,X.jsx)(Wt,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:A(`open`),icon:(0,X.jsx)(Qt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:A(`open_in_new_tab`),icon:(0,X.jsx)(ln,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:A(`paste_into_folder`),icon:(0,X.jsx)(Kt,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),j||P.push({label:A(`open_in_terminal`),icon:(0,X.jsx)(Rt,{size:14}),onSelect:()=>void hr(n.path)})),!j&&N&&n&&!n.isDirectory&&te&&P.push({label:A(`open_as_archive`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>te(n.path)}),!j&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Te(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:A(`git_stage`),icon:(0,X.jsx)(St,{size:14}),onSelect:()=>void Ee(n,!1)}),t.length>0&&r.push({label:A(`git_unstage`),icon:(0,X.jsx)(St,{size:14}),onSelect:()=>void Ee(t,!0)}),r.length>0&&P.push({label:A(`git`),icon:(0,X.jsx)(St,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!j&&N&&n&&!n.isDirectory&&S(n.path)&&E&&P.push({label:A(`extract_archive`),icon:(0,X.jsx)(on,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>E(n.path,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>E(n.path,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,X.jsx)(on,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:A(`extract_to`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),O===`windows`&&!j&&N&&n&&D&&P.push({label:A(`add_to_start_menu`),icon:(0,X.jsx)(an,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,X.jsx)(an,{size:14}),onSelect:()=>D(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,X.jsx)($t,{size:14}),onSelect:()=>D(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,X.jsx)(wt,{size:14}),separatorBefore:!0,onSelect:()=>D(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,X.jsx)($t,{size:14}),onSelect:()=>D(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&M&&N&&n){let e=[];if(le.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,X.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,X.jsx)(Et,{size:14}),onSelect:()=>void _r(n.path,t.path).then(e=>{e||mr(n.path)})});for(let t of le.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,X.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,X.jsx)(Et,{size:14}),onSelect:()=>void _r(n.path,t.path).then(e=>{e||mr(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,X.jsx)(Et,{size:14}),separatorBefore:!0,onSelect:()=>void mr(n.path)}),P.push({label:A(`open_with_2`),icon:(0,X.jsx)(Et,{size:14}),children:e,onSelect:()=>void mr(n.path)})}if(!j&&O===`windows`&&e.paths.length>0&&P.push({label:A(`share`),icon:(0,X.jsx)(Gt,{size:14}),separatorBefore:!0,onSelect:()=>void pr(e.paths).then(e=>{e.ok||Pe(e.error??A(`could_not_open_the_share_sheet`))})}),j||P.push({label:A(`compress`),icon:(0,X.jsx)(on,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>void Se(e.paths)},{label:A(`compress_to`),icon:(0,X.jsx)(on,{size:14}),onSelect:()=>k?.(e.paths,xe())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,X.jsx)(Gt,{size:14}),onSelect:()=>void Ae()},...oe?[{label:A(`cancel_selected_link`),icon:(0,X.jsx)(En,{size:14}),onSelect:()=>Q(null)}]:[],...N&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`symbolic-folder`)},...M?[{label:A(`directory_junction`),icon:(0,X.jsx)(V,{size:14}),onSelect:()=>void ke(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,X.jsx)(xn,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void ke(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void ke(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,X.jsx)(xn,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void ke(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,X.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`symbolic-file`)},{label:A(`hard_link`),icon:(0,X.jsx)(U,{size:14}),onSelect:()=>void ke(`hard`)}]:[]];P.push({label:A(`create_link`),icon:(0,X.jsx)(Gt,{size:14}),children:e,onSelect:()=>void 0})}!j&&n?.isDirectory&&de!==null&&P.push({label:A(`case_sensitive_names`),icon:(0,X.jsx)(yn,{size:14}),checked:de,onSelect:()=>void De()}),P.push({label:A(`copy_as_path`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>void Ce(e.paths)}),x&&P.push({label:A(`add_to_file_tray`),icon:(0,X.jsx)(Lt,{size:14}),onSelect:()=>x(e.paths)}),!j&&(be?w:C)&&P.push({label:A(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,X.jsx)(_t,{size:14}):(0,X.jsx)(On,{size:14}),onSelect:()=>be?w?.(ye):C?.(ye)}),j||P.push({label:A(M?`show_in_explorer`:`show_in_file_manager`),icon:(0,X.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void br(ye[0])}),p&&_e.push({label:A(`cut`),icon:(0,X.jsx)(Vt,{size:16}),shortcut:Vr(r.cut),onSelect:()=>p(e.paths,!0)},{label:A(`copy`),icon:(0,X.jsx)(xn,{size:16}),shortcut:Vr(r.copy),onSelect:()=>p(e.paths,!1)}),N&&n&&d&&_e.push({label:A(`rename`),icon:(0,X.jsx)(sn,{size:16}),shortcut:Vr(r.rename),onSelect:()=>d(n.path)}),f&&_e.push({label:A(`delete`),icon:(0,X.jsx)(Dn,{size:16}),danger:!0,shortcut:Vr(r.delete),onSelect:()=>f(e.paths)}),j||_e.push({label:A(`properties`),icon:(0,X.jsx)(bt,{size:16}),shortcut:Vr(r.properties),onSelect:()=>void dr(e.paths)})}if(se.loading)P.push({label:A(`more_actions`),icon:(0,X.jsx)(Et,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,X.jsx)(yi,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Sr(he,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,X.jsx)(yi,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:A(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,X.jsx)(Et,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,X.jsx)(Ie,{items:P,onClose:o,quick:_e,x:e.x,y:e.y})}function yi({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,X.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,X.jsx)(Qt,{size:14});case`document`:return(0,X.jsx)(vt,{size:14});case`cut`:return(0,X.jsx)(Vt,{size:14});case`copy`:return(0,X.jsx)(xn,{size:14});case`paste`:return(0,X.jsx)(Kt,{size:14});case`trash`:return(0,X.jsx)(Dn,{size:14});case`pencil`:return(0,X.jsx)(sn,{size:14});case`gear`:return(0,X.jsx)(bt,{size:14});case`star`:return(0,X.jsx)(an,{size:14});case`pin`:return(0,X.jsx)($t,{size:14});case`executable`:return(0,X.jsx)(Et,{size:14});case`share`:return(0,X.jsx)(Gt,{size:14});case`arrow`:return(0,X.jsx)(Qt,{size:14});default:return(0,X.jsx)(_n,{size:14})}}function bi(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var xi=f();function Si({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=T(),[l,u]=(0,W.useState)(null),d=(0,W.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,W.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Ci,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,X.jsx)(wi,{children:f?.label??``}):(0,X.jsx)(Ti,{children:a}),a===void 0&&(0,X.jsx)(Ei,{children:(0,X.jsx)(qt,{size:11})})]}),l&&(0,xi.createPortal)((0,X.jsx)(Di,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,X.jsxs)(Oi,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,X.jsx)(ki,{children:t.label}),t.value===e&&(0,X.jsx)(Wt,{size:11})]},t.value))}),document.body)]})}var Ci=k.button`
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
`,wi=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ti=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ei=k.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Di=k.div`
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
    ${at}
`,Oi=k.button`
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
`,ki=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ai=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ji=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Mi=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ni=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Pi=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Fi({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=T(),a=(0,W.useRef)(null),[o,s]=(0,W.useState)(e),[c,l]=(0,W.useState)(t),[u,d]=(0,W.useState)(`zip`),[f,p]=(0,W.useState)(`5`),[m,h]=(0,W.useState)(`default`),[g,_]=(0,W.useState)(`none`),[v,y]=(0,W.useState)(``),[b,x]=(0,W.useState)(`0`),[S,C]=(0,W.useState)(!1);(0,W.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Ai.find(e=>e.value===u)??Ai[0],ee=u===`zip`||u===`zipx`,E=g!==`none`,te=ee||u===`7z`,D=u===`zip`||u===`7z`,ne=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:te?g:`none`,password:E?v:void 0,splitSize:D?Number(b):0});C(!1),e&&n()};return(0,xi.createPortal)((0,X.jsx)(Ii,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,X.jsxs)(Li,{"aria-modal":`true`,role:`dialog`,children:[(0,X.jsx)(Ri,{children:i(`compress_to`)}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`archive_name`)}),(0,X.jsx)(Vi,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,X.jsx)(Hi,{children:w.extension})]}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`format`)}),(0,X.jsx)(Si,{onChange:e=>d(e),options:Ai.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`method`)}),(0,X.jsx)(Si,{disabled:!ee,onChange:h,options:ji.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`encryption`)}),(0,X.jsx)(Si,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:Mi.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),E&&(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`password`)}),(0,X.jsx)(Vi,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`split_volumes`)}),(0,X.jsx)(Si,{disabled:!D,onChange:x,options:Ni.map(e=>({...e,label:i(e.label)})),value:D?b:`0`,width:236,zIndex:3700})]}),(0,X.jsxs)(zi,{children:[(0,X.jsx)(Bi,{children:i(`compression_level`)}),(0,X.jsx)(Si,{disabled:!w.level,onChange:p,options:Pi.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,X.jsxs)(zi,{$stack:!0,children:[(0,X.jsx)(Bi,{children:i(`destination`)}),(0,X.jsxs)(Ui,{children:[(0,X.jsx)(Wi,{title:o,children:o}),(0,X.jsx)(Ki,{disabled:S,onClick:()=>void oi(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,X.jsxs)(Gi,{children:[(0,X.jsx)(Ki,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,X.jsx)(qi,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ne(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ii=k.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${nt}
`,Li=k.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,Ri=k.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,zi=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Bi=k.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Vi=k.input`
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
`,Hi=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ui=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Wi=k.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gi=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Ki=k.button`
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
`,qi=k(Ki)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Ji({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),o=(0,W.useRef)(null);return(0,W.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,xi.createPortal)((0,X.jsx)(Xi,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,X.jsxs)(Zi,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(Qi,{children:a(`the_program_is_running`)}),(0,X.jsx)($i,{children:t}),(0,X.jsx)(ea,{children:e.map(e=>(0,X.jsx)(Yi,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,X.jsxs)(ca,{children:[(0,X.jsx)(la,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,X.jsx)(la,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Yi({program:e,title:t}){let n=xe(e.path,!1,!0);return(0,X.jsxs)(ta,{title:e.path,children:[(0,X.jsx)(na,{children:n?(0,X.jsx)(ra,{alt:``,src:n}):(0,X.jsx)(ia,{})}),(0,X.jsxs)(aa,{children:[(0,X.jsx)(oa,{children:e.name}),(0,X.jsx)(sa,{children:t})]})]})}var Xi=k.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${nt}
`,Zi=k.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,Qi=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,$i=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,ea=k.div`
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
`,ta=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,na=k.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ra=k.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ia=k.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,aa=k.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,oa=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sa=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,ca=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,la=k.button`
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
`,ua=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),da=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),fa=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),pa=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ma=new Set([...fa,...pa]),ha=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ga({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=T(),[l,u]=(0,W.useState)(!1),[d,f]=(0,W.useState)(!1),[p,m]=(0,W.useState)(!1),[h,g]=(0,W.useState)(0),[_,v]=(0,W.useState)(0),[y,b]=(0,W.useState)(null),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(!1),ee=(0,W.useRef)(null),E=(0,W.useRef)(null),te=(0,W.useRef)(null),D=(0,W.useRef)(null),[ne,O]=(0,W.useState)(()=>{let e=pt(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),k=r?e?.path??null:null,re=ue(k),ie=e?_a(e.name):``,ae=!!e&&!e.isDirectory&&ua.has(ie),A=!!e&&!e.isDirectory&&da.has(ie),oe=!!e&&!e.isDirectory&&ma.has(ie),j=!!e&&!e.isDirectory&&ha.has(ie),M=!!e&&!e.isDirectory&&ie===`pdf`,le=ve(ae?re:null,512,e?.modified??0),de=oe&&fa.has(ie),fe=ve(oe&&!de?re:null,1024,e?.modified??0),pe=se(de?re:null,e?.modified??0,ie),me=se(ae||A?re:null,e?.modified??0,ie),N=Xe(M?re:null,e?.modified??0),he=xe(!ae&&!A&&!oe&&!j&&!M?re:null,e?.isDirectory??!1);if((0,W.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[k]),(0,W.useEffect)(()=>{if(!re||!j){b(null),S(!1);return}let e=!0;return S(!0),b(null),Ce(re).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[re,j]),!e&&!s)return null;let ge=e=>{te.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=te.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},_e=e=>{te.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ye=e=>{D.current={y:e.clientY,height:ne},e.currentTarget.setPointerCapture(e.pointerId)},be=e=>{let t=D.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);O(n),ce(`yafm.preview.media.height`,n)},F=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,X.jsxs)(ya,{$open:r,children:[r&&(0,X.jsx)(ba,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsx)(xa,{ref:E,style:{width:r?t:0},children:(0,X.jsxs)(Sa,{children:[(0,X.jsx)(V,{size:56}),(0,X.jsx)(`span`,{children:s})]})})]});let Se=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,X.jsxs)(ya,{$open:r,children:[r&&(0,X.jsx)(ba,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(xa,{ref:E,style:{width:r?t:0},children:[(0,X.jsx)(Ca,{style:{height:ne},children:ae&&me&&!l?(0,X.jsxs)(Ta,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,X.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:Se,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:le??void 0,preload:`metadata`,ref:ee,src:me}),(0,X.jsx)(Ea,{$visible:!d,onClick:Se,title:c(`play`),type:`button`,children:(0,X.jsx)(Bt,{size:28})}),(0,X.jsxs)(Da,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,X.jsxs)(Oa,{children:[(0,X.jsx)(`span`,{children:va(_)}),(0,X.jsx)(`span`,{children:va(h)})]}),(0,X.jsx)(ka,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):A&&me?(0,X.jsx)(`audio`,{controls:!0,src:me}):oe&&(pe??fe)?(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:pe??fe}):M&&N&&!C?(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:N}):M?(0,X.jsx)(U,{size:64}):j?(0,X.jsx)(Aa,{children:x||!y?(0,X.jsx)(Ma,{children:c(`loading`)}):y.error?(0,X.jsx)(Ma,{children:y.error}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ja,{children:y.text}),y.truncated&&(0,X.jsx)(Ma,{children:c(`showing_the_first_256_kb`)})]})}):ae&&le?(0,X.jsx)(`img`,{alt:``,src:le}):he?(0,X.jsx)(`img`,{alt:``,src:he}):e.isDirectory?(0,X.jsx)(V,{size:64}):(0,X.jsx)(U,{size:64})}),(0,X.jsx)(wa,{onDoubleClick:()=>{O(210),ce(`yafm.preview.media.height`,210)},onPointerDown:ye,onPointerMove:be,onPointerUp:F,title:c(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(Na,{children:[(0,X.jsx)(Pa,{title:e.path,children:e.name}),o&&(0,X.jsx)(Fa,{children:o}),(0,X.jsx)(Ia,{children:e.fields.map(e=>(0,X.jsxs)(La,{children:[(0,X.jsx)(Ra,{children:e.label}),(0,X.jsx)(za,{title:e.value,children:e.time===void 0?e.value:(0,X.jsx)(dt,{value:e.time})})]},e.label))})]})]})]})}function _a(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function va(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ya=k.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,ba=k.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,xa=k.aside`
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
`,Sa=k.div`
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
`,Ca=k.div`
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
`,wa=k.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ta=k.div`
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
`,Ea=k.button`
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
`,Da=k.div`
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
`,Oa=k.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ka=k.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Aa=k.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,ja=k.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ma=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Na=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Pa=k.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Fa=k.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ia=k.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,La=k.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ra=k.span`
    color: var(--text-muted);
`,za=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ba=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Va=[...Ba],Ha={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Ua={folder:e=>(0,X.jsx)(V,{size:e}),home:e=>(0,X.jsx)(Pt,{size:e}),desktop:e=>(0,X.jsx)(At,{size:e}),documents:e=>(0,X.jsx)(Cn,{size:e}),downloads:e=>(0,X.jsx)(Mt,{size:e}),pictures:e=>(0,X.jsx)(mn,{size:e}),music:e=>(0,X.jsx)(It,{size:e}),videos:e=>(0,X.jsx)(jt,{size:e}),drive:e=>(0,X.jsx)(yt,{size:e}),image:e=>(0,X.jsx)(Nt,{size:e}),video:e=>(0,X.jsx)(Tn,{size:e}),audio:e=>(0,X.jsx)(cn,{size:e}),text:e=>(0,X.jsx)(Sn,{size:e}),code:e=>(0,X.jsx)(Yt,{size:e}),clock:e=>(0,X.jsx)(un,{size:e}),star:e=>(0,X.jsx)(an,{size:e}),file:e=>(0,X.jsx)(U,{size:e}),archive:e=>(0,X.jsx)(on,{size:e}),pdf:e=>(0,X.jsx)(vn,{size:e}),executable:e=>(0,X.jsx)(Et,{size:e}),font:e=>(0,X.jsx)(Tt,{size:e}),database:e=>(0,X.jsx)(wn,{size:e}),config:e=>(0,X.jsx)(H,{size:e}),spreadsheet:e=>(0,X.jsx)(dn,{size:e}),presentation:e=>(0,X.jsx)(gn,{size:e}),document:e=>(0,X.jsx)(vt,{size:e}),app:e=>(0,X.jsx)(_n,{size:e}),gear:e=>(0,X.jsx)(bt,{size:e}),pin:e=>(0,X.jsx)($t,{size:e}),trash:e=>(0,X.jsx)(Dn,{size:e}),overview:e=>(0,X.jsx)(Ft,{size:e}),book:e=>(0,X.jsx)(hn,{size:e}),briefcase:e=>(0,X.jsx)(Ht,{size:e}),cloud:e=>(0,X.jsx)(Xt,{size:e}),gamepad:e=>(0,X.jsx)(Dt,{size:e}),camera:e=>(0,X.jsx)(tn,{size:e}),terminal:e=>(0,X.jsx)(Rt,{size:e}),server:e=>(0,X.jsx)(bn,{size:e}),package:e=>(0,X.jsx)(Lt,{size:e}),globe:e=>(0,X.jsx)(wt,{size:e}),heart:e=>(0,X.jsx)(On,{size:e}),share:e=>(0,X.jsx)(bn,{size:e}),favorites:e=>(0,X.jsx)(On,{size:e})};function Wa(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ga(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Ba)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Va.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Wa(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Ha[n]??n}${Ka(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Ka(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function qa({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);if(r)return(0,X.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ua[e.icon]:void 0;if(i)return(0,X.jsx)(X.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,X.jsx)(V,{size:t});case`recent`:return(0,X.jsx)(un,{size:t});case`frequent`:return(0,X.jsx)(an,{size:t});case`drives`:return(0,X.jsx)(yt,{size:t});case`home`:return(0,X.jsx)(Pt,{size:t});case`share`:return(0,X.jsx)(bn,{size:t});case`favorites`:return(0,X.jsx)(On,{size:t});default:return(0,X.jsx)(V,{size:t})}}function Ja({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);return r?(0,X.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ua[e.icon]?(0,X.jsx)(X.Fragment,{children:Ua[e.icon](t)}):(0,X.jsx)(V,{size:t})}var Ya=`yafm.colors.saved`,Xa=`yafm.colors.history`,Za=24,Qa=16,$a=0,eo=new Set;function to(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function no(e,t){let n=Re(e),r=new Set,i=[];for(let e of n??[]){let n=to(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function ro(){return no(Ya,Za)}function io(){return no(Xa,Qa)}function ao(){$a+=1;for(let e of eo)e()}function oo(e){let t=to(e);if(!t)return;let n=[t,...io().filter(e=>e!==t)].slice(0,Qa);Ee(Xa,n),ao()}function so(e){let t=to(e);if(!t)return;let n=[t,...ro().filter(e=>e!==t)].slice(0,Za);Ee(Ya,n),ao()}function co(e){let t=to(e);t&&(Ee(Ya,ro().filter(e=>e!==t)),ao())}function lo(e){return eo.add(e),()=>{eo.delete(e)}}function uo(){let e=(0,W.useSyncExternalStore)(lo,()=>$a);return(0,W.useMemo)(()=>({saved:ro(),history:io()}),[e])}function fo(e){let t=to(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function po({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function mo({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function ho({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function go({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=T(),s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),g=fo(e)??{r:0,g:0,b:0},[_,v]=(0,W.useState)(()=>mo(g)),[y,b]=(0,W.useState)(e),{saved:x,history:S}=uo(),C=po(ho(_)),w=ho(_),[ee,E]=(0,W.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),te=(0,W.useRef)(C);te.current=C;let D=(0,W.useCallback)(()=>{p(!1),d.current&&=(oo(te.current),!1)},[]),ne=e=>{v(e);let n=po(ho(e));b(n),d.current=!0,t(n)},O=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ne(mo({...w,[e]:n}))},k=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,W.useEffect)(()=>{if(f)return;let t=fo(e);t&&(v(mo(t)),b(e))},[e,f]),(0,W.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,W.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,W.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let re=()=>{if(n)return;if(f){D();return}let t=fo(e);t&&(v(mo(t)),b(e)),p(!0)},ie=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ne({..._,s:n,v:r})},ae=e=>{let n=fo(e);n&&(v(mo(n)),b(e),te.current=e,d.current=!1,t(e),oo(e),p(!1))},A=to(e)??C;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(_o,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,X.jsx)(vo,{$color:A})}),f&&m&&(0,xi.createPortal)((0,X.jsxs)(yo,{ref:c,style:{top:m.top,left:m.left},children:[(0,X.jsx)(bo,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,X.jsx)(xo,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,X.jsx)(So,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ne({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,X.jsxs)(Co,{children:[(0,X.jsx)(wo,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=to(n),i=r?fo(r):null;i&&(v(mo(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,X.jsx)(ko,{onClick:()=>so(C),title:o(`save_color`),type:`button`,children:(0,X.jsx)(ln,{size:11})})]}),(0,X.jsx)(To,{children:[`r`,`g`,`b`].map(e=>(0,X.jsxs)(Eo,{children:[(0,X.jsx)(Do,{children:e.toUpperCase()}),(0,X.jsx)(Oo,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>k(e),onChange:t=>O(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,X.jsxs)(Ao,{children:[(0,X.jsx)(jo,{children:o(`saved_colors`)}),(0,X.jsx)(Mo,{children:x.map(e=>(0,X.jsxs)(No,{children:[(0,X.jsx)(Po,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,X.jsx)(Fo,{onClick:t=>{t.stopPropagation(),co(e)},title:o(`remove_saved_color`),type:`button`,children:(0,X.jsx)(En,{size:8})})]},e))})]}),S.length>0&&(0,X.jsxs)(Ao,{children:[(0,X.jsx)(jo,{children:o(`color_history`)}),(0,X.jsx)(Mo,{children:S.map(e=>(0,X.jsx)(Po,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var _o=k.button`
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
`,vo=k.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,yo=k.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${rt}
    ${ct}
`,bo=k.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,xo=k.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,So=k.input`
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
`,Co=k.div`
    display: flex;
    gap: 5px;
`,wo=k.input`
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
`,To=k.div`
    display: flex;
    gap: 5px;
`,Eo=k.label`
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
`,Do=k.span`
    color: var(--text-muted);
    font-size: 9px;
`,Oo=k.input`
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
`,ko=k.button`    display: grid;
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
`,Ao=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,jo=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Mo=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,No=k.div`
    position: relative;
`,Po=k.button`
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
`,Fo=k.button`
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

    ${No}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Io=`#64748b`;function Lo(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ro({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=T(),[c,l]=(0,W.useState)(``),[u,d]=(0,W.useState)(`#2dd4bf`),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,xi.createPortal)((0,X.jsxs)(zo,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,X.jsxs)(Bo,{children:[(0,X.jsx)(`span`,{children:s(`tags`)}),(0,X.jsx)(Vo,{onClick:o,title:s(`close`),type:`button`,children:(0,X.jsx)(En,{size:11})})]}),(0,X.jsxs)(Ho,{children:[p.length===0&&(0,X.jsx)(Go,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,X.jsxs)(Uo,{children:[(0,X.jsx)(go,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,X.jsxs)(Wo,{$color:t,$ink:Lo(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,X.jsx)(Wt,{size:11}),(0,X.jsx)(`span`,{children:e})]})]},e)})]}),(0,X.jsxs)(Ko,{children:[(0,X.jsx)(go,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,X.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,X.jsx)(qo,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var zo=k.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ct}
`,Bo=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Vo=k.button`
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
`,Ho=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Uo=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Wo=k.button`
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
`,Go=k.span`
    font-size: 11px;
    color: var(--text-muted);
`,Ko=k.div`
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
`,qo=k.button`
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
`;function Jo({path:e,name:t,isDirectory:n,size:r=18}){let i=xe(e,n);return i?(0,X.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,X.jsx)(V,{size:r}):(0,X.jsx)(Z,{name:ni(t),size:r})}var Yo=`application/x-yafm-paths`,Xo=[Yo,`text/uri-list`];function Zo(e){return e?.types.some(e=>Xo.includes(e.toLowerCase()))??!1}function Qo(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Yo);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(es).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var $o=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function es(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return $o?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function ts(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function ns(e,t,n=!0){e.dataTransfer.setData(Yo,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(ts).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function rs({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=T(),[h,g]=(0,W.useState)(()=>new Set),[_,v]=(0,W.useState)(!1),y=(0,W.useRef)(null),b=(0,W.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,W.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,W.useRef)(null);if((0,W.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Zo(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Qo(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{g(w?new Set:C)},D=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ne=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},O=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},k=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ie=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ae=(t,n)=>{let r=h.has(t.path);return(0,X.jsxs)(hs,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{ns(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,X.jsx)(gs,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,X.jsx)(Wt,{size:8})}),(0,X.jsx)(Jo,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,X.jsxs)(_s,{children:[(0,X.jsx)(vs,{children:t.name}),(0,X.jsx)(ys,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},A=e=>{Zo(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,X.jsxs)(is,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:A,onDragOver:A,onDrop:e=>{let{paths:t}=Qo(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,X.jsxs)(as,{onPointerDown:D,onPointerMove:ne,onPointerUp:O,children:[(0,X.jsxs)(os,{children:[(0,X.jsx)(Lt,{size:12}),m(`tray`),(0,X.jsx)(ss,{children:ee})]}),(0,X.jsxs)(cs,{onPointerDown:e=>e.stopPropagation(),children:[(0,X.jsx)(ls,{onClick:te,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,X.jsx)(ls,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,X.jsx)(us,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,X.jsx)(En,{size:10})})]})]}),(0,X.jsxs)(ds,{children:[(0,X.jsxs)(ps,{children:[m(`in_this_app`),(0,X.jsx)(ss,{children:t.length})]}),t.length===0&&(0,X.jsx)(fs,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ae(e,!0)),n.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(ps,{$clipboard:!0,children:[m(`clipboard`),(0,X.jsx)(ss,{children:n.length}),r&&(0,X.jsx)(ms,{children:m(`cut`)})]}),n.map(e=>ae(e,r))]})]}),(0,X.jsxs)(bs,{children:[(0,X.jsx)(xs,{$plain:!0,disabled:b.length===0,onClick:re,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,X.jsx)(xs,{disabled:h.size===0||!o,onClick:ie,type:`button`,children:m(`move_here`)}),(0,X.jsx)(xs,{$danger:!0,disabled:b.length===0,onClick:k,type:`button`,children:m(`remove`)})]})]})}var is=k.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${rt}
    ${ct}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,as=k.div`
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
`,os=k.span`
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
`,ss=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,cs=k.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,ls=k.button`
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
`,us=k.button`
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
`,ds=k.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,fs=k.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ps=k.div`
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
`,ms=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,hs=k.div`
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
`,gs=k.button`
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
`,_s=k.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,vs=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ys=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bs=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,xs=k.button`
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
`,Ss={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Cs(){return E.available?await E.request(`share.list`):Ss}async function ws(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):Ss}async function Ts(e){return E.available?await E.request(`share.remove`,{id:e}):Ss}async function Es(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):Ss}async function Ds(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Os(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function ks(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function As(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function js(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}var Ms=`yafm://share/`;function Ns(e){return e.toLowerCase().startsWith(Ms)}function Ps(e){if(!Ns(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Fs(e,t,n=``){let r=`${Ms}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Is(e){let t=Ps(e);if(!t||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await E.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Fs(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Fs(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Ls(e){let t=Ps(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Rs(e){await Ne(await Ls(e))}async function zs(){return E.available?await E.request(`share.certificate`):null}async function Bs(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function Vs(){return await E.request(`share.certificate.reset`)}async function Hs(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function Us(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function Ws(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Gs(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Ks(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function qs(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var Js=60,Ys=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Xs=new Set,Zs=`yafm.columnWidths`,Qs=`yafm.reset-column-widths`,$s=64,ec=720,tc=160,nc=190,rc=120;function ic({listing:e,loading:t,error:r,find:i=be,view:a,showImages:o,imageStripHeight:s=nc,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Ar(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:E,cutPaths:te=Xs,onTransfer:D,onAddToTray:ne,platform:O,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onPaste:j,confirmDelete:se=!1,previewVideoAudio:le=!1,previewVideoAutoplay:ue=!1,showDetails:de=!0,onPreviewInfo:fe,onActivate:pe,groupOf:me,onGridScroll:N,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:P=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:ye,selectionMenuId:xe,singleSelect:F=!1,pendingRename:Se=null,pendingRenameToken:Ce=0,selectMatchesToken:we=0,onLoadMore:Te,onLoadRest:De,onEnsureComplete:Oe,selectAllToken:ke=0}){let I=T(),Ae=Zr(),je=(0,W.useRef)(null),Me=(0,W.useRef)(null),Ne=(0,W.useRef)(null),Fe=(0,W.useRef)(null),Ie=(0,W.useRef)(0),Le=(0,W.useRef)(null),[ze,Be]=(0,W.useState)({top:0,height:640}),Ve=(0,W.useRef)(null),He=(0,W.useRef)(null),Ue=(0,W.useRef)(!1),We=(0,W.useRef)(!1),Ge=(0,W.useRef)(null),Ke=(0,W.useRef)(null),[qe,Ye]=(0,W.useState)(null),[Xe,Ze]=(0,W.useState)(s),[L,Qe]=(0,W.useState)(()=>new Set),[$e,et]=(0,W.useState)(()=>Re(Zs)??{}),tt=(0,W.useRef)(L),nt=(0,W.useRef)([]);tt.current=L,(0,W.useEffect)(()=>_e?.([...L]),[L,_e]),(0,W.useEffect)(()=>ve?.(L.size),[L,ve]),(0,W.useEffect)(()=>{let e=ye;if(!e||e.token===at.current)return;at.current=e.token;let t=[...tt.current];t.length!==0&&(it({x:e.x,y:e.y,paths:t,background:!1}),$n().then(yt,()=>yt(!1)))},[ye]);let[rt,it]=(0,W.useState)(null),at=(0,W.useRef)(0),[st,ct]=(0,W.useState)(null),[R,lt]=(0,W.useState)(null),[ut,dt]=(0,W.useState)(null),ft=(0,W.useRef)(ut);ft.current=ut;let mt=(0,W.useRef)(0),ht=(0,W.useRef)(pe);ht.current=pe;let[gt,z]=(0,W.useState)(()=>{let e=pt(`yafm.preview.width`,320);return e>=220?e:320}),_t=(0,W.useCallback)(e=>{z(e),ce(`yafm.preview.width`,e)},[]),[vt,yt]=(0,W.useState)(!1),bt=(0,W.useCallback)((e,t)=>{let n=[...tt.current];n.length!==0&&(it({x:e,y:t,paths:n,background:!1}),$n().then(yt,()=>yt(!1)))},[]);(0,W.useEffect)(()=>{if(xe)return ot(xe,L.size>0?bt:null),()=>ot(xe,null)},[xe,L,bt]),(0,W.useEffect)(()=>{Qe(new Set),dt(null),it(null),He.current=null},[e?.path]),(0,W.useEffect)(()=>{Ze(s)},[s]),(0,W.useEffect)(()=>{Qe(new Set),dt(null),He.current=null},[C]);let xt=e=>{Ve.current={y:e.clientY,height:Xe},e.currentTarget.setPointerCapture(e.pointerId)},St=e=>{let t=Ve.current;if(!t)return;let n=Math.max(rc,Math.round(window.innerHeight*.7));Ze(Math.min(n,Math.max(rc,t.height+t.y-e.clientY)))},Ct=e=>{Ve.current&&(Ve.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Xe))},B=()=>{Ze(nc),c?.(nc)},wt=i.query.length>0,V=(0,W.useMemo)(()=>Ys.filter(e=>a.columns?.includes(e.id)),[a.columns]),Tt=a.columns?.includes(`linkTarget`)??!1,Et=(0,W.useCallback)(e=>Math.min(ec,Math.max($s,$e[e.id]??e.width)),[$e]),Dt=(0,W.useMemo)(()=>`minmax(160px, 1fr) ${V.map(e=>`${Et(e)}px`).join(` `)}`.trim(),[V,Et]),Ot=(0,W.useRef)(null),kt=(0,W.useRef)(null),At=()=>Math.floor(kt.current?.getBoundingClientRect().width??tc),jt=e=>{let t=V[0];t&&(e.preventDefault(),e.stopPropagation(),Ot.current={left:{id:t.id,start:Et(t)},startX:e.clientX,nameStart:At()})},Mt=(e,t)=>{let n=V[t],r=V[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ot.current={left:{id:n.id,start:Et(n)},right:{id:r.id,start:Et(r)},startX:e.clientX,nameStart:0})},Nt=e=>et(t=>{let n={...t};return delete n[e],Ee(Zs,n),n});(0,W.useEffect)(()=>{let e=e=>{let t=Ot.current;if(!t)return;let n=e.clientX-t.startX;et(e=>{if(!t.right){let r=Math.max(0,t.nameStart-tc),i=Math.min(Math.min(ec,t.left.start+r),Math.max($s,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(ec,Math.max($s,t.left.start+n)),a=Math.min(Math.min(ec,r-$s),Math.max(Math.max($s,r-ec),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Ot.current&&(Ot.current=null,et(e=>(Ee(Zs,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,W.useEffect)(()=>{let e=()=>et(()=>(Ee(Zs,{}),{}));return window.addEventListener(Qs,e),()=>window.removeEventListener(Qs,e)},[]);let Pt=(0,W.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ft=i?.mode??`dim`,It=(0,W.useDeferredValue)(Pt),Lt=(0,W.useRef)(null),H=(0,W.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,wt,It,Ft,Ae,a.sort,a.sortDescending,I,te],i=r=>{let i=r.isDirectory?Qr(Ae,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:wt?M(a,It):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:te.has(r.fullPath)}},o=Lt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=lc(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);wt&&Ft!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?uc([...o.rows,...t],a,e,I):dc(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!wt||Ft===`dim`||e.ranges!==null);d=l?t:uc(t,a,e,I)}return Lt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,wt,It,Ft,Ae,a.sort,a.sortDescending,I,te]);nt.current=H,(0,W.useEffect)(()=>{ke!==0&&Qe(new Set(nt.current.map(e=>e.entry.fullPath)))},[ke]),(0,W.useEffect)(()=>{we!==0&&Qe(new Set(nt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[we]);let Rt=Math.max(40,a.iconSize+20),zt=(Te!==void 0||De!==void 0)&&!wt?Math.max(H.length,e?.total??0):H.length,Bt=Math.min(Math.max(0,Math.floor(ze.top/Rt)-4),zt),Vt=Math.min(zt,Bt+Math.ceil(ze.height/Rt)+10),Ht=Math.min(Vt,H.length),Ut=(0,W.useMemo)(()=>H.slice(Math.min(Bt,H.length),Ht),[H,Bt,Ht]),Gt=Math.max(0,Vt-Math.max(Bt,H.length));(0,W.useEffect)(()=>{H.length===0||zt<=H.length||(Bt>=H.length?De?De():Te?.():Vt>=H.length&&Te?.())},[Te,De,H.length,zt,Bt,Vt]),(0,W.useEffect)(()=>{let e=Fe.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Be({top:0,height:e.clientHeight});let t=()=>Be(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,W.useEffect)(()=>{Be(e=>({...e,top:0})),Fe.current&&(Fe.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Fe.current;if(e<0||!t)return;let n=e*Rt;(n<t.scrollTop||n+Rt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else je.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Rt]);let[Kt,qt]=(0,W.useState)({section:0,line:0}),[Jt,Yt]=(0,W.useState)({columns:0,header:44,gap:10,margin:22}),Xt=(0,W.useRef)(null),Zt=a.mode===`grid`,Qt=(0,W.useMemo)(()=>{if(!Zt)return[];if(!me)return mc(H,pc);let e=[];for(let t of H){let n=me(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,Zt,me]);(0,W.useLayoutEffect)(()=>{let e=Ge.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Jt.margin;Yt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,$t]=(0,W.useState)(0);(0,W.useEffect)(()=>{let e=Ge.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>$t(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let U=(0,W.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Jt.columns),{header:n,gap:r,margin:i}=Jt,o=0;return{items:Qt.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===Qt.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Qt,Jt,a.gridSize]),en=(0,W.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=U;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Kt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Kt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[U,Kt]),tn=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{let e=Ge.current,t=Xt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Dc(U,Math.max(0,r-e.clientHeight/2));qt(e=>e.section===i.section&&e.line===i.line?e:i)},[U.columns,U.tile,U.header,U.gap,U.margin]),(0,W.useLayoutEffect)(()=>{let e=tn.current,t=Ge.current,n=Xt.current;if(tn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Kt]);let nn=(0,W.useRef)(0),rn=(0,W.useCallback)(e=>{nn.current===0&&(nn.current=requestAnimationFrame(()=>{nn.current=0;let t=Xt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=en;if(r<a-2||r+i*1.5>a+o){let e=Dc(U,Math.max(0,r-i));qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Te?.()}))},[U,en,Te]);(0,W.useEffect)(()=>()=>{Ie.current!==0&&cancelAnimationFrame(Ie.current),nn.current!==0&&cancelAnimationFrame(nn.current)},[]);let an=(0,W.useCallback)(e=>{for(let t=0;t<U.items.length;t++){let r=U.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/U.columns),a=U.items[t].start+(i>0?U.header+i*(U.tile+U.gap):0);return tn.current={top:a},qt({section:t,line:i}),!0}return!1},[U]);(0,W.useEffect)(()=>{let e=Me.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Me.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Qe(new Set(t)),He.current=r,a.mode===`list`&&Fe.current&&i>=0?Fe.current.scrollTop=Math.max(0,i*Rt-Fe.current.clientHeight/2):an(r)},[H,Rt,a.mode,an]),(0,W.useEffect)(()=>{tn.current=null,qt({section:0,line:0}),Ge.current&&(Ge.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{Kt.section<Qt.length||(tn.current=null,qt({section:0,line:0}),Ge.current&&(Ge.current.scrollTop=0))},[Qt.length,Kt.section]),(0,W.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&an(i.currentPath)},[i.currentPath,an,a.mode]);let on=(0,W.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&qr(e.entry.name)):[],[H,o]),sn=on.length,cn=(0,W.useMemo)(()=>on.slice(0,Js),[on]),ln=(0,W.useMemo)(()=>o?mc(cn,fc):[],[cn,o]),un=(0,W.useMemo)(()=>ln.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[ln]),dn=un.filter(e=>L.has(e)).length,fn=un.length>0&&dn===un.length,pn=dn>0&&!fn,mn=(0,W.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),hn=(0,W.useMemo)(()=>Zt?Qt.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):mn,[mn,Zt,Qt]),gn=H.length>0&&L.size>=H.length,_n=L.size>0&&!gn,vn=()=>{F||(gn?Tn():Qe(new Set(mn)))},yn=(0,W.useCallback)((e,t)=>{F||e.length===0||(Qe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(He.current=e[0]??null))},[F]),bn=e?.path??``,xn=(0,W.useCallback)((e,t)=>{if(F){He.current=t,Qe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Qe(r=>{if(e.shiftKey&&He.current!==null){let e=mn.indexOf(He.current),i=mn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(mn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),He.current=t,e}return He.current=t,new Set([t])})},[mn,F]),Sn=(0,W.useCallback)((e,t)=>{We.current=!1,xn(e,t)},[xn]),Cn=(0,W.useCallback)((e,t)=>{We.current=!0,xn(e,t)},[xn]),wn=(0,W.useCallback)(e=>{F?(He.current=e,Qe(new Set([e]))):(He.current=e,Qe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),Tn=(0,W.useCallback)(()=>{He.current=null,We.current=!1,Qe(new Set)},[]);(0,W.useEffect)(()=>{if(Ce===0||!Se||mt.current===Ce||!e?.entries.some(e=>e.fullPath===Se))return;mt.current=Ce,He.current=Se,Qe(new Set([Se])),dt({path:Se,value:v(Se)});let t=H.findIndex(e=>e.entry.fullPath===Se),n=Fe.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Rt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Se)}"]`)?.scrollIntoView({block:`nearest`})})}},[Fe,e,Se,Ce,Rt,H,a.mode]),(0,W.useEffect)(()=>{if(!ut)return;let e=H.findIndex(e=>e.entry.fullPath===ut.path),t=Fe.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Rt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ut.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Fe,ut,Rt,H,a.mode]);let En=(0,W.useCallback)(()=>it(null),[]),Dn=(0,W.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,Rr(t)):p?.(e.fullPath,Rr(t))},[f,p]),On=(0,W.useCallback)((e,t,n)=>{Ye({entry:e,x:t,y:n})},[]),kn=(0,W.useRef)(null),An=(0,W.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;ns(e,L.has(n)?[...L]:[n])},[L]),jn=(0,W.useCallback)(e=>{if(!Zo(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);kn.current=t?.dataset.directory===`true`?t.dataset.path??bn:bn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[bn]),Mn=(0,W.useCallback)(e=>{if(P)return;let{paths:t,move:n}=Qo(e),r=kn.current??bn;kn.current=null,t.length!==0&&D&&(e.preventDefault(),D(t,r,!e.ctrlKey&&n))},[bn,D,P]),Nn=(0,W.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P||!t&&!ge)return;let n=tt.current;t&&!n.has(t)&&Qe(new Set([t])),t&&(He.current=t);let r=t?n.has(t)?[...n]:[t]:[];it({x:e.clientX,y:e.clientY,paths:r,background:!t}),$n().then(yt,()=>yt(!1))},[ge,bn]),Pn=(0,W.useCallback)(()=>w?.(),[w]),Fn=(e,t)=>{He.current=e,Qe(new Set([e])),t&&dt({path:e,value:v(e)}),Pn()},In=st&&(0,X.jsx)(Fi,{initialDirectory:bn,initialName:st.name,onCancel:()=>ct(null),onCompress:async e=>{let t=await Cr(st.paths,e);return!t.ok||!t.path?(Pe(t.error??I(`could_not_create_the_archive`)),!1):(Fn(t.path,!1),!0)}}),Ln=async(e,t=!1)=>{let n=e,r=t;if(e.some(Ns)){let t=[];for(let n of e)if(!Ns(n))t.push(n);else{if(nt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Pe(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Ls(n))}catch(e){Pe(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Qn(n,r)&&(yt(!0),E?.())},Rn=async e=>{if(!e)return;let t=await ir(e);t.cancelled||(t.ok?(Me.current=t.created,Pn(),j?.()):Pe(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},zn=async(e,t=!1)=>{if(!bn)return;let n=e===null?await sr(bn,t):await ur(bn,e);!n.ok||n.path===null?Pe(n.error??I(`could_not_create_the_item`)):(He.current=n.path,Qe(new Set([n.path])),dt({path:n.path,value:v(n.path)}),Pn())},Bn=e=>{Qe(new Set([e.fullPath])),He.current=e.fullPath,dt({path:e.fullPath,value:e.name})},Vn=(0,W.useCallback)(e=>dt(t=>t&&{...t,value:e}),[]),Hn=(0,W.useCallback)(()=>dt(null),[]),Un=(0,W.useCallback)(async()=>{let e=ft.current;if(dt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=nt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await or(e.path,t);r.ok?(Tn(),r.path&&ee?.(e.path,r.path),Pn(),window.setTimeout(()=>Pn(),250)):Pe(r.error??I(`could_not_rename_the_entry`))},[Tn,ee,Pn,I]),Wn=async(e,t=!1)=>{if((t||se)&&!await Gn(e,t))return;let n=t,r=await ar(e,n);if(!r.ok&&r.needsPermanent){if(!await Gn(e,!0))return;n=!0,r=await ar(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await Kn(e,n,r.running??[],!1))return;r=await ar(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await Kn(e,n,r.running??[],!0);else if(r.ok)Tn(),Pn();else{if(r.cancelled)return;Pe(r.error??I(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Gn=(0,W.useCallback)((e,t)=>new Promise(n=>lt({paths:e,permanent:t,resolve:n})),[]),Kn=(0,W.useCallback)((e,t,n,r)=>new Promise(i=>lt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),qn=(0,W.useCallback)(e=>{lt(t=>(t?.resolve(e),null))},[]),Jn=(0,W.useCallback)(()=>We.current&&Ke.current!==null,[]),Yn=(0,W.useCallback)(()=>Jn()?un:hn,[Jn,un,hn]),Xn=(0,W.useCallback)(e=>{let t=Jn(),n=t?Ke.current:a.mode===`grid`?Ge.current:Fe.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Yn();if(r.length===0)return;let i=He.current&&r.includes(He.current)?He.current:L.size===1?[...L][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:oc(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Qe(new Set([u])),He.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Yn,L,Jn,a.mode]);(0,W.useEffect)(()=>{if(!S||rt)return;let e=e=>{if(Ur(e.target))return;ht.current?.();let t=zr(e),n=[...L],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Xn(t.slice(5));else if(t===`home`||t===`end`){let n=Yn();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Qe(new Set([r])),He.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Y(x,`copy`,t)&&i(()=>{n.length>0&&Ln(n)}),Y(x,`duplicate`,t)&&i(()=>{n.length!==0&&bn&&tr(n,bn,!1).then(e=>{e.ok&&(e.created.length>0&&Qe(new Set(e.created)),Pn())})}),Y(x,`cut`,t)&&i(()=>{n.length>0&&Ln(n,!0)}),Y(x,`paste`,t)&&i(()=>void Rn(bn)),Y(x,`delete`,t)&&i(()=>{n.length>0&&Wn(n)}),Y(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Wn(n,!0)}),Y(x,`selectAll`,t)&&i(()=>{let e=Ue.current&&o&&cn.length>0?cn.map(e=>e.entry.fullPath):mn;Qe(new Set(e)),Oe?.(),He.current=e[0]??null}),Y(x,`invertSelection`,t)&&i(()=>{Qe(new Set(mn.filter(e=>!L.has(e)))),He.current=mn[0]??null}),Y(x,`rename`,t)&&r&&i(()=>void Bn(r)),Y(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),Y(x,`newFolder`,t)&&i(()=>void zn(null)),Y(x,`terminal`,t)&&i(()=>void hr(bn)),Y(x,`properties`,t)&&i(()=>void dr(n.length>0?n:bn?[bn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[mn,Ln,zn,bn,S,rt,f,p,Yn,Rn,Wn,Bn,H,L,x,Xn]);let Zn=R?.running?(0,X.jsx)(Ji,{confirmLabel:R.permanent?I(`delete`):I(`move`),message:R.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:kc(R.programs),target:R.paths.length===1?I(`this_item`):I(`count_items`,{count:R.paths.length})}):I(`programs_are_using_target_continue`,{programs:kc(R.programs),target:R.paths.length===1?I(`this_item`):I(`count_items`,{count:R.paths.length})}),onCancel:()=>qn(!1),onConfirm:R.blocked?void 0:()=>qn(!0),programs:R.programs??[]}):R?(0,X.jsx)(Je,{confirmLabel:R.permanent?I(`delete`):I(`move`),danger:R.permanent,message:R.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:R.paths.length===1?I(`this_item`):I(`count_items`,{count:R.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:R.paths.length===1?I(`this_item`):I(`count_items`,{count:R.paths.length})}),onCancel:()=>qn(!1),onConfirm:()=>qn(!0),open:!0,title:R.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,G=(0,W.useMemo)(()=>{if(!e||L.size===0)return null;let t=mn.find(e=>L.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[mn,e,H,L]),er=(0,W.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),nr=(0,W.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:I(`type`),value:ii(G.name,G.isDirectory,G.linkTarget,I)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...G.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:G.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:G.fullPath},{label:I(`size`),value:G.isDirectory?t===void 0?`—`:h(t):h(G.size)},...G.isDirectory?[{label:I(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:I(`modified`),value:d(G.modified),time:G.modified},{label:I(`created`),value:d(G.created),time:G.created},{label:I(`link_status`),value:G.linkTarget==null?G.linkCount>1?I(`hard_link`):`—`:G.linkValid?`ok`:I(`broken`)},...G.linkTarget?[{label:I(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:I(`links`),value:String(G.linkCount)}]:[],{label:I(`attributes`),value:[G.isHidden?I(`hidden`):``,G.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,G,I]),K=rt?.paths.length===1?rt.paths[0]:null,q=K?H.find(e=>e.entry.fullPath===K)?.entry:void 0,rr=q?{path:q.fullPath,isDirectory:q.isDirectory}:null,cr=nr??er,lr=(0,W.useRef)(fe);lr.current=fe,(0,W.useEffect)(()=>{lr.current?.(cr)},[fe,cr]);let J=de&&cr&&(0,X.jsx)(ga,{info:cr,onWidth:_t,selectionNote:L.size>1?b(I,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:ue,width:gt});return r&&!e?(0,X.jsx)(Ul,{children:(0,X.jsx)(Gl,{children:r})}):!e&&!t?(0,X.jsx)(Ul,{children:(0,X.jsx)(Wl,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,X.jsxs)(Yc,{onPointerDown:pe,children:[(0,X.jsxs)(Xc,{children:[(0,X.jsxs)(il,{ref:Ge,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Tn()},onContextMenu:e=>Nn(e),onDragOver:jn,onDragStart:An,onDrop:Mn,onScroll:e=>{let t=e.currentTarget;N?.(t),rn(t)},children:[_&&H.length>0&&(0,X.jsxs)(Kc,{children:[(0,X.jsx)(Wc,{$checked:!F&&gn,$partial:!F&&_n,"aria-label":I(gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),vn()},title:I(gn?`select_none`:`select_all`),type:`button`,children:gn?(0,X.jsx)(Wt,{size:10}):_n?(0,X.jsx)(Gc,{}):null}),(0,X.jsx)(`span`,{children:I(gn?`select_none`:`select_all`)})]}),t&&!e?(0,X.jsx)(ul,{$size:a.gridSize,children:(0,X.jsx)(Pc,{size:a.gridSize})}):(0,X.jsxs)(`div`,{ref:Xt,children:[(0,X.jsx)(al,{"aria-hidden":`true`,style:{height:en.top}}),(0,X.jsx)(Ic,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:en.parts,gridSize:a.gridSize,innerRef:je,onContextMenu:Nn,onOpen:f,onOpenFile:p,onRenameCancel:Hn,onRenameChange:Vn,onRenameCommit:Un,onSelect:Sn,onToggle:wn,onTogglePaths:F?void 0:yn,openOnSingleClick:y,renaming:ut,searching:wt,selected:L,showCheckboxes:_,showTarget:Tt}),(0,X.jsx)(al,{"aria-hidden":`true`,style:{height:Math.max(0,en.total-en.top-en.height)}})]}),!t&&e&&H.length===0&&(0,X.jsx)(Hl,{children:(0,X.jsx)(Wl,{children:r??(wt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),he]}),rt&&(0,X.jsx)(vi,{canPaste:vt,directory:bn,platform:O,allowCompression:!0,menu:rt,onAddToTray:ne,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onArchiveCreated:Fn,gitEntries:e?.git?.entries,onGitChanged:Pn,onClose:En,onCompressTo:(e,t)=>ct({paths:e,name:t}),onCopy:Ln,onCreateFile:e=>void zn(e),onCreateFolder:e=>void zn(null,e),onDelete:Wn,onOpen:f,onOpenFile:p,onPaste:Rn,onRefresh:Pn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Bn(t)},shortcuts:x,target:rr}),In,Zn]}),J]}):(0,X.jsxs)(Yc,{onPointerDown:pe,children:[(0,X.jsxs)(Xc,{children:[(0,X.jsxs)(Zc,{onScroll:e=>{Fe.current&&Fe.current.scrollLeft!==e.currentTarget.scrollLeft&&(Fe.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ne,style:{gridTemplateColumns:Dt},children:[(0,X.jsxs)(Vc,{ref:kt,children:[_&&(0,X.jsx)(Wc,{$checked:!F&&gn,$partial:!F&&_n,"aria-label":I(gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),vn()},title:I(gn?`select_none`:`select_all`),type:`button`,children:gn?(0,X.jsx)(Wt,{size:10}):_n?(0,X.jsx)(Gc,{}):null}),(0,X.jsxs)(Qc,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),ac(a,`name`)]}),(0,X.jsx)(Uc,{"aria-label":I(`resize_column`),onDoubleClick:()=>V[0]&&Nt(V[0].id),onPointerDown:jt,role:`separator`})]}),V.map((e,t)=>(0,X.jsxs)(Hc,{children:[(0,X.jsxs)(Qc,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),ac(a,e.id)]}),t<V.length-1&&(0,X.jsx)(Uc,{"aria-label":I(`resize_column`),onDoubleClick:()=>Nt(e.id),onPointerDown:e=>Mt(e,t),role:`separator`})]},e.id))]}),(0,X.jsxs)($c,{onClick:e=>{e.target===e.currentTarget&&Tn()},onContextMenu:e=>Nn(e),onDragOver:jn,onDragStart:An,onDrop:Mn,onScroll:e=>{let t=e.currentTarget;Ne.current&&Ne.current.scrollLeft!==t.scrollLeft&&(Ne.current.scrollLeft=t.scrollLeft),Le.current=t,Ie.current===0&&(Ie.current=requestAnimationFrame(()=>{Ie.current=0;let e=Le.current;e&&Be(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Fe,children:[t&&!e?(0,X.jsx)(Mc,{template:Dt,columns:V.length}):(0,X.jsxs)(X.Fragment,{children:[Bt>0&&(0,X.jsx)(`div`,{style:{height:Bt*Rt}}),Ut.map(t=>{let n=t.entry.fullPath;return(0,X.jsx)(Rc,{current:wt&&n===i.currentPath,dim:wt&&t.ranges===null,height:Rt,iconSize:a.iconSize,innerRef:je,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Nn,onOpen:Dn,onRenameCancel:Hn,onRenameChange:Vn,onRenameCommit:Un,onSelect:Sn,onTagEdit:On,onToggle:wn,openOnSingleClick:y,renaming:ut?.path===n?{value:ut.value}:null,row:t,selected:L.has(n),showCheckboxes:_,showTarget:Tt,template:Dt,visible:V},n)}),Gt>0&&Array.from({length:Gt},(e,t)=>(0,X.jsx)(Nc,{height:Rt},`pending-${t}`)),Vt<zt&&(0,X.jsx)(`div`,{style:{height:(zt-Vt)*Rt}})]}),!t&&e&&H.length===0&&(0,X.jsx)(Ul,{children:(0,X.jsx)(Wl,{children:r??(wt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&on.length>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(el,{onDoubleClick:B,onPointerDown:xt,onPointerMove:St,onPointerUp:Ct,title:I(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(tl,{onPointerEnter:()=>{Ue.current=!0},onPointerLeave:()=>{Ue.current=!1},style:{height:Xe},children:[(0,X.jsxs)(nl,{children:[_&&!F&&un.length>0&&(0,X.jsx)(Wc,{$checked:fn,$partial:pn,"aria-label":I(fn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),yn(un,!fn)},title:I(fn?`select_none`:`select_all`),type:`button`,children:fn?(0,X.jsx)(Wt,{size:10}):pn?(0,X.jsx)(Gc,{}):null}),I(`preview`),(0,X.jsx)(rl,{children:sn>Js?`${cn.length} / ${sn}`:sn})]}),(0,X.jsx)(il,{ref:Ke,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Tn()},onContextMenu:e=>Nn(e),children:(0,X.jsx)(Ic,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:ln,gridSize:a.gridSize,onContextMenu:Nn,onOpen:f,onOpenFile:p,onSelect:Cn,onToggle:wn,onTogglePaths:F?void 0:yn,openOnSingleClick:y,searching:wt,selected:L,showCheckboxes:_,showTarget:Tt})})]})]}),qe&&e&&(0,X.jsx)(Ro,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(qe.entry.name,e,t),onClose:()=>Ye(null),tags:e.tags[qe.entry.name]??[],x:qe.x,y:qe.y}),rt&&(0,X.jsx)(vi,{canPaste:vt,directory:bn,platform:O,allowCompression:!0,menu:rt,onAddToTray:ne,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onArchiveCreated:Fn,gitEntries:e?.git?.entries,onGitChanged:Pn,onClose:En,onCompressTo:(e,t)=>ct({paths:e,name:t}),onCopy:Ln,onCreateFile:e=>void zn(e),onCreateFolder:e=>void zn(null,e),onDelete:Wn,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Rn,onRefresh:Pn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Bn(t)},shortcuts:x,target:rr}),In,Zn]}),J]})}function ac(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function oc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var sc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function cc(e,t,n,r){switch(t.sort){case`type`:return ii(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function lc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=cc(r.entry,e,t,n),o=cc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:sc.compare(String(a),String(o));return e.sortDescending?-s:s}}function uc(e,t,n,r){let i=new Map(e.map(e=>[e,cc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:sc.compare(String(r),String(a));return t.sortDescending?-o:o})}function dc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var fc=Wr.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Kr(t.entry.name)===e})),pc=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...fc.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function mc(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function hc(e){return Math.max(24,Math.min(e-56,160))}function gc(e,t,n,r,i){switch(e){case`type`:return ii(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Ac(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function _c(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function vc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(_c(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function yc(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function bc(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function xc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(_c(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${bc(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${bc(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Sc(e,t){return`${e(`git_changes_inside`)}\n${xc(e,t)}`}function Cc({name:e,ranges:t}){if(!t||t.length===0)return(0,X.jsx)(X.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,X.jsx)(Vl,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,X.jsx)(X.Fragment,{children:n})}var wc=new WeakMap,Tc=new Map;function Ec(e){let t=Tc.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=wc.get(n.target);wc.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Tc.set(e,t)),t}function Dc(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Oc(e,t,n){let r=Ec(n);return wc.set(e,t),r.observe(e),()=>{wc.delete(e),r.unobserve(e)}}function kc(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Ac(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function jc({entry:e,size:t=18}){let n=T(),r=(0,W.useRef)(null),[i,a]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Oc(e,()=>a(!0),`250px`)}},[i]);let o=xe(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=L(s);return(0,X.jsxs)(zc,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,X.jsx)(Z,{name:e.iconSource.slice(5),size:t}):c?(0,X.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,X.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,X.jsx)(V,{size:t}):(0,X.jsx)(Z,{name:ni(e.name),size:t}),e.isEncrypted&&(0,X.jsx)(Bc,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,X.jsx)(fn,{size:Math.max(8,Math.round(t*.52))})})]})}function Mc({template:e,columns:t}){return(0,X.jsx)(X.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,X.jsxs)(dl,{style:{gridTemplateColumns:e},children:[(0,X.jsxs)(hl,{children:[(0,X.jsx)(pl,{style:{flexShrink:0,height:18,width:18}}),(0,X.jsx)(pl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,X.jsx)(pl,{style:{width:t%2==0?44:92}},t))]},r))})}function Nc({height:e}){return(0,X.jsxs)(fl,{style:{height:e},children:[(0,X.jsx)(pl,{style:{flexShrink:0,height:18,width:18}}),(0,X.jsx)(pl,{style:{width:`34%`}})]})}function Pc({size:e}){return(0,X.jsx)(X.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,X.jsxs)(Fl,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,X.jsx)(Il,{children:(0,X.jsx)(pl,{style:{height:e,width:e}})}),(0,X.jsx)(Rl,{children:(0,X.jsx)(pl,{style:{height:9,width:`${t}%`}})})]},n))})}var Fc=(0,W.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=T(),x=Zr(),S=!e.entry.isDirectory&&qr(e.entry.name),C=(0,W.useRef)(null),[w,ee]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Oc(e,()=>ee(!0),`400px`)}},[S,w]);let E=ve(S&&w?e.entry.fullPath:null,192,e.entry.modified),[te,D]=(0,W.useState)(!1),ne=S&&E!==null&&!te,O=e.entry.fullPath,k=t=>{e.entry.isDirectory?v(O,Rr(t)):y?.(O,Rr(t))};return(0,X.jsxs)(Fl,{$current:t,$dim:n,$image:ne,$selected:s,onClick:e=>{m(e,O),l&&k(e)},onContextMenu:e=>_(e,O),onDoubleClick:e=>{l||k(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":O,draggable:!u,children:[c&&(0,X.jsx)(Jc,{$checked:s,onClick:e=>{e.stopPropagation(),g(O)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,X.jsx)(Wt,{size:10})}),(0,X.jsxs)(Il,{children:[ne?(0,X.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>D(!0),src:E}):(0,X.jsx)(Ll,{children:e.place&&x.useIcons?(0,X.jsx)(Ja,{place:e.place,size:r}):(0,X.jsx)(jc,{entry:e.entry,size:r})}),e.git&&(0,X.jsx)(Cl,{code:e.git,mark:!0,title:e.entry.isDirectory?Sc(b,e.git):xc(b,e.git)}),e.repository&&(0,X.jsx)(yl,{title:b(`git_repository`),children:(0,X.jsx)(St,{size:9})})]}),(0,X.jsxs)(Rl,{children:[u?(0,X.jsx)(Lc,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,X.jsx)(zl,{$broken:e.entry.linkValid===!1,children:(0,X.jsx)(Cc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,X.jsxs)(_l,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(fn,{size:9}),b(`encrypted`)]}),e.cut&&(0,X.jsxs)(Dl,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,X.jsx)(Vt,{size:9}),b(`cut`)]}),(0,X.jsx)(Bl,{children:e.entry.isDirectory?i===void 0?ii(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ii(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ii(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,X.jsxs)(kl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,X.jsx)(xt,{size:9}),(0,X.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Ic({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=T();return(0,X.jsx)(X.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,X.jsxs)(ol,{children:[e.headerShown!==!1&&(0,X.jsxs)(sl,{children:[c&&p&&!ee&&x.length>0&&(0,X.jsx)(Wc,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,X.jsx)(Wt,{size:10}):w?(0,X.jsx)(Gc,{}):null}),b(e.label),(0,X.jsx)(cl,{children:e.total??e.rows.length}),(0,X.jsx)(ll,{})]}),(0,X.jsx)(ul,{$size:t,children:e.rows.map(e=>(0,X.jsx)(Fc,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:hc(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Lc({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,W.useRef)(null);return(0,W.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,X.jsx)(Ol,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Rc=(0,W.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=T(),ee=Zr(),E=e.entry.fullPath;return(0,X.jsxs)(ml,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,X.jsxs)(hl,{children:[i&&(0,X.jsx)(qc,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,X.jsx)(Wt,{size:10})}),e.place&&ee.useIcons?(0,X.jsx)(zc,{children:(0,X.jsx)(Ja,{place:e.place,size:s})}):(0,X.jsx)(jc,{entry:e.entry,size:s}),h?(0,X.jsx)(Lc,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,X.jsx)(gl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,X.jsx)(Cc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,X.jsxs)(_l,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(fn,{size:9}),w(`encrypted`)]}),e.git&&(0,X.jsx)(Cl,{code:e.git,title:e.entry.isDirectory?Sc(w,e.git):xc(w,e.git)}),e.repository&&(0,X.jsxs)(vl,{title:w(`git_repository`),children:[(0,X.jsx)(St,{size:9}),w(`git`)]}),e.cut&&(0,X.jsxs)(Dl,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,X.jsx)(Vt,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,X.jsxs)(kl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,X.jsx)(xt,{size:9}),(0,X.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,X.jsx)(Al,{children:t.id===`tags`?(0,X.jsx)(jl,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,X.jsx)(Ml,{$color:t,$ink:Lo(t),children:e},e)}):(0,X.jsx)(Nl,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,X.jsx)(Pl,{children:w(`broken`)}):t.id===`modified`?(0,X.jsx)(dt,{value:e.entry.modified}):t.id===`created`?(0,X.jsx)(dt,{value:e.entry.created}):gc(t.id,e.entry,d,f,w)},t.id))]})}),zc=k.span`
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
`,Bc=k.span`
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
`,Vc=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Hc=k.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Uc=k.span`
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
`,Wc=k.button`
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
`,Gc=k.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Kc=k.div`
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
`,qc=k.button`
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
`,Jc=k(qc)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Yc=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xc=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Zc=k.div`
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
`,Qc=k.button`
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
`,$c=k.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,el=k.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,tl=k.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,nl=k.div`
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
`,rl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,il=k.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,al=k.div`
    flex: none;
`,ol=k.section`
    & + & {
        margin-top: 22px;
    }
`,sl=k.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,cl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ll=k.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,ul=k.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,dl=k.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,fl=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,pl=k.span`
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
`,ml=k.div`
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
`,hl=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,gl=k.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,_l=k.span`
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
`,vl=k.span`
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
`,yl=k.span`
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
`;function bl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function xl(e){return`color-mix(in srgb, ${bl(e)} 62%, var(--text-primary))`}function Sl(e,t){return`color-mix(in srgb, ${bl(e)} ${t}%, transparent)`}function Cl({code:e,title:t,mark:n=!1}){let r=n?El:Tl;return(0,X.jsx)(wl,{$mark:n,title:t,children:vc(e).map(t=>(0,X.jsx)(r,{$tone:yc(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var wl=k.span`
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
`,Tl=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Sl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Sl(e,12)};
    color: ${({$tone:e})=>xl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,El=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Sl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Sl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>xl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Dl=k.span`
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
`,Ol=k.input`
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
`,kl=k.span`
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
`,Al=k.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,jl=k.button`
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
`,Ml=k.span`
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
`,Nl=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,Pl=k.span`
    color: #fca5a5;
`,Fl=k.div`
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
`,Il=k.div`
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
`,Ll=k.span`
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
`,Rl=k.div`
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
`,zl=k.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Vl=k.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Hl=k.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Ul=k.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Wl=k.p`
    font-size: 13px;
    color: var(--text-muted);
`,Gl=k.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Kl=50,ql=160;function Jl({git:e}){let t=T(),n=(0,W.useRef)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(0),a=(0,W.useRef)(!1),[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)([]),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),v=Yl(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,W.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await li(e,n,Kl);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,W.useCallback)(()=>s(!1),[]),w=(0,W.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,W.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,W.useEffect)(()=>{s(!1)},[e.root]),(0,W.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(nu,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,X.jsx)(St,{size:11}),(0,X.jsx)(ru,{children:y}),v===`synced`&&(0,X.jsx)(au,{$state:`synced`,title:t(`git_synced`),children:(0,X.jsx)(Wt,{size:9})}),v===`pending`&&(0,X.jsxs)(X.Fragment,{children:[e.ahead>0&&(0,X.jsxs)(au,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,X.jsxs)(au,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,X.jsx)(iu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,X.jsx)(ou,{children:e.changed})]}),o&&c&&(0,xi.createPortal)((0,X.jsxs)(su,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,X.jsxs)(cu,{children:[(0,X.jsxs)(lu,{children:[(0,X.jsx)(St,{size:12}),t(`git`)]}),(0,X.jsx)(uu,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),(0,X.jsx)(du,{title:e.root,children:e.root}),(0,X.jsxs)(fu,{children:[(0,X.jsxs)(pu,{title:y,children:[(0,X.jsx)(St,{size:10}),y]}),e.upstream&&(0,X.jsxs)(mu,{children:[`→ `,e.upstream]}),(0,X.jsxs)(hu,{$state:v,children:[v===`synced`&&(0,X.jsx)(Wt,{size:9}),ee]})]}),e.changed>0&&(0,X.jsxs)(gu,{children:[(0,X.jsx)(_u,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,X.jsxs)(vu,{children:[t(`commits`),u.length>0&&(0,X.jsxs)(yu,{children:[u.length,f?`+`:``]})]}),(0,X.jsxs)(bu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-ql&&w()},ref:r,children:[u.length===0&&!g&&(0,X.jsx)(Au,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,X.jsx)(Zl,{commit:e},e.hash)),m&&u.length>0&&(0,X.jsx)(Nu,{children:t(`git_loading_commits`)}),g&&(0,X.jsxs)(ju,{children:[(0,X.jsx)(`span`,{children:g}),(0,X.jsx)(Mu,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Yl(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Xl(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Zl({commit:e}){let t=Xl(e),n=t.slice(0,2);return(0,X.jsxs)(xu,{children:[(0,X.jsxs)(Su,{children:[(0,X.jsx)(Cu,{title:e.hash,children:e.short}),(0,X.jsx)(wu,{title:e.subject,children:e.subject})]}),(0,X.jsxs)(Tu,{children:[(0,X.jsx)(`span`,{children:e.author}),(0,X.jsx)(Eu,{children:`·`}),(0,X.jsx)(dt,{value:Date.parse(e.date)}),n.length>0&&(0,X.jsxs)(Du,{children:[n.map(e=>(0,X.jsx)(Ou,{title:e,children:e},e)),t.length>n.length&&(0,X.jsxs)(ku,{children:[`+`,t.length-n.length]})]})]})]})}function Ql(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function $l(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var eu=`#58c982`,tu=`#e7b341`,nu=k.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?$l(eu,50):$l(tu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?$l(eu,10):$l(tu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Ql(e===`synced`?eu:tu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?$l(eu,70):$l(tu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,ru=k.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,iu=k.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Ql(tu)};
`,au=k.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Ql(e===`synced`?eu:tu)};
`,ou=k.span`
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
`,su=k.div`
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
    ${rt}
    ${Qe}
`,cu=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,lu=k.span`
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
`,uu=k.button`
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
`,du=k.div`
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
`,fu=k.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,pu=k.span`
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
`,mu=k.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hu=k.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?$l(eu,50):$l(tu,55)};
    background: ${({$state:e})=>e===`synced`?$l(eu,10):$l(tu,12)};
    color: ${({$state:e})=>Ql(e===`synced`?eu:tu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,gu=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,_u=k.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,vu=k.div`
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
`,yu=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,bu=k.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,xu=k.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Su=k.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Cu=k.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,wu=k.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tu=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Eu=k.span`
    opacity: 0.6;
`,Du=k.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Ou=k.span`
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
`,ku=k.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Au=k.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ju=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Mu=k.button`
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
`,Nu=k.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Pu=1500,Fu=20;function Iu(){let e=T(),t=(0,W.useRef)(null),[n,r]=(0,W.useState)(null),[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null);(0,W.useEffect)(()=>{let e=!0,t=()=>Ae().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Pu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,W.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,W.useCallback)(()=>a(!1),[]);return(0,W.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(Lu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,X.jsx)(Zt,{size:11}),(0,X.jsx)(Ru,{children:u>9?`9+`:u})]}),i&&o&&(0,xi.createPortal)((0,X.jsxs)(zu,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,X.jsxs)(Bu,{children:[(0,X.jsxs)(Vu,{children:[(0,X.jsx)(Zt,{size:12}),e(`background_tasks`)]}),(0,X.jsx)(Hu,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),(0,X.jsxs)(Uu,{children:[c.length>0&&(0,X.jsxs)(Wu,{children:[(0,X.jsxs)(Gu,{children:[e(`index_tasks`),(0,X.jsx)(Ku,{children:c.length})]}),c.slice(0,Fu).map(e=>(0,X.jsx)(qu,{title:e,children:e},e)),c.length>Fu&&(0,X.jsxs)(Ju,{children:[`+`,c.length-Fu]})]}),l.length>0&&(0,X.jsxs)(Wu,{children:[(0,X.jsxs)(Gu,{children:[e(`encryption`),(0,X.jsx)(Ku,{children:l.length})]}),l.slice(0,Fu).map(e=>(0,X.jsx)(qu,{title:e,children:e},e)),l.length>Fu&&(0,X.jsxs)(Ju,{children:[`+`,l.length-Fu]})]})]})]}),document.body)]})}var Lu=k.button`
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
`,Ru=k.span`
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
`,zu=k.div`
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
    ${rt}
    ${Qe}
`,Bu=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Vu=k.span`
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
`,Hu=k.button`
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
`,Uu=k.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,Wu=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Gu=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Ku=k.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,qu=k.div`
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
`,Ju=k.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Yu={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`},Xu=`yafm://`,Zu={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`};function Qu(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function $u(e){return`${Xu}${e===`home`?`overview`:e}`}function ed(e){return Qu(e)?Zu[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function td(e){let t=e.trim();if(t.length===0)return null;if(!Qu(t))return t;let n=Zu[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?$u(n):null}function nd({location:e,size:t=13}){switch(ed(e)){case`home`:return(0,X.jsx)(Pt,{size:t});case`settings`:return(0,X.jsx)(bt,{size:t});case`recycle`:return(0,X.jsx)(Dn,{size:t});case`gallery`:return(0,X.jsx)(V,{size:t});default:return y(e)?(0,X.jsx)(on,{size:t}):(0,X.jsx)(V,{size:t})}}function rd(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function id(){let e=T();return t=>{let n=ed(t);return n?e(Yu[n]):rd(t)}}var ad=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,od=`/assets/bloom-BpfZWiaG.mp4`,sd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,cd=`/assets/drift-BRBSQL2_.mp4`,ld=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,ud=`/assets/ember-CtSz0YxR.mp4`,dd=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],fd=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],pd=[{id:`builtin:video:drift`,name:`drift`,url:cd,poster:sd},{id:`builtin:video:ember`,name:`ember`,url:ud,poster:ld},{id:`builtin:video:bloom`,name:`bloom`,url:od,poster:ad}],md=fd.map(e=>({...e,variants:dd.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:bd(xd(e.id,t,!1)),lightUrl:bd(xd(e.id,t,!0))}))})),hd=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>dd.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:bd(Sd(e.id,t,!1)),lightUrl:bd(Sd(e.id,t,!0))}))),gd=new Map([...md.flatMap(e=>e.variants),...hd].map(e=>[e.id,e])),_d=new Map(pd.map(e=>[e.id,e]));function vd(e,t=`dark`){if(_d.has(e))return _d.get(e).url;let n=gd.get(e)??gd.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function yd(e){return _d.has(e)}function bd(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function xd(e,t,n){return e===`dunes`?Od(t,n):e===`tide`?kd(t,n):Dd(t,n)}function Sd(e,t,n){return e===`skyline`?wd(t,n):e===`orbit`?Td(t,n):Cd(t,n)}function Cd({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function wd({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Td({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Ed(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Ed(e),[o,s,c]=Ed(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Dd({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Od({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function kd({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Ad=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function jd(e){return Ad.test(e)}function Md({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=se(i),o=n?.startsWith(`builtin:`)?vd(n,t):r??a,s=r===null?i===null?n!==null&&yd(n):jd(i):jd(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??R().backgroundBlur}px) saturate(${e?.backgroundSaturation??R().backgroundSaturation}%) brightness(${e?.backgroundBrightness??R().backgroundBrightness}%)`;return(0,X.jsxs)(Nd,{"aria-hidden":!0,children:[s?(0,X.jsx)(Fd,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,X.jsx)(Pd,{src:o,style:{filter:l}}),(0,X.jsx)(Id,{})]})}var Nd=k.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Pd=k.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Fd=k.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Id=k.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Ld({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=T(),s=(0,W.useRef)(null),[c,l]=(0,W.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,W.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,xi.createPortal)((0,X.jsx)(Vd,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,X.jsxs)(Hd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(Ud,{children:o(`protected_folder`)}),(0,X.jsx)(Wd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,X.jsx)(Gd,{children:t.map(e=>(0,X.jsxs)(Kd,{children:[(0,X.jsx)(qd,{children:e.path}),(0,X.jsx)(Jd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,X.jsx)(Yd,{children:Rd(o,u,r??!1)}),(0,X.jsx)(Xd,{children:zd(o,u)}),(0,X.jsx)(Zd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,X.jsxs)(Qd,{children:[(0,X.jsx)($d,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,X.jsx)(ef,{disabled:c>0,onClick:a,type:`button`,children:c>0?Bd(o,u,c):Bd(o,u,0)})]})]})}),document.body)}function Rd(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function zd(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Bd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Vd=k.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${nt}
`,Hd=k.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,Ud=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Wd=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Gd=k.div`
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
`,Kd=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,qd=k.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Jd=k.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Yd=k.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Xd=k.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Zd=k.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Qd=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,$d=k.button`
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
`,ef=k.button`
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
`;function tf({title:e,initial:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),[o,s]=(0,W.useState)(t),c=(0,W.useRef)(null);(0,W.useEffect)(()=>{c.current?.focus(),c.current?.select()},[]),(0,W.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]);let l=()=>{let e=o.trim();e.length>0&&i(e)};return(0,xi.createPortal)((0,X.jsx)(nf,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,X.jsxs)(rf,{"aria-modal":`true`,role:`dialog`,children:[(0,X.jsx)(af,{children:e}),(0,X.jsx)(of,{"aria-label":e,onChange:e=>s(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),l())},ref:c,value:o}),(0,X.jsxs)(sf,{children:[(0,X.jsx)(cf,{onClick:r,type:`button`,children:a(`cancel`)}),(0,X.jsx)(lf,{disabled:o.trim().length===0,onClick:l,type:`button`,children:n})]})]})}),document.body)}var nf=k.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${nt}
`,rf=k.div`
    width: min(440px, 100%);
    padding: 20px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,af=k.h3`
    margin-bottom: 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,of=k.input`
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
`,sf=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;
`,cf=k.button`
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
`,lf=k(cf)`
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
`;function uf(){let e=T(),[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(null);(0,W.useEffect)(()=>(Ke(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ke(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,W.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,xi.createPortal)((0,X.jsx)(df,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,X.jsxs)(ff,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsx)(pf,{children:e(`notice`)}),(0,X.jsx)(mf,{children:t}),(0,X.jsx)(hf,{children:(0,X.jsx)(gf,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var df=k.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${nt}
`,ff=k.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,pf=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,mf=k.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,hf=k.div`
    display: flex;
    justify-content: flex-end;
`,gf=k.button`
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
`;function _f({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=T(),a=(0,W.useRef)(null),o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,W.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,W.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,xi.createPortal)((0,X.jsxs)(vf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ua).map(n=>(0,X.jsx)(yf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ua[n](16)},n)),(0,X.jsx)(yf,{onClick:async()=>{let e=await si([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,X.jsx)(ln,{size:13})}),r&&(0,X.jsx)(yf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,X.jsx)(En,{size:12})})]}),document.body)]})}var vf=k.div`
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
    ${at}
    transform-origin: top left;
`,yf=k.button`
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
`,bf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function xf({request:e}){let t=T(),n=(0,W.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,W.useState)(`general`),[s,c]=(0,W.useState)(e.items[0]),[l,u]=(0,W.useState)(s.name),[d,f]=(0,W.useState)(Mf(s,`ReadOnly`)),[p,m]=(0,W.useState)(Mf(s,`Hidden`)),[g,_]=(0,W.useState)(Mf(s,`Archive`)),[y,b]=(0,W.useState)(s.unixModeValue??0),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(null),[ee,E]=(0,W.useState)(null),[te,D]=(0,W.useState)(!1),ne=(0,W.useRef)(!1),[O,k]=(0,W.useState)(null),[re,ie]=(0,W.useState)(0),[ae,A]=(0,W.useState)(``),[oe,j]=(0,W.useState)([]),[M,se]=(0,W.useState)({}),[ce,le]=(0,W.useState)(!1),[ue,de]=(0,W.useState)(!1),[fe,pe]=(0,W.useState)(!1),me=(0,W.useRef)(!1),N=r&&!s.error,he=r&&!s.directory&&!s.error,ge=N&&l.trim()!==s.name,P=N&&i&&(d!==Mf(s,`ReadOnly`)||p!==Mf(s,`Hidden`)||!s.directory&&g!==Mf(s,`Archive`)),_e=N&&!i&&y!==(s.unixModeValue??0),ve=N&&!i&&(_e||ce&&s.directory),ye=O!==null&&!Df(oe,O.tags),be=O!==null&&re!==O.rating,xe=O!==null&&ae!==(O.comment??``),F=O!==null&&!Of(M,O.colors),Se=ye||be||xe||F,Ce=ge||P||ve||Se,we=e=>{c(e),u(e.name),f(Mf(e,`ReadOnly`)),m(Mf(e,`Hidden`)),_(Mf(e,`Archive`)),b(e.unixModeValue??0)},Te=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await or(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(P||ve){let n=await qn({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(Se){if(!await Yn({path:e,tags:ye?oe:void 0,rating:be?re:void 0,comment:xe?ae:void 0,colors:F?M:void 0}))return w(t(`could_not_change_the_properties`)),!1;k({tags:[...oe],rating:re,comment:ae.length>0?ae:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:M[e.name]??e.color})),colors:{...M}})}if(ge&&!P&&!_e){let t=await Gn(e);t&&we(t)}return!0}finally{S(!1)}},Ee=()=>Un(),De=async()=>{await Te()&&Ee()};(0,W.useEffect)(()=>{a===`hashes`&&!ne.current&&he&&(ne.current=!0,D(!0),Kn(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>D(!1)))},[a,he,s.path]),(0,W.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,Jn(s.path).then(e=>{e&&(k(e),ie(e.rating),A(e.comment??``),j(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await Gn(s.path);e&&we(e)},I=async e=>{if(pe(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await ze(n,r,i)?(c(e=>({...e,iconSource:i})),ke()):w(t(`could_not_change_the_properties`))};return(0,W.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),Un()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,xi.createPortal)((0,X.jsx)(Pf,{onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,X.jsxs)(Ff,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,X.jsx)(If,{children:r?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Rf,{disabled:!N,onClick:()=>pe(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,X.jsx)(jf,{info:s})}),fe&&(0,X.jsx)(_f,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void I(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,X.jsxs)(zf,{children:[(0,X.jsx)(Vf,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,X.jsx)(Hf,{children:ii(s.name,s.directory,s.linkTarget,t)})]})]}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Rf,{children:(0,X.jsx)(V,{size:30})}),(0,X.jsxs)(zf,{children:[(0,X.jsx)(Bf,{children:t(`count_items`,{count:e.items.length})}),(0,X.jsx)(Hf,{children:t(`selection`)})]})]})}),(0,X.jsx)(Uf,{}),r&&(0,X.jsxs)(Wf,{role:`tablist`,children:[(0,X.jsx)(Gf,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,X.jsx)(Gf,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,X.jsx)(Gf,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,X.jsx)(Gf,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,X.jsxs)(Kf,{children:[r?s.error?(0,X.jsx)(zp,{children:s.error}):a===`general`?(0,X.jsx)(Sf,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:N,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,X.jsx)(Cf,{info:s,editable:N&&O!==null,allTags:O?.allTags??[],tags:oe,colors:M,rating:re,comment:ae,onTags:j,onColors:se,onRating:ie,onComment:A}):a===`hashes`?(0,X.jsx)(wf,{hashes:ee,hashing:te}):(0,X.jsx)(Tf,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,X.jsx)(Fp,{children:e.items.map(e=>(0,X.jsxs)(Ip,{children:[(0,X.jsx)(Lp,{title:e.path,children:e.name}),(0,X.jsx)(Rp,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,X.jsx)(zp,{children:C})]}),(0,X.jsx)(Uf,{}),(0,X.jsxs)(Bp,{children:[i&&(0,X.jsx)(Hp,{onClick:()=>void fr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,X.jsx)(Vp,{}),(0,X.jsx)(Up,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,X.jsx)(Up,{disabled:x,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,X.jsx)(Up,{disabled:x||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Sf({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=T(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,X.jsxs)(Jf,{children:[(0,X.jsxs)(Yf,{children:[(0,X.jsx)(Xf,{children:d(`general`)}),(0,X.jsx)(Zf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,X.jsx)(Ut,{size:12})})]}),(0,X.jsxs)(qf,{children:[(0,X.jsx)(kf,{label:d(`type`),value:ii(e.name,e.directory,e.linkTarget,d)}),(0,X.jsx)(kf,{label:d(`location`),value:f,wrap:!0}),(0,X.jsx)(kf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,X.jsx)(kf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,X.jsx)(kf,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,X.jsx)(kf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,X.jsx)(kf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,X.jsx)(kf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,X.jsx)(kf,{label:d(`attributes`),value:(0,X.jsxs)(wp,{children:[(0,X.jsx)(Af,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,X.jsx)(Af,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,X.jsx)(Af,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,X.jsx)(kf,{label:d(`attributes`),value:e.attributes.map(e=>Nf(d,e)).join(`, `)||`—`}),(0,X.jsx)(kf,{label:d(`created`),value:(0,X.jsx)(Ef,{value:e.created})}),(0,X.jsx)(kf,{label:d(`modified`),value:(0,X.jsx)(Ef,{value:e.modified})}),(0,X.jsx)(kf,{label:d(`accessed`),value:(0,X.jsx)(Ef,{value:e.accessed})})]}),e.volumeTotal>0&&(0,X.jsxs)($f,{children:[(0,X.jsxs)(ep,{children:[(0,X.jsx)(`span`,{children:d(`free_space`)}),(0,X.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,X.jsx)(tp,{children:(0,X.jsx)(np,{$tone:t(m),$width:Math.round(m*100)})}),(0,X.jsxs)(rp,{children:[Math.round((1-m)*100),`%`]})]})]})}function Cf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=T(),[f,p]=(0,W.useState)(``),[m,h]=(0,W.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,X.jsxs)(Jf,{children:[(0,X.jsx)(Yf,{children:(0,X.jsx)(Xf,{children:d(`details`)})}),(0,X.jsxs)(qf,{children:[(0,X.jsx)(kf,{label:d(`type`),value:ii(e.name,e.directory,e.linkTarget,d)}),(0,X.jsx)(kf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,X.jsx)(kf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,X.jsx)(kf,{label:d(`permissions`),value:(0,X.jsx)(Ep,{children:e.unixMode})})]}),(0,X.jsxs)(ip,{children:[(0,X.jsx)(ap,{children:d(`tags`)}),_.length>0&&(0,X.jsx)(sp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,X.jsxs)(cp,{children:[(0,X.jsx)(go,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,X.jsxs)(lp,{$color:n,$ink:Lo(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,X.jsx)(Wt,{size:10}),(0,X.jsx)(`span`,{children:e})]})]},e)})}),(0,X.jsxs)(op,{children:[(0,X.jsx)(go,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,X.jsx)(up,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,X.jsxs)(dp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,X.jsx)(ln,{size:11}),d(`add`)]})]})]}),(0,X.jsxs)(ip,{children:[(0,X.jsx)(ap,{children:d(`rating`)}),(0,X.jsx)(fp,{children:[1,2,3,4,5].map(e=>(0,X.jsx)(pp,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,X.jsx)(an,{size:16})},e))})]}),(0,X.jsxs)(ip,{children:[(0,X.jsx)(ap,{children:d(`comment`)}),(0,X.jsx)(mp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function wf({hashes:e,hashing:t}){let n=T(),[r,i]=(0,W.useState)(``);if(t||!e)return(0,X.jsxs)(Dp,{children:[n(`calculating`),`…`]});if(e.error)return(0,X.jsx)(zp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,X.jsxs)(`div`,{children:[(0,X.jsx)(qf,{children:a.map(e=>(0,X.jsx)(kf,{label:e.name,value:(0,X.jsxs)(Op,{children:[(0,X.jsx)(kp,{children:e.value}),(0,X.jsx)(Ap,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,X.jsx)(xn,{size:11})})]}),wrap:!0},e.name))}),(0,X.jsxs)(jp,{children:[(0,X.jsx)(Mp,{children:n(`paste_a_hash_to_compare`)}),(0,X.jsx)(Np,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,X.jsx)(Pp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Tf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=T(),c=(0,W.useMemo)(()=>bf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>bf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=bf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,X.jsxs)(Jf,{children:[(0,X.jsx)(Yf,{children:(0,X.jsx)(Xf,{children:s(`permissions`)})}),(0,X.jsxs)(qf,{children:[(0,X.jsx)(kf,{label:s(`permissions`),value:(0,X.jsx)(Ep,{children:c})}),e.owner&&(0,X.jsx)(kf,{label:s(`owner`),value:e.owner}),e.group&&(0,X.jsx)(kf,{label:s(`group`),value:e.group})]}),(0,X.jsxs)(ip,{children:[(0,X.jsx)(ap,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,X.jsxs)(hp,{children:[(0,X.jsx)(gp,{children:s(e)}),(0,X.jsx)(_p,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,X.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,X.jsxs)(ip,{children:[(0,X.jsxs)(vp,{onClick:()=>i(!r),type:`button`,children:[(0,X.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,X.jsxs)(yp,{children:[(0,X.jsx)(xp,{}),(0,X.jsx)(xp,{children:s(`read`)}),(0,X.jsx)(xp,{children:s(`write`)}),(0,X.jsx)(xp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,X.jsxs)(bp,{children:[(0,X.jsx)(xp,{children:s(e)}),bf.filter(t=>t.group===e).map(e=>(0,X.jsx)(xp,{children:(0,X.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,X.jsx)(ip,{children:(0,X.jsx)(Af,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Ef({value:e}){let t=(0,W.useSyncExternalStore)(de,Oe),n=d(e),r=o(e,t);return(0,X.jsxs)(`span`,{children:[n,r!==n&&(0,X.jsxs)(Qf,{children:[` · `,r]})]})}function Df(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Of(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function kf({label:e,value:t,wrap:n=!1}){return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Sp,{children:e}),(0,X.jsx)(Cp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Af({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,X.jsxs)(Tp,{$disabled:t,children:[(0,X.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function jf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=L(n),i=xe(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,X.jsx)(Z,{name:t.slice(5),size:30}):r?(0,X.jsx)(Lf,{alt:``,src:r}):i?(0,X.jsx)(Lf,{alt:``,src:i}):e.directory?(0,X.jsx)(V,{size:30}):(0,X.jsx)(U,{size:30})}function Mf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Nf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Pf=k.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${nt}
`,Ff=k.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,If=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Lf=k.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Rf=k.button`    display: grid;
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
`,zf=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Bf=k.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vf=k.input`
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
`,Hf=k.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uf=k.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Wf=k.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Gf=k.button`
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
`,Kf=k.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,qf=k.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Jf=k.div`
    display: flex;
    flex-direction: column;
`,Yf=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Xf=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Zf=k.button`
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
`,Qf=k.span`
    color: var(--text-muted);
`,$f=k.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,ep=k.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,tp=k.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,np=k.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,rp=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,ip=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,ap=k.div`
    color: var(--text-muted);
    font-size: 11px;
`,op=k.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,sp=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,cp=k.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,lp=k.button`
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
`,up=k.input`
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
`,dp=k.button`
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
`,fp=k.div`
    display: flex;
    gap: 2px;
`,pp=k.button`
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
`,mp=k.textarea`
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
`,hp=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,gp=k.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,_p=k.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,vp=k.button`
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
`,yp=k.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,bp=k.div`
    display: contents;
`,xp=k.div`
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
`,Sp=k.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Cp=k.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,wp=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Tp=k.label`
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
`,Ep=k.span`
    font-family: var(--font-mono);
`,Dp=k.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Op=k.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,kp=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Ap=k.button`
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
`,jp=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Mp=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,Np=k.input`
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
`,Pp=k.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Fp=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Ip=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Lp=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rp=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,zp=k.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Bp=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Vp=k.div`
    flex: 1;
`,Hp=k.button`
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
`,Up=k.button`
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
`,Wp=`yafm.conflicts.last`;function Gp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Kp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=T(),c=(r?Gp(Re(Wp)):null)??Gp(n),[l,u]=(0,W.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,W.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,W.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,xi.createPortal)((0,X.jsx)(Jp,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,X.jsxs)(Yp,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,X.jsxs)(Xp,{children:[(0,X.jsx)(Zp,{children:a??s(`copy_conflicts`)}),(0,X.jsx)(Qp,{children:o??(0,X.jsxs)(X.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,X.jsxs)(im,{children:[(0,X.jsx)(am,{children:s(`apply_to_all`)}),(0,X.jsx)(mm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,X.jsx)(mm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,X.jsx)(mm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,X.jsx)($p,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,X.jsxs)(em,{children:[(0,X.jsxs)(tm,{children:[(0,X.jsxs)(nm,{title:e.source,children:[(0,X.jsx)(qp,{directory:e.directory,path:e.source}),(0,X.jsx)(om,{children:e.name})]}),(0,X.jsx)(rm,{children:`→`}),(0,X.jsxs)(nm,{title:e.destination,children:[(0,X.jsx)(qp,{directory:e.directory,path:e.destination}),(0,X.jsx)(om,{children:e.name})]}),e.samePath?(0,X.jsx)(cm,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,X.jsx)(sm,{$older:!1,$newer:!1}):(0,X.jsx)(sm,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,X.jsxs)(lm,{children:[(0,X.jsx)(`span`,{}),(0,X.jsx)(um,{children:s(`source`)}),(0,X.jsx)(um,{children:s(`destination`)}),(0,X.jsxs)(dm,{children:[s(`modified`),n&&(0,X.jsxs)(X.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,X.jsx)(fm,{$new:a,children:d(e.sourceModified)}),(0,X.jsx)(fm,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,X.jsxs)(dm,{children:[s(`created`),r&&(0,X.jsxs)(X.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,X.jsx)(fm,{$new:o,children:d(e.sourceCreated)}),(0,X.jsx)(fm,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(dm,{children:s(`size`)}),(0,X.jsx)(fm,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,X.jsx)(fm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,X.jsxs)(pm,{children:[(0,X.jsx)(mm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,X.jsx)(mm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,X.jsx)(mm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,X.jsxs)(hm,{children:[(0,X.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,X.jsx)(gm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,X.jsx)(cm,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,X.jsxs)(_m,{children:[(0,X.jsx)(vm,{}),(0,X.jsx)(ym,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,X.jsx)(ym,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Ee(Wp,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function qp({path:e,directory:t}){let n=xe(e??null,t);return n?(0,X.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,X.jsx)(V,{size:22}):(0,X.jsx)(U,{size:22})}var Jp=k.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${nt}
`,Yp=k.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,Xp=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Zp=k.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Qp=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,$p=k.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,em=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,tm=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,nm=k.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,rm=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,im=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,am=k.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,om=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sm=k.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,cm=k.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,lm=k.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,um=k.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,dm=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,fm=k.span`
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
`,pm=k.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,mm=k.button`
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
`,hm=k.div`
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
`,gm=k.button`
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
`,_m=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,vm=k.div`
    flex: 1;
`,ym=k.button`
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
`;function bm(){let e=T(),[t,n]=(0,W.useState)(null);(0,W.useEffect)(()=>E.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,X.jsx)(Je,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function xm(){let e=T(),[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(``),a=(0,W.useRef)(null),o=(0,W.useRef)(null);(0,W.useEffect)(()=>(Ge((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ge(null)),[]),(0,W.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,xi.createPortal)((0,X.jsx)(Sm,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,X.jsxs)(Cm,{role:`dialog`,"aria-modal":`true`,children:[(0,X.jsx)(wm,{children:e(`archive_password`)}),(0,X.jsx)(Tm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,X.jsx)(Em,{title:t.archive,children:t.archive}),(0,X.jsx)(Dm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,X.jsxs)(Om,{children:[(0,X.jsx)(km,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,X.jsx)(Am,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Sm=k.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${nt}
`,Cm=k.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ct}
`,wm=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Tm=k.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Em=k.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dm=k.input`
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
`,Om=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,km=k.button`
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
`,Am=k(km)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function jm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=T(),v=(0,W.useRef)(null),y=c??_(`search_this_folder`);(0,W.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,X.jsxs)(Mm,{children:[(0,X.jsx)(nn,{}),(0,X.jsx)(Nm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Pm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,X.jsx)(Fm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,X.jsx)(Wt,{size:12})}),(0,X.jsx)(Fm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,X.jsx)(qt,{size:12})}),(0,X.jsx)(Fm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,X.jsx)(qt,{size:12})})]}),(0,X.jsx)(Im,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,X.jsx)(Im,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,X.jsx)(Lm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,X.jsx)(z,{size:12}):(0,X.jsx)(en,{size:12})}),(0,X.jsx)(Fm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,X.jsx)(En,{size:12})})]})}var Mm=k.div`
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
`,Nm=k.input`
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
`,Pm=k.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Fm=k.button`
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
`,Im=k.button`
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
`,Lm=k(Im)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Rm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=T(),s=Zr(),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(``),[f,p]=(0,W.useState)([]),[m,h]=(0,W.useState)(0),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(!Ns(e)){x(null);return}let t=Ps(e);if(!t){x(null);return}let n=!0;return Ds().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,W.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,W.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,W.useEffect)(()=>{c&&S.current?.select()},[c]),(0,W.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,W.useEffect)(()=>{if(!c){p([]);return}let e=Hm(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{N(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,W.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,X.jsxs)(Jm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,X.jsxs)(Qm,{children:[(0,X.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?te(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,X.jsx)($m,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,X.jsx)(En,{size:12})}),(0,X.jsx)($m,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,X.jsx)(Wt,{size:14})})]}),f.length>0&&g&&(0,xi.createPortal)((0,X.jsx)(Ym,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,X.jsxs)(Xm,{$active:t===m,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,X.jsx)(Jo,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,X.jsx)(Zm,{children:e.name})]},e.path))}),document.body)]});let D=t?[{label:t,path:e,icon:n}]:zm(e,b)??Vm(e,s.places);return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Um,{onClick:ee,title:o(`click_to_type_a_path`),children:D.map((t,n)=>(0,X.jsxs)(Wm,{$last:n===D.length-1,children:[n>0&&(0,X.jsx)(Km,{children:(0,X.jsx)(qt,{size:9})}),(0,X.jsxs)(qm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,X.jsx)(Gm,{children:(0,X.jsx)(Ja,{place:t.place,size:13})}):t.icon&&(0,X.jsx)(Gm,{children:t.icon}),t.label]})]},t.path))}),v&&(0,X.jsx)(Ie,{items:[{label:o(`open`),icon:(0,X.jsx)(Qt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,X.jsx)(ln,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,X.jsx)(xn,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Qu(v.path)?[{label:o(`open_with`),icon:(0,X.jsx)(Et,{size:14}),onSelect:()=>void mr(v.path)},{label:o(`properties`),icon:(0,X.jsx)(bt,{size:14}),onSelect:()=>void dr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function zm(e,t){let n=Ps(e);if(!n)return null;let r=Fs(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,X.jsx)(bn,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Bm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Vm(e,t){let r=Bm(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function Hm(e){if(Qu(e)||Ns(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Um=k.div`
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
`,Wm=k.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Gm=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Km=k.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,qm=k.button`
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
`,Jm=k.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Ym=k.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${rt}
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
`,Xm=k.button`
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
`,Zm=k.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qm=k.div`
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
`,$m=k.button`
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
`;function eh({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,W.useState)([]),x=T(),[S,C]=(0,W.useState)(null),w=Zr();(0,W.useEffect)(()=>{qe().then(e=>{C(e),b(Ga(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,W.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),te=s===`files`;return(0,X.jsxs)(ch,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,X.jsxs)(lh,{children:[!f.includes(`home`)&&(0,X.jsxs)(mh,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Rr(e)),title:x(`overview`),type:`button`,children:[(0,X.jsx)(Ft,{}),(0,X.jsx)(gh,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,X.jsxs)(mh,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Rr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,X.jsx)(Dn,{}),(0,X.jsx)(gh,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,X.jsxs)(mh,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Rr(e)),title:x(`gallery`),type:`button`,children:[(0,X.jsx)(Nt,{}),(0,X.jsx)(gh,{children:x(`gallery`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,X.jsxs)(dh,{children:[(0,X.jsxs)(mh,{as:`div`,$active:!1,children:[(0,X.jsx)(hh,{children:(0,X.jsx)(qa,{panel:e,size:16})}),(0,X.jsx)(gh,{children:x(e.title)})]}),(0,X.jsx)(fh,{children:(0,X.jsxs)(ph,{children:[e.kind===`quick`&&ee(e).map(e=>(0,X.jsxs)(mh,{$active:te&&n(o,e.path),"data-sidebar-active":te&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Rr(t)),title:e.path,type:`button`,children:[(0,X.jsx)(Ja,{place:e}),(0,X.jsx)(gh,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Qr(w,e.path);return(0,X.jsxs)(mh,{$active:te&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Rr(t)):void Ne(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,X.jsx)(Ja,{place:t}):(0,X.jsx)(Jo,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,X.jsx)(gh,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,X.jsx)(rh,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,X.jsxs)(mh,{$active:te&&n(o,e.name),onClick:t=>g(e.name,Rr(t)),title:e.name,type:`button`,children:[(0,X.jsx)(yt,{}),(0,X.jsxs)(gh,{children:[u(e),(0,X.jsxs)(_h,{children:[h(e.freeSpace),` free`]}),(0,X.jsx)(vh,{children:(0,X.jsx)(yh,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,X.jsx)(ah,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,X.jsx)(ih,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,X.jsx)(oh,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,X.jsx)(uh,{children:(0,X.jsxs)(mh,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Rr(e)),title:x(`settings`),type:`button`,children:[(0,X.jsx)(bt,{}),(0,X.jsx)(gh,{children:x(`settings`)})]})})]})}var th=10,nh=40;function rh({historyVersion:e=0,onNavigate:t}){let n=T(),[r,i]=(0,W.useState)(null),a=Zr();return(0,W.useEffect)(()=>{me().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Qr(a,e.path);return(0,X.jsxs)(mh,{$active:!1,onClick:n=>t(e.path,Rr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,X.jsx)(Ja,{place:r}):(0,X.jsx)(Jo,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,X.jsx)(gh,{children:r?.name||e.name})]},e.path)})}function ih({onNavigate:e}){let t=T(),[n,r]=(0,W.useState)(null);(0,W.useEffect)(()=>{Ds().then(r,()=>r([]))},[]),(0,W.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&Ds().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,X.jsx)(mh,{as:`div`,$active:!1,children:(0,X.jsx)(gh,{children:t(`nothing_is_shared_yet`)})}):(0,X.jsx)(X.Fragment,{children:i.map(({peer:t,share:n})=>(0,X.jsxs)(mh,{$active:!1,onClick:r=>e(Fs(t.id,n.id),Rr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,X.jsx)(bn,{size:16}),(0,X.jsxs)(gh,{children:[n.name,(0,X.jsx)(_h,{children:t.name})]})]},`${t.id}:${n.id}`))})}function ah({favorites:e,onNavigate:t}){let n=T(),r=Zr();return e.length===0?(0,X.jsx)(mh,{as:`div`,$active:!1,children:(0,X.jsx)(gh,{children:n(`no_favorites_yet`)})}):(0,X.jsx)(X.Fragment,{children:e.map(e=>{let n=Qr(r,e.path);return(0,X.jsxs)(mh,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Rr(n)):void Ne(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,X.jsx)(Ja,{place:n}):(0,X.jsx)(Jo,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,X.jsx)(gh,{children:n?.name||e.name})]},e.path)})})}function oh({path:e,onNavigate:t}){let[r,i]=(0,W.useState)(null);(0,W.useEffect)(()=>{e&&(i(null),N(e,!1).then(i,()=>i(null)))},[e]),(0,W.useEffect)(()=>{if(e&&E.available)return E.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&N(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,th),s=a.filter(e=>!e.isDirectory).slice(0,nh);return(0,X.jsxs)(X.Fragment,{children:[o.map(e=>(0,X.jsx)(sh,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,X.jsx)(sh,{entry:e,onNavigate:t},e.fullPath))]})}function sh({entry:e,onNavigate:t}){let n=Zr(),r=Qr(n,e.fullPath);return(0,X.jsxs)(mh,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Rr(n)):void Ne(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,X.jsx)(Ja,{place:r}):(0,X.jsx)(Jo,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,X.jsx)(gh,{children:r?.name||e.name})]})}var ch=k.aside`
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

    &:not(:hover):not(:focus-within) ${()=>_h},
    &:not(:hover):not(:focus-within) ${()=>vh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,lh=k.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,uh=k(lh)`
    margin-top: auto;
`,dh=k.div`
    display: flex;
    flex-direction: column;
`,fh=k.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${ch}:hover ${dh}:hover > &,
    ${ch}:focus-within ${dh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,ph=k.div`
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
`,mh=k.button`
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
`,hh=k.span`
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
`,gh=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_h=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,vh=k.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,yh=k.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function bh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=id(),s=(0,W.useRef)(null),c=r;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,X.jsxs)(xh,{ref:s,children:[(0,X.jsx)(Sh,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,X.jsx)(rn,{size:15})}),n&&(0,X.jsxs)(Ch,{children:[(0,X.jsxs)(wh,{children:[(0,X.jsxs)(Th,{children:[(0,X.jsx)(rn,{size:12}),a(`recently_closed_tabs`)]}),(0,X.jsx)(Eh,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),e.length===0?(0,X.jsx)(Mh,{children:a(`no_recently_closed_tabs`)}):(0,X.jsx)(Dh,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=ed(n);return(0,X.jsxs)(Oh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,X.jsx)(nd,{location:n}),(0,X.jsxs)(kh,{children:[(0,X.jsx)(Ah,{children:o(n)}),(0,X.jsx)(jh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var xh=k.div`
    position: relative;
    display: flex;
`,Sh=k.button`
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
`,Ch=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${rt}
    ${Qe}
`,wh=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Th=k.span`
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
`,Eh=k.button`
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
`,Dh=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,Oh=k.button`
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
`,kh=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ah=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jh=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mh=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Nh=k.span`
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
`;function Ph({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=(0,W.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,X.jsxs)(Ih,{ref:o,children:[(0,X.jsxs)(Lh,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,X.jsx)(Zt,{size:13}),c>0&&(0,X.jsx)(Nh,{children:c>9?`9+`:c})]}),n&&(0,X.jsxs)(Rh,{children:[(0,X.jsxs)(zh,{children:[(0,X.jsxs)(Bh,{children:[(0,X.jsx)(Zt,{size:12}),a(`status_center`)]}),(0,X.jsxs)(Vh,{children:[(0,X.jsx)(Hh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,X.jsx)(Uh,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]})]}),e.length===0?(0,X.jsx)(Gh,{children:a(`no_operations_yet`)}):(0,X.jsx)(Wh,{children:e.map(e=>(0,X.jsx)(Fh,{task:e},e.id))})]})]})}function Fh({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,X.jsxs)(Kh,{children:[(0,X.jsxs)(qh,{children:[(0,X.jsx)(Jh,{$state:e.state,children:e.state===`done`?(0,X.jsx)(Wt,{size:10}):e.state===`failed`?(0,X.jsx)(En,{size:10}):(0,X.jsx)(Yh,{})}),(0,X.jsx)(Xh,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,X.jsxs)(Zh,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,X.jsxs)(Zh,{children:[e.done,` / `,e.total]})]}),i&&(0,X.jsx)(Qh,{children:(0,X.jsx)($h,{$percent:r,$indeterminate:t===0})}),e.error&&(0,X.jsx)(eg,{children:e.error})]})}var Ih=k.div`
    position: relative;
    display: flex;
`,Lh=k.button`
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
`,Rh=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${rt}
    ${Qe}
`,zh=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Bh=k.span`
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
`,Vh=k.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Hh=k.button`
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
`,Uh=k.button`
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
`,Wh=k.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Gh=k.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Kh=k.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${nt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,qh=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Jh=k.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Yh=k.span`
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
`,Xh=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zh=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Qh=k.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,$h=k.div`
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
`,eg=k.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function tg(){if(!E.available)return[];try{return(await $e.readBlock(`/history`)).rows.map(e=>{let t=rg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function ng(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function rg(e){return typeof e==`string`?e:``}function ig({open:e,onOpenChange:t,shortcut:n=``}){let r=T(),[i,a]=(0,W.useState)([]),[o,s]=(0,W.useState)(!1),c=(0,W.useRef)(null),l=t,u=()=>void tg().then(a,()=>a([]));(0,W.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await ng(e),u()}finally{s(!1)}};return(0,X.jsxs)(sg,{ref:c,children:[(0,X.jsx)(cg,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,X.jsx)(un,{size:14})}),e&&(0,X.jsxs)(lg,{children:[(0,X.jsxs)(ug,{children:[(0,X.jsxs)(dg,{children:[(0,X.jsx)(un,{size:12}),r(`history`)]}),(0,X.jsx)(fg,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),i.length===0?(0,X.jsx)(xg,{children:r(`no_operations_yet`)}):(0,X.jsx)(pg,{children:i.map(e=>(0,X.jsxs)(mg,{children:[(0,X.jsxs)(hg,{children:[(0,X.jsxs)(gg,{children:[(0,X.jsx)(og,{label:e.label}),ag(r,e.label)]}),(0,X.jsx)(_g,{children:m(e.at)})]}),e.paths.length>0&&(0,X.jsxs)(vg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,X.jsx)(yg,{children:(0,X.jsx)(bg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function ag(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function og({label:e}){return e.startsWith(`delete`)?(0,X.jsx)(Dn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,X.jsx)(xn,{size:13}):e.startsWith(`rename`)?(0,X.jsx)(sn,{size:13}):e.startsWith(`compress`)?(0,X.jsx)(on,{size:13}):e.startsWith(`new`)?(0,X.jsx)(ln,{size:13}):(0,X.jsx)(Qt,{size:13})}var sg=k.div`
    position: relative;
    display: flex;
`,cg=k.button`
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
`,lg=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${rt}
    ${Qe}
`,ug=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,dg=k.span`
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
`,fg=k.button`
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
`,pg=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,mg=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,hg=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,gg=k.span`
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
`,_g=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,vg=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=k.div`
    display: flex;
    justify-content: flex-end;
`,bg=k.button`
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
`,xg=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Sg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Sg||{}),Cg=[0,1],wg=[1,0],Tg=[2,3],Eg=[3,2],Dg={L:Cg,M:wg,Q:Tg,H:Eg},Og=/^\d*$/,kg=/^[A-Z0-9 $%*+./:-]*$/,Ag=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,jg=1,Mg=40,Ng=3,Pg=3,Fg=40,Ig=10,Lg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Rg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],zg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<jg||e>Mg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Sg.Timing),this.setFunctionModule(e,6,e%2==0,Sg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Vg(r,e));this.setFunctionModule(8,7,Vg(r,6)),this.setFunctionModule(8,8,Vg(r,7)),this.setFunctionModule(7,8,Vg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Vg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Vg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Vg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Vg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Sg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Sg.Alignment)}setFunctionModule(e,t,n,r=Sg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==n_(t,n))throw RangeError(`Invalid argument`);let r=Rg[n[0]][t],i=Lg[n[0]][t],a=Math.floor(t_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=r_(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=i_(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(t_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Vg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Ng:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Fg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Fg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Ng:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Fg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Fg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Pg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Ig,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Bg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Vg(e,t){return!!(e>>>t&1)}var Hg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Ug=[1,10,12,14],Wg=[2,9,11,13],Gg=[4,8,16,16];function Kg(e,t){return e[Math.floor((t+7)/17)+1]}function qg(e){let t=[];for(let n of e)Bg(n,8,t);return new Hg(Gg,e.length,t)}function Jg(e){if(!Zg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Bg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Hg(Ug,e.length,t)}function Yg(e){if(!Qg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Ag.indexOf(e.charAt(n))*45;r+=Ag.indexOf(e.charAt(n+1)),Bg(r,11,t)}return n<e.length&&Bg(Ag.indexOf(e.charAt(n)),6,t),new Hg(Wg,e.length,t)}function Xg(e){return e===``?[]:Zg(e)?[Jg(e)]:Qg(e)?[Yg(e)]:[qg(e_(e))]}function Zg(e){return Og.test(e)}function Qg(e){return kg.test(e)}function $g(e,t){let n=0;for(let r of e){let e=Kg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function e_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function t_(e){if(e<jg||e>Mg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function n_(e,t){return Math.floor(t_(e)/8)-Lg[t[0]][e]*Rg[t[0]][e]}function r_(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=a_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=a_(n,2)}return t}function i_(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=a_(t,e))}return n}function a_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function o_(e,t,n=1,r=40,i=-1,a=!0){if(!(jg<=n&&n<=r&&r<=Mg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=n_(o,t)*8,i=$g(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[wg,Tg,Eg])a&&s<=n_(o,e)*8&&(t=e);let c=[];for(let t of e){Bg(t.mode[0],4,c),Bg(t.numChars,Kg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=n_(o,t)*8;Bg(0,Math.min(4,l-c.length),c),Bg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Bg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new zg(o,t,u,i)}function s_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Xg(e):Array.isArray(e)?[qg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=o_(c,Dg[n],i,a,o,r),u=c_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function c_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Sg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function l_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function u_(e,t={}){let n=s_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${l_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${l_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function d_({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=T(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(null),d=r;(0,W.useEffect)(()=>{if(!t)return;let e=()=>void Cs().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,W.useEffect)(()=>{let e=()=>void Cs().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,X.jsxs)(f_,{ref:u,children:[(0,X.jsxs)(p_,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,X.jsx)(bn,{size:15}),o&&o.shares.length>0&&(0,X.jsx)(Nh,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,X.jsxs)(m_,{children:[(0,X.jsxs)(h_,{children:[(0,X.jsxs)(g_,{children:[(0,X.jsx)(Gt,{size:12}),a(`share`)]}),(0,X.jsx)(__,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),(0,X.jsxs)(v_,{children:[(0,X.jsxs)(y_,{children:[(0,X.jsx)(_n,{size:15}),(0,X.jsxs)(`span`,{children:[(0,X.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,X.jsx)(w_,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,X.jsx)(T_,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,X.jsxs)(E_,{children:[(0,X.jsxs)(D_,{children:[(0,X.jsx)(O_,{title:e.path,children:e.name}),(0,X.jsx)(A_,{disabled:c,onClick:()=>void f(()=>Ts(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,X.jsx)(En,{size:10})})]}),(0,X.jsx)(k_,{title:e.path,children:e.path}),(0,X.jsxs)(j_,{children:[(0,X.jsxs)(M_,{$active:e.mode===`client`,onClick:()=>void f(()=>Es(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,X.jsx)(_n,{size:11}),a(`app`)]}),(0,X.jsxs)(M_,{$active:e.mode===`web`,onClick:()=>void f(()=>Es(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,X.jsx)(wt,{size:11}),a(`web`)]})]})]},e.id)),(0,X.jsxs)(N_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>ws(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,X.jsx)(ln,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,X.jsxs)(P_,{children:[(0,X.jsxs)(F_,{children:[(0,X.jsx)(wt,{size:12}),a(`browser_access`)]}),(0,X.jsxs)(x_,{children:[(0,X.jsx)(S_,{children:o.urls.map(e=>(0,X.jsx)(I_,{onClick:()=>void A(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,X.jsx)(b_,{value:o.preferredUrl})]}),(0,X.jsx)(w_,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var f_=k.div`
    position: relative;
    display: flex;
`,p_=k.button`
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
`,m_=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${rt}
    ${Qe}
`,h_=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,g_=k.span`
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
`,__=k.button`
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
`,v_=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,y_=k.div`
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
`;function b_({value:e}){let t=T(),n=(0,W.useMemo)(()=>u_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,X.jsx)(C_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var x_=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,S_=k.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,C_=k.div`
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
`,w_=k.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,T_=k.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,E_=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,D_=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,O_=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,k_=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,A_=k.button`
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
`,j_=k.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,M_=k.button`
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
`,N_=k.button`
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
`,P_=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,F_=k.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,I_=k.button`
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
`;function L_(){let e=T();return(0,X.jsx)(R_,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var R_=k.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function z_({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=T(),[u,d]=(0,W.useState)(!1),f=o??u,p=s??d,m=(0,W.useRef)(null);(0,W.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,W.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Ys.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,X.jsxs)(B_,{ref:m,children:[(0,X.jsx)(V_,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,X.jsx)(kt,{size:14}):(0,X.jsx)(B,{size:14})}),f&&(0,X.jsxs)(H_,{children:[(0,X.jsxs)(U_,{children:[(0,X.jsx)(gt,{size:11}),l(`view`)]}),(0,X.jsxs)(G_,{children:[(0,X.jsxs)(K_,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,X.jsx)(B,{size:12}),` `,l(`list`)]}),(0,X.jsxs)(K_,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,X.jsx)(kt,{size:12}),` `,l(`grid`)]})]}),(0,X.jsxs)(U_,{children:[(0,X.jsx)(B,{size:11}),l(`list_icon_size`)]}),(0,X.jsxs)(q_,{children:[(0,X.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,X.jsxs)(J_,{children:[e.iconSize,`px`]})]}),(0,X.jsxs)(U_,{children:[(0,X.jsx)(kt,{size:11}),l(`grid_size`)]}),(0,X.jsxs)(q_,{children:[(0,X.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,X.jsxs)(J_,{children:[e.gridSize,`px`]})]}),(0,X.jsxs)(U_,{children:[(0,X.jsx)(Jt,{size:11}),l(`columns`),(0,X.jsx)(L_,{}),(0,X.jsx)(W_,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),Ys.map(e=>(0,X.jsxs)(Y_,{children:[(0,X.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,X.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,X.jsxs)(Y_,{children:[(0,X.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,X.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,X.jsxs)(U_,{children:[(0,X.jsx)(en,{size:11}),l(`preview_panel`),(0,X.jsx)(L_,{})]}),(0,X.jsxs)(Y_,{children:[(0,X.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,X.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var B_=k.div`
    position: relative;
    display: flex;
    height: 100%;
`,V_=k.button`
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
`,H_=k.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${rt}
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
`,U_=k.div`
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
`,W_=k.button`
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
`,G_=k.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,K_=k.button`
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
`,q_=k.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,J_=k.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,Y_=k.label`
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
`,X_=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),Z_=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Q_=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,X.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),$_=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,X.jsx)(`path`,{d:`M2 5h6`})}),ev=e=>(0,X.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,X.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),tv=e=>(0,X.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,X.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,X.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function nv({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:E,canDetails:D,onToggleDetails:ne,shortcuts:O,currentFolder:k,groups:re=[],onToggleGroup:ie,onTabContextMenu:ae,onGroupContextMenu:A}){let oe=T(),M=te(),se=j(),[ce,le]=(0,W.useState)({left:!1,right:!1}),[ue,de]=(0,W.useState)(null),[fe,pe]=(0,W.useState)(null),me=(0,W.useRef)(null),N=(0,W.useRef)(null),he=(0,W.useRef)(null),ge=(0,W.useCallback)(()=>{let e=N.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;le(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,W.useEffect)(()=>{ge();let e=N.current;if(!e)return;let t=new ResizeObserver(ge);return t.observe(e),()=>t.disconnect()},[ge,e.length]),(0,W.useEffect)(()=>()=>{me.current&&window.clearTimeout(me.current.timer)},[]),(0,W.useEffect)(()=>{he.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let P=e=>N.current?.scrollBy({left:e,behavior:`smooth`}),_e=()=>{me.current&&window.clearTimeout(me.current.timer),me.current=null,pe(null)},ve=[],ye=new Set;for(let t of e){let e=t.groupId?re.find(e=>e.id===t.groupId):void 0;e&&(ye.has(e.id)||(ye.add(e.id),ve.push({kind:`group`,group:e})),e.collapsed)||ve.push({kind:`tab`,tab:t})}return(0,X.jsxs)(ov,{children:[(0,X.jsx)(sv,{children:(0,X.jsx)(_n,{size:19})}),(0,X.jsxs)(cv,{children:[ce.left&&(0,X.jsx)(hv,{onClick:()=>P(-180),title:oe(`scroll_tabs_left`),type:`button`,children:(0,X.jsx)(X_,{})}),(0,X.jsx)(lv,{onScroll:ge,onWheel:e=>{let t=N.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:N,children:ve.map(e=>{if(e.kind===`group`)return(0,X.jsxs)(uv,{$collapsed:e.group.collapsed,onClick:()=>ie?.(e.group.id),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),A?.(e.group.id,t.clientX,t.clientY)},title:e.group.collapsed?oe(`expand_group`):oe(`collapse_group`),type:`button`,children:[(0,X.jsx)(dv,{style:{background:e.group.color}}),(0,X.jsx)(fv,{children:e.group.name}),(0,X.jsx)(pv,{children:e.group.count}),(0,X.jsx)(mv,{$collapsed:e.group.collapsed,children:(0,X.jsx)(Z_,{})})]},`group-${e.group.id}`);let n=e.tab;return(0,X.jsxs)(gv,{$active:n.id===t,$dragging:ue===n.id,$dropTarget:fe===n.id,$pinned:!!n.pinned,$split:!!n.split,draggable:!0,onDragEnter:e=>{if(!Zo(e.dataTransfer)||!rv(n)||(e.preventDefault(),me.current?.id===n.id))return;_e(),pe(n.id);let t=window.setTimeout(()=>{i(n.id),me.current=null},500);me.current={id:n.id,timer:t}},onDragLeave:e=>{let t=e.relatedTarget;t instanceof Node&&e.currentTarget.contains(t)||(me.current?.id===n.id||fe===n.id)&&_e()},onDragEnd:()=>{de(null),_e()},onDragOver:e=>{(ue||Zo(e.dataTransfer)&&rv(n))&&(e.preventDefault(),Zo(e.dataTransfer)&&(e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`))},onDragStart:()=>de(n.id),onDrop:e=>{if(e.preventDefault(),ue)s(ue,n.id);else if(rv(n)&&Zo(e.dataTransfer)){let{paths:t,move:r}=Qo(e);t.length>0&&(i(n.id),c(t,n.path,!e.ctrlKey&&r))}de(null),_e()},onClick:()=>i(n.id),onContextMenu:e=>{e.preventDefault(),ae?.(n.id,e.clientX,e.clientY)},ref:n.id===t?he:void 0,title:n.path||n.title,type:`button`,children:[(0,X.jsx)(iv,{tab:n}),!n.pinned&&(0,X.jsx)(_v,{children:n.title}),!n.pinned&&n.partner&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(vv,{children:`|`}),(0,X.jsx)(av,{place:n.partner.place}),(0,X.jsx)(_v,{children:n.partner.title})]}),!n.pinned&&(0,X.jsx)(yv,{"data-shortcut":Vr(O.closeTab),onClick:e=>{e.stopPropagation(),a(n.id)},title:oe(`close_tab`),children:(0,X.jsx)(Q_,{})})]},n.id)})}),ce.right&&(0,X.jsx)(hv,{onClick:()=>P(180),title:oe(`scroll_tabs_right`),type:`button`,children:(0,X.jsx)(Z_,{})}),(0,X.jsx)(bv,{"data-shortcut":Vr(O.newTab),onClick:o,title:oe(`new_tab`),type:`button`,children:(0,X.jsx)(ln,{size:13})})]}),(0,X.jsx)(xv,{...se}),(0,X.jsxs)(Sv,{children:[(0,X.jsx)(wv,{$active:C,"data-shortcut":Vr(O.splitView),disabled:!w,onClick:ee,title:oe(C?`close_split_view`:`split_view`),type:`button`,children:(0,X.jsx)(Jt,{size:15})}),(0,X.jsx)(wv,{$active:E,"data-shortcut":Vr(O.detailsPanel),disabled:!D,onClick:ne,title:oe(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,X.jsx)(gt,{size:15})}),(0,X.jsxs)(Cv,{$active:x,"data-shortcut":Vr(O.fileTray),onClick:S,title:oe(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,X.jsx)(Lt,{size:14}),b>0&&(0,X.jsx)(Nh,{children:b>9?`9+`:b})]}),(0,X.jsx)(bh,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:Vr(O.closedTabsPanel)}),(0,X.jsx)(ig,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:Vr(O.historyPanel)}),(0,X.jsx)(d_,{currentFolder:k,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:Vr(O.sharePanel)}),(0,X.jsx)(Ph,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:Vr(O.statusCenter)}),(0,X.jsx)(z_,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:Vr(O.viewMenu)}),(0,X.jsx)(Tv,{onClick:M.minimize,title:oe(`minimize`),type:`button`,children:(0,X.jsx)($_,{})}),(0,X.jsx)(Tv,{onClick:M.toggleMaximize,title:M.maximized?oe(`restore`):oe(`maximize`),type:`button`,children:M.maximized?(0,X.jsx)(tv,{}):(0,X.jsx)(ev,{})}),(0,X.jsx)(Ev,{onClick:M.close,title:oe(`close`),type:`button`,children:(0,X.jsx)(Q_,{})})]})]})}function rv(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function iv({tab:e}){switch(e.kind){case`home`:return(0,X.jsx)(Pt,{size:13});case`settings`:return(0,X.jsx)(bt,{size:13});case`recycle`:return(0,X.jsx)(Dn,{size:13});default:return e.archive?(0,X.jsx)(on,{size:13}):(0,X.jsx)(av,{place:e.place})}}function av({place:e}){return e?(0,X.jsx)(Ja,{place:e,size:13}):(0,X.jsx)(V,{size:13})}var ov=k.header`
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
`,sv=k.span`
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
`,cv=k.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,lv=k.div`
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
`,uv=k.button`
    display: flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    flex: 0 0 auto;
    margin-bottom: 3px;
    padding: 0 8px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: ${({$collapsed:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`var(--bg-card)`};
    color: ${({$collapsed:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`,dv=k.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,fv=k.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pv=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,mv=k.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,hv=k.button`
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
`,gv=k.button`
    display: flex;
    align-items: center;
    gap: 7px;
    width: ${({$pinned:e,$split:t})=>e?`40px`:t?`300px`:`176px`};
    height: 32px;
    flex: 0 0 auto;
    justify-content: ${({$pinned:e})=>e?`center`:`flex-start`};
    padding: ${({$pinned:e})=>e?`0`:`0 6px 0 10px`};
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
`,_v=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,yv=k.span`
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
`,bv=k.button`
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
`,xv=k.div`
    flex: 1;
    min-width: 28px;
`,Sv=k.div`
    display: flex;
    flex-shrink: 0;
`,Cv=k.button`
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
`,wv=k.button`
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
`,Tv=k.button`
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
`,Ev=k(Tv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Dv(){let[e,t]=(0,W.useState)(null),n=(0,W.useRef)(null),r=(0,W.useRef)(void 0);return(0,W.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,xi.createPortal)((0,X.jsx)(Ov,{tooltip:e}),document.body):null}function Ov({tooltip:e}){let t=(0,W.useRef)(null),[n,r]=(0,W.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,W.useState)(()=>e.bottom+6);return(0,W.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,X.jsxs)(kv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,X.jsx)(Av,{children:e.text}),e.shortcut&&(0,X.jsx)(jv,{children:e.shortcut})]})}var kv=k.div`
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
    ${nt}
`,Av=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,jv=k.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Mv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Nv(e){return`"${e.replaceAll(`"`,``)}"`}function Pv(e){let t=document.documentElement.style;for(let n of Mv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Nv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Fv(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function Iv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=T(),a=(0,W.useRef)(null);return(0,W.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,xi.createPortal)((0,X.jsx)(Lv,{children:(0,X.jsxs)(Rv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,X.jsxs)(zv,{children:[(0,X.jsx)(bn,{size:15}),i(`pair_for_sharing`)]}),(0,X.jsx)(Bv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,X.jsx)(Vv,{children:t}),(0,X.jsx)(Hv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,X.jsxs)(Uv,{children:[(0,X.jsx)(Wv,{onClick:r,type:`button`,children:i(`reject`)}),(0,X.jsx)(Gv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Lv=k.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${nt}
`,Rv=k.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${ct}
`,zv=k.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Bv=k.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Vv=k.div`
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
`,Hv=k.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Uv=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Wv=k.button`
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
`,Gv=k(Wv)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Kv=new Map;function qv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Jv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Yv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=qv(e,t);if(r.length===0)return;let i=Kv.get(n);i||(i=new Map,Kv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Xv(e){Kv.delete(e)}function Zv(e,t){let n=Kv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Jv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Qv=k.button`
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
`,$v=k.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ey=`modulepreload`,ty=function(e){return`/`+e},ny={},ry=function(e){return e.pathname.endsWith(`.css`)},iy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ay=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ty(t,n);let r=s(t),i=ry(r);return iy(ny,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ey,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},oy=(0,W.lazy)(()=>ay(()=>import(`./OverviewView-HPDqyZAz.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),sy=(0,W.lazy)(()=>ay(()=>import(`./SettingsView-B9bIVMn8.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5,6]))),cy=(0,W.lazy)(()=>ay(()=>import(`./GalleryView-BjdCDMDJ.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2,5]))),ly=(0,W.lazy)(()=>ay(()=>import(`./RecycleView-B4RNWAci.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5,6]))),uy=0,dy=new Set;function fy(e){dy.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var py=20,my=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],hy=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`],gy=4e3,_y=2e4,vy=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function yy(e){return e.history[e.index]??$u(`home`)}function by(e){return ed(yy(e))??`files`}function xy(e){let t=yy(e);return ed(t)?``:e.listing?.path||t}function Sy(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||by(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Cy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function wy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||F().iconSize,gridSize:e.view?.gridSize||t.gridSize||F().gridSize,sort:e.view?.sort??F().sort,sortDescending:e.view?.sortDescending??F().sortDescending,columns:t.columns??F().columns??[]}}function Ty(e=$u(`home`)){return uy+=1,{id:`tab-${uy}`,listing:null,loading:!ed(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Ey(e){return e instanceof Error?e.message:String(e)}function Dy(e){let t=Ps(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Fs(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function Oy(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function ky(e){return y(e)?Se(e):void 0}function Ay(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function jy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function My(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Ny(){let e=T(),[t,r]=(0,W.useState)(()=>[Ty()]),[o,c]=(0,W.useState)(()=>t[0].id),[u,d]=(0,W.useState)([]),[f,m]=(0,W.useState)(null),[h,C]=(0,W.useState)(null),[w,ee]=(0,W.useState)(null),[te,D]=(0,W.useState)(()=>{let e=pt(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[k,ie]=(0,W.useState)([]),[A,j]=(0,W.useState)([]),[M,se]=(0,W.useState)(null),[ue,de]=(0,W.useState)(null),[me,_e]=(0,W.useState)(null),ve=oe(),be=Wn(),[xe,Ce]=(0,W.useState)(null);(0,W.useEffect)(()=>(Zn(e=>Ce(e)),()=>Zn(null)),[]),(0,W.useEffect)(()=>{if(!xe)return;let t=null,n=!0;return Er(xe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Dr(e)},()=>void 0),()=>{n=!1,Dr(t)}},[xe]);let[Oe,Ae]=(0,W.useState)(le),[ze,Be]=(0,W.useState)(0),[He,We]=(0,W.useState)(0),[Ge,Ke]=(0,W.useState)(0),[Je,Xe]=(0,W.useState)(le),[L,Qe]=(0,W.useState)(0),[$e,tt]=(0,W.useState)(0),[nt,rt]=(0,W.useState)(0),[at,ot]=(0,W.useState)(0),ct=(0,W.useRef)(at);ct.current=at;let[lt,dt]=(0,W.useState)([]),[mt,gt]=(0,W.useState)(10),[z,_t]=(0,W.useState)(null),vt=re(s(z?.themeMode)),yt=(0,W.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[xt,St]=(0,W.useState)(0),[B,V]=(0,W.useState)(()=>Ar()),[Tt,Et]=(0,W.useState)(0),[Dt,kt]=(0,W.useState)(0),[At,jt]=(0,W.useState)(0),[Mt,Pt]=(0,W.useState)(!0),[It,H]=(0,W.useState)(()=>{let e=pt(`yafm.preview.width`,320);return e>=220?e:320}),[Rt,Bt]=(0,W.useState)(null),[Vt,Ht]=(0,W.useState)(null),[Ut,Wt]=(0,W.useState)({kind:null,info:null}),[Gt,Kt]=(0,W.useState)(`primary`),[Jt,Yt]=(0,W.useState)(null),[Xt,Zt]=(0,W.useState)(null),[U,en]=(0,W.useState)(null),[tn,rn]=(0,W.useState)(null),[an,cn]=(0,W.useState)(null),[dn,mn]=(0,W.useState)({primary:0,secondary:0}),[hn,gn]=(0,W.useState)({primary:null,secondary:null}),[_n,vn]=(0,W.useState)(null),[yn,bn]=(0,W.useState)([]),[Sn,Cn]=(0,W.useState)(!1),[wn,Tn]=(0,W.useState)(null),On=(0,W.useRef)(null),[kn,An]=(0,W.useState)(null),[jn,Mn]=(0,W.useState)(``),Nn=(0,W.useRef)([]),Pn=(0,W.useRef)([]),[Fn,In]=(0,W.useState)([]),[Ln,Rn]=(0,W.useState)([]),[zn,Bn]=(0,W.useState)(!1),Vn=(0,W.useMemo)(()=>zn?new Set(Ln.map(e=>e.path)):new Set,[Ln,zn]),[Hn,Un]=(0,W.useState)(!1),[Gn,Kn]=(0,W.useState)([]),[qn,Jn]=(0,W.useState)(null),Yn=(0,W.useRef)(0),[Xn,G]=(0,W.useState)(()=>{let e=Re(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Cy({x:e.x,y:e.y}):Cy({x:Math.max(20,window.innerWidth-340),y:110})}),$n=(0,W.useCallback)(()=>{G(e=>Cy(e)),Un(!0)},[]),K=t.find(e=>e.id===o)??t[0],q=by(K),or=yy(K),cr=xy(K),lr=q===`files`?K.listing?.parent??Dy(cr):null,J=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,dr=q===`files`&&J!==void 0,fr=J?xy(J):``,pr=J?J.listing?.parent??Dy(fr):null,mr=dr&&J&&Gt===`secondary`?J:K,hr=z?.defaultView??F(),gr=wy(mr,hr);(0,W.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,vt)},[z?.accentColor,z?.secondaryColor,vt]),(0,W.useEffect)(()=>{Pv(z?.fonts)},[z?.fonts]),(0,W.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,W.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,W.useEffect)(()=>(Te(e=>new Promise(t=>{Jn({id:++Yn.current,prompt:e,resolve:t})})),()=>Te(null)),[]),(0,W.useEffect)(()=>{Kt(`primary`)},[o]),(0,W.useEffect)(()=>{Xe(le),tt(0),rt(0)},[q]),(0,W.useEffect)(()=>{tt(0)},[Je.query,Je.matchCase,Je.regex]),(0,W.useEffect)(()=>{tt(e=>nt===0?0:Math.min(e,nt-1))},[nt]);let _r=gr.columns.includes(`linkCount`),br=(0,W.useMemo)(()=>{let e={},t=Ga(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of k)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=k.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[k,z]),xr=(0,W.useMemo)(()=>({places:br,useIcons:z?.systemIcons===!1}),[br,z?.systemIcons]),Sr=z?.defaultView?.showImages??F().showImages,Or=z?.defaultView?.imageStripHeight??F().imageStripHeight,kr=q===`home`?(0,X.jsx)(Ft,{size:13}):q===`settings`?(0,X.jsx)(bt,{size:13}):q===`recycle`?(0,X.jsx)(Dn,{size:13}):q===`gallery`?(0,X.jsx)(Nt,{size:13}):void 0,jr=Oe.open&&Oe.query.length>0,Mr=(0,W.useDeferredValue)(Oe),Nr=(0,W.useMemo)(()=>jr&&mr.listing?mr.listing.entries.filter(e=>Ze(e.isDirectory?$r(xr,e.fullPath,e.name):e.name,Mr)).map(e=>e.fullPath):[],[jr,Mr,mr.listing,xr]);(0,W.useEffect)(()=>{Be(0)},[Oe.query,Oe.matchCase,Oe.regex,mr.listing?.path]);let Ir=Nr.length===0?-1:Math.min(ze,Nr.length-1),Br=(0,W.useRef)(null),Hr=(0,W.useRef)(mr.id);Hr.current=mr.id;let Wr=mr.id,Gr=yy(mr);(0,W.useEffect)(()=>{let e=Br.current;if(!e)return;let t=t=>Yv(e,t.target,Hr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Kr=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=Kr.current;Kr.current={id:Wr,location:Gr},e&&e.id===Wr&&e.location!==Gr&&Xv(Wr)},[Wr,Gr]),(0,W.useEffect)(()=>{let e=Br.current;if(e)return Zv(e,Wr)},[Wr,Gr]);let qr=(0,W.useCallback)(()=>{Ae(e=>({...e,open:!1,query:``})),Be(0)},[]),Jr=(0,W.useCallback)(()=>{Ae(e=>({...e,open:!0})),We(e=>e+1)},[]),Yr=(0,W.useCallback)(()=>{Xe(e=>({...e,open:!0})),Qe(e=>e+1)},[]),Zr=(0,W.useCallback)(()=>{Xe(le),tt(0),rt(0)},[]),ei=(0,W.useCallback)(e=>{tt(t=>nt===0?0:(Math.min(t,nt-1)+e+nt)%nt)},[nt]),ti=(0,W.useCallback)(e=>{Ae(t=>({...t,open:!0,query:t.open?t.query+e:e})),We(e=>e+1)},[]),ni=(0,W.useCallback)(e=>{Be(t=>Nr.length===0?0:(Math.min(t,Nr.length-1)+e+Nr.length)%Nr.length)},[Nr.length]),Z=(0,W.useRef)({tabs:t,activeId:o,activePane:Gt});Z.current={tabs:t,activeId:o,activePane:Gt};let ri=(0,W.useRef)(z);ri.current=z;let ii=(0,W.useRef)(!1),ai=(0,W.useRef)([]),si=(0,W.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ci=(0,W.useRef)(new Map),li=(0,W.useCallback)(e=>{let t=(ci.current.get(e)??0)+1;return ci.current.set(e,t),()=>ci.current.get(e)===t},[]),ui=(0,W.useRef)(new Map),di=(0,W.useRef)(new Map),fi=(0,W.useRef)(new Map),pi=(0,W.useCallback)((e,t)=>{let n=fi.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),mi=(0,W.useCallback)(e=>{let t=ui.current.get(e.path),n=di.current.get(e.path),r=pi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[pi]),hi=(0,W.useCallback)((e,t)=>{E.available&&t&&e===Sy(Z.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),gi=(0,W.useCallback)(async(e,t,n)=>{if(!(t&&Ns(t)))try{let r=(await I(t,_r)).listing;if(!n()||!r)return;si(e,e=>e.loading?{listing:mi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[_r,si,mi]),Q=(0,W.useCallback)(async(e,t,r=!1)=>{let i=li(e);qr(),hi(e,t);let a=!r||!Z.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;si(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&gi(e,t,i);let n=t&&Ns(t)?await Is(t):await N(t,!0,_r,ct.current,t?ky(t):void 0,e);if(!i())return;si(e,e=>({listing:mi(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Ns(n.path)&&Ue(n.path).then(()=>St(e=>e+1))}catch(n){if(!i())return;let a=Z.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?xy(a):``,s=Dy(o),c=Ey(n);if(o&&pe(c)){let n=p(o),a=await et(n,!!Se(n));if(a){he(n,a),i()&&Q(e,t,r);return}}si(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[li,_r,si,hi,qr,gi,mi]),_i=(0,W.useRef)(new Set),yi=(0,W.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||by(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||bi.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(_i.current.add(a))try{let t=await it(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);si(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...pi(a.path,t.entries)],total:t.total}}})}catch{}finally{_i.current.delete(a)}},[pi,si]),bi=(0,W.useRef)(new Set),xi=(0,W.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&by(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&bi.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await it(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(gy,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(pi(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;si(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{bi.current.delete(e)}},[pi,si]),[Ci,wi]=(0,W.useState)(0),Ti=(0,W.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await xi(e),(Z.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&wi(e=>e+1)},[xi]),Ei=mr.id,Di=by(mr),Oi=mr.listing?.entries.length??0,ki=mr.listing?.total??0;(0,W.useEffect)(()=>{Oe.open&&Oe.query.length!==0&&(Di!==`files`||Oi>=ki||xi(Ei))},[Oe.open,Oe.query,Ei,Di,Oi,ki,xi]),(0,W.useEffect)(()=>{if(gr.mode!==`grid`||Di!==`files`||Oi>=ki||ki>_y||Ns(mr.listing?.path??``))return;let e=window.setTimeout(()=>void xi(Ei),300);return()=>window.clearTimeout(e)},[gr.mode,Ei,Di,Oi,ki,xi,mr.listing?.path]);let Ai=(0,W.useCallback)((e,t)=>{let n=td(t);n&&(ed(n)?(qr(),li(e),si(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[li,Q,si,qr]),ji=(0,W.useCallback)(async(e,t,n)=>{if(qr(),ed(t)){li(e),si(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=li(e);hi(e,t),si(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Ns(t)||gi(e,t,r);let n=Ns(t)?await Is(t):await N(t,!0,_r,ct.current,ky(t),e);if(!r())return;si(e,()=>({listing:mi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=Ey(i);if(pe(a)){let i=p(t),a=await et(i,!!Se(i));if(a){he(i,a),r()&&ji(e,t,n);return}}si(e,()=>({listing:{path:t,parent:Dy(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:Ey(i)}))}},[li,_r,si,hi,qr,gi,mi]),Mi=(0,W.useCallback)((e,t=!0)=>{let n=Ty(e??$u(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!ed(e)&&Q(n.id,e),n.id},[Q]),Ni=(0,W.useCallback)(e=>{for(let t of Z.current.tabs)by(t)===`files`&&n(xy(t),e)&&Q(t.id,e,!0)},[Q]),Pi=(0,W.useCallback)((e,t)=>{let r=v(t);for(let i of Z.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&si(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[si]),Ii=(0,W.useRef)([]);(0,W.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=Ii.current.filter(t=>!e.has(t));Ii.current=[...e],n.length>0&&st(n)},[t]);let Li=(0,W.useCallback)((e,t=!1)=>{t?Mi($u(e)):Ai(Z.current.activeId,$u(e))},[Mi,Ai]),Ri=(0,W.useCallback)(()=>{let e=On.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),zi=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(Pn.current.push(yy(i)),Pn.current.length>py&&Pn.current.shift(),In([...Pn.current])),a.length===0){let e=Ty();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),Bi=(0,W.useCallback)(()=>{let e=Pn.current.pop();if(!e)return;In([...Pn.current]);let t={...Ty(e),fresh:!1};r(e=>[...e,t]),c(t.id),by(t)===`files`&&Q(t.id,xy(t))},[Q]),Vi=(0,W.useCallback)(e=>{let t=Pn.current,n=t[e];if(!n)return;t.splice(e,1),In([...t]);let i={...Ty(n),fresh:!1};r(e=>[...e,i]),c(i.id),by(i)===`files`&&Q(i.id,xy(i))},[Q]),Hi=(0,W.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Ty(yy(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),c(n.id),by(n)===`files`&&Q(n.id,xy(n),!0)},[Q]),Ui=(0,W.useCallback)(e=>{r(t=>{let n=t.find(t=>t.id===e);if(!n)return t;if(n.pinned)return t.map(t=>t.id===e?{...t,pinned:!1}:t);let r={...n,pinned:!0,group:void 0},i=t.filter(t=>t.id!==e),a=i.reduce((e,t,n)=>t.pinned?n:e,-1),o=[...i];return o.splice(a+1,0,r),o})},[]),Wi=t=>{let n={id:`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:t.trim()||e(`group`),color:my[u.length%my.length],collapsed:!1};return d(e=>[...e,n]),n},Gi=(e,t)=>{r(n=>{let r=n.find(t=>t.id===e);if(!r)return n;let i={...r,group:t??void 0,pinned:!t&&r.pinned},a=n.filter(t=>t.id!==e);if(t){let e=a.reduce((e,n,r)=>n.group===t?r:e,-1);a.splice(e+1,0,i)}else a.splice(n.findIndex(t=>t.id===e),0,i);return a})},Ki=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),qi=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ji=e=>{let t=u.find(t=>t.id===e);if(!t)return;let n=!t.collapsed;if(d(t=>t.map(t=>t.id===e?{...t,collapsed:n}:t)),!n)return;let{tabs:r,activeId:i}=Z.current;if(r.find(e=>e.id===i)?.group!==e)return;let a=r.find(t=>!t.hidden&&t.group!==e);a&&c(a.id)},Yi=e=>{d(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Xi=e=>{for(let t of Z.current.tabs.filter(t=>t.group===e&&!t.hidden))zi(t.id)},Zi=e=>{let t=h;C(null),t&&(t.kind===`rename-group`?Ki(t.group,e):Gi(t.tab,Wi(e).id))},Qi=t=>{let n=ed(t);return n?e(Yu[n]):$r(xr,t,v(t)||t)},$i=n=>{let r=t.find(e=>e.id===n);if(!r)return[];let i=r.history.map((e,t)=>({location:e,index:t})).reverse().map(({location:e,index:t})=>({label:Qi(e),checked:t===r.index,onSelect:()=>void ji(r.id,e,t)})),a=[{label:e(`new_group`),icon:(0,X.jsx)(ln,{size:14}),onSelect:()=>C({kind:`new-group`,tab:r.id})},...u.map(e=>({label:e.name,icon:(0,X.jsx)(Iy,{style:{background:e.color}}),checked:r.group===e.id,onSelect:()=>Gi(r.id,e.id)}))];return r.group&&a.push({label:e(`remove_from_group`),icon:(0,X.jsx)(En,{size:14}),separatorBefore:!0,onSelect:()=>Gi(r.id,null)}),[{label:e(`duplicate`),icon:(0,X.jsx)(xn,{size:14}),onSelect:()=>Hi(r.id)},{label:r.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,X.jsx)($t,{size:14}),onSelect:()=>Ui(r.id)},{label:e(`history`),icon:(0,X.jsx)(un,{size:16}),separatorBefore:!0,disabled:i.length<=1,children:i,onSelect:()=>void 0},{label:e(`group`),icon:(0,X.jsx)(Lt,{size:16}),children:a,onSelect:()=>void 0},{label:e(`close_tab`),icon:(0,X.jsx)(En,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>zi(r.id)}]},ea=t=>{let n=u.find(e=>e.id===t);return n?[{label:e(`rename_group`),icon:(0,X.jsx)(sn,{size:14}),onSelect:()=>C({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,X.jsx)(qt,{size:12}),onSelect:()=>Ji(n.id)},{label:e(`color`),icon:(0,X.jsx)(Ot,{size:16}),children:my.map((t,r)=>({label:e(hy[r]),icon:(0,X.jsx)(Iy,{style:{background:t}}),checked:n.color===t,onSelect:()=>qi(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,X.jsx)(En,{size:14}),separatorBefore:!0,onSelect:()=>Yi(n.id)},{label:e(`close_group`),icon:(0,X.jsx)(Dn,{size:14}),danger:!0,onSelect:()=>Xi(n.id)}]:[]},ta=(0,W.useCallback)((e,t=!1)=>{t?Mi(e):Ai(Sy(Z.current),e??$u(`home`))},[Ai,Mi]),na=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ra=(0,W.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||by(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),si(t,()=>({splitWith:void 0})),Kt(`primary`);return}let a=xy(n),o={...Ty(a),hidden:!0};r(e=>[...e,o]),si(t,()=>({splitWith:o.id})),Q(o.id,a),Kt(`primary`)},[Q,si]),ia=(0,W.useCallback)(e=>{H(e),ce(`yafm.preview.width`,e)},[]),aa=(0,W.useCallback)((e,t,n)=>Wt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),oa=(0,W.useCallback)((e,t)=>aa(`gallery`,e,t),[aa]),sa=(0,W.useCallback)((e,t)=>aa(`recycle`,e,t),[aa]),ca=dr?Gt===`secondary`?Vt??Rt:Rt??Vt:Rt,la=dr&&Gt===`secondary`?dn.secondary:dn.primary,ua=q===`files`?ca:Ut.kind===q?Ut.info:null,da=q===`files`?la>1?b(e,la,`k_1_item_selected`,`count_items_selected`):void 0:Ut.kind===q?Ut.note:void 0,fa=(0,W.useMemo)(()=>q===`files`&&K.listing?Ay(e,K.listing):jn,[q,K.listing,e,jn]),pa=q===`files`?K.listing?.git??null:null,ma=(0,W.useRef)(null),ha=e=>{e.preventDefault();let t=ma.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);D(r),ce(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},_a=(e,t,n)=>{t&&Yt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},va=(0,W.useCallback)((e,t)=>{mn(n=>n[e]===t?n:{...n,[e]:t})},[]),ya=(0,W.useCallback)(e=>va(`primary`,e),[va]),ba=(0,W.useCallback)(e=>va(`secondary`,e),[va]),xa=(e,t)=>{dn[e]!==0&&gn(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Sa=async(e,t=!1)=>{let n=Jt;if(Yt(null),!n)return;let r=e===null?await sr(n.directory,t):await ur(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;qr(),vn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Ca=(0,W.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Sy(Z.current));t&&t.index>0&&ji(t.id,t.history[t.index-1],t.index-1)},[ji]),wa=(0,W.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Sy(Z.current));t&&t.index<t.history.length-1&&ji(t.id,t.history[t.index+1],t.index+1)},[ji]),Ta=(0,W.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Sy(Z.current));t&&by(t)===`files`&&t.listing?.parent&&ta(t.listing.parent)},[ta]),Ea=(0,W.useRef)(null),Da=(0,W.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Oa=(0,W.useCallback)(e=>{e.length!==0&&(Kn(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),$n())},[$n]),ka=(0,W.useCallback)(async e=>{let t=await rr(e);t.length!==0&&Oa(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Oa]),Aa=(0,W.useCallback)(e=>{let t=new Set(e);Kn(e=>e.filter(e=>!t.has(e.path)))},[]),ja=(0,W.useCallback)(async e=>{let t=ri.current;if(!t)return;let n=await rr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};_t(o),await ut(o),Et(e=>e+1)},[]),Ma=(0,W.useCallback)(async e=>{let t=ri.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};_t(a),await ut(a),Et(e=>e+1)},[]),Na=(0,W.useCallback)(()=>Kn([]),[]),Pa=(0,W.useRef)(-1),Fa=(0,W.useCallback)(e=>{Rn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Bn(e.move),e.entries.length>0&&$n()},[$n]),Ia=(0,W.useCallback)(async()=>{if(E.available)try{let e=await er();Pa.current=e.sequence,Fa(e)}catch{}},[Fa]),La=(0,W.useCallback)(async e=>{e.length!==0&&await Qn(e,!1)&&await Ia()},[Ia]),Ra=(0,W.useRef)(Gn);Ra.current=Gn;let za=(0,W.useRef)(Hn);za.current=Hn;let Ba=(0,W.useRef)(!1);(0,W.useEffect)(()=>{let e=z?.trayAutoShow??R().trayAutoShow,t=t=>{e&&Zo(t)&&(za.current||(Ba.current=!0),$n())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Ba.current&&window.setTimeout(()=>{Ba.current&&Ra.current.length===0&&Un(!1),Ba.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[$n,z?.trayAutoShow]),(0,W.useEffect)(()=>{let e=()=>G(e=>Cy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Va=(0,W.useCallback)(async()=>{let e=Ra.current;if(e.length>0){let t=await rr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Kn(e=>e.filter(e=>n.has(e.path)))}await Ia()},[Ia]),Ha=(0,W.useCallback)(()=>{Va(),jt(e=>e+1),Da()},[Va,Da]),Ua=(0,W.useCallback)(e=>{let t=Cy(e);G(t),Ee(`yafm.tray.position`,t)},[]),Wa=(0,W.useCallback)(()=>{Ba.current=!1,Hn?Un(!1):$n()},[$n,Hn]),Ka=(0,W.useCallback)(async(t,n,r)=>{let i=await tr(t,n,r);i.cancelled||(i.ok?(r&&Aa(t),jt(e=>e+1),Da(),Ia()):Pe(i.error??e(`the_files_could_not_be_transferred`)))},[Da,Ia,Aa]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await wr(),t=n&&e.some(e=>{let t=Nn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Nn.current=e,bn(e),t&&Cn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let qa=(0,W.useCallback)(()=>{Tr().then(()=>wr().then(e=>{Nn.current=e,bn(e)},()=>void 0))},[]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await er();if(!e||t.sequence===Pa.current)return;Pa.current=t.sequence,Fa(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Fa]);let Ja=(0,W.useCallback)(async e=>{let t=e?await vr():await yr();t.ok?(jt(e=>e+1),Da()):t.error&&!t.error.startsWith(`Nothing to`)&&Pe(t.error)},[Da]),Ya=(0,W.useRef)(_r);(0,W.useEffect)(()=>{Ya.current!==_r&&(Ya.current=_r,Da())},[_r,Da]);let Xa=(0,W.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||by(r)!==`files`)return;let i=xy(r),a=ri.current?.defaultView??F(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||F().iconSize,gridSize:r.view?.gridSize||a.gridSize||F().gridSize,sort:r.view?.sort??F().sort,sortDescending:r.view?.sortDescending??F().sortDescending,...t};si(e,()=>({view:o})),Ea.current!==null&&window.clearTimeout(Ea.current),Ea.current=window.setTimeout(()=>{Ea.current=null,Ye(i,o)},250)},[si]),Za=(0,W.useCallback)(e=>{Xa(Sy(Z.current),e)},[Xa]),Qa=(0,W.useCallback)(e=>{let t=ri.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),columns:e}};_t(n),ut(n)},[]),$a=(0,W.useCallback)(e=>{let t=ri.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),showImages:e}};_t(n),ut(n)},[]),eo=(0,W.useCallback)(e=>{let t=ri.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),imageStripHeight:e}};_t(n),ut(n)},[]),to=(0,W.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||by(i)!==`files`||!i.listing)return;let a=xy(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));si(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Le(a,t,n,r)},[si]),no=(0,W.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=wy(n,ri.current?.defaultView??F());Xa(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,xy(n),!0)},[Xa,Q]),ro=(0,W.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),io=(0,W.useCallback)(()=>{ge().then(ie,()=>ie([]))},[]),ao=(0,W.useCallback)(e=>{let t=(e.openTabs??[]).map(td).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),o=a.map(e=>({...Ty(t[e]),fresh:!1,pinned:n.has(e)})),s=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>s.get(e)).filter(e=>e!==void 0&&!o[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)o[n]={...o[n],group:t.id}}}r(o),d(l);let u=Math.min(Math.max(s.get(e.activeTab??0)??0,0),o.length-1),f=o[u].group;if(f&&l.some(e=>e.id===f&&e.collapsed)){let e=o.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}c(o[u].id);let p=o[u];return(by(p)===`files`?Q(p.id,xy(p),!0):Promise.resolve()).then(()=>{for(let e of o)e!==p&&by(e)===`files`&&Q(e.id,xy(e),!0)}),!0},[Q]),oo=(0,W.useCallback)(e=>{let t=ai.current;if(ai.current=[],t.length===0)return;let n=t.filter(e=>!dy.has(e));for(let e of t)n.includes(e)||fy(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ai(r[0].id,n[0]),fy(n[0]);for(let e of n.slice(1))Mi(e),fy(e);return}let i=n.map(e=>{let t=Mi(e);return fy(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[Mi,Ai]),so=(0,W.useCallback)(()=>{qe().then(e=>{_t(e),gt(e.recentLimit);let t=Pr(e.shortcuts);V(t),Lr(Fr(t,`openInNewTab`)),Et(e=>e+1),ii.current||(ii.current=!0,oo(ao(e)))},()=>{gt(10),ii.current=!0,oo(!1)})},[oo,ao]),co=(0,W.useCallback)(()=>{Me().then(dt,()=>dt([]))},[]),lo=(0,W.useCallback)(()=>{je().then(j,()=>j([]))},[]),uo=t.filter(e=>!e.hidden),fo=uo.map(yy),po=Math.max(uo.findIndex(e=>e.id===o),0),mo=uo.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ho=u.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:uo.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),go=JSON.stringify([fo,po,mo,ho]);(0,W.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&mo.length===0&&ho.length===0)return;let t=setTimeout(()=>void Fe(fo,po,mo,ho),700);return()=>clearTimeout(t)},[go,z?.restoreTabs]),(0,W.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&by(n)===`files`&&Q(n.id,xy(n),!0),io(),so(),lo(),ae().then(se,()=>se(null))},[Q,io,so,lo]),(0,W.useEffect)(()=>{if(O().then(de,()=>de(null)),E.available)return E.on(e=>{let t=e;t.type===`update.checked`&&t.data&&de(t.data)})},[]),(0,W.useEffect)(()=>{if(E.available)return E.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&ee({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Pe(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Pe(n.data.error??e(`pairing_failed`))}})},[e]),(0,W.useEffect)(()=>{let e=setInterval(lo,3e4);return()=>clearInterval(e)},[lo]),(0,W.useEffect)(()=>{q===`home`&&(co(),lo())},[q,K.id,co,lo]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`)return;let n=t.data.path;De(n).then(e=>{Object.keys(e).length!==0&&(My(fi.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>{if(t.listing?.path!==n)return t;let r=!1,i=t.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...t,listing:{...t.listing,entries:i}}:t}):t))},()=>void 0)})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>E.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=Z.current,i=t.data.startup===!0;i&&dy.has(n)?fy(n):i&&!ii.current?ai.current.includes(n)||ai.current.push(n):(i&&r.length===1&&r[0].fresh?Ai(r[0].id,n):ed(n)?Ai(Sy(Z.current),n):Mi(n),i&&fy(n))});return E.send({type:`app.ready`}),e},[Ai,Mi]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.measure`||typeof t.data?.path!=`string`)return;let n=t.data.path;ft(n).then(({sizes:e,counts:t})=>{Object.keys(e).length>0&&(jy(ui.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>t.listing?.path===n?{...t,listing:{...t.listing,folderSizes:{...t.listing.folderSizes,...e}}}:t):t)),Object.keys(t).length>0&&(jy(di.current,n,t),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...t}}}:e):e))},()=>void 0)})},[]),(0,W.useEffect)(()=>{let e=e=>{if(Ur(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Ca();return}if(e.key===`BrowserForward`){e.preventDefault(),wa();return}if(e.key===`Escape`&&Oe.open){e.preventDefault(),qr();return}let t=zr(e);if(Y(B,`closeTab`,t)&&(e.preventDefault(),zi(Sy(Z.current))),Y(B,`newTab`,t)&&(e.preventDefault(),Mi()),Y(B,`reopenTab`,t)&&(e.preventDefault(),Bi()),Y(B,`goBack`,t)&&(e.preventDefault(),Ca()),Y(B,`goForward`,t)&&(e.preventDefault(),wa()),Y(B,`goUp`,t)&&(e.preventDefault(),Ta()),Y(B,`find`,t)&&(e.preventDefault(),q===`files`?Jr():Yr()),Y(B,`location`,t)&&(e.preventDefault(),kt(e=>e+1)),Y(B,`home`,t)){e.preventDefault();let t=k.find(e=>e.kind===`home`)?.path;t&&ta(t)}Y(B,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Za({mode:`grid`})),Y(B,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Za({mode:`list`})),Y(B,`nextTab`,t)&&(e.preventDefault(),na(1)),Y(B,`previousTab`,t)&&(e.preventDefault(),na(-1)),Y(B,`hidden`,t)&&(e.preventDefault(),Ve().then(()=>{jt(e=>e+1),Da()})),Y(B,`undo`,t)&&(e.preventDefault(),Ja(!0)),Y(B,`redo`,t)&&(e.preventDefault(),Ja(!1)),Y(B,`statusCenter`,t)&&(e.preventDefault(),Tn(null),Cn(e=>!e)),Y(B,`historyPanel`,t)&&(e.preventDefault(),Cn(!1),Tn(e=>e===`history`?null:`history`)),Y(B,`sharePanel`,t)&&(e.preventDefault(),Cn(!1),Tn(e=>e===`share`?null:`share`)),Y(B,`closedTabsPanel`,t)&&(e.preventDefault(),Cn(!1),Tn(e=>e===`closedTabs`?null:`closedTabs`)),Y(B,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(Cn(!1),Tn(e=>e===`view`?null:`view`))),Y(B,`fileTray`,t)&&(e.preventDefault(),Wa()),Y(B,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Pt(e=>!e)),Y(B,`overview`,t)&&(e.preventDefault(),Tn(null),Cn(!1),Li(`home`)),Y(B,`recycleBin`,t)&&(e.preventDefault(),Tn(null),Cn(!1),Li(`recycle`)),Y(B,`gallery`,t)&&(e.preventDefault(),Tn(null),Cn(!1),Li(`gallery`)),Y(B,`settings`,t)&&(e.preventDefault(),Tn(null),Cn(!1),Li(`settings`)),Y(B,`sidebar`,t)&&(e.preventDefault(),Ri()),Y(B,`splitView`,t)?(e.preventDefault(),ra()):Object.keys(B).some(e=>e!==`openInNewTab`&&Y(B,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),ti(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,q,Oe.open,zi,Bi,Mi,Ca,wa,Ta,Jr,Yr,qr,ti,Za,na,ta,k,Da,Ja,ra,Li,Ri,Wa]),(0,W.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Ca()):(e.button===4||e.button===9)&&(e.preventDefault(),wa())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Ca,wa]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Ca();break;case`forward`:wa()}})},[Ca,wa]);let _o=(0,W.useMemo)(()=>{let e=new Set;for(let n of t){if(by(n)!==`files`)continue;let t=xy(n);if(t&&!Ns(t)){if(y(t)){let n=Dy(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),vo=_o.join(`\0`);(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.watch`,payload:{paths:_o,owner:`app`}})},[vo,o]);let yo=by(mr)===`files`?xy(mr):``;(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:yo||null}})},[yo]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=Z.current.tabs.filter(e=>by(e)===`files`&&n(xy(e),r)),a=Z.current.tabs.filter(e=>{let t=xy(e);return by(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){fe(r);for(let e of a){let t=Z.current.tabs.find(t=>t.id===e.id),i=t?xy(t):``;t&&by(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Q(e.id,i,!0)}i.length!==0&&N(r,!1,_r).then(e=>{let t=t=>mi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=Z.current.tabs.find(e=>e.id===r.id);i&&by(i)===`files`&&n(xy(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=Z.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&by(i)===`files`&&n(xy(i),e.path)&&si(r.id,()=>({listing:t(i.listing??void 0)}))},300):si(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[_r,Q,si,mi]);let bo=K.index>0,xo=K.index<K.history.length-1,So=(e,t)=>{let r=wy(e,hr),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,X.jsx)(ic,{platform:M?.platform,confirmDelete:z?.confirmDelete??R().confirmDelete,cutPaths:Vn,previewVideoAudio:z?.previewVideoAudio??R().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??R().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Bt:Ht,onActivate:()=>Kt(t?`primary`:`secondary`),enableShortcuts:(!dr||(t?Gt===`primary`:Gt===`secondary`))&&(!a||o),error:e.error,find:e.id===mr.id?{...Oe,currentPath:Ir<0?null:Nr[Ir]}:void 0,selectMatchesToken:e.id===mr.id?Ge:0,imageStripHeight:Or,listing:e.listing,loading:e.loading,onImageStripHeight:eo,readOnly:a&&!o||Ns(e.listing?.path??``),onOpen:(t,n)=>{n?Mi(t):Q(e.id,t)},onOpenFile:(t,n)=>{Ns(t)?Rs(t).catch(e=>void Pe(Ey(e))):S(t)?z?.archiveHandler??R().archiveHandler?n?Mi(t):Q(e.id,t):Ne(t):y(t)?(async()=>{let e=await we(t,ct.current,ky(t));if(!e.path&&pe(e.error)){let n=p(t),r=Se(n);r&&ye(n);let i=await et(n,!!r);i&&(he(n,i),e=await we(t,ct.current,i))}e.path?Ne(e.path):e.error&&Pe(e.error)})():Ne(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ni(t)},onLoadMore:()=>void yi(e.id),onLoadRest:()=>void xi(e.id),onEnsureComplete:()=>void Ti(e.id),selectAllToken:e.id===mr.id?Ci:0,onRename:Pi,onSelectionCountChange:t?ya:ba,onSetTags:(t,n,r)=>to(e.id,t,n,r),selectionMenuRequest:t?hn.primary:hn.secondary,onSort:t=>no(e.id,t),onPaste:Ha,onClipboardChanged:()=>void Ia(),onTransfer:Ka,onAddToTray:e=>void ka(e),onAddFavorite:e=>void ja(e),onRemoveFavorite:e=>void Ma(e),favoritePaths:yt,onExtractArchive:(e,t)=>void Ao(e,t),onOpenAsArchive:e=>void ko(e),onAddToStartMenu:(e,t,n)=>void Oo(e,t,n),openOnSingleClick:z?.openOnSingleClick??R().openOnSingleClick,pendingRename:_n&&t===(Gt===`primary`)&&n(_n.directory,e.listing?.path??``)?_n.path:null,pendingRenameToken:_n?.token??0,refreshToken:At,shortcuts:B,showCheckboxes:z?.showCheckboxes??R().showCheckboxes,showImages:Sr,view:r})},Co=Oe.open&&(0,X.jsx)(jm,{current:Ir,focusToken:He,matchCase:Oe.matchCase,mode:Oe.mode,onClose:qr,onMatchCase:()=>Ae(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ae(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ni(1),onPrevious:()=>ni(-1),onQuery:e=>Ae(t=>({...t,query:e})),onRegex:()=>Ae(e=>({...e,regex:!e.regex})),query:Oe.query,regex:Oe.regex,total:Nr.length,onSelectMatches:Nr.length>0?()=>Ke(e=>e+1):void 0}),wo=q===`files`&&y(cr),To=wo&&x(cr),Eo=wo&&K.listing?.archiveEncrypted===!0,Do=async(t,n,r=!1)=>{let i=p(t),a=await P(i,n,ct.current,ky(i),r);if(!a.ok&&pe(a.error)){let e=Se(i);e&&ye(i);let t=await et(i,!!e);t&&(he(i,t),a=await P(i,n,ct.current,t,r))}a.ok?(Ni(n),ke(),Q(K.id,n,!0)):Pe(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Oo=async(t,n,r)=>{let i=await nr(t,n,r);i.ok?r&&!i.pinned&&Pe(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Pe(i.error??e(`could_not_add_the_shortcut`))},ko=async t=>{await ht(t)?(a(t),Q(K.id,t)):Pe(e(`this_file_could_not_be_opened_as_an_archive`))},Ao=async(e,t)=>{let r=p(e),i=Dy(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await oi(i);e&&await Do(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,cr)?K.listing?.entries??[]:(await N(r,!1,!1,ct.current,ky(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${Oy(r)}`:i;await Do(r,l,a)},jo=async e=>{wo&&await Ao(cr,e)},Mo=async()=>{wo&&await Ao(cr,`choose`)},No=(0,X.jsxs)(zy,{children:[(0,X.jsx)(By,{"data-shortcut":Vr(B.goBack),disabled:!bo,onClick:e=>{K.index>0&&Rr(e)?Mi(K.history[K.index-1]):Ca()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,X.jsx)(pn,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goForward),disabled:!xo,onClick:e=>{K.index<K.history.length-1&&Rr(e)?Mi(K.history[K.index+1]):wa()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,X.jsx)(Qt,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goUp),disabled:q!==`files`||!lr,onClick:e=>{lr&&(Rr(e)?Mi(lr):ta(lr))},title:e(`up_one_level`),type:`button`,children:(0,X.jsx)(zt,{})}),(0,X.jsx)(Rm,{focusToken:Dt,icon:kr,label:q===`files`?void 0:e(Yu[q]),onContextMenu:q===`files`?(e,t,n)=>rn({x:t,y:n,path:e}):void 0,onNavigate:ta,path:q===`files`?cr:or}),q===`files`&&(!wo||To)&&(0,X.jsx)(By,{onClick:e=>_a(e,cr,()=>void Q(K.id,cr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(ln,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.find),onClick:()=>q===`files`?Jr():Yr(),title:e(`search`),type:`button`,children:(0,X.jsx)(nn,{})}),dn.primary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)($v,{}),(0,X.jsx)(By,{onClick:e=>xa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,X.jsx)(Ct,{})})]}),(0,X.jsx)(`span`,{ref:An,style:{display:`contents`}}),wo&&(0,X.jsxs)(Vy,{children:[(0,X.jsx)($v,{}),Eo&&(0,X.jsxs)(Hy,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,X.jsx)(fn,{size:12}),e(`encrypted`)]}),(0,X.jsx)(By,{onClick:()=>void Mo(),onContextMenu:e=>{e.preventDefault(),Zt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,X.jsx)(on,{})}),(0,X.jsx)(Si,{icon:(0,X.jsx)(wt,{size:15}),onChange:e=>{let t=Number(e);ot(t),ct.current=t,wo&&Q(K.id,cr,!0)},options:vy.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(vy.find(e=>e.value===String(at))?.label??`auto`)}`,value:String(at)})]})]}),Po=Je.open?{...Je,index:$e}:null,Fo=t=>{let n=ed(t);return n?e(Yu[n]):$r(xr,t,rd(t)||e(`files`))};return(0,X.jsx)(Xr,{value:xr,children:(0,X.jsxs)(Py,{$rounded:ve,children:[(0,X.jsx)(Md,{settings:z,theme:vt}),(0,X.jsx)(nv,{activeId:K.id,closedTabs:Fn,groups:u.map(e=>({...e,count:uo.filter(t=>t.group===e.id).length})),onClose:zi,onGroupContextMenu:(e,t,n)=>m({x:t,y:n,group:e}),onNewTab:()=>Mi(),onRestoreClosed:Vi,onReorder:ro,onTabContextMenu:(e,t,n)=>m({x:t,y:n,tab:e}),onToggleGroup:Ji,onTransferToTab:Ka,onSelect:c,onViewChange:Za,onColumns:Qa,onShowImages:$a,showImages:Sr,tasks:yn,onClearTasks:qa,activityOpen:Sn,onActivityOpenChange:Cn,panel:wn,onPanelChange:Tn,trayCount:Gn.length+Ln.length,trayVisible:Hn,onToggleTray:Wa,split:dr,canSplit:q===`files`,onToggleSplit:ra,details:Mt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Pt(e=>!e),currentFolder:q===`files`&&!Ns(cr)?cr:``,shortcuts:B,view:gr,tabs:t.filter(e=>!e.hidden).map(n=>{let r=by(n),i=xy(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?xy(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Qr(xr,i):void 0,archive:r===`files`&&y(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?$r(xr,i,v(i)||e(`files`)):e(Yu[r]),partner:a?{title:$r(xr,o,v(o)||e(`files`)),place:Qr(xr,o)}:void 0}})}),(0,X.jsxs)(Fy,{children:[(0,X.jsx)(eh,{activeKind:q,asideRef:On,currentPath:q===`files`?or:``,drives:A,historyVersion:xt,onNavigate:ta,onOpenView:Li,homePath:k.find(e=>e.kind===`home`)?.path??``,places:k,recent:lt,recentLimit:mt,version:Tt}),(0,X.jsxs)(Ly,{ref:Br,children:[(0,X.jsxs)(Jy,{children:[(0,X.jsxs)(Yy,{children:[q!==`files`&&No,(0,X.jsx)(Ry,{children:(0,X.jsxs)(W.Suspense,{fallback:null,children:[q!==`files`&&Je.open&&(0,X.jsx)(jm,{current:$e,focusToken:L,matchCase:Je.matchCase,mode:Je.mode,onClose:Zr,onMatchCase:()=>Xe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Xe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ei(1),onPrevious:()=>ei(-1),onQuery:e=>Xe(t=>({...t,query:e})),onRegex:()=>Xe(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Je.query,regex:Je.regex,total:nt,onSelectMatches:q===`gallery`||q===`recycle`?()=>Ke(e=>e+1):void 0}),q===`files`?dr&&J?(0,X.jsxs)(Wy,{ref:ma,children:[(0,X.jsxs)(Gy,{style:{flex:te},children:[(0,X.jsxs)(Uy,{$active:Gt===`primary`,onPointerDown:()=>Kt(`primary`),children:[(0,X.jsx)(By,{"data-shortcut":Vr(B.goBack),disabled:!bo,onClick:e=>{let t=K.index-1;t<0||(Rr(e)?Mi(K.history[t]):ji(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,X.jsx)(pn,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goForward),disabled:!xo,onClick:e=>{let t=K.index+1;t>=K.history.length||(Rr(e)?Mi(K.history[t]):ji(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,X.jsx)(Qt,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goUp),disabled:!lr,onClick:e=>{lr&&(Rr(e)?Mi(lr):Q(K.id,lr))},title:e(`up_one_level`),type:`button`,children:(0,X.jsx)(zt,{})}),(0,X.jsx)(Rm,{focusToken:Gt===`primary`?Dt:void 0,onContextMenu:(e,t,n)=>rn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Mi(e):void Q(K.id,e),path:cr}),(0,X.jsx)(By,{onClick:e=>_a(e,cr,()=>void Q(K.id,cr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(ln,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.find),onClick:Jr,title:e(`search`),type:`button`,children:(0,X.jsx)(nn,{})}),dn.primary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)($v,{}),(0,X.jsx)(By,{onClick:e=>xa(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,X.jsx)(Ct,{})})]})]}),So(K,!0),Gt===`primary`&&Co]}),(0,X.jsx)(Ky,{onDoubleClick:()=>D(.5),onPointerDown:ha,title:e(`drag_to_resize_double_click_to_reset`)}),(0,X.jsxs)(Gy,{$enter:!0,style:{flex:1-te},children:[(0,X.jsxs)(Uy,{$active:Gt===`secondary`,onPointerDown:()=>Kt(`secondary`),children:[(0,X.jsx)(By,{"data-shortcut":Vr(B.goBack),disabled:J.index<=0,onClick:e=>{let t=J.index-1;t<0||(Rr(e)?Mi(J.history[t]):ji(J.id,J.history[t],t))},onContextMenu:e=>{J.index<=0||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:J,direction:`back`}))},title:e(`back`),type:`button`,children:(0,X.jsx)(pn,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goForward),disabled:J.index>=J.history.length-1,onClick:e=>{let t=J.index+1;t>=J.history.length||(Rr(e)?Mi(J.history[t]):ji(J.id,J.history[t],t))},onContextMenu:e=>{J.index>=J.history.length-1||(e.preventDefault(),en({x:e.clientX,y:e.clientY,tab:J,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,X.jsx)(Qt,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.goUp),disabled:!pr,onClick:e=>{pr&&(Rr(e)?Mi(pr):Q(J.id,pr))},title:e(`up_one_level`),type:`button`,children:(0,X.jsx)(zt,{})}),(0,X.jsx)(Rm,{focusToken:Gt===`secondary`?Dt:void 0,onContextMenu:(e,t,n)=>rn({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Mi(e):void Q(J.id,e),path:fr}),(0,X.jsx)(By,{onClick:e=>_a(e,fr,()=>void Q(J.id,fr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,X.jsx)(ln,{})}),(0,X.jsx)(By,{"data-shortcut":Vr(B.find),onClick:Jr,title:e(`search`),type:`button`,children:(0,X.jsx)(nn,{})}),dn.secondary>0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)($v,{}),(0,X.jsx)(By,{onClick:e=>xa(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,X.jsx)(Ct,{})})]})]}),So(J,!1),Gt===`secondary`&&Co]})]}):(0,X.jsxs)(X.Fragment,{children:[No,(0,X.jsxs)(qy,{children:[So(K,!0),Co]})]}):q===`home`?(0,X.jsx)(oy,{platform:M?.platform,drives:A,find:Po,historyVersion:xt,onSearchMatches:rt,homePath:k.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:lo,onHistoryChanged:()=>St(e=>e+1),onAddToTray:e=>void ka(e),onAddFavorite:e=>void ja(e),onRemoveFavorite:e=>void Ma(e),favoritePaths:yt,onExtractArchive:(e,t)=>void Ao(e,t),onOpenAsArchive:e=>void ko(e),onAddToStartMenu:(e,t,n)=>void Oo(e,t,n),settingsVersion:Tt,theme:vt,onOpen:ta,onLayoutChanged:so,onPlacesChanged:ie,onRecentCleared:co,places:k,recent:lt,recentLimit:mt,visibilityVersion:At}):q===`settings`?(0,X.jsx)(sy,{appInfo:M,find:Po,focusSection:me,onSearchMatches:rt,onSettingsChanged:so}):q===`gallery`?(0,X.jsx)(cy,{platform:M?.platform,toolbarSlot:kn,onStatusChange:Mn,confirmDelete:z?.confirmDelete??R().confirmDelete,find:Po,onSearchMatches:rt,openOnSingleClick:z?.openOnSingleClick??R().openOnSingleClick,onAddToTray:e=>void ka(e),onAddFavorite:e=>void ja(e),onRemoveFavorite:e=>void Ma(e),favoritePaths:yt,onExtractArchive:(e,t)=>void Ao(e,t),onOpenAsArchive:e=>void ko(e),onAddToStartMenu:(e,t,n)=>void Oo(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??R().showCheckboxes,selectMatchesToken:Ge,onPreviewChange:oa,view:gr}):(0,X.jsx)(ly,{find:Po,toolbarSlot:kn,onStatusChange:Mn,onOpenLocation:ta,onShowDetails:()=>Pt(!0),platform:M?.platform,selectMatchesToken:Ge,onPreviewChange:sa})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,X.jsx)(ga,{emptyNote:e(`nothing_selected`),info:ua,onWidth:ia,open:Mt,selectionNote:da,videoAudio:z?.previewVideoAudio??R().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??R().previewVideoAutoplay,width:It})]}),(0,X.jsxs)(eb,{children:[(0,X.jsx)(`span`,{children:fa}),M?(0,X.jsxs)(Xy,{children:[(0,X.jsx)(Iu,{}),pa&&(0,X.jsx)(Jl,{git:pa}),(0,X.jsxs)(`span`,{children:[`v`,M.version,` · `,M.platform]}),M.debug&&(0,X.jsx)($y,{children:`debug`}),ue?.available&&(0,X.jsxs)(Zy,{onClick:e=>{_e(`updates`),Li(`settings`,Rr(e))},title:e(`version_version_is_available`,{version:ue.latest}),type:`button`,children:[(0,X.jsx)(Qy,{}),e(`update_available`)]})]}):(0,X.jsxs)(Xy,{children:[pa&&(0,X.jsx)(Jl,{git:pa}),(0,X.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,X.jsx)(rs,{clipboardItems:Ln,clipboardMove:zn,currentDirectory:q===`files`?or:``,items:Gn,onAdd:e=>void ka(e),onClear:Na,onClose:()=>Un(!1),onCopyToClipboard:e=>void La(e),onPosition:Ua,onRemove:Aa,onTransfer:Ka,position:Xn,visible:Hn}),Jt&&(0,X.jsx)(vi,{creationOnly:!0,directory:Jt.directory,menu:{x:Jt.x,y:Jt.y,paths:[],background:!0},onClose:()=>Yt(null),onCreateFile:e=>void Sa(e),onCreateFolder:e=>void Sa(null,e),shortcuts:B}),tn&&(0,X.jsx)(vi,{allowCompression:!0,directory:Dy(tn.path)??tn.path,menu:{x:tn.x,y:tn.y,paths:[tn.path]},onAddToTray:e=>void ka(e),onAddFavorite:e=>void ja(e),onRemoveFavorite:e=>void Ma(e),favoritePaths:yt,onExtractArchive:(e,t)=>void Ao(e,t),onOpenAsArchive:e=>void ko(e),onAddToStartMenu:(e,t,n)=>void Oo(e,t,n),onArchiveCreated:e=>{e&&Ni(Dy(tn.path)??tn.path)},onClose:()=>rn(null),onCompressTo:(e,t)=>cn({paths:e,name:t}),onCopy:(e,t)=>void Qn(e,t),onDelete:e=>void ar(e,!1).then(()=>Ni(Dy(tn.path)??tn.path)),onOpen:(e,t)=>t?Mi(e):void Q(K.id,e),onOpenFile:e=>void Ne(e),onPaste:e=>void ir(e).then(t=>{t.ok&&Ni(e)}),onRefresh:()=>Ni(tn.path),shortcuts:B,target:{path:tn.path,isDirectory:!0}}),an&&(0,X.jsx)(Fi,{initialDirectory:Dy(tn?.path??cr)??cr,initialName:an.name,onCancel:()=>cn(null),onCompress:async e=>{let t=await Cr(an.paths,e);return!t.ok&&t.error&&Pe(t.error),t.ok}}),U&&(0,X.jsx)(Ie,{items:[{label:Fo(U.tab.history[U.tab.index]??``),icon:(0,X.jsx)(nd,{location:U.tab.history[U.tab.index]??``}),tooltip:U.tab.history[U.tab.index]??``,disabled:!0,onSelect:()=>void 0},...U.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>U.direction===`back`?e<U.tab.index:e>U.tab.index).sort((e,t)=>U.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Fo(e),icon:(0,X.jsx)(nd,{location:e}),tooltip:e,onSelect:()=>{let n=U.tab;en(null),ji(n.id,e,t)}}))],onClose:()=>en(null),x:U.x,y:U.y}),f&&`tab`in f&&(0,X.jsx)(Ie,{items:$i(f.tab),onClose:()=>m(null),x:f.x,y:f.y}),f&&`group`in f&&(0,X.jsx)(Ie,{items:ea(f.group),onClose:()=>m(null),x:f.x,y:f.y}),h&&(0,X.jsx)(tf,{confirmLabel:e(`ok`),initial:h.kind===`rename-group`?h.value:e(`group`),onCancel:()=>C(null),onConfirm:Zi,title:h.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),Xt&&(0,X.jsx)(Ie,{items:[{label:e(`extract_here`),onSelect:()=>void jo(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void jo(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void jo(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void jo(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void jo(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void jo(`auto-delete`)}],onClose:()=>Zt(null),x:Xt.x,y:Xt.y}),qn&&(0,X.jsx)(Ld,{action:qn.prompt.action,delaySeconds:qn.prompt.delaySeconds,hits:qn.prompt.hits,onCancel:()=>{qn.resolve(!1),Jn(null)},onConfirm:()=>{qn.resolve(!0),Jn(null)},permanent:qn.prompt.permanent},qn.id),(0,X.jsx)(uf,{}),(0,X.jsx)(xm,{}),(0,X.jsx)(bm,{}),be&&(0,X.jsx)(xf,{request:be}),xe&&(0,X.jsx)(Kp,{conflicts:xe.conflicts,move:xe.move,defaultAction:z?.conflictDefaultAction??R().conflictDefaultAction,remember:z?.conflictRememberChoice??R().conflictRememberChoice,onResolve:e=>{xe.resolve(e),Ce(null)}}),w&&(0,X.jsx)(Iv,{code:w.code,deviceName:w.deviceName,onAccept:()=>{As(w.requestId,!0),ee(null)},onReject:()=>{As(w.requestId,!1),ee(null)}}),(0,X.jsx)(Dv,{}),(0,X.jsx)(ne,{})]})})}var Py=k.div`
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
`,Fy=k.div`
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
`,Iy=k.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ly=k.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,Ry=k.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Be}
`,zy=k.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,By=Qv,Vy=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Hy=k.span`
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
`,Uy=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,Wy=k.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Gy=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?nt:``}
`,Ky=k.div`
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
        ${We}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,qy=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Jy=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Yy=k.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Xy=k.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Zy=k.button`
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
`,Qy=k.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,$y=k.span`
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
`,eb=k.footer`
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
`;async function tb(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var nb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,nb),window.addEventListener(`pagehide`,lt);var rb=document.getElementById(`root`),ib=new URLSearchParams(window.location.search).get(`picker`),ab=ib===`folder`||ib===`file`||ib===`save`?(0,W.lazy)(()=>ay(()=>import(`./PickerWindow-DlqB5Fel.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,5,8,0,6]))):null,ob=ab===null?Promise.resolve(null):tb().catch(()=>null);if(rb){let e=e=>{mt(),(0,kn.createRoot)(rb).render((0,X.jsx)(W.StrictMode,{children:(0,X.jsx)(D,{children:ab===null?(0,X.jsx)(Ny,{}):(0,X.jsx)(W.Suspense,{fallback:null,children:(0,X.jsx)(ab,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:ib===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:ib===`save`})})})}))};Promise.all([tt().catch(()=>null),ob]).then(([t,n])=>{t!==null&&(kr(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Z as $,Ds as A,Fs as B,nd as C,Hs as D,Ys as E,Gs as F,Ja as G,Io as H,Vs as I,Ga as J,Ba as K,Ws as L,Us as M,ks as N,zs as O,Os as P,oi as Q,qs as R,dd as S,ic as T,go as U,Jo as V,oo as W,vi as X,Si as Y,si as Z,md as _,Rn as _t,Fv as a,Pr as at,vd as b,zn as bt,eh as c,Nr as ct,bm as d,rr as dt,Qr as et,Kp as f,ur as ft,jd as g,Fn as gt,Ld as h,jn as ht,Mv as i,Br as it,Bs as j,Ks as k,Rm as l,Rr as lt,uf as m,Pn as mt,Qv as n,zr as nt,z_ as o,jr as ot,_f as p,sr as pt,qa as q,$v as r,Ar as rt,L_ as s,Mr as st,ay as t,Zr as tt,jm as u,Qn as ut,pd as v,Nn as vt,id as w,yd as x,Mn as xt,hd as y,In as yt,js as z};