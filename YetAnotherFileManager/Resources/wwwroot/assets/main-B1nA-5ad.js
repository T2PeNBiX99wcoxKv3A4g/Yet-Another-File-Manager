const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-ByRa1kZk.js","assets/dist-Ct-XC0S-.js","assets/selectionMenu-CYfdatC1.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/Icons-DVNseQq_.js","assets/textSearch-DC4W4xzS.js","assets/SettingsView-BFbNaWky.js","assets/GalleryView-Duq9KIJa.js","assets/RecycleView-Bfy3idCY.js","assets/PickerWindow-BD6ccoHK.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,S as T,T as E,_ as te,b as D,g as ne,i as O,k,m as re,p as ie,r as ae,u as A,v as oe,y as j}from"./dist-Ct-XC0S-.js";import{A as se,At as ce,C as le,D as ue,Dt as de,E as fe,Et as pe,Ft as me,G as M,H as N,It as he,J as ge,L as P,Lt as _e,Mt as ve,Nt as ye,O as be,Ot as xe,P as F,Pt as Se,Q as Ce,R as we,Rt as Te,S as Ee,St as De,T as Oe,Tt as ke,U as I,V as Ae,W as je,Y as Me,Z as Ne,_ as Pe,_t as Fe,a as Ie,at as Le,b as Re,bt as ze,c as Be,ct as Ve,d as He,et as Ue,f as We,g as Ge,h as Ke,ht as qe,i as Je,it as Ye,jt as Xe,k as Ze,kt as L,l as Qe,lt as $e,m as et,mt as tt,o as nt,p as rt,q as it,s as at,t as R,tt as ot,u as st,ut as z,v as ct,vt as lt,w as ut,wt as dt,x as ft,y as pt,z as mt}from"./selectionMenu-CYfdatC1.js";import{$ as ht,A as B,B as gt,C as _t,E as vt,F as yt,G as bt,I as xt,J as St,K as Ct,L as wt,M as V,N as Tt,O as Et,P as Dt,R as Ot,S as kt,St as At,T as jt,U as Mt,V as Nt,X as Pt,Y as Ft,Z as It,_ as Lt,_t as H,a as Rt,at as zt,b as Bt,c as Vt,ct as Ht,d as Ut,dt as Wt,et as Gt,f as Kt,ft as qt,g as Jt,h as Yt,ht as Xt,i as Zt,it as Qt,j as $t,k as en,l as tn,lt as nn,m as rn,mt as an,n as on,nt as sn,o as cn,ot as ln,p as un,pt as dn,q as fn,r as pn,rt as mn,s as hn,st as gn,t as _n,tt as vn,u as yn,ut as bn,v as U,vt as xn,w as Sn,x as Cn,xt as wn,y as Tn,yt as En,z as Dn}from"./Icons-DVNseQq_.js";var W=ee(C(),1),On=r(),kn={managed:0,private:0,workingSet:0,available:0};async function An(){return E.available?await E.request(`app.memory`):kn}async function jn(){return E.available?await E.request(`app.memory.trim`):kn}async function Mn(){E.available&&await E.request(`app.openCrashDumps`)}var Nn={registered:!1,pathMatches:!1,registeredPath:null};async function Pn(){return E.available?await E.request(`app.scheme`):Nn}async function Fn(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):Nn}var In={supported:!1,mode:`none`,active:!1,error:null};async function Ln(){return E.available?await E.request(`app.startup`):In}async function G(e){return E.available?await E.request(`app.startup.set`,{mode:e}):In}var K=null,Rn=new Set;function zn(e){K=e,Rn.forEach(e=>e(K))}function Bn(){K=null,Rn.forEach(e=>e(null))}function Vn(){let[e,t]=(0,W.useState)(K);return(0,W.useEffect)(()=>(Rn.add(t),()=>{Rn.delete(t)}),[]),e}async function q(e){return E.available?(await E.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function Hn(e){return E.available?await E.request(`fs.operation.properties.hash`,{path:e}):null}async function Un(e){return E.available?await E.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function Wn(e){return E.available?await E.request(`fs.operation.properties.details`,{path:e}):null}async function Gn(e){return E.available?(await E.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Kn=null;function qn(e){Kn=e}function Jn(e,t){return e.length===0||!Kn?Promise.resolve([]):new Promise(n=>Kn?.({conflicts:e,move:t,resolve:n}))}async function Yn(e,t=!1){return!E.available||e.length===0?!1:(await E.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function Xn(){return E.available?(await E.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function J(){return E.available?await E.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function Zn(e,t,n,r){if(!E.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await $n(e,t,n);if(i.length>0){let e=await Jn(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await er({action:n?`move`:`write`},i=>E.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function Qn(e,t,n){return E.available?await E.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function $n(e,t,n){return!E.available||e.length===0?[]:(await E.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function er(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await _e({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function tr(e){return!E.available||e.length===0?[]:(await E.request(`fs.paths.info`,{paths:e})).entries}async function nr(e,t=!1,n){if(!E.available)return{ok:!1,created:[]};if(!n){let t=await J(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await $n(r,e,t.move);if(i.length>0){let e=await Jn(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await er({action:t?`move`:`write`},t=>E.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function rr(e,t=!1,n=!1){if(!E.available||e.length===0)return{ok:!1,error:null};let r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await _e({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function ir(e,t){return E.available?await er({action:`rename`},n=>E.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function ar(e,t=!1){return E.available?await E.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function or(e){if(!E.available)return null;let t=await E.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function sr(e,t){return E.available?await E.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function cr(e,t,n){return E.available?await E.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function lr(e,t){return E.available?await E.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function ur(e){if(!E.available||e.length===0)return;let t=await E.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&zn({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function dr(e){E.available&&e.length!==0&&await E.request(`fs.operation.systemProperties`,{paths:e})}async function fr(e){return!E.available||e.length===0?{ok:!1,error:null}:await E.request(`fs.share`,{paths:e})}async function pr(e){E.available&&await E.request(`fs.operation.openWith`,{path:e})}async function mr(e){E.available&&await E.request(`fs.operation.terminal`,{path:e})}async function hr(e){return E.available?await E.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function gr(e,t){return E.available?(await E.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function _r(){return E.available?await E.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function vr(){return E.available?await E.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function yr(e){E.available&&await E.request(`fs.operation.showInExplorer`,{path:e})}async function br(e){return!E.available||e.length===0?{verbs:[],safe:!0}:await E.request(`shell.verbs`,{paths:e})}async function xr(e,t,n,r){E.available&&e.length!==0&&await E.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function Sr(e,t){return!E.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await E.request(`fs.operation.compress`,{...t,paths:e})}async function Cr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function wr(){E.available&&await E.request(`app.tasks.clear`)}async function Tr(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Er(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var Dr={};function Or(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Ar(r);Dr=t,X=Pr(Dr,`openInNewTab`)}function kr(){return{...Dr}}function Ar(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function jr(e){return e.join(`|`)}function Mr(e){let t={};for(let[n,r]of Object.entries(e))t[n]=jr(r);return t}function Nr(e){let t={...Dr};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Ar(r));return t}function Y(e,t,n){return e[t]?.includes(n)??!1}function Pr(e,t){return e[t]?.[0]??``}var X=``;function Fr(e){X=e.trim()}function Ir(e){let t=X.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Lr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Rr(e){return e.split(`+`).filter(Boolean).map(e=>Br[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function zr(e){return(e??[]).filter(Boolean).map(Rr).join(` / `)}var Br={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Vr(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Hr=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Ur={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Wr(e){let t=Kr(e);for(let{kind:e}of Hr)if(Ur[e].has(t))return e;return null}function Gr(e){return Wr(e)!==null}function Kr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var qr=(0,W.createContext)({places:{},useIcons:!1}),Jr=qr.Provider;function Yr(){return(0,W.useContext)(qr)}function Xr(e,t){return e.places[i(t)]}function Zr(e,t,n){return Xr(e,t)?.name||n}var Z=w(),Qr={file:$t,folder:V,text:xn,code:Jt,image:Mt,video:wn,audio:cn,archive:on,pdf:vn,executable:Et,font:Tt,database:Cn,config:Lt,spreadsheet:dn,presentation:gn,document:_t},$r={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function ei(e){let t=e.lastIndexOf(`.`);return t>0?$r[e.slice(t).toLowerCase()]??`file`:`file`}function ti({name:e,size:t}){let n=Qr[e??`file`]??$t;return(0,Z.jsx)(n,{size:t})}var Q={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ni(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(Q[ei(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}async function ri(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ii(e){return ri(`folder`,[],e??``)}function ai(e){return ri(`file`,e??[],``)}async function oi(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function si(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var ci=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],li=null,ui=0,di=new Set;function fi(){ui+=1;for(let e of di)e()}function pi(e){return di.add(e),()=>di.delete(e)}function mi(){return ui}function hi(e){li=e,fi()}function gi(){return(0,W.useSyncExternalStore)(pi,mi,mi),li}function _i({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:E,onOpenAsArchive:te,onAddToStartMenu:D,allowCompression:ne=!1,platform:O,onCompressTo:k,onArchiveCreated:re,gitEntries:ie,onGitChanged:ae}){let A=T(),oe=gi(),j=y(t),se=O===`windows`,[ce,le]=(0,W.useState)({verbs:[],safe:!0,loading:!1}),[ue,de]=(0,W.useState)({recommended:[],other:[],loading:!1}),[fe,pe]=(0,W.useState)(null),me=(0,W.useRef)(0),M=(0,W.useRef)(0),N=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:N&&n?.isDirectory?n.path:null;if((0,W.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++me.current;le({verbs:[],safe:!0,loading:se&&he.length>0&&!j}),se&&he.length>0&&!j&&br(he).then(e=>{me.current===t&&le({...e,loading:!1})},()=>{me.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++M.current;!j&&N&&n&&se?(de({recommended:[],other:[],loading:!0}),hr(n.path).then(e=>{M.current===r&&de({...e,loading:!1})},()=>{M.current===r&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,N,n?.path,n?.isDirectory,he.length,j]),(0,W.useEffect)(()=>{if(!e||j||!ge){pe(null);return}let t=!0;return or(ge).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ge,j]),!e)return null;let P=[],_e=[],ve=new Set((ee??[]).map(i)),ye=e.background?t?[t]:[]:e.paths,be=ye.length>0&&ye.every(e=>ve.has(i(e))),xe=()=>n?F(n.path,n.isDirectory):`Archive`,F=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Se=async(e,n=xe())=>{let r=await Sr(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?re?.(r.path,!0):Pe(r.error??A(`could_not_create_the_archive`))},Ce=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},we=new Map(Object.entries(ie??{}).map(([e,t])=>[e.toLowerCase(),t])),Te=e=>we.get(v(e).toLowerCase())??null,Ee=async(e,t)=>{let n=await oi(e,t);n.ok?ae?.():Pe(n.error??A(`git_index_change_failed`))},De=async()=>{if(!ge||fe===null)return;let e=await sr(ge,!fe);e.ok?(pe(e.enabled),b?.()):Pe(e.error??A(`could_not_change_the_case_sensitivity`))},Oe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await cr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await cr(e,t,`${a}\\${yi(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Pe(o.error??A(`could_not_create_the_link`))},ke=async e=>{if(!n)return;let r=await ii(t);r&&await Oe(e,n.path,r,v(n.path),e.endsWith(`-copy`))},I=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await Oe(n,r.path,t,v(r.path),a&&!s)}},Ae=async()=>{let t=(await tr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&hi({paths:t})},je=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,Z.jsx)(Tn,{size:14}),onSelect:()=>hi(null)},...t?[{label:A(`hard_link`),icon:(0,Z.jsx)($t,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,Z.jsx)($t,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...se?[{label:A(`directory_junction`),icon:(0,Z.jsx)(V,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,Z.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,Z.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(h&&_e.push({label:A(`new_folder`),icon:(0,Z.jsx)(ln,{size:16}),shortcut:zr(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:A(`folder`),icon:(0,Z.jsx)(V,{size:14}),onSelect:()=>h(!1)}),!j&&se&&e.push({label:A(`case_sensitive_folder`),icon:(0,Z.jsx)(yn,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...ci.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,Z.jsx)($t,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),P.push({label:A(`new`),icon:(0,Z.jsx)(ln,{size:14}),children:e,onSelect:()=>void 0})}if(j||P.push({label:A(`create_link`),icon:(0,Z.jsx)(Wt,{size:14}),disabled:!oe,children:je(),onSelect:()=>void 0}),_)return(0,Z.jsx)(Ie,{items:P,onClose:o,quick:_e,x:e.x,y:e.y});!j&&s&&P.push({label:A(`open_in_new_tab`),icon:(0,Z.jsx)(ln,{size:14}),onSelect:()=>s(t,!0)}),P.push({label:A(`copy_as_path`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void Ce([t])}),x&&P.push({label:A(`add_to_file_tray`),icon:(0,Z.jsx)(It,{size:14}),onSelect:()=>x([t])}),!j&&(be?w:C)&&P.push({label:A(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,Z.jsx)(gt,{size:14}):(0,Z.jsx)(Dn,{size:14}),onSelect:()=>be?w?.([t]):C?.([t])}),!j&&fe!==null&&P.push({label:A(`case_sensitive_names`),icon:(0,Z.jsx)(yn,{size:14}),checked:fe,onSelect:()=>void De()}),!j&&ne&&(P.push({label:A(`open_in_terminal`),icon:(0,Z.jsx)(H,{size:14}),onSelect:()=>void mr(t)}),P.push({label:A(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Z.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void yr(t)})),m&&_e.push({label:A(`paste`),icon:(0,Z.jsx)(Gt,{size:16}),disabled:!a,shortcut:zr(r.paste),onSelect:()=>m(t)}),j||_e.push({label:A(`properties`),icon:(0,Z.jsx)(yt,{size:16}),shortcut:zr(r.properties),onSelect:()=>void ur([t])})}else{if(l&&P.push({label:A(`choose`),icon:(0,Z.jsx)(Ut,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({label:A(`open`),icon:(0,Z.jsx)(Zt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({label:A(`open_in_new_tab`),icon:(0,Z.jsx)(ln,{size:14}),onSelect:()=>s(n.path,!0)}),m&&P.push({label:A(`paste_into_folder`),icon:(0,Z.jsx)(Gt,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),j||P.push({label:A(`open_in_terminal`),icon:(0,Z.jsx)(H,{size:14}),onSelect:()=>void mr(n.path)})),!j&&N&&n&&!n.isDirectory&&te&&P.push({label:A(`open_as_archive`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>te(n.path)}),!j&&ae&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=Te(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:A(`git_stage`),icon:(0,Z.jsx)(xt,{size:14}),onSelect:()=>void Ee(n,!1)}),t.length>0&&r.push({label:A(`git_unstage`),icon:(0,Z.jsx)(xt,{size:14}),onSelect:()=>void Ee(t,!0)}),r.length>0&&P.push({label:A(`git`),icon:(0,Z.jsx)(xt,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!j&&N&&n&&!n.isDirectory&&S(n.path)&&E&&P.push({label:A(`extract_archive`),icon:(0,Z.jsx)(on,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>E(n.path,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>E(n.path,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,Z.jsx)(on,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:A(`extract_to`),icon:(0,Z.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),O===`windows`&&!j&&N&&n&&D&&P.push({label:A(`add_to_start_menu`),icon:(0,Z.jsx)(an,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,Z.jsx)(an,{size:14}),onSelect:()=>D(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,Z.jsx)(Qt,{size:14}),onSelect:()=>D(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,Z.jsx)(wt,{size:14}),separatorBefore:!0,onSelect:()=>D(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,Z.jsx)(Qt,{size:14}),onSelect:()=>D(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&se&&N&&n){let e=[];if(ue.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,Z.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Z.jsx)(Et,{size:14}),onSelect:()=>void gr(n.path,t.path).then(e=>{e||pr(n.path)})});for(let t of ue.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,Z.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Z.jsx)(Et,{size:14}),onSelect:()=>void gr(n.path,t.path).then(e=>{e||pr(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,Z.jsx)(Et,{size:14}),separatorBefore:!0,onSelect:()=>void pr(n.path)}),P.push({label:A(`open_with_2`),icon:(0,Z.jsx)(Et,{size:14}),children:e,onSelect:()=>void pr(n.path)})}if(!j&&O===`windows`&&e.paths.length>0&&P.push({label:A(`share`),icon:(0,Z.jsx)(Wt,{size:14}),separatorBefore:!0,onSelect:()=>void fr(e.paths).then(e=>{e.ok||Pe(e.error??A(`could_not_open_the_share_sheet`))})}),j||P.push({label:A(`compress`),icon:(0,Z.jsx)(on,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>void Se(e.paths)},{label:A(`compress_to`),icon:(0,Z.jsx)(on,{size:14}),onSelect:()=>k?.(e.paths,xe())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,Z.jsx)(Wt,{size:14}),onSelect:()=>void Ae()},...oe?[{label:A(`cancel_selected_link`),icon:(0,Z.jsx)(Tn,{size:14}),onSelect:()=>hi(null)}]:[],...N&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,Z.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`symbolic-folder`)},...se?[{label:A(`directory_junction`),icon:(0,Z.jsx)(V,{size:14}),onSelect:()=>void ke(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,Z.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void ke(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void ke(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,Z.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void ke(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,Z.jsx)($t,{size:14}),separatorBefore:!0,onSelect:()=>void ke(`symbolic-file`)},{label:A(`hard_link`),icon:(0,Z.jsx)($t,{size:14}),onSelect:()=>void ke(`hard`)}]:[]];P.push({label:A(`create_link`),icon:(0,Z.jsx)(Wt,{size:14}),children:e,onSelect:()=>void 0})}!j&&n?.isDirectory&&fe!==null&&P.push({label:A(`case_sensitive_names`),icon:(0,Z.jsx)(yn,{size:14}),checked:fe,onSelect:()=>void De()}),P.push({label:A(`copy_as_path`),icon:(0,Z.jsx)(U,{size:14}),onSelect:()=>void Ce(e.paths)}),x&&P.push({label:A(`add_to_file_tray`),icon:(0,Z.jsx)(It,{size:14}),onSelect:()=>x(e.paths)}),!j&&(be?w:C)&&P.push({label:A(be?`remove_from_favorites`:`add_to_favorites`),icon:be?(0,Z.jsx)(gt,{size:14}):(0,Z.jsx)(Dn,{size:14}),onSelect:()=>be?w?.(ye):C?.(ye)}),j||P.push({label:A(se?`show_in_explorer`:`show_in_file_manager`),icon:(0,Z.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void yr(ye[0])}),p&&_e.push({label:A(`cut`),icon:(0,Z.jsx)(Bt,{size:16}),shortcut:zr(r.cut),onSelect:()=>p(e.paths,!0)},{label:A(`copy`),icon:(0,Z.jsx)(U,{size:16}),shortcut:zr(r.copy),onSelect:()=>p(e.paths,!1)}),N&&n&&d&&_e.push({label:A(`rename`),icon:(0,Z.jsx)(sn,{size:16}),shortcut:zr(r.rename),onSelect:()=>d(n.path)}),f&&_e.push({label:A(`delete`),icon:(0,Z.jsx)(En,{size:16}),danger:!0,shortcut:zr(r.delete),onSelect:()=>f(e.paths)}),j||_e.push({label:A(`properties`),icon:(0,Z.jsx)(yt,{size:16}),shortcut:zr(r.properties),onSelect:()=>void ur(e.paths)})}if(ce.loading)P.push({label:A(`more_actions`),icon:(0,Z.jsx)(Et,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Z.jsx)(vi,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void xr(he,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Z.jsx)(vi,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];P.push({label:A(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,Z.jsx)(Et,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Z.jsx)(Ie,{items:P,onClose:o,quick:_e,x:e.x,y:e.y})}function vi({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Z.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Z.jsx)(Zt,{size:14});case`document`:return(0,Z.jsx)(_t,{size:14});case`cut`:return(0,Z.jsx)(Bt,{size:14});case`copy`:return(0,Z.jsx)(U,{size:14});case`paste`:return(0,Z.jsx)(Gt,{size:14});case`trash`:return(0,Z.jsx)(En,{size:14});case`pencil`:return(0,Z.jsx)(sn,{size:14});case`gear`:return(0,Z.jsx)(yt,{size:14});case`star`:return(0,Z.jsx)(an,{size:14});case`pin`:return(0,Z.jsx)(Qt,{size:14});case`executable`:return(0,Z.jsx)(Et,{size:14});case`share`:return(0,Z.jsx)(Wt,{size:14});case`arrow`:return(0,Z.jsx)(Zt,{size:14});default:return(0,Z.jsx)(_n,{size:14})}}function yi(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var bi=f();function xi({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=T(),[l,u]=(0,W.useState)(null),d=(0,W.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,W.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Si,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Z.jsx)(Ci,{children:f?.label??``}):(0,Z.jsx)(wi,{children:a}),a===void 0&&(0,Z.jsx)(Ti,{children:(0,Z.jsx)(Kt,{size:11})})]}),l&&(0,bi.createPortal)((0,Z.jsx)(Ei,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Z.jsxs)(Di,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Z.jsx)(Oi,{children:t.label}),t.value===e&&(0,Z.jsx)(Ut,{size:11})]},t.value))}),document.body)]})}var Si=k.button`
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
`,Ci=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wi=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,Ti=k.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ei=k.div`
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
`,Di=k.button`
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
`,Oi=k.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ki=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Ai=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ji=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Mi=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ni=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Pi({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=T(),a=(0,W.useRef)(null),[o,s]=(0,W.useState)(e),[c,l]=(0,W.useState)(t),[u,d]=(0,W.useState)(`zip`),[f,p]=(0,W.useState)(`5`),[m,h]=(0,W.useState)(`default`),[g,_]=(0,W.useState)(`none`),[v,y]=(0,W.useState)(``),[b,x]=(0,W.useState)(`0`),[S,C]=(0,W.useState)(!1);(0,W.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=ki.find(e=>e.value===u)??ki[0],ee=u===`zip`||u===`zipx`,E=g!==`none`,te=ee||u===`7z`,D=u===`zip`||u===`7z`,ne=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:te?g:`none`,password:E?v:void 0,splitSize:D?Number(b):0});C(!1),e&&n()};return(0,bi.createPortal)((0,Z.jsx)(Fi,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Z.jsxs)(Ii,{"aria-modal":`true`,role:`dialog`,children:[(0,Z.jsx)(Li,{children:i(`compress_to`)}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`archive_name`)}),(0,Z.jsx)(Bi,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,Z.jsx)(Vi,{children:w.extension})]}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`format`)}),(0,Z.jsx)(xi,{onChange:e=>d(e),options:ki.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`method`)}),(0,Z.jsx)(xi,{disabled:!ee,onChange:h,options:Ai.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`encryption`)}),(0,Z.jsx)(xi,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:ji.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),E&&(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`password`)}),(0,Z.jsx)(Bi,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`split_volumes`)}),(0,Z.jsx)(xi,{disabled:!D,onChange:x,options:Mi.map(e=>({...e,label:i(e.label)})),value:D?b:`0`,width:236,zIndex:3700})]}),(0,Z.jsxs)(Ri,{children:[(0,Z.jsx)(zi,{children:i(`compression_level`)}),(0,Z.jsx)(xi,{disabled:!w.level,onChange:p,options:Ni.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Z.jsxs)(Ri,{$stack:!0,children:[(0,Z.jsx)(zi,{children:i(`destination`)}),(0,Z.jsxs)(Hi,{children:[(0,Z.jsx)(Ui,{title:o,children:o}),(0,Z.jsx)(Gi,{disabled:S,onClick:()=>void ii(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Z.jsxs)(Wi,{children:[(0,Z.jsx)(Gi,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Z.jsx)(Ki,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void ne(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Fi=k.div`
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
`,Ii=k.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,Li=k.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ri=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,zi=k.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Bi=k.input`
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
`,Vi=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Hi=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Ui=k.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wi=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Gi=k.button`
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
`,Ki=k(Gi)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function qi({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),o=(0,W.useRef)(null);return(0,W.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,bi.createPortal)((0,Z.jsx)(Yi,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Z.jsxs)(Xi,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Z.jsx)(Zi,{children:a(`the_program_is_running`)}),(0,Z.jsx)(Qi,{children:t}),(0,Z.jsx)($i,{children:e.map(e=>(0,Z.jsx)(Ji,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Z.jsxs)(sa,{children:[(0,Z.jsx)(ca,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Z.jsx)(ca,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Ji({program:e,title:t}){let n=xe(e.path,!1,!0);return(0,Z.jsxs)(ea,{title:e.path,children:[(0,Z.jsx)(ta,{children:n?(0,Z.jsx)(na,{alt:``,src:n}):(0,Z.jsx)(ra,{})}),(0,Z.jsxs)(ia,{children:[(0,Z.jsx)(aa,{children:e.name}),(0,Z.jsx)(oa,{children:t})]})]})}var Yi=k.div`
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
`,Xi=k.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,Zi=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Qi=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,$i=k.div`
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
`,ea=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,ta=k.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,na=k.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,ra=k.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ia=k.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,aa=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oa=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,sa=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,ca=k.button`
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
`,la=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ua=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),da=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),fa=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),pa=new Set([...da,...fa]),ma=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ha({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=T(),[l,u]=(0,W.useState)(!1),[d,f]=(0,W.useState)(!1),[p,m]=(0,W.useState)(!1),[h,g]=(0,W.useState)(0),[_,v]=(0,W.useState)(0),[y,b]=(0,W.useState)(null),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(!1),ee=(0,W.useRef)(null),E=(0,W.useRef)(null),te=(0,W.useRef)(null),D=(0,W.useRef)(null),[ne,O]=(0,W.useState)(()=>{let e=ft(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),k=r?e?.path??null:null,re=de(k),ie=e?ga(e.name):``,ae=!!e&&!e.isDirectory&&la.has(ie),A=!!e&&!e.isDirectory&&ua.has(ie),oe=!!e&&!e.isDirectory&&pa.has(ie),j=!!e&&!e.isDirectory&&ma.has(ie),se=!!e&&!e.isDirectory&&ie===`pdf`,ue=ve(ae?re:null,512,e?.modified??0),fe=oe&&da.has(ie),pe=ve(oe&&!fe?re:null,1024,e?.modified??0),me=ce(fe?re:null,e?.modified??0,ie),M=ce(ae||A?re:null,e?.modified??0,ie),N=Xe(se?re:null,e?.modified??0),he=xe(!ae&&!A&&!oe&&!j&&!se?re:null,e?.isDirectory??!1);if((0,W.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[k]),(0,W.useEffect)(()=>{if(!re||!j){b(null),S(!1);return}let e=!0;return S(!0),b(null),Ce(re).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[re,j]),!e&&!s)return null;let ge=e=>{te.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},P=e=>{let t=te.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},_e=e=>{te.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ye=e=>{D.current={y:e.clientY,height:ne},e.currentTarget.setPointerCapture(e.pointerId)},be=e=>{let t=D.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);O(n),le(`yafm.preview.media.height`,n)},F=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Z.jsxs)(va,{$open:r,children:[r&&(0,Z.jsx)(ya,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Z.jsx)(ba,{ref:E,style:{width:r?t:0},children:(0,Z.jsxs)(xa,{children:[(0,Z.jsx)(V,{size:56}),(0,Z.jsx)(`span`,{children:s})]})})]});let Se=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Z.jsxs)(va,{$open:r,children:[r&&(0,Z.jsx)(ya,{onPointerDown:ge,onPointerMove:P,onPointerUp:_e,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Z.jsxs)(ba,{ref:E,style:{width:r?t:0},children:[(0,Z.jsx)(Sa,{style:{height:ne},children:ae&&M&&!l?(0,Z.jsxs)(wa,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Z.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:Se,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ue??void 0,preload:`metadata`,ref:ee,src:M}),(0,Z.jsx)(Ta,{$visible:!d,onClick:Se,title:c(`play`),type:`button`,children:(0,Z.jsx)(zt,{size:28})}),(0,Z.jsxs)(Ea,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Z.jsxs)(Da,{children:[(0,Z.jsx)(`span`,{children:_a(_)}),(0,Z.jsx)(`span`,{children:_a(h)})]}),(0,Z.jsx)(Oa,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):A&&M?(0,Z.jsx)(`audio`,{controls:!0,src:M}):oe&&(me??pe)?(0,Z.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:me??pe}):se&&N&&!C?(0,Z.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:N}):se?(0,Z.jsx)($t,{size:64}):j?(0,Z.jsx)(ka,{children:x||!y?(0,Z.jsx)(ja,{children:c(`loading`)}):y.error?(0,Z.jsx)(ja,{children:y.error}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Aa,{children:y.text}),y.truncated&&(0,Z.jsx)(ja,{children:c(`showing_the_first_256_kb`)})]})}):ae&&ue?(0,Z.jsx)(`img`,{alt:``,src:ue}):he?(0,Z.jsx)(`img`,{alt:``,src:he}):e.isDirectory?(0,Z.jsx)(V,{size:64}):(0,Z.jsx)($t,{size:64})}),(0,Z.jsx)(Ca,{onDoubleClick:()=>{O(210),le(`yafm.preview.media.height`,210)},onPointerDown:ye,onPointerMove:be,onPointerUp:F,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Z.jsxs)(Ma,{children:[(0,Z.jsx)(Na,{title:e.path,children:e.name}),o&&(0,Z.jsx)(Pa,{children:o}),(0,Z.jsx)(Fa,{children:e.fields.map(e=>(0,Z.jsxs)(Ia,{children:[(0,Z.jsx)(La,{children:e.label}),(0,Z.jsx)(Ra,{title:e.value,children:e.time===void 0?e.value:(0,Z.jsx)(ut,{value:e.time})})]},e.label))})]})]})]})}function ga(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function _a(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var va=k.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,ya=k.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ba=k.aside`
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
`,xa=k.div`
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
`,Sa=k.div`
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
`,Ca=k.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,wa=k.div`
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
`,Ta=k.button`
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
`,Ea=k.div`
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
`,Da=k.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Oa=k.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,ka=k.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,Aa=k.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ja=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ma=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Na=k.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Pa=k.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Fa=k.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ia=k.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,La=k.span`
    color: var(--text-muted);
`,Ra=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,za=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Ba=[...za],Va={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Ha={folder:e=>(0,Z.jsx)(V,{size:e}),home:e=>(0,Z.jsx)(Nt,{size:e}),desktop:e=>(0,Z.jsx)(kt,{size:e}),documents:e=>(0,Z.jsx)(Sn,{size:e}),downloads:e=>(0,Z.jsx)(jt,{size:e}),pictures:e=>(0,Z.jsx)(mn,{size:e}),music:e=>(0,Z.jsx)(Ft,{size:e}),videos:e=>(0,Z.jsx)(At,{size:e}),drive:e=>(0,Z.jsx)(vt,{size:e}),image:e=>(0,Z.jsx)(Mt,{size:e}),video:e=>(0,Z.jsx)(wn,{size:e}),audio:e=>(0,Z.jsx)(cn,{size:e}),text:e=>(0,Z.jsx)(xn,{size:e}),code:e=>(0,Z.jsx)(Jt,{size:e}),clock:e=>(0,Z.jsx)(un,{size:e}),star:e=>(0,Z.jsx)(an,{size:e}),file:e=>(0,Z.jsx)($t,{size:e}),archive:e=>(0,Z.jsx)(on,{size:e}),pdf:e=>(0,Z.jsx)(vn,{size:e}),executable:e=>(0,Z.jsx)(Et,{size:e}),font:e=>(0,Z.jsx)(Tt,{size:e}),database:e=>(0,Z.jsx)(Cn,{size:e}),config:e=>(0,Z.jsx)(Lt,{size:e}),spreadsheet:e=>(0,Z.jsx)(dn,{size:e}),presentation:e=>(0,Z.jsx)(gn,{size:e}),document:e=>(0,Z.jsx)(_t,{size:e}),app:e=>(0,Z.jsx)(_n,{size:e}),gear:e=>(0,Z.jsx)(yt,{size:e}),pin:e=>(0,Z.jsx)(Qt,{size:e}),trash:e=>(0,Z.jsx)(En,{size:e}),overview:e=>(0,Z.jsx)(Pt,{size:e}),book:e=>(0,Z.jsx)(hn,{size:e}),briefcase:e=>(0,Z.jsx)(Vt,{size:e}),cloud:e=>(0,Z.jsx)(Yt,{size:e}),gamepad:e=>(0,Z.jsx)(Dt,{size:e}),camera:e=>(0,Z.jsx)(tn,{size:e}),terminal:e=>(0,Z.jsx)(H,{size:e}),server:e=>(0,Z.jsx)(bn,{size:e}),package:e=>(0,Z.jsx)(It,{size:e}),globe:e=>(0,Z.jsx)(wt,{size:e}),heart:e=>(0,Z.jsx)(Dn,{size:e}),share:e=>(0,Z.jsx)(bn,{size:e}),favorites:e=>(0,Z.jsx)(Dn,{size:e})};function Ua(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Wa(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??za)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Ba.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Ua(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Va[n]??n}${Ga(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Ga(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Ka({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);if(r)return(0,Z.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ha[e.icon]:void 0;if(i)return(0,Z.jsx)(Z.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Z.jsx)(V,{size:t});case`recent`:return(0,Z.jsx)(un,{size:t});case`frequent`:return(0,Z.jsx)(an,{size:t});case`drives`:return(0,Z.jsx)(vt,{size:t});case`home`:return(0,Z.jsx)(Nt,{size:t});case`share`:return(0,Z.jsx)(bn,{size:t});case`favorites`:return(0,Z.jsx)(Dn,{size:t});default:return(0,Z.jsx)(V,{size:t})}}function qa({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=L(n);return r?(0,Z.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ha[e.icon]?(0,Z.jsx)(Z.Fragment,{children:Ha[e.icon](t)}):(0,Z.jsx)(V,{size:t})}var Ja=`yafm.colors.saved`,Ya=`yafm.colors.history`,Xa=24,Za=16,Qa=0,$a=new Set;function eo(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function to(e,t){let n=Re(e),r=new Set,i=[];for(let e of n??[]){let n=eo(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function no(){return to(Ja,Xa)}function ro(){return to(Ya,Za)}function io(){Qa+=1;for(let e of $a)e()}function ao(e){let t=eo(e);if(!t)return;let n=[t,...ro().filter(e=>e!==t)].slice(0,Za);Ee(Ya,n),io()}function oo(e){let t=eo(e);if(!t)return;let n=[t,...no().filter(e=>e!==t)].slice(0,Xa);Ee(Ja,n),io()}function so(e){let t=eo(e);t&&(Ee(Ja,no().filter(e=>e!==t)),io())}function co(e){return $a.add(e),()=>{$a.delete(e)}}function lo(){let e=(0,W.useSyncExternalStore)(co,()=>Qa);return(0,W.useMemo)(()=>({saved:no(),history:ro()}),[e])}function uo(e){let t=eo(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function fo({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function po({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function mo({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function ho({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=T(),s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),g=uo(e)??{r:0,g:0,b:0},[_,v]=(0,W.useState)(()=>po(g)),[y,b]=(0,W.useState)(e),{saved:x,history:S}=lo(),C=fo(mo(_)),w=mo(_),[ee,E]=(0,W.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),te=(0,W.useRef)(C);te.current=C;let D=(0,W.useCallback)(()=>{p(!1),d.current&&=(ao(te.current),!1)},[]),ne=e=>{v(e);let n=fo(mo(e));b(n),d.current=!0,t(n)},O=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ne(po({...w,[e]:n}))},k=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,W.useEffect)(()=>{if(f)return;let t=uo(e);t&&(v(po(t)),b(e))},[e,f]),(0,W.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,W.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,W.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let re=()=>{if(n)return;if(f){D();return}let t=uo(e);t&&(v(po(t)),b(e)),p(!0)},ie=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ne({..._,s:n,v:r})},ae=e=>{let n=uo(e);n&&(v(po(n)),b(e),te.current=e,d.current=!1,t(e),ao(e),p(!1))},A=eo(e)??C;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(go,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,Z.jsx)(_o,{$color:A})}),f&&m&&(0,bi.createPortal)((0,Z.jsxs)(vo,{ref:c,style:{top:m.top,left:m.left},children:[(0,Z.jsx)(yo,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ie(e)},onPointerMove:e=>{u.current&&ie(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Z.jsx)(bo,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,Z.jsx)(xo,{"aria-label":o(`color`),max:359,min:0,onChange:e=>ne({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Z.jsxs)(So,{children:[(0,Z.jsx)(Co,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=eo(n),i=r?uo(r):null;i&&(v(po(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Z.jsx)(Oo,{onClick:()=>oo(C),title:o(`save_color`),type:`button`,children:(0,Z.jsx)(ln,{size:11})})]}),(0,Z.jsx)(wo,{children:[`r`,`g`,`b`].map(e=>(0,Z.jsxs)(To,{children:[(0,Z.jsx)(Eo,{children:e.toUpperCase()}),(0,Z.jsx)(Do,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>k(e),onChange:t=>O(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,Z.jsxs)(ko,{children:[(0,Z.jsx)(Ao,{children:o(`saved_colors`)}),(0,Z.jsx)(jo,{children:x.map(e=>(0,Z.jsxs)(Mo,{children:[(0,Z.jsx)(No,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,Z.jsx)(Po,{onClick:t=>{t.stopPropagation(),so(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Z.jsx)(Tn,{size:8})})]},e))})]}),S.length>0&&(0,Z.jsxs)(ko,{children:[(0,Z.jsx)(Ao,{children:o(`color_history`)}),(0,Z.jsx)(jo,{children:S.map(e=>(0,Z.jsx)(No,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var go=k.button`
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
`,_o=k.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,vo=k.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${rt}
    ${st}
`,yo=k.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,bo=k.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,xo=k.input`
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
`,So=k.div`
    display: flex;
    gap: 5px;
`,Co=k.input`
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
`,wo=k.div`
    display: flex;
    gap: 5px;
`,To=k.label`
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
`,Eo=k.span`
    color: var(--text-muted);
    font-size: 9px;
`,Do=k.input`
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
`,Oo=k.button`    display: grid;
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
`,ko=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Ao=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,jo=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Mo=k.div`
    position: relative;
`,No=k.button`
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
`,Po=k.button`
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

    ${Mo}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Fo=`#64748b`;function Io(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Lo({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=T(),[c,l]=(0,W.useState)(``),[u,d]=(0,W.useState)(`#2dd4bf`),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,bi.createPortal)((0,Z.jsxs)(Ro,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Z.jsxs)(zo,{children:[(0,Z.jsx)(`span`,{children:s(`tags`)}),(0,Z.jsx)(Bo,{onClick:o,title:s(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:11})})]}),(0,Z.jsxs)(Vo,{children:[p.length===0&&(0,Z.jsx)(Wo,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Z.jsxs)(Ho,{children:[(0,Z.jsx)(ho,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Z.jsxs)(Uo,{$color:t,$ink:Io(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Z.jsx)(Ut,{size:11}),(0,Z.jsx)(`span`,{children:e})]})]},e)})]}),(0,Z.jsxs)(Go,{children:[(0,Z.jsx)(ho,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Z.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Z.jsx)(Ko,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Ro=k.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${st}
`,zo=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Bo=k.button`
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
`,Vo=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Ho=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Uo=k.button`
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
`,Wo=k.span`
    font-size: 11px;
    color: var(--text-muted);
`,Go=k.div`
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
`,Ko=k.button`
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
`;function qo({path:e,name:t,isDirectory:n,size:r=18}){let i=xe(e,n);return i?(0,Z.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Z.jsx)(V,{size:r}):(0,Z.jsx)(ti,{name:ei(t),size:r})}var Jo=`application/x-yafm-paths`,Yo=[Jo,`text/uri-list`];function Xo(e){return e?.types.some(e=>Yo.includes(e.toLowerCase()))??!1}function Zo(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Jo);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map($o).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Qo=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function $o(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Qo?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function es(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function ts(e,t,n=!0){e.dataTransfer.setData(Jo,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(es).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ns({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=T(),[h,g]=(0,W.useState)(()=>new Set),[_,v]=(0,W.useState)(!1),y=(0,W.useRef)(null),b=(0,W.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,W.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,W.useRef)(null);if((0,W.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Xo(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Zo(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{g(w?new Set:C)},D=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ne=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},O=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},k=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},re=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ie=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ae=(t,n)=>{let r=h.has(t.path);return(0,Z.jsxs)(ms,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{ts(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,Z.jsx)(hs,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,Z.jsx)(Ut,{size:8})}),(0,Z.jsx)(qo,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,Z.jsxs)(gs,{children:[(0,Z.jsx)(_s,{children:t.name}),(0,Z.jsx)(vs,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},A=e=>{Xo(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Z.jsxs)(rs,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:A,onDragOver:A,onDrop:e=>{let{paths:t}=Zo(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Z.jsxs)(is,{onPointerDown:D,onPointerMove:ne,onPointerUp:O,children:[(0,Z.jsxs)(as,{children:[(0,Z.jsx)(It,{size:12}),m(`tray`),(0,Z.jsx)(os,{children:ee})]}),(0,Z.jsxs)(ss,{onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsx)(cs,{onClick:te,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Z.jsx)(cs,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Z.jsx)(ls,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]})]}),(0,Z.jsxs)(us,{children:[(0,Z.jsxs)(fs,{children:[m(`in_this_app`),(0,Z.jsx)(os,{children:t.length})]}),t.length===0&&(0,Z.jsx)(ds,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ae(e,!0)),n.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(fs,{$clipboard:!0,children:[m(`clipboard`),(0,Z.jsx)(os,{children:n.length}),r&&(0,Z.jsx)(ps,{children:m(`cut`)})]}),n.map(e=>ae(e,r))]})]}),(0,Z.jsxs)(ys,{children:[(0,Z.jsx)(bs,{$plain:!0,disabled:b.length===0,onClick:re,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Z.jsx)(bs,{disabled:h.size===0||!o,onClick:ie,type:`button`,children:m(`move_here`)}),(0,Z.jsx)(bs,{$danger:!0,disabled:b.length===0,onClick:k,type:`button`,children:m(`remove`)})]})]})}var rs=k.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${rt}
    ${st}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,is=k.div`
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
`,as=k.span`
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
`,os=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,ss=k.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,cs=k.button`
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
`,ls=k.button`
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
`,us=k.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,ds=k.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,fs=k.div`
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
`,ps=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ms=k.div`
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
`,hs=k.button`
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
`,gs=k.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,_s=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vs=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ys=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,bs=k.button`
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
`,xs={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function Ss(){return E.available?await E.request(`share.list`):xs}async function Cs(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):xs}async function ws(e){return E.available?await E.request(`share.remove`,{id:e}):xs}async function Ts(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):xs}async function Es(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Ds(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Os(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function ks(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function As(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}var js=`yafm://share/`;function Ms(e){return e.toLowerCase().startsWith(js)}function Ns(e){if(!Ms(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ps(e,t,n=``){let r=`${js}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Fs(e){let t=Ns(e);if(!t||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await E.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Ps(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Ps(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Is(e){let t=Ns(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Ls(e){await Ne(await Is(e))}async function Rs(){return E.available?await E.request(`share.certificate`):null}async function zs(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function Bs(){return await E.request(`share.certificate.reset`)}async function Vs(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function Hs(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function Us(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Ws(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Gs(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function Ks(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var qs=60,Js=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Ys=new Set,Xs=`yafm.columnWidths`,Zs=`yafm.reset-column-widths`,Qs=64,$s=720,ec=160,tc=190,nc=120;function rc({listing:e,loading:t,error:r,find:i=be,view:a,showImages:o,imageStripHeight:s=tc,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=kr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:E,cutPaths:te=Ys,onTransfer:D,onAddToTray:ne,platform:O,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onPaste:j,confirmDelete:ce=!1,previewVideoAudio:ue=!1,previewVideoAutoplay:de=!1,showDetails:fe=!0,onPreviewInfo:pe,onActivate:me,groupOf:M,onGridScroll:N,gridFooter:he,allowBackgroundMenu:ge=!0,readOnly:P=!1,onSelectionChange:_e,onSelectionCountChange:ve,selectionMenuRequest:ye,selectionMenuId:xe,singleSelect:F=!1,pendingRename:Se=null,pendingRenameToken:Ce=0,selectMatchesToken:we=0,onLoadMore:Te,onLoadRest:De,onEnsureComplete:Oe,selectAllToken:ke=0}){let I=T(),Ae=Yr(),je=(0,W.useRef)(null),Me=(0,W.useRef)(null),Ne=(0,W.useRef)(null),Fe=(0,W.useRef)(null),Ie=(0,W.useRef)(0),Le=(0,W.useRef)(null),[ze,Be]=(0,W.useState)({top:0,height:640}),Ve=(0,W.useRef)(null),He=(0,W.useRef)(null),Ue=(0,W.useRef)(!1),We=(0,W.useRef)(!1),Ge=(0,W.useRef)(null),Ke=(0,W.useRef)(null),[qe,Ye]=(0,W.useState)(null),[Xe,Ze]=(0,W.useState)(s),[L,Qe]=(0,W.useState)(()=>new Set),[$e,et]=(0,W.useState)(()=>Re(Xs)??{}),tt=(0,W.useRef)(L),nt=(0,W.useRef)([]);tt.current=L,(0,W.useEffect)(()=>_e?.([...L]),[L,_e]),(0,W.useEffect)(()=>ve?.(L.size),[L,ve]),(0,W.useEffect)(()=>{let e=ye;if(!e||e.token===at.current)return;at.current=e.token;let t=[...tt.current];t.length!==0&&(it({x:e.x,y:e.y,paths:t,background:!1}),Xn().then(vt,()=>vt(!1)))},[ye]);let[rt,it]=(0,W.useState)(null),at=(0,W.useRef)(0),[ot,st]=(0,W.useState)(null),[z,ct]=(0,W.useState)(null),[lt,ut]=(0,W.useState)(null),dt=(0,W.useRef)(lt);dt.current=lt;let pt=(0,W.useRef)(0),mt=(0,W.useRef)(me);mt.current=me;let[ht,B]=(0,W.useState)(()=>{let e=ft(`yafm.preview.width`,320);return e>=220?e:320}),gt=(0,W.useCallback)(e=>{B(e),le(`yafm.preview.width`,e)},[]),[_t,vt]=(0,W.useState)(!1),yt=(0,W.useCallback)((e,t)=>{let n=[...tt.current];n.length!==0&&(it({x:e,y:t,paths:n,background:!1}),Xn().then(vt,()=>vt(!1)))},[]);(0,W.useEffect)(()=>{if(xe)return R(xe,L.size>0?yt:null),()=>R(xe,null)},[xe,L,yt]),(0,W.useEffect)(()=>{Qe(new Set),ut(null),it(null),He.current=null},[e?.path]),(0,W.useEffect)(()=>{Ze(s)},[s]),(0,W.useEffect)(()=>{Qe(new Set),ut(null),He.current=null},[C]);let bt=e=>{Ve.current={y:e.clientY,height:Xe},e.currentTarget.setPointerCapture(e.pointerId)},xt=e=>{let t=Ve.current;if(!t)return;let n=Math.max(nc,Math.round(window.innerHeight*.7));Ze(Math.min(n,Math.max(nc,t.height+t.y-e.clientY)))},St=e=>{Ve.current&&(Ve.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Xe))},Ct=()=>{Ze(tc),c?.(tc)},wt=i.query.length>0,V=(0,W.useMemo)(()=>Js.filter(e=>a.columns?.includes(e.id)),[a.columns]),Tt=a.columns?.includes(`linkTarget`)??!1,Et=(0,W.useCallback)(e=>Math.min($s,Math.max(Qs,$e[e.id]??e.width)),[$e]),Dt=(0,W.useMemo)(()=>`minmax(160px, 1fr) ${V.map(e=>`${Et(e)}px`).join(` `)}`.trim(),[V,Et]),Ot=(0,W.useRef)(null),kt=(0,W.useRef)(null),At=()=>Math.floor(kt.current?.getBoundingClientRect().width??ec),jt=e=>{let t=V[0];t&&(e.preventDefault(),e.stopPropagation(),Ot.current={left:{id:t.id,start:Et(t)},startX:e.clientX,nameStart:At()})},Mt=(e,t)=>{let n=V[t],r=V[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ot.current={left:{id:n.id,start:Et(n)},right:{id:r.id,start:Et(r)},startX:e.clientX,nameStart:0})},Nt=e=>et(t=>{let n={...t};return delete n[e],Ee(Xs,n),n});(0,W.useEffect)(()=>{let e=e=>{let t=Ot.current;if(!t)return;let n=e.clientX-t.startX;et(e=>{if(!t.right){let r=Math.max(0,t.nameStart-ec),i=Math.min(Math.min($s,t.left.start+r),Math.max(Qs,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min($s,Math.max(Qs,t.left.start+n)),a=Math.min(Math.min($s,r-Qs),Math.max(Math.max(Qs,r-$s),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Ot.current&&(Ot.current=null,et(e=>(Ee(Xs,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,W.useEffect)(()=>{let e=()=>et(()=>(Ee(Xs,{}),{}));return window.addEventListener(Zs,e),()=>window.removeEventListener(Zs,e)},[]);let Pt=(0,W.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ft=i?.mode??`dim`,It=(0,W.useDeferredValue)(Pt),Lt=(0,W.useRef)(null),H=(0,W.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,wt,It,Ft,Ae,a.sort,a.sortDescending,I,te],i=r=>{let i=r.isDirectory?Xr(Ae,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:wt?se(a,It):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:te.has(r.fullPath)}},o=Lt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=cc(a,e,I),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);wt&&Ft!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?lc([...o.rows,...t],a,e,I):uc(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!wt||Ft===`dim`||e.ranges!==null);d=l?t:lc(t,a,e,I)}return Lt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,wt,It,Ft,Ae,a.sort,a.sortDescending,I,te]);nt.current=H,(0,W.useEffect)(()=>{ke!==0&&Qe(new Set(nt.current.map(e=>e.entry.fullPath)))},[ke]),(0,W.useEffect)(()=>{we!==0&&Qe(new Set(nt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[we]);let Rt=Math.max(40,a.iconSize+20),zt=(Te!==void 0||De!==void 0)&&!wt?Math.max(H.length,e?.total??0):H.length,Bt=Math.min(Math.max(0,Math.floor(ze.top/Rt)-4),zt),Vt=Math.min(zt,Bt+Math.ceil(ze.height/Rt)+10),Ht=Math.min(Vt,H.length),Wt=(0,W.useMemo)(()=>H.slice(Math.min(Bt,H.length),Ht),[H,Bt,Ht]),Gt=Math.max(0,Vt-Math.max(Bt,H.length));(0,W.useEffect)(()=>{H.length===0||zt<=H.length||(Bt>=H.length?De?De():Te?.():Vt>=H.length&&Te?.())},[Te,De,H.length,zt,Bt,Vt]),(0,W.useEffect)(()=>{let e=Fe.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,Be({top:0,height:e.clientHeight});let t=()=>Be(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,W.useEffect)(()=>{Be(e=>({...e,top:0})),Fe.current&&(Fe.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Fe.current;if(e<0||!t)return;let n=e*Rt;(n<t.scrollTop||n+Rt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else je.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,H,Rt]);let[Kt,qt]=(0,W.useState)({section:0,line:0}),[Jt,Yt]=(0,W.useState)({columns:0,header:44,gap:10,margin:22}),Xt=(0,W.useRef)(null),Zt=a.mode===`grid`,Qt=(0,W.useMemo)(()=>{if(!Zt)return[];if(!M)return pc(H,fc);let e=[];for(let t of H){let n=M(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[H,Zt,M]);(0,W.useLayoutEffect)(()=>{let e=Ge.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Jt.margin;Yt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,$t]=(0,W.useState)(0);(0,W.useEffect)(()=>{let e=Ge.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>$t(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let en=(0,W.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Jt.columns),{header:n,gap:r,margin:i}=Jt,o=0;return{items:Qt.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===Qt.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Qt,Jt,a.gridSize]),tn=(0,W.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=en;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Kt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Kt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[en,Kt]),nn=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{let e=Ge.current,t=Xt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Ec(en,Math.max(0,r-e.clientHeight/2));qt(e=>e.section===i.section&&e.line===i.line?e:i)},[en.columns,en.tile,en.header,en.gap,en.margin]),(0,W.useLayoutEffect)(()=>{let e=nn.current,t=Ge.current,n=Xt.current;if(nn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Kt]);let rn=(0,W.useRef)(0),an=(0,W.useCallback)(e=>{rn.current===0&&(rn.current=requestAnimationFrame(()=>{rn.current=0;let t=Xt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=tn;if(r<a-2||r+i*1.5>a+o){let e=Ec(en,Math.max(0,r-i));qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Te?.()}))},[en,tn,Te]);(0,W.useEffect)(()=>()=>{Ie.current!==0&&cancelAnimationFrame(Ie.current),rn.current!==0&&cancelAnimationFrame(rn.current)},[]);let on=(0,W.useCallback)(e=>{for(let t=0;t<en.items.length;t++){let r=en.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/en.columns),a=en.items[t].start+(i>0?en.header+i*(en.tile+en.gap):0);return nn.current={top:a},qt({section:t,line:i}),!0}return!1},[en]);(0,W.useEffect)(()=>{let e=Me.current;if(!e||e.length===0)return;let t=e.filter(e=>H.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Me.current=null;let r=t[0],i=H.findIndex(e=>n(e.entry.fullPath,r));Qe(new Set(t)),He.current=r,a.mode===`list`&&Fe.current&&i>=0?Fe.current.scrollTop=Math.max(0,i*Rt-Fe.current.clientHeight/2):on(r)},[H,Rt,a.mode,on]),(0,W.useEffect)(()=>{nn.current=null,qt({section:0,line:0}),Ge.current&&(Ge.current.scrollTop=0)},[e?.path]),(0,W.useEffect)(()=>{Kt.section<Qt.length||(nn.current=null,qt({section:0,line:0}),Ge.current&&(Ge.current.scrollTop=0))},[Qt.length,Kt.section]),(0,W.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&on(i.currentPath)},[i.currentPath,on,a.mode]);let sn=(0,W.useMemo)(()=>o?H.filter(e=>!e.entry.isDirectory&&Gr(e.entry.name)):[],[H,o]),cn=sn.length,ln=(0,W.useMemo)(()=>sn.slice(0,qs),[sn]),un=(0,W.useMemo)(()=>o?pc(ln,dc):[],[ln,o]),dn=(0,W.useMemo)(()=>un.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[un]),fn=dn.filter(e=>L.has(e)).length,pn=dn.length>0&&fn===dn.length,mn=fn>0&&!pn,hn=(0,W.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),gn=(0,W.useMemo)(()=>Zt?Qt.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):hn,[hn,Zt,Qt]),_n=H.length>0&&L.size>=H.length,vn=L.size>0&&!_n,yn=()=>{F||(_n?Tn():Qe(new Set(hn)))},bn=(0,W.useCallback)((e,t)=>{F||e.length===0||(Qe(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(He.current=e[0]??null))},[F]),U=e?.path??``,xn=(0,W.useCallback)((e,t)=>{if(F){He.current=t,Qe(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Qe(r=>{if(e.shiftKey&&He.current!==null){let e=hn.indexOf(He.current),i=hn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(hn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),He.current=t,e}return He.current=t,new Set([t])})},[hn,F]),Sn=(0,W.useCallback)((e,t)=>{We.current=!1,xn(e,t)},[xn]),Cn=(0,W.useCallback)((e,t)=>{We.current=!0,xn(e,t)},[xn]),wn=(0,W.useCallback)(e=>{F?(He.current=e,Qe(new Set([e]))):(He.current=e,Qe(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),Tn=(0,W.useCallback)(()=>{He.current=null,We.current=!1,Qe(new Set)},[]);(0,W.useEffect)(()=>{if(Ce===0||!Se||pt.current===Ce||!e?.entries.some(e=>e.fullPath===Se))return;pt.current=Ce,He.current=Se,Qe(new Set([Se])),ut({path:Se,value:v(Se)});let t=H.findIndex(e=>e.entry.fullPath===Se),n=Fe.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Rt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Se)}"]`)?.scrollIntoView({block:`nearest`})})}},[Fe,e,Se,Ce,Rt,H,a.mode]),(0,W.useEffect)(()=>{if(!lt)return;let e=H.findIndex(e=>e.entry.fullPath===lt.path),t=Fe.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Rt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(lt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Fe,lt,Rt,H,a.mode]);let En=(0,W.useCallback)(()=>it(null),[]),Dn=(0,W.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,Ir(t)):p?.(e.fullPath,Ir(t))},[f,p]),On=(0,W.useCallback)((e,t,n)=>{Ye({entry:e,x:t,y:n})},[]),kn=(0,W.useRef)(null),An=(0,W.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;ts(e,L.has(n)?[...L]:[n])},[L]),jn=(0,W.useCallback)(e=>{if(!Xo(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);kn.current=t?.dataset.directory===`true`?t.dataset.path??U:U,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[U]),Mn=(0,W.useCallback)(e=>{if(P)return;let{paths:t,move:n}=Zo(e),r=kn.current??U;kn.current=null,t.length!==0&&D&&(e.preventDefault(),D(t,r,!e.ctrlKey&&n))},[U,D,P]),Nn=(0,W.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P||!t&&!ge)return;let n=tt.current;t&&!n.has(t)&&Qe(new Set([t])),t&&(He.current=t);let r=t?n.has(t)?[...n]:[t]:[];it({x:e.clientX,y:e.clientY,paths:r,background:!t}),Xn().then(vt,()=>vt(!1))},[ge,U]),Pn=(0,W.useCallback)(()=>w?.(),[w]),Fn=(e,t)=>{He.current=e,Qe(new Set([e])),t&&ut({path:e,value:v(e)}),Pn()},In=ot&&(0,Z.jsx)(Pi,{initialDirectory:U,initialName:ot.name,onCancel:()=>st(null),onCompress:async e=>{let t=await Sr(ot.paths,e);return!t.ok||!t.path?(Pe(t.error??I(`could_not_create_the_archive`)),!1):(Fn(t.path,!1),!0)}}),Ln=async(e,t=!1)=>{let n=e,r=t;if(e.some(Ms)){let t=[];for(let n of e)if(!Ms(n))t.push(n);else{if(nt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Pe(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Is(n))}catch(e){Pe(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Yn(n,r)&&(vt(!0),E?.())},G=async e=>{if(!e)return;let t=await nr(e);t.cancelled||(t.ok?(Me.current=t.created,Pn(),j?.()):Pe(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},K=async(e,t=!1)=>{if(!U)return;let n=e===null?await ar(U,t):await lr(U,e);!n.ok||n.path===null?Pe(n.error??I(`could_not_create_the_item`)):(He.current=n.path,Qe(new Set([n.path])),ut({path:n.path,value:v(n.path)}),Pn())},Rn=e=>{Qe(new Set([e.fullPath])),He.current=e.fullPath,ut({path:e.fullPath,value:e.name})},zn=(0,W.useCallback)(e=>ut(t=>t&&{...t,value:e}),[]),Bn=(0,W.useCallback)(()=>ut(null),[]),Vn=(0,W.useCallback)(async()=>{let e=dt.current;if(ut(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=nt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await ir(e.path,t);r.ok?(Tn(),r.path&&ee?.(e.path,r.path),Pn(),window.setTimeout(()=>Pn(),250)):Pe(r.error??I(`could_not_rename_the_entry`))},[Tn,ee,Pn,I]),q=async(e,t=!1)=>{if((t||ce)&&!await Hn(e,t))return;let n=t,r=await rr(e,n);if(!r.ok&&r.needsPermanent){if(!await Hn(e,!0))return;n=!0,r=await rr(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await Un(e,n,r.running??[],!1))return;r=await rr(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await Un(e,n,r.running??[],!0);else if(r.ok)Tn(),Pn();else{if(r.cancelled)return;Pe(r.error??I(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Hn=(0,W.useCallback)((e,t)=>new Promise(n=>ct({paths:e,permanent:t,resolve:n})),[]),Un=(0,W.useCallback)((e,t,n,r)=>new Promise(i=>ct({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Wn=(0,W.useCallback)(e=>{ct(t=>(t?.resolve(e),null))},[]),Gn=(0,W.useCallback)(()=>We.current&&Ke.current!==null,[]),Kn=(0,W.useCallback)(()=>Gn()?dn:gn,[Gn,dn,gn]),qn=(0,W.useCallback)(e=>{let t=Gn(),n=t?Ke.current:a.mode===`grid`?Ge.current:Fe.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Kn();if(r.length===0)return;let i=He.current&&r.includes(He.current)?He.current:L.size===1?[...L][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:ac(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Qe(new Set([u])),He.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Kn,L,Gn,a.mode]);(0,W.useEffect)(()=>{if(!S||rt)return;let e=e=>{if(Vr(e.target))return;mt.current?.();let t=Lr(e),n=[...L],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),qn(t.slice(5));else if(t===`home`||t===`end`){let n=Kn();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Qe(new Set([r])),He.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Y(x,`copy`,t)&&i(()=>{n.length>0&&Ln(n)}),Y(x,`duplicate`,t)&&i(()=>{n.length!==0&&U&&Zn(n,U,!1).then(e=>{e.ok&&(e.created.length>0&&Qe(new Set(e.created)),Pn())})}),Y(x,`cut`,t)&&i(()=>{n.length>0&&Ln(n,!0)}),Y(x,`paste`,t)&&i(()=>void G(U)),Y(x,`delete`,t)&&i(()=>{n.length>0&&q(n)}),Y(x,`deletePermanently`,t)&&i(()=>{n.length>0&&q(n,!0)}),Y(x,`selectAll`,t)&&i(()=>{let e=Ue.current&&o&&ln.length>0?ln.map(e=>e.entry.fullPath):hn;Qe(new Set(e)),Oe?.(),He.current=e[0]??null}),Y(x,`invertSelection`,t)&&i(()=>{Qe(new Set(hn.filter(e=>!L.has(e)))),He.current=hn[0]??null}),Y(x,`rename`,t)&&r&&i(()=>void Rn(r)),Y(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),Y(x,`newFolder`,t)&&i(()=>void K(null)),Y(x,`terminal`,t)&&i(()=>void mr(U)),Y(x,`properties`,t)&&i(()=>void ur(n.length>0?n:U?[U]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[hn,Ln,K,U,S,rt,f,p,Kn,G,q,Rn,H,L,x,qn]);let Jn=z?.running?(0,Z.jsx)(qi,{confirmLabel:z.permanent?I(`delete`):I(`move`),message:z.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:Oc(z.programs),target:z.paths.length===1?I(`this_item`):I(`count_items`,{count:z.paths.length})}):I(`programs_are_using_target_continue`,{programs:Oc(z.programs),target:z.paths.length===1?I(`this_item`):I(`count_items`,{count:z.paths.length})}),onCancel:()=>Wn(!1),onConfirm:z.blocked?void 0:()=>Wn(!0),programs:z.programs??[]}):z?(0,Z.jsx)(Je,{confirmLabel:z.permanent?I(`delete`):I(`move`),danger:z.permanent,message:z.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:z.paths.length===1?I(`this_item`):I(`count_items`,{count:z.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:z.paths.length===1?I(`this_item`):I(`count_items`,{count:z.paths.length})}),onCancel:()=>Wn(!1),onConfirm:()=>Wn(!0),open:!0,title:z.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,J=(0,W.useMemo)(()=>{if(!e||L.size===0)return null;let t=hn.find(e=>L.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[hn,e,H,L]),Qn=(0,W.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:h(t)},{label:I(`items`),value:b(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),$n=(0,W.useMemo)(()=>{if(!J||!e)return null;let t=J.isDirectory?e.folderSizes[J.name]:void 0,n=e.tags[J.name]??[],r=J.name.lastIndexOf(`.`),i=r>0&&r<J.name.length-1?J.name.slice(r+1).toUpperCase():`—`;return{name:J.name,path:J.fullPath,isDirectory:J.isDirectory,size:J.size,modified:J.modified,created:J.created,fields:[{label:I(`type`),value:ni(J.name,J.isDirectory,J.linkTarget,I)},...J.isDirectory&&e.repositories?.includes(J.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...J.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:J.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:J.fullPath},{label:I(`size`),value:J.isDirectory?t===void 0?`—`:h(t):h(J.size)},...J.isDirectory?[{label:I(`items`),value:`${e.counts[J.name]??`—`}`}]:[],{label:I(`modified`),value:d(J.modified),time:J.modified},{label:I(`created`),value:d(J.created),time:J.created},{label:I(`link_status`),value:J.linkTarget==null?J.linkCount>1?I(`hard_link`):`—`:J.linkValid?`ok`:I(`broken`)},...J.linkTarget?[{label:I(`target`),value:J.linkTarget}]:[],...J.linkCount>1?[{label:I(`links`),value:String(J.linkCount)}]:[],{label:I(`attributes`),value:[J.isHidden?I(`hidden`):``,J.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,J,I]),er=rt?.paths.length===1?rt.paths[0]:null,tr=er?H.find(e=>e.entry.fullPath===er)?.entry:void 0,or=tr?{path:tr.fullPath,isDirectory:tr.isDirectory}:null,sr=$n??Qn,cr=(0,W.useRef)(pe);cr.current=pe,(0,W.useEffect)(()=>{cr.current?.(sr)},[pe,sr]);let dr=fe&&sr&&(0,Z.jsx)(ha,{info:sr,onWidth:gt,selectionNote:L.size>1?b(I,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ue,videoAutoplay:de,width:ht});return r&&!e?(0,Z.jsx)(Hl,{children:(0,Z.jsx)(Wl,{children:r})}):!e&&!t?(0,Z.jsx)(Hl,{children:(0,Z.jsx)(Ul,{children:I(`nothing_selected`)})}):a.mode===`grid`?(0,Z.jsxs)(Jc,{onPointerDown:me,children:[(0,Z.jsxs)(Yc,{children:[(0,Z.jsxs)(rl,{ref:Ge,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Tn()},onContextMenu:e=>Nn(e),onDragOver:jn,onDragStart:An,onDrop:Mn,onScroll:e=>{let t=e.currentTarget;N?.(t),an(t)},children:[_&&H.length>0&&(0,Z.jsxs)(Gc,{children:[(0,Z.jsx)(Uc,{$checked:!F&&_n,$partial:!F&&vn,"aria-label":I(_n?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),yn()},title:I(_n?`select_none`:`select_all`),type:`button`,children:_n?(0,Z.jsx)(Ut,{size:10}):vn?(0,Z.jsx)(Wc,{}):null}),(0,Z.jsx)(`span`,{children:I(_n?`select_none`:`select_all`)})]}),t&&!e?(0,Z.jsx)(ll,{$size:a.gridSize,children:(0,Z.jsx)(Nc,{size:a.gridSize})}):(0,Z.jsxs)(`div`,{ref:Xt,children:[(0,Z.jsx)(il,{"aria-hidden":`true`,style:{height:tn.top}}),(0,Z.jsx)(Fc,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:tn.parts,gridSize:a.gridSize,innerRef:je,onContextMenu:Nn,onOpen:f,onOpenFile:p,onRenameCancel:Bn,onRenameChange:zn,onRenameCommit:Vn,onSelect:Sn,onToggle:wn,onTogglePaths:F?void 0:bn,openOnSingleClick:y,renaming:lt,searching:wt,selected:L,showCheckboxes:_,showTarget:Tt}),(0,Z.jsx)(il,{"aria-hidden":`true`,style:{height:Math.max(0,tn.total-tn.top-tn.height)}})]}),!t&&e&&H.length===0&&(0,Z.jsx)(Vl,{children:(0,Z.jsx)(Ul,{children:r??(wt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),he]}),rt&&(0,Z.jsx)(_i,{canPaste:_t,directory:U,platform:O,allowCompression:!0,menu:rt,onAddToTray:ne,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onArchiveCreated:Fn,gitEntries:e?.git?.entries,onGitChanged:Pn,onClose:En,onCompressTo:(e,t)=>st({paths:e,name:t}),onCopy:Ln,onCreateFile:e=>void K(e),onCreateFolder:e=>void K(null,e),onDelete:q,onOpen:f,onOpenFile:p,onPaste:G,onRefresh:Pn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Rn(t)},shortcuts:x,target:or}),In,Jn]}),dr]}):(0,Z.jsxs)(Jc,{onPointerDown:me,children:[(0,Z.jsxs)(Yc,{children:[(0,Z.jsxs)(Xc,{onScroll:e=>{Fe.current&&Fe.current.scrollLeft!==e.currentTarget.scrollLeft&&(Fe.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ne,style:{gridTemplateColumns:Dt},children:[(0,Z.jsxs)(Bc,{ref:kt,children:[_&&(0,Z.jsx)(Uc,{$checked:!F&&_n,$partial:!F&&vn,"aria-label":I(_n?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),yn()},title:I(_n?`select_none`:`select_all`),type:`button`,children:_n?(0,Z.jsx)(Ut,{size:10}):vn?(0,Z.jsx)(Wc,{}):null}),(0,Z.jsxs)(Zc,{onClick:()=>l(`name`),type:`button`,children:[I(`name`),ic(a,`name`)]}),(0,Z.jsx)(Hc,{"aria-label":I(`resize_column`),onDoubleClick:()=>V[0]&&Nt(V[0].id),onPointerDown:jt,role:`separator`})]}),V.map((e,t)=>(0,Z.jsxs)(Vc,{children:[(0,Z.jsxs)(Zc,{onClick:()=>l(e.id),type:`button`,children:[I(e.label),ic(a,e.id)]}),t<V.length-1&&(0,Z.jsx)(Hc,{"aria-label":I(`resize_column`),onDoubleClick:()=>Nt(e.id),onPointerDown:e=>Mt(e,t),role:`separator`})]},e.id))]}),(0,Z.jsxs)(Qc,{onClick:e=>{e.target===e.currentTarget&&Tn()},onContextMenu:e=>Nn(e),onDragOver:jn,onDragStart:An,onDrop:Mn,onScroll:e=>{let t=e.currentTarget;Ne.current&&Ne.current.scrollLeft!==t.scrollLeft&&(Ne.current.scrollLeft=t.scrollLeft),Le.current=t,Ie.current===0&&(Ie.current=requestAnimationFrame(()=>{Ie.current=0;let e=Le.current;e&&Be(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Fe,children:[t&&!e?(0,Z.jsx)(jc,{template:Dt,columns:V.length}):(0,Z.jsxs)(Z.Fragment,{children:[Bt>0&&(0,Z.jsx)(`div`,{style:{height:Bt*Rt}}),Wt.map(t=>{let n=t.entry.fullPath;return(0,Z.jsx)(Lc,{current:wt&&n===i.currentPath,dim:wt&&t.ranges===null,height:Rt,iconSize:a.iconSize,innerRef:je,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Nn,onOpen:Dn,onRenameCancel:Bn,onRenameChange:zn,onRenameCommit:Vn,onSelect:Sn,onTagEdit:On,onToggle:wn,openOnSingleClick:y,renaming:lt?.path===n?{value:lt.value}:null,row:t,selected:L.has(n),showCheckboxes:_,showTarget:Tt,template:Dt,visible:V},n)}),Gt>0&&Array.from({length:Gt},(e,t)=>(0,Z.jsx)(Mc,{height:Rt},`pending-${t}`)),Vt<zt&&(0,Z.jsx)(`div`,{style:{height:(zt-Vt)*Rt}})]}),!t&&e&&H.length===0&&(0,Z.jsx)(Hl,{children:(0,Z.jsx)(Ul,{children:r??(wt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),o&&sn.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)($c,{onDoubleClick:Ct,onPointerDown:bt,onPointerMove:xt,onPointerUp:St,title:I(`drag_to_resize_double_click_to_reset`)}),(0,Z.jsxs)(el,{onPointerEnter:()=>{Ue.current=!0},onPointerLeave:()=>{Ue.current=!1},style:{height:Xe},children:[(0,Z.jsxs)(tl,{children:[_&&!F&&dn.length>0&&(0,Z.jsx)(Uc,{$checked:pn,$partial:mn,"aria-label":I(pn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),bn(dn,!pn)},title:I(pn?`select_none`:`select_all`),type:`button`,children:pn?(0,Z.jsx)(Ut,{size:10}):mn?(0,Z.jsx)(Wc,{}):null}),I(`preview`),(0,Z.jsx)(nl,{children:cn>qs?`${ln.length} / ${cn}`:cn})]}),(0,Z.jsx)(rl,{ref:Ke,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Tn()},onContextMenu:e=>Nn(e),children:(0,Z.jsx)(Fc,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:un,gridSize:a.gridSize,onContextMenu:Nn,onOpen:f,onOpenFile:p,onSelect:Cn,onToggle:wn,onTogglePaths:F?void 0:bn,openOnSingleClick:y,searching:wt,selected:L,showCheckboxes:_,showTarget:Tt})})]})]}),qe&&e&&(0,Z.jsx)(Lo,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(qe.entry.name,e,t),onClose:()=>Ye(null),tags:e.tags[qe.entry.name]??[],x:qe.x,y:qe.y}),rt&&(0,Z.jsx)(_i,{canPaste:_t,directory:U,platform:O,allowCompression:!0,menu:rt,onAddToTray:ne,onAddFavorite:k,onRemoveFavorite:re,favoritePaths:ie,onExtractArchive:ae,onOpenAsArchive:A,onAddToStartMenu:oe,onArchiveCreated:Fn,gitEntries:e?.git?.entries,onGitChanged:Pn,onClose:En,onCompressTo:(e,t)=>st({paths:e,name:t}),onCopy:Ln,onCreateFile:e=>void K(e),onCreateFolder:e=>void K(null,e),onDelete:q,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:G,onRefresh:Pn,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Rn(t)},shortcuts:x,target:or}),In,Jn]}),dr]})}function ic(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function ac(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var oc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function sc(e,t,n,r){switch(t.sort){case`type`:return ni(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function cc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=sc(r.entry,e,t,n),o=sc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:oc.compare(String(a),String(o));return e.sortDescending?-s:s}}function lc(e,t,n,r){let i=new Map(e.map(e=>[e,sc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:oc.compare(String(r),String(a));return t.sortDescending?-o:o})}function uc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var dc=Hr.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Wr(t.entry.name)===e})),fc=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...dc.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function pc(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function mc(e){return Math.max(24,Math.min(e-56,160))}function hc(e,t,n,r,i){switch(e){case`type`:return ni(t.name,t.isDirectory,t.linkTarget,i);case`size`:return kc(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function gc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function _c(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(gc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function vc(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function yc(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function bc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(gc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${yc(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${yc(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function xc(e,t){return`${e(`git_changes_inside`)}\n${bc(e,t)}`}function Sc({name:e,ranges:t}){if(!t||t.length===0)return(0,Z.jsx)(Z.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Z.jsx)(Bl,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Z.jsx)(Z.Fragment,{children:n})}var Cc=new WeakMap,wc=new Map;function Tc(e){let t=wc.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Cc.get(n.target);Cc.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),wc.set(e,t)),t}function Ec(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Dc(e,t,n){let r=Tc(n);return Cc.set(e,t),r.observe(e),()=>{Cc.delete(e),r.unobserve(e)}}function Oc(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function kc(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Ac({entry:e,size:t=18}){let n=T(),r=(0,W.useRef)(null),[i,a]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Dc(e,()=>a(!0),`250px`)}},[i]);let o=xe(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=L(s);return(0,Z.jsxs)(Rc,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Z.jsx)(ti,{name:e.iconSource.slice(5),size:t}):c?(0,Z.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Z.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Z.jsx)(V,{size:t}):(0,Z.jsx)(ti,{name:ei(e.name),size:t}),e.isEncrypted&&(0,Z.jsx)(zc,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Z.jsx)(fn,{size:Math.max(8,Math.round(t*.52))})})]})}function jc({template:e,columns:t}){return(0,Z.jsx)(Z.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Z.jsxs)(ul,{style:{gridTemplateColumns:e},children:[(0,Z.jsxs)(ml,{children:[(0,Z.jsx)(fl,{style:{flexShrink:0,height:18,width:18}}),(0,Z.jsx)(fl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Z.jsx)(fl,{style:{width:t%2==0?44:92}},t))]},r))})}function Mc({height:e}){return(0,Z.jsxs)(dl,{style:{height:e},children:[(0,Z.jsx)(fl,{style:{flexShrink:0,height:18,width:18}}),(0,Z.jsx)(fl,{style:{width:`34%`}})]})}function Nc({size:e}){return(0,Z.jsx)(Z.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Z.jsxs)(Pl,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Z.jsx)(Fl,{children:(0,Z.jsx)(fl,{style:{height:e,width:e}})}),(0,Z.jsx)(Ll,{children:(0,Z.jsx)(fl,{style:{height:9,width:`${t}%`}})})]},n))})}var Pc=(0,W.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=T(),x=Yr(),S=!e.entry.isDirectory&&Gr(e.entry.name),C=(0,W.useRef)(null),[w,ee]=(0,W.useState)(!1);(0,W.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Dc(e,()=>ee(!0),`400px`)}},[S,w]);let E=ve(S&&w?e.entry.fullPath:null,192,e.entry.modified),[te,D]=(0,W.useState)(!1),ne=S&&E!==null&&!te,O=e.entry.fullPath,k=t=>{e.entry.isDirectory?v(O,Ir(t)):y?.(O,Ir(t))};return(0,Z.jsxs)(Pl,{$current:t,$dim:n,$image:ne,$selected:s,onClick:e=>{m(e,O),l&&k(e)},onContextMenu:e=>_(e,O),onDoubleClick:e=>{l||k(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":O,draggable:!u,children:[c&&(0,Z.jsx)(qc,{$checked:s,onClick:e=>{e.stopPropagation(),g(O)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,Z.jsx)(Ut,{size:10})}),(0,Z.jsxs)(Fl,{children:[ne?(0,Z.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>D(!0),src:E}):(0,Z.jsx)(Il,{children:e.place&&x.useIcons?(0,Z.jsx)(qa,{place:e.place,size:r}):(0,Z.jsx)(Ac,{entry:e.entry,size:r})}),e.git&&(0,Z.jsx)(Sl,{code:e.git,mark:!0,title:e.entry.isDirectory?xc(b,e.git):bc(b,e.git)}),e.repository&&(0,Z.jsx)(vl,{title:b(`git_repository`),children:(0,Z.jsx)(xt,{size:9})})]}),(0,Z.jsxs)(Ll,{children:[u?(0,Z.jsx)(Ic,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,Z.jsx)(Rl,{$broken:e.entry.linkValid===!1,children:(0,Z.jsx)(Sc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Z.jsxs)(gl,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Z.jsx)(fn,{size:9}),b(`encrypted`)]}),e.cut&&(0,Z.jsxs)(El,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Z.jsx)(Bt,{size:9}),b(`cut`)]}),(0,Z.jsx)(zl,{children:e.entry.isDirectory?i===void 0?ni(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ni(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ni(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,Z.jsxs)(Ol,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Z.jsx)(bt,{size:9}),(0,Z.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Fc({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=T();return(0,Z.jsx)(Z.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,Z.jsxs)(al,{children:[e.headerShown!==!1&&(0,Z.jsxs)(ol,{children:[c&&p&&!ee&&x.length>0&&(0,Z.jsx)(Uc,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,Z.jsx)(Ut,{size:10}):w?(0,Z.jsx)(Wc,{}):null}),b(e.label),(0,Z.jsx)(sl,{children:e.total??e.rows.length}),(0,Z.jsx)(cl,{})]}),(0,Z.jsx)(ll,{$size:t,children:e.rows.map(e=>(0,Z.jsx)(Pc,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:mc(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Ic({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,W.useRef)(null);return(0,W.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Z.jsx)(Dl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Lc=(0,W.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=T(),ee=Yr(),E=e.entry.fullPath;return(0,Z.jsxs)(pl,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,Z.jsxs)(ml,{children:[i&&(0,Z.jsx)(Kc,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,Z.jsx)(Ut,{size:10})}),e.place&&ee.useIcons?(0,Z.jsx)(Rc,{children:(0,Z.jsx)(qa,{place:e.place,size:s})}):(0,Z.jsx)(Ac,{entry:e.entry,size:s}),h?(0,Z.jsx)(Ic,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,Z.jsx)(hl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Z.jsx)(Sc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Z.jsxs)(gl,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Z.jsx)(fn,{size:9}),w(`encrypted`)]}),e.git&&(0,Z.jsx)(Sl,{code:e.git,title:e.entry.isDirectory?xc(w,e.git):bc(w,e.git)}),e.repository&&(0,Z.jsxs)(_l,{title:w(`git_repository`),children:[(0,Z.jsx)(xt,{size:9}),w(`git`)]}),e.cut&&(0,Z.jsxs)(El,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Z.jsx)(Bt,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,Z.jsxs)(Ol,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Z.jsx)(bt,{size:9}),(0,Z.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,Z.jsx)(kl,{children:t.id===`tags`?(0,Z.jsx)(Al,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,Z.jsx)(jl,{$color:t,$ink:Io(t),children:e},e)}):(0,Z.jsx)(Ml,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Z.jsx)(Nl,{children:w(`broken`)}):t.id===`modified`?(0,Z.jsx)(ut,{value:e.entry.modified}):t.id===`created`?(0,Z.jsx)(ut,{value:e.entry.created}):hc(t.id,e.entry,d,f,w)},t.id))]})}),Rc=k.span`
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
`,zc=k.span`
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
`,Bc=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Vc=k.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Hc=k.span`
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
`,Uc=k.button`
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
`,Wc=k.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Gc=k.div`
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
`,Kc=k.button`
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
`,qc=k(Kc)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Jc=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Yc=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Xc=k.div`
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
`,Zc=k.button`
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
`,Qc=k.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,$c=k.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,el=k.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,tl=k.div`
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
`,nl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,rl=k.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,il=k.div`
    flex: none;
`,al=k.section`
    & + & {
        margin-top: 22px;
    }
`,ol=k.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,sl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,cl=k.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,ll=k.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,ul=k.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,dl=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,fl=k.span`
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
`,pl=k.div`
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
`,ml=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,hl=k.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,gl=k.span`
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
`,_l=k.span`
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
`,vl=k.span`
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
`;function yl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function bl(e){return`color-mix(in srgb, ${yl(e)} 62%, var(--text-primary))`}function xl(e,t){return`color-mix(in srgb, ${yl(e)} ${t}%, transparent)`}function Sl({code:e,title:t,mark:n=!1}){let r=n?Tl:wl;return(0,Z.jsx)(Cl,{$mark:n,title:t,children:_c(e).map(t=>(0,Z.jsx)(r,{$tone:vc(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Cl=k.span`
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
`,wl=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>xl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>xl(e,12)};
    color: ${({$tone:e})=>bl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Tl=k.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>xl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>xl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>bl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,El=k.span`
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
`,Dl=k.input`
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
`,Ol=k.span`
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
`,kl=k.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Al=k.button`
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
`,jl=k.span`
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
`,Ml=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,Nl=k.span`
    color: #fca5a5;
`,Pl=k.div`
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
`,Fl=k.div`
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
`,Il=k.span`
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
`,Ll=k.div`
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
`,Rl=k.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,zl=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Bl=k.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Vl=k.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Hl=k.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Ul=k.p`
    font-size: 13px;
    color: var(--text-muted);
`,Wl=k.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Gl=50,Kl=160;function ql({git:e}){let t=T(),n=(0,W.useRef)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(0),a=(0,W.useRef)(!1),[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)([]),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),v=Jl(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,W.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await si(e,n,Gl);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,W.useCallback)(()=>s(!1),[]),w=(0,W.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,W.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,W.useEffect)(()=>{s(!1)},[e.root]),(0,W.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(tu,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Z.jsx)(xt,{size:11}),(0,Z.jsx)(nu,{children:y}),v===`synced`&&(0,Z.jsx)(iu,{$state:`synced`,title:t(`git_synced`),children:(0,Z.jsx)(Ut,{size:9})}),v===`pending`&&(0,Z.jsxs)(Z.Fragment,{children:[e.ahead>0&&(0,Z.jsxs)(iu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Z.jsxs)(iu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Z.jsx)(ru,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Z.jsx)(au,{children:e.changed})]}),o&&c&&(0,bi.createPortal)((0,Z.jsxs)(ou,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Z.jsxs)(su,{children:[(0,Z.jsxs)(cu,{children:[(0,Z.jsx)(xt,{size:12}),t(`git`)]}),(0,Z.jsx)(lu,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),(0,Z.jsx)(uu,{title:e.root,children:e.root}),(0,Z.jsxs)(du,{children:[(0,Z.jsxs)(fu,{title:y,children:[(0,Z.jsx)(xt,{size:10}),y]}),e.upstream&&(0,Z.jsxs)(pu,{children:[`→ `,e.upstream]}),(0,Z.jsxs)(mu,{$state:v,children:[v===`synced`&&(0,Z.jsx)(Ut,{size:9}),ee]})]}),e.changed>0&&(0,Z.jsxs)(hu,{children:[(0,Z.jsx)(gu,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Z.jsxs)(_u,{children:[t(`commits`),u.length>0&&(0,Z.jsxs)(vu,{children:[u.length,f?`+`:``]})]}),(0,Z.jsxs)(yu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Kl&&w()},ref:r,children:[u.length===0&&!g&&(0,Z.jsx)(ku,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Z.jsx)(Xl,{commit:e},e.hash)),m&&u.length>0&&(0,Z.jsx)(Mu,{children:t(`git_loading_commits`)}),g&&(0,Z.jsxs)(Au,{children:[(0,Z.jsx)(`span`,{children:g}),(0,Z.jsx)(ju,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Jl(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Yl(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Xl({commit:e}){let t=Yl(e),n=t.slice(0,2);return(0,Z.jsxs)(bu,{children:[(0,Z.jsxs)(xu,{children:[(0,Z.jsx)(Su,{title:e.hash,children:e.short}),(0,Z.jsx)(Cu,{title:e.subject,children:e.subject})]}),(0,Z.jsxs)(wu,{children:[(0,Z.jsx)(`span`,{children:e.author}),(0,Z.jsx)(Tu,{children:`·`}),(0,Z.jsx)(ut,{value:Date.parse(e.date)}),n.length>0&&(0,Z.jsxs)(Eu,{children:[n.map(e=>(0,Z.jsx)(Du,{title:e,children:e},e)),t.length>n.length&&(0,Z.jsxs)(Ou,{children:[`+`,t.length-n.length]})]})]})]})}function Zl(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Ql(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var $l=`#58c982`,eu=`#e7b341`,tu=k.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ql($l,50):Ql(eu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Ql($l,10):Ql(eu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Zl(e===`synced`?$l:eu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Ql($l,70):Ql(eu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,nu=k.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ru=k.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Zl(eu)};
`,iu=k.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Zl(e===`synced`?$l:eu)};
`,au=k.span`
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
`,ou=k.div`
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
`,su=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,cu=k.span`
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
`,lu=k.button`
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
`,uu=k.div`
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
`,du=k.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,fu=k.span`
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
`,pu=k.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mu=k.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ql($l,50):Ql(eu,55)};
    background: ${({$state:e})=>e===`synced`?Ql($l,10):Ql(eu,12)};
    color: ${({$state:e})=>Zl(e===`synced`?$l:eu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,hu=k.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,gu=k.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,_u=k.div`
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
`,vu=k.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,yu=k.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,bu=k.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,xu=k.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Su=k.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Cu=k.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wu=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Tu=k.span`
    opacity: 0.6;
`,Eu=k.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Du=k.span`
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
`,Ou=k.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,ku=k.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Au=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,ju=k.button`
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
`,Mu=k.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Nu=1500,Pu=20;function Fu(){let e=T(),t=(0,W.useRef)(null),[n,r]=(0,W.useState)(null),[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null);(0,W.useEffect)(()=>{let e=!0,t=()=>Ae().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Nu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,W.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,W.useCallback)(()=>a(!1),[]);return(0,W.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Iu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Z.jsx)(Xt,{size:11}),(0,Z.jsx)(Lu,{children:u>9?`9+`:u})]}),i&&o&&(0,bi.createPortal)((0,Z.jsxs)(Ru,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Z.jsxs)(zu,{children:[(0,Z.jsxs)(Bu,{children:[(0,Z.jsx)(Xt,{size:12}),e(`background_tasks`)]}),(0,Z.jsx)(Vu,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),(0,Z.jsxs)(Hu,{children:[c.length>0&&(0,Z.jsxs)(Uu,{children:[(0,Z.jsxs)(Wu,{children:[e(`index_tasks`),(0,Z.jsx)(Gu,{children:c.length})]}),c.slice(0,Pu).map(e=>(0,Z.jsx)(Ku,{title:e,children:e},e)),c.length>Pu&&(0,Z.jsxs)(qu,{children:[`+`,c.length-Pu]})]}),l.length>0&&(0,Z.jsxs)(Uu,{children:[(0,Z.jsxs)(Wu,{children:[e(`encryption`),(0,Z.jsx)(Gu,{children:l.length})]}),l.slice(0,Pu).map(e=>(0,Z.jsx)(Ku,{title:e,children:e},e)),l.length>Pu&&(0,Z.jsxs)(qu,{children:[`+`,l.length-Pu]})]})]})]}),document.body)]})}var Iu=k.button`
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
`,Lu=k.span`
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
`,Ru=k.div`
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
`,zu=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Bu=k.span`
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
`,Vu=k.button`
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
`,Hu=k.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,Uu=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Wu=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Gu=k.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Ku=k.div`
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
`,qu=k.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Ju={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`},Yu=`yafm://`,Xu={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`};function Zu(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Qu(e){return`${Yu}${e===`home`?`overview`:e}`}function $u(e){return Zu(e)?Xu[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function ed(e){let t=e.trim();if(t.length===0)return null;if(!Zu(t))return t;let n=Xu[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Qu(n):null}function td({location:e,size:t=13}){switch($u(e)){case`home`:return(0,Z.jsx)(Nt,{size:t});case`settings`:return(0,Z.jsx)(yt,{size:t});case`recycle`:return(0,Z.jsx)(En,{size:t});case`gallery`:return(0,Z.jsx)(V,{size:t});default:return y(e)?(0,Z.jsx)(on,{size:t}):(0,Z.jsx)(V,{size:t})}}function nd(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function rd(){let e=T();return t=>{let n=$u(t);return n?e(Ju[n]):nd(t)}}var id=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,ad=`/assets/bloom-BpfZWiaG.mp4`,od=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,sd=`/assets/drift-BRBSQL2_.mp4`,cd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,ld=`/assets/ember-CtSz0YxR.mp4`,ud=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],dd=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],fd=[{id:`builtin:video:drift`,name:`drift`,url:sd,poster:od},{id:`builtin:video:ember`,name:`ember`,url:ld,poster:cd},{id:`builtin:video:bloom`,name:`bloom`,url:ad,poster:id}],pd=dd.map(e=>({...e,variants:ud.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:yd(bd(e.id,t,!1)),lightUrl:yd(bd(e.id,t,!0))}))})),md=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>ud.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:yd(xd(e.id,t,!1)),lightUrl:yd(xd(e.id,t,!0))}))),hd=new Map([...pd.flatMap(e=>e.variants),...md].map(e=>[e.id,e])),gd=new Map(fd.map(e=>[e.id,e]));function _d(e,t=`dark`){if(gd.has(e))return gd.get(e).url;let n=hd.get(e)??hd.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function vd(e){return gd.has(e)}function yd(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function bd(e,t,n){return e===`dunes`?Dd(t,n):e===`tide`?Od(t,n):Ed(t,n)}function xd(e,t,n){return e===`skyline`?Cd(t,n):e===`orbit`?wd(t,n):Sd(t,n)}function Sd({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Cd({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function wd({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Td(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Td(e),[o,s,c]=Td(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Ed({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Dd({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Od({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var kd=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Ad(e){return kd.test(e)}function jd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=ce(i),o=n?.startsWith(`builtin:`)?_d(n,t):r??a,s=r===null?i===null?n!==null&&vd(n):Ad(i):Ad(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??z().backgroundBlur}px) saturate(${e?.backgroundSaturation??z().backgroundSaturation}%) brightness(${e?.backgroundBrightness??z().backgroundBrightness}%)`;return(0,Z.jsxs)(Md,{"aria-hidden":!0,children:[s?(0,Z.jsx)(Pd,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,Z.jsx)(Nd,{src:o,style:{filter:l}}),(0,Z.jsx)(Fd,{})]})}var Md=k.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Nd=k.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Pd=k.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Fd=k.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Id({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=T(),s=(0,W.useRef)(null),[c,l]=(0,W.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,W.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,bi.createPortal)((0,Z.jsx)(Bd,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Z.jsxs)(Vd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Z.jsx)(Hd,{children:o(`protected_folder`)}),(0,Z.jsx)(Ud,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Z.jsx)(Wd,{children:t.map(e=>(0,Z.jsxs)(Gd,{children:[(0,Z.jsx)(Kd,{children:e.path}),(0,Z.jsx)(qd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Z.jsx)(Jd,{children:Ld(o,u,r??!1)}),(0,Z.jsx)(Yd,{children:Rd(o,u)}),(0,Z.jsx)(Xd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Z.jsxs)(Zd,{children:[(0,Z.jsx)(Qd,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Z.jsx)($d,{disabled:c>0,onClick:a,type:`button`,children:c>0?zd(o,u,c):zd(o,u,0)})]})]})}),document.body)}function Ld(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Rd(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function zd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Bd=k.div`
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
`,Vd=k.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,Hd=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ud=k.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Wd=k.div`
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
`,Gd=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Kd=k.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,qd=k.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Jd=k.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Yd=k.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Xd=k.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Zd=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Qd=k.button`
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
`,$d=k.button`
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
`;function ef(){let e=T(),[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=(0,W.useRef)(null);(0,W.useEffect)(()=>(Ke(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ke(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,W.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,bi.createPortal)((0,Z.jsx)(tf,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Z.jsxs)(nf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Z.jsx)(rf,{children:e(`notice`)}),(0,Z.jsx)(af,{children:t}),(0,Z.jsx)(of,{children:(0,Z.jsx)(sf,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var tf=k.div`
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
`,nf=k.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,rf=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,af=k.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,of=k.div`
    display: flex;
    justify-content: flex-end;
`,sf=k.button`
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
`;function cf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=T(),a=(0,W.useRef)(null),o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,W.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,W.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,bi.createPortal)((0,Z.jsxs)(lf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ha).map(n=>(0,Z.jsx)(uf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ha[n](16)},n)),(0,Z.jsx)(uf,{onClick:async()=>{let e=await ai([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Z.jsx)(ln,{size:13})}),r&&(0,Z.jsx)(uf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Z.jsx)(Tn,{size:12})})]}),document.body)]})}var lf=k.div`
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
`,uf=k.button`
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
`,df=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function ff({request:e}){let t=T(),n=(0,W.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,W.useState)(`general`),[s,c]=(0,W.useState)(e.items[0]),[l,u]=(0,W.useState)(s.name),[d,f]=(0,W.useState)(Cf(s,`ReadOnly`)),[p,m]=(0,W.useState)(Cf(s,`Hidden`)),[g,_]=(0,W.useState)(Cf(s,`Archive`)),[y,b]=(0,W.useState)(s.unixModeValue??0),[x,S]=(0,W.useState)(!1),[C,w]=(0,W.useState)(null),[ee,E]=(0,W.useState)(null),[te,D]=(0,W.useState)(!1),ne=(0,W.useRef)(!1),[O,k]=(0,W.useState)(null),[re,ie]=(0,W.useState)(0),[ae,A]=(0,W.useState)(``),[oe,j]=(0,W.useState)([]),[se,ce]=(0,W.useState)({}),[le,ue]=(0,W.useState)(!1),[de,fe]=(0,W.useState)(!1),[pe,me]=(0,W.useState)(!1),M=(0,W.useRef)(!1),N=r&&!s.error,he=r&&!s.directory&&!s.error,ge=N&&l.trim()!==s.name,P=N&&i&&(d!==Cf(s,`ReadOnly`)||p!==Cf(s,`Hidden`)||!s.directory&&g!==Cf(s,`Archive`)),_e=N&&!i&&y!==(s.unixModeValue??0),ve=N&&!i&&(_e||le&&s.directory),ye=O!==null&&!vf(oe,O.tags),be=O!==null&&re!==O.rating,xe=O!==null&&ae!==(O.comment??``),F=O!==null&&!yf(se,O.colors),Se=ye||be||xe||F,Ce=ge||P||ve||Se,we=e=>{c(e),u(e.name),f(Cf(e,`ReadOnly`)),m(Cf(e,`Hidden`)),_(Cf(e,`Archive`)),b(e.unixModeValue??0)},Te=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(ge){let n=await ir(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(P||ve){let n=await Un({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?le:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(Se){if(!await Gn({path:e,tags:ye?oe:void 0,rating:be?re:void 0,comment:xe?ae:void 0,colors:F?se:void 0}))return w(t(`could_not_change_the_properties`)),!1;k({tags:[...oe],rating:re,comment:ae.length>0?ae:null,editable:!0,allTags:(O?.allTags??[]).map(e=>({...e,color:se[e.name]??e.color})),colors:{...se}})}if(ge&&!P&&!_e){let t=await q(e);t&&we(t)}return!0}finally{S(!1)}},Ee=()=>Bn(),De=async()=>{await Te()&&Ee()};(0,W.useEffect)(()=>{a===`hashes`&&!ne.current&&he&&(ne.current=!0,D(!0),Hn(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>D(!1)))},[a,he,s.path]),(0,W.useEffect)(()=>{a===`details`&&!M.current&&r&&(M.current=!0,Wn(s.path).then(e=>{e&&(k(e),ie(e.rating),A(e.comment??``),j(e.tags),ce(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await q(s.path);e&&we(e)},I=async e=>{if(me(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await ze(n,r,i)?(c(e=>({...e,iconSource:i})),ke()):w(t(`could_not_change_the_properties`))};return(0,W.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),Bn()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,bi.createPortal)((0,Z.jsx)(Tf,{onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,Z.jsxs)(Ef,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Z.jsx)(Df,{children:r?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(kf,{disabled:!N,onClick:()=>me(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,Z.jsx)(Sf,{info:s})}),pe&&(0,Z.jsx)(cf,{allowDefault:!0,onClose:()=>me(!1),onPick:e=>void I(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Z.jsxs)(Af,{children:[(0,Z.jsx)(Mf,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,Z.jsx)(Nf,{children:ni(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(kf,{children:(0,Z.jsx)(V,{size:30})}),(0,Z.jsxs)(Af,{children:[(0,Z.jsx)(jf,{children:t(`count_items`,{count:e.items.length})}),(0,Z.jsx)(Nf,{children:t(`selection`)})]})]})}),(0,Z.jsx)(Pf,{}),r&&(0,Z.jsxs)(Ff,{role:`tablist`,children:[(0,Z.jsx)(If,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Z.jsx)(If,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,Z.jsx)(If,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Z.jsx)(If,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Z.jsxs)(Lf,{children:[r?s.error?(0,Z.jsx)(Ap,{children:s.error}):a===`general`?(0,Z.jsx)(pf,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:N,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,Z.jsx)(mf,{info:s,editable:N&&O!==null,allTags:O?.allTags??[],tags:oe,colors:se,rating:re,comment:ae,onTags:j,onColors:ce,onRating:ie,onComment:A}):a===`hashes`?(0,Z.jsx)(hf,{hashes:ee,hashing:te}):(0,Z.jsx)(gf,{info:s,mode:y,recursive:le,advanced:de,onAdvanced:fe,onRecursive:ue,onChange:b}):(0,Z.jsx)(Ep,{children:e.items.map(e=>(0,Z.jsxs)(Dp,{children:[(0,Z.jsx)(Op,{title:e.path,children:e.name}),(0,Z.jsx)(kp,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,Z.jsx)(Ap,{children:C})]}),(0,Z.jsx)(Pf,{}),(0,Z.jsxs)(jp,{children:[i&&(0,Z.jsx)(Np,{onClick:()=>void dr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Z.jsx)(Mp,{}),(0,Z.jsx)(Pp,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,Z.jsx)(Pp,{disabled:x,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,Z.jsx)(Pp,{disabled:x||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function pf({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=T(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Z.jsxs)(zf,{children:[(0,Z.jsxs)(Bf,{children:[(0,Z.jsx)(Vf,{children:d(`general`)}),(0,Z.jsx)(Hf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,Z.jsx)(Ht,{size:12})})]}),(0,Z.jsxs)(Rf,{children:[(0,Z.jsx)(bf,{label:d(`type`),value:ni(e.name,e.directory,e.linkTarget,d)}),(0,Z.jsx)(bf,{label:d(`location`),value:f,wrap:!0}),(0,Z.jsx)(bf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Z.jsx)(bf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Z.jsx)(bf,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,Z.jsx)(bf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Z.jsx)(bf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Z.jsx)(bf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,Z.jsx)(bf,{label:d(`attributes`),value:(0,Z.jsxs)(hp,{children:[(0,Z.jsx)(xf,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,Z.jsx)(xf,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,Z.jsx)(xf,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,Z.jsx)(bf,{label:d(`attributes`),value:e.attributes.map(e=>wf(d,e)).join(`, `)||`—`}),(0,Z.jsx)(bf,{label:d(`created`),value:(0,Z.jsx)(_f,{value:e.created})}),(0,Z.jsx)(bf,{label:d(`modified`),value:(0,Z.jsx)(_f,{value:e.modified})}),(0,Z.jsx)(bf,{label:d(`accessed`),value:(0,Z.jsx)(_f,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Z.jsxs)(Wf,{children:[(0,Z.jsxs)(Gf,{children:[(0,Z.jsx)(`span`,{children:d(`free_space`)}),(0,Z.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,Z.jsx)(Kf,{children:(0,Z.jsx)(qf,{$tone:t(m),$width:Math.round(m*100)})}),(0,Z.jsxs)(Jf,{children:[Math.round((1-m)*100),`%`]})]})]})}function mf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=T(),[f,p]=(0,W.useState)(``),[m,h]=(0,W.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Z.jsxs)(zf,{children:[(0,Z.jsx)(Bf,{children:(0,Z.jsx)(Vf,{children:d(`details`)})}),(0,Z.jsxs)(Rf,{children:[(0,Z.jsx)(bf,{label:d(`type`),value:ni(e.name,e.directory,e.linkTarget,d)}),(0,Z.jsx)(bf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Z.jsx)(bf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Z.jsx)(bf,{label:d(`permissions`),value:(0,Z.jsx)(_p,{children:e.unixMode})})]}),(0,Z.jsxs)(Yf,{children:[(0,Z.jsx)(Xf,{children:d(`tags`)}),_.length>0&&(0,Z.jsx)(Qf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Z.jsxs)($f,{children:[(0,Z.jsx)(ho,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Z.jsxs)(ep,{$color:n,$ink:Io(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Z.jsx)(Ut,{size:10}),(0,Z.jsx)(`span`,{children:e})]})]},e)})}),(0,Z.jsxs)(Zf,{children:[(0,Z.jsx)(ho,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Z.jsx)(tp,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Z.jsxs)(np,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Z.jsx)(ln,{size:11}),d(`add`)]})]})]}),(0,Z.jsxs)(Yf,{children:[(0,Z.jsx)(Xf,{children:d(`rating`)}),(0,Z.jsx)(rp,{children:[1,2,3,4,5].map(e=>(0,Z.jsx)(ip,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Z.jsx)(an,{size:16})},e))})]}),(0,Z.jsxs)(Yf,{children:[(0,Z.jsx)(Xf,{children:d(`comment`)}),(0,Z.jsx)(ap,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function hf({hashes:e,hashing:t}){let n=T(),[r,i]=(0,W.useState)(``);if(t||!e)return(0,Z.jsxs)(vp,{children:[n(`calculating`),`…`]});if(e.error)return(0,Z.jsx)(Ap,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(Rf,{children:a.map(e=>(0,Z.jsx)(bf,{label:e.name,value:(0,Z.jsxs)(yp,{children:[(0,Z.jsx)(bp,{children:e.value}),(0,Z.jsx)(xp,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,Z.jsx)(U,{size:11})})]}),wrap:!0},e.name))}),(0,Z.jsxs)(Sp,{children:[(0,Z.jsx)(Cp,{children:n(`paste_a_hash_to_compare`)}),(0,Z.jsx)(wp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Z.jsx)(Tp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function gf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=T(),c=(0,W.useMemo)(()=>df.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>df.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=df.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Z.jsxs)(zf,{children:[(0,Z.jsx)(Bf,{children:(0,Z.jsx)(Vf,{children:s(`permissions`)})}),(0,Z.jsxs)(Rf,{children:[(0,Z.jsx)(bf,{label:s(`permissions`),value:(0,Z.jsx)(_p,{children:c})}),e.owner&&(0,Z.jsx)(bf,{label:s(`owner`),value:e.owner}),e.group&&(0,Z.jsx)(bf,{label:s(`group`),value:e.group})]}),(0,Z.jsxs)(Yf,{children:[(0,Z.jsx)(Xf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Z.jsxs)(op,{children:[(0,Z.jsx)(sp,{children:s(e)}),(0,Z.jsx)(cp,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Z.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Z.jsxs)(Yf,{children:[(0,Z.jsxs)(lp,{onClick:()=>i(!r),type:`button`,children:[(0,Z.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Z.jsxs)(up,{children:[(0,Z.jsx)(fp,{}),(0,Z.jsx)(fp,{children:s(`read`)}),(0,Z.jsx)(fp,{children:s(`write`)}),(0,Z.jsx)(fp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Z.jsxs)(dp,{children:[(0,Z.jsx)(fp,{children:s(e)}),df.filter(t=>t.group===e).map(e=>(0,Z.jsx)(fp,{children:(0,Z.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Z.jsx)(Yf,{children:(0,Z.jsx)(xf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function _f({value:e}){let t=(0,W.useSyncExternalStore)(fe,Oe),n=d(e),r=o(e,t);return(0,Z.jsxs)(`span`,{children:[n,r!==n&&(0,Z.jsxs)(Uf,{children:[` · `,r]})]})}function vf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function yf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function bf({label:e,value:t,wrap:n=!1}){return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(pp,{children:e}),(0,Z.jsx)(mp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function xf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Z.jsxs)(gp,{$disabled:t,children:[(0,Z.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Sf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=L(n),i=xe(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Z.jsx)(ti,{name:t.slice(5),size:30}):r?(0,Z.jsx)(Of,{alt:``,src:r}):i?(0,Z.jsx)(Of,{alt:``,src:i}):e.directory?(0,Z.jsx)(V,{size:30}):(0,Z.jsx)($t,{size:30})}function Cf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function wf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Tf=k.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${nt}
`,Ef=k.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,Df=k.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Of=k.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,kf=k.button`    display: grid;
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
`,Af=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,jf=k.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mf=k.input`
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
`,Nf=k.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pf=k.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Ff=k.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,If=k.button`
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
`,Lf=k.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Rf=k.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,zf=k.div`
    display: flex;
    flex-direction: column;
`,Bf=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Vf=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Hf=k.button`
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
`,Uf=k.span`
    color: var(--text-muted);
`,Wf=k.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Gf=k.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Kf=k.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,qf=k.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Jf=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Yf=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Xf=k.div`
    color: var(--text-muted);
    font-size: 11px;
`,Zf=k.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Qf=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,$f=k.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,ep=k.button`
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
`,tp=k.input`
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
`,np=k.button`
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
`,rp=k.div`
    display: flex;
    gap: 2px;
`,ip=k.button`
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
`,ap=k.textarea`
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
`,op=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,sp=k.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,cp=k.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,lp=k.button`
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
`,up=k.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,dp=k.div`
    display: contents;
`,fp=k.div`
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
`,pp=k.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,mp=k.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,hp=k.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,gp=k.label`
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
`,_p=k.span`
    font-family: var(--font-mono);
`,vp=k.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,yp=k.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,bp=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,xp=k.button`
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
`,Sp=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Cp=k.span`
    color: var(--text-muted);
    font-size: 11px;
`,wp=k.input`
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
`,Tp=k.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Ep=k.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Dp=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Op=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kp=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Ap=k.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,jp=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Mp=k.div`
    flex: 1;
`,Np=k.button`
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
`,Pp=k.button`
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
`,Fp=`yafm.conflicts.last`;function Ip(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Lp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=T(),c=(r?Ip(Re(Fp)):null)??Ip(n),[l,u]=(0,W.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,W.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,W.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,bi.createPortal)((0,Z.jsx)(zp,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Z.jsxs)(Bp,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Z.jsxs)(Vp,{children:[(0,Z.jsx)(Hp,{children:a??s(`copy_conflicts`)}),(0,Z.jsx)(Up,{children:o??(0,Z.jsxs)(Z.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Z.jsxs)(Yp,{children:[(0,Z.jsx)(Xp,{children:s(`apply_to_all`)}),(0,Z.jsx)(am,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Z.jsx)(am,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,Z.jsx)(am,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,Z.jsx)(Wp,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Z.jsxs)(Gp,{children:[(0,Z.jsxs)(Kp,{children:[(0,Z.jsxs)(qp,{title:e.source,children:[(0,Z.jsx)(Rp,{directory:e.directory,path:e.source}),(0,Z.jsx)(Zp,{children:e.name})]}),(0,Z.jsx)(Jp,{children:`→`}),(0,Z.jsxs)(qp,{title:e.destination,children:[(0,Z.jsx)(Rp,{directory:e.directory,path:e.destination}),(0,Z.jsx)(Zp,{children:e.name})]}),e.samePath?(0,Z.jsx)($p,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Z.jsx)(Qp,{$older:!1,$newer:!1}):(0,Z.jsx)(Qp,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Z.jsxs)(em,{children:[(0,Z.jsx)(`span`,{}),(0,Z.jsx)(tm,{children:s(`source`)}),(0,Z.jsx)(tm,{children:s(`destination`)}),(0,Z.jsxs)(nm,{children:[s(`modified`),n&&(0,Z.jsxs)(Z.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Z.jsx)(rm,{$new:a,children:d(e.sourceModified)}),(0,Z.jsx)(rm,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,Z.jsxs)(nm,{children:[s(`created`),r&&(0,Z.jsxs)(Z.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Z.jsx)(rm,{$new:o,children:d(e.sourceCreated)}),(0,Z.jsx)(rm,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(nm,{children:s(`size`)}),(0,Z.jsx)(rm,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,Z.jsx)(rm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,Z.jsxs)(im,{children:[(0,Z.jsx)(am,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Z.jsx)(am,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Z.jsx)(am,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Z.jsxs)(om,{children:[(0,Z.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Z.jsx)(sm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Z.jsx)($p,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Z.jsxs)(cm,{children:[(0,Z.jsx)(lm,{}),(0,Z.jsx)(um,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Z.jsx)(um,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Ee(Fp,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Rp({path:e,directory:t}){let n=xe(e??null,t);return n?(0,Z.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Z.jsx)(V,{size:22}):(0,Z.jsx)($t,{size:22})}var zp=k.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${nt}
`,Bp=k.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,Vp=k.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Hp=k.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Up=k.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Wp=k.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Gp=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Kp=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,qp=k.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Jp=k.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Yp=k.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Xp=k.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Zp=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qp=k.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,$p=k.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,em=k.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,tm=k.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,nm=k.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,rm=k.span`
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
`,im=k.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,am=k.button`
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
`,om=k.div`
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
`,sm=k.button`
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
`,cm=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,lm=k.div`
    flex: 1;
`,um=k.button`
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
`;function dm(){let e=T(),[t,n]=(0,W.useState)(null);(0,W.useEffect)(()=>E.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Z.jsx)(Je,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function fm(){let e=T(),[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(``),a=(0,W.useRef)(null),o=(0,W.useRef)(null);(0,W.useEffect)(()=>(Ge((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Ge(null)),[]),(0,W.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,bi.createPortal)((0,Z.jsx)(pm,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Z.jsxs)(mm,{role:`dialog`,"aria-modal":`true`,children:[(0,Z.jsx)(hm,{children:e(`archive_password`)}),(0,Z.jsx)(gm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Z.jsx)(_m,{title:t.archive,children:t.archive}),(0,Z.jsx)(vm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Z.jsxs)(ym,{children:[(0,Z.jsx)(bm,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Z.jsx)(xm,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var pm=k.div`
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
`,mm=k.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${st}
`,hm=k.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,gm=k.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,_m=k.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vm=k.input`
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
`,ym=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,bm=k.button`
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
`,xm=k(bm)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Sm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=T(),v=(0,W.useRef)(null),y=c??_(`search_this_folder`);(0,W.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Z.jsxs)(Cm,{children:[(0,Z.jsx)(nn,{}),(0,Z.jsx)(wm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Tm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Z.jsx)(Em,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Z.jsx)(Ut,{size:12})}),(0,Z.jsx)(Em,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Z.jsx)(Kt,{size:12})}),(0,Z.jsx)(Em,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Z.jsx)(Kt,{size:12})})]}),(0,Z.jsx)(Dm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Z.jsx)(Dm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Z.jsx)(Om,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Z.jsx)(B,{size:12}):(0,Z.jsx)(en,{size:12})}),(0,Z.jsx)(Em,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Z.jsx)(Tn,{size:12})})]})}var Cm=k.div`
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
`,wm=k.input`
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
`,Tm=k.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Em=k.button`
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
`,Dm=k.button`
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
`,Om=k(Dm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function km({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=T(),s=Yr(),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(``),[f,p]=(0,W.useState)([]),[m,h]=(0,W.useState)(0),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(!Ms(e)){x(null);return}let t=Ns(e);if(!t){x(null);return}let n=!0;return Es().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,W.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,W.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,W.useEffect)(()=>{c&&S.current?.select()},[c]),(0,W.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,W.useEffect)(()=>{if(!c){p([]);return}let e=Nm(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{N(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,W.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Z.jsxs)(zm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Z.jsxs)(Um,{children:[(0,Z.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?te(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,Z.jsx)(Wm,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Z.jsx)(Tn,{size:12})}),(0,Z.jsx)(Wm,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Z.jsx)(Ut,{size:14})})]}),f.length>0&&g&&(0,bi.createPortal)((0,Z.jsx)(Bm,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Z.jsxs)(Vm,{$active:t===m,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Z.jsx)(qo,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Z.jsx)(Hm,{children:e.name})]},e.path))}),document.body)]});let D=t?[{label:t,path:e,icon:n}]:Am(e,b)??Mm(e,s.places);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Pm,{onClick:ee,title:o(`click_to_type_a_path`),children:D.map((t,n)=>(0,Z.jsxs)(Fm,{$last:n===D.length-1,children:[n>0&&(0,Z.jsx)(Lm,{children:(0,Z.jsx)(Kt,{size:9})}),(0,Z.jsxs)(Rm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Z.jsx)(Im,{children:(0,Z.jsx)(qa,{place:t.place,size:13})}):t.icon&&(0,Z.jsx)(Im,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Z.jsx)(Ie,{items:[{label:o(`open`),icon:(0,Z.jsx)(Zt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Z.jsx)(ln,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Z.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Zu(v.path)?[{label:o(`open_with`),icon:(0,Z.jsx)(Et,{size:14}),onSelect:()=>void pr(v.path)},{label:o(`properties`),icon:(0,Z.jsx)(yt,{size:14}),onSelect:()=>void ur([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Am(e,t){let n=Ns(e);if(!n)return null;let r=Ps(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Z.jsx)(bn,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function jm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Mm(e,t){let r=jm(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function Nm(e){if(Zu(e)||Ms(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Pm=k.div`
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
`,Fm=k.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Im=k.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Lm=k.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Rm=k.button`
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
`,zm=k.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Bm=k.div`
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
`,Vm=k.button`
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
`,Hm=k.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Um=k.div`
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
`,Wm=k.button`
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
`;function Gm({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,W.useState)([]),x=T(),[S,C]=(0,W.useState)(null),w=Yr();(0,W.useEffect)(()=>{qe().then(e=>{C(e),b(Wa(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,W.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),te=s===`files`;return(0,Z.jsxs)($m,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Z.jsxs)(eh,{children:[!f.includes(`home`)&&(0,Z.jsxs)(ah,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Ir(e)),title:x(`overview`),type:`button`,children:[(0,Z.jsx)(Pt,{}),(0,Z.jsx)(sh,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,Z.jsxs)(ah,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Ir(e)),title:x(`recycle_bin`),type:`button`,children:[(0,Z.jsx)(En,{}),(0,Z.jsx)(sh,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,Z.jsxs)(ah,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Ir(e)),title:x(`gallery`),type:`button`,children:[(0,Z.jsx)(Mt,{}),(0,Z.jsx)(sh,{children:x(`gallery`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,Z.jsxs)(nh,{children:[(0,Z.jsxs)(ah,{as:`div`,$active:!1,children:[(0,Z.jsx)(oh,{children:(0,Z.jsx)(Ka,{panel:e,size:16})}),(0,Z.jsx)(sh,{children:x(e.title)})]}),(0,Z.jsx)(rh,{children:(0,Z.jsxs)(ih,{children:[e.kind===`quick`&&ee(e).map(e=>(0,Z.jsxs)(ah,{$active:te&&n(o,e.path),"data-sidebar-active":te&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Ir(t)),title:e.path,type:`button`,children:[(0,Z.jsx)(qa,{place:e}),(0,Z.jsx)(sh,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Xr(w,e.path);return(0,Z.jsxs)(ah,{$active:te&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Ir(t)):void Ne(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,Z.jsx)(qa,{place:t}):(0,Z.jsx)(qo,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Z.jsx)(sh,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,Z.jsx)(Jm,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Z.jsxs)(ah,{$active:te&&n(o,e.name),onClick:t=>g(e.name,Ir(t)),title:e.name,type:`button`,children:[(0,Z.jsx)(vt,{}),(0,Z.jsxs)(sh,{children:[u(e),(0,Z.jsxs)(ch,{children:[h(e.freeSpace),` free`]}),(0,Z.jsx)(lh,{children:(0,Z.jsx)(uh,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,Z.jsx)(Xm,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,Z.jsx)(Ym,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,Z.jsx)(Zm,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,Z.jsx)(th,{children:(0,Z.jsxs)(ah,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Ir(e)),title:x(`settings`),type:`button`,children:[(0,Z.jsx)(yt,{}),(0,Z.jsx)(sh,{children:x(`settings`)})]})})]})}var Km=10,qm=40;function Jm({historyVersion:e=0,onNavigate:t}){let n=T(),[r,i]=(0,W.useState)(null),a=Yr();return(0,W.useEffect)(()=>{M().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Xr(a,e.path);return(0,Z.jsxs)(ah,{$active:!1,onClick:n=>t(e.path,Ir(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Z.jsx)(qa,{place:r}):(0,Z.jsx)(qo,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Z.jsx)(sh,{children:r?.name||e.name})]},e.path)})}function Ym({onNavigate:e}){let t=T(),[n,r]=(0,W.useState)(null);(0,W.useEffect)(()=>{Es().then(r,()=>r([]))},[]),(0,W.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&Es().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Z.jsx)(ah,{as:`div`,$active:!1,children:(0,Z.jsx)(sh,{children:t(`nothing_is_shared_yet`)})}):(0,Z.jsx)(Z.Fragment,{children:i.map(({peer:t,share:n})=>(0,Z.jsxs)(ah,{$active:!1,onClick:r=>e(Ps(t.id,n.id),Ir(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Z.jsx)(bn,{size:16}),(0,Z.jsxs)(sh,{children:[n.name,(0,Z.jsx)(ch,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Xm({favorites:e,onNavigate:t}){let n=T(),r=Yr();return e.length===0?(0,Z.jsx)(ah,{as:`div`,$active:!1,children:(0,Z.jsx)(sh,{children:n(`no_favorites_yet`)})}):(0,Z.jsx)(Z.Fragment,{children:e.map(e=>{let n=Xr(r,e.path);return(0,Z.jsxs)(ah,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Ir(n)):void Ne(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Z.jsx)(qa,{place:n}):(0,Z.jsx)(qo,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Z.jsx)(sh,{children:n?.name||e.name})]},e.path)})})}function Zm({path:e,onNavigate:t}){let[r,i]=(0,W.useState)(null);(0,W.useEffect)(()=>{e&&(i(null),N(e,!1).then(i,()=>i(null)))},[e]),(0,W.useEffect)(()=>{if(e&&E.available)return E.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&N(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Km),s=a.filter(e=>!e.isDirectory).slice(0,qm);return(0,Z.jsxs)(Z.Fragment,{children:[o.map(e=>(0,Z.jsx)(Qm,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,Z.jsx)(Qm,{entry:e,onNavigate:t},e.fullPath))]})}function Qm({entry:e,onNavigate:t}){let n=Yr(),r=Xr(n,e.fullPath);return(0,Z.jsxs)(ah,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Ir(n)):void Ne(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Z.jsx)(qa,{place:r}):(0,Z.jsx)(qo,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Z.jsx)(sh,{children:r?.name||e.name})]})}var $m=k.aside`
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

    &:not(:hover):not(:focus-within) ${()=>ch},
    &:not(:hover):not(:focus-within) ${()=>lh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,eh=k.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,th=k(eh)`
    margin-top: auto;
`,nh=k.div`
    display: flex;
    flex-direction: column;
`,rh=k.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${$m}:hover ${nh}:hover > &,
    ${$m}:focus-within ${nh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,ih=k.div`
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
`,ah=k.button`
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
`,oh=k.span`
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
`,sh=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ch=k.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,lh=k.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,uh=k.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function dh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=rd(),s=(0,W.useRef)(null),c=r;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,Z.jsxs)(fh,{ref:s,children:[(0,Z.jsx)(ph,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Z.jsx)(rn,{size:15})}),n&&(0,Z.jsxs)(mh,{children:[(0,Z.jsxs)(hh,{children:[(0,Z.jsxs)(gh,{children:[(0,Z.jsx)(rn,{size:12}),a(`recently_closed_tabs`)]}),(0,Z.jsx)(_h,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),e.length===0?(0,Z.jsx)(Ch,{children:a(`no_recently_closed_tabs`)}):(0,Z.jsx)(vh,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=$u(n);return(0,Z.jsxs)(yh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Z.jsx)(td,{location:n}),(0,Z.jsxs)(bh,{children:[(0,Z.jsx)(xh,{children:o(n)}),(0,Z.jsx)(Sh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var fh=k.div`
    position: relative;
    display: flex;
`,ph=k.button`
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
`,mh=k.div`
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
`,hh=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,gh=k.span`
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
`,_h=k.button`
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
`,vh=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,yh=k.button`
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
`,bh=k.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,xh=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sh=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ch=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,wh=k.span`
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
`;function Th({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=(0,W.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,W.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,Z.jsxs)(Dh,{ref:o,children:[(0,Z.jsxs)(Oh,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,Z.jsx)(Xt,{size:13}),c>0&&(0,Z.jsx)(wh,{children:c>9?`9+`:c})]}),n&&(0,Z.jsxs)(kh,{children:[(0,Z.jsxs)(Ah,{children:[(0,Z.jsxs)(jh,{children:[(0,Z.jsx)(Xt,{size:12}),a(`status_center`)]}),(0,Z.jsxs)(Mh,{children:[(0,Z.jsx)(Nh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,Z.jsx)(Ph,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]})]}),e.length===0?(0,Z.jsx)(Ih,{children:a(`no_operations_yet`)}):(0,Z.jsx)(Fh,{children:e.map(e=>(0,Z.jsx)(Eh,{task:e},e.id))})]})]})}function Eh({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,Z.jsxs)(Lh,{children:[(0,Z.jsxs)(Rh,{children:[(0,Z.jsx)(zh,{$state:e.state,children:e.state===`done`?(0,Z.jsx)(Ut,{size:10}):e.state===`failed`?(0,Z.jsx)(Tn,{size:10}):(0,Z.jsx)(Bh,{})}),(0,Z.jsx)(Vh,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,Z.jsxs)(Hh,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,Z.jsxs)(Hh,{children:[e.done,` / `,e.total]})]}),i&&(0,Z.jsx)(Uh,{children:(0,Z.jsx)(Wh,{$percent:r,$indeterminate:t===0})}),e.error&&(0,Z.jsx)(Gh,{children:e.error})]})}var Dh=k.div`
    position: relative;
    display: flex;
`,Oh=k.button`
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
`,kh=k.div`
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
`,Ah=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jh=k.span`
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
`,Mh=k.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Nh=k.button`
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
`,Ph=k.button`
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
`,Fh=k.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Ih=k.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Lh=k.div`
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
`,Rh=k.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,zh=k.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Bh=k.span`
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
`,Vh=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hh=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Uh=k.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Wh=k.div`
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
`,Gh=k.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Kh(){if(!E.available)return[];try{return(await $e.readBlock(`/history`)).rows.map(e=>{let t=Jh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function qh(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function Jh(e){return typeof e==`string`?e:``}function Yh({open:e,onOpenChange:t,shortcut:n=``}){let r=T(),[i,a]=(0,W.useState)([]),[o,s]=(0,W.useState)(!1),c=(0,W.useRef)(null),l=t,u=()=>void Kh().then(a,()=>a([]));(0,W.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await qh(e),u()}finally{s(!1)}};return(0,Z.jsxs)(Qh,{ref:c,children:[(0,Z.jsx)($h,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Z.jsx)(un,{size:14})}),e&&(0,Z.jsxs)(eg,{children:[(0,Z.jsxs)(tg,{children:[(0,Z.jsxs)(ng,{children:[(0,Z.jsx)(un,{size:12}),r(`history`)]}),(0,Z.jsx)(rg,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),i.length===0?(0,Z.jsx)(fg,{children:r(`no_operations_yet`)}):(0,Z.jsx)(ig,{children:i.map(e=>(0,Z.jsxs)(ag,{children:[(0,Z.jsxs)(og,{children:[(0,Z.jsxs)(sg,{children:[(0,Z.jsx)(Zh,{label:e.label}),Xh(r,e.label)]}),(0,Z.jsx)(cg,{children:m(e.at)})]}),e.paths.length>0&&(0,Z.jsxs)(lg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Z.jsx)(ug,{children:(0,Z.jsx)(dg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Xh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Zh({label:e}){return e.startsWith(`delete`)?(0,Z.jsx)(En,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Z.jsx)(U,{size:13}):e.startsWith(`rename`)?(0,Z.jsx)(sn,{size:13}):e.startsWith(`compress`)?(0,Z.jsx)(on,{size:13}):e.startsWith(`new`)?(0,Z.jsx)(ln,{size:13}):(0,Z.jsx)(Zt,{size:13})}var Qh=k.div`
    position: relative;
    display: flex;
`,$h=k.button`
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
`,eg=k.div`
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
`,tg=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ng=k.span`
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
`,rg=k.button`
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
`,ig=k.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,ag=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,og=k.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,sg=k.span`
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
`,cg=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,lg=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ug=k.div`
    display: flex;
    justify-content: flex-end;
`,dg=k.button`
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
`,fg=k.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,pg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(pg||{}),mg=[0,1],hg=[1,0],gg=[2,3],_g=[3,2],vg={L:mg,M:hg,Q:gg,H:_g},yg=/^\d*$/,bg=/^[A-Z0-9 $%*+./:-]*$/,xg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Sg=1,Cg=40,wg=3,Tg=3,Eg=40,Dg=10,Og=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],kg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Ag=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Sg||e>Cg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,pg.Timing),this.setFunctionModule(e,6,e%2==0,pg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Mg(r,e));this.setFunctionModule(8,7,Mg(r,6)),this.setFunctionModule(8,8,Mg(r,7)),this.setFunctionModule(7,8,Mg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Mg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Mg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Mg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Mg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,pg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,pg.Alignment)}setFunctionModule(e,t,n,r=pg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==qg(t,n))throw RangeError(`Invalid argument`);let r=kg[n[0]][t],i=Og[n[0]][t],a=Math.floor(Kg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Jg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Yg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Kg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Mg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Tg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Dg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function jg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Mg(e,t){return!!(e>>>t&1)}var Ng=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Pg=[1,10,12,14],Fg=[2,9,11,13],Ig=[4,8,16,16];function Lg(e,t){return e[Math.floor((t+7)/17)+1]}function Rg(e){let t=[];for(let n of e)jg(n,8,t);return new Ng(Ig,e.length,t)}function zg(e){if(!Hg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);jg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ng(Pg,e.length,t)}function Bg(e){if(!Ug(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=xg.indexOf(e.charAt(n))*45;r+=xg.indexOf(e.charAt(n+1)),jg(r,11,t)}return n<e.length&&jg(xg.indexOf(e.charAt(n)),6,t),new Ng(Fg,e.length,t)}function Vg(e){return e===``?[]:Hg(e)?[zg(e)]:Ug(e)?[Bg(e)]:[Rg(Gg(e))]}function Hg(e){return yg.test(e)}function Ug(e){return bg.test(e)}function Wg(e,t){let n=0;for(let r of e){let e=Lg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Gg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Kg(e){if(e<Sg||e>Cg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function qg(e,t){return Math.floor(Kg(e)/8)-Og[t[0]][e]*kg[t[0]][e]}function Jg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Xg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Xg(n,2)}return t}function Yg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Xg(t,e))}return n}function Xg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Zg(e,t,n=1,r=40,i=-1,a=!0){if(!(Sg<=n&&n<=r&&r<=Cg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=qg(o,t)*8,i=Wg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[hg,gg,_g])a&&s<=qg(o,e)*8&&(t=e);let c=[];for(let t of e){jg(t.mode[0],4,c),jg(t.numChars,Lg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=qg(o,t)*8;jg(0,Math.min(4,l-c.length),c),jg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)jg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Ag(o,t,u,i)}function Qg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Vg(e):Array.isArray(e)?[Rg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Zg(c,vg[n],i,a,o,r),u=$g({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function $g(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=pg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function e_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function t_(e,t={}){let n=Qg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${e_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${e_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function n_({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=T(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(null),d=r;(0,W.useEffect)(()=>{if(!t)return;let e=()=>void Ss().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,W.useEffect)(()=>{let e=()=>void Ss().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,Z.jsxs)(r_,{ref:u,children:[(0,Z.jsxs)(i_,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,Z.jsx)(bn,{size:15}),o&&o.shares.length>0&&(0,Z.jsx)(wh,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,Z.jsxs)(a_,{children:[(0,Z.jsxs)(o_,{children:[(0,Z.jsxs)(s_,{children:[(0,Z.jsx)(Wt,{size:12}),a(`share`)]}),(0,Z.jsx)(c_,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),(0,Z.jsxs)(l_,{children:[(0,Z.jsxs)(u_,{children:[(0,Z.jsx)(_n,{size:15}),(0,Z.jsxs)(`span`,{children:[(0,Z.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Z.jsx)(h_,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Z.jsx)(g_,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Z.jsxs)(__,{children:[(0,Z.jsxs)(v_,{children:[(0,Z.jsx)(y_,{title:e.path,children:e.name}),(0,Z.jsx)(x_,{disabled:c,onClick:()=>void f(()=>ws(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Z.jsx)(Tn,{size:10})})]}),(0,Z.jsx)(b_,{title:e.path,children:e.path}),(0,Z.jsxs)(S_,{children:[(0,Z.jsxs)(C_,{$active:e.mode===`client`,onClick:()=>void f(()=>Ts(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Z.jsx)(_n,{size:11}),a(`app`)]}),(0,Z.jsxs)(C_,{$active:e.mode===`web`,onClick:()=>void f(()=>Ts(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Z.jsx)(wt,{size:11}),a(`web`)]})]})]},e.id)),(0,Z.jsxs)(w_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Cs(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Z.jsx)(ln,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Z.jsxs)(T_,{children:[(0,Z.jsxs)(E_,{children:[(0,Z.jsx)(wt,{size:12}),a(`browser_access`)]}),(0,Z.jsxs)(f_,{children:[(0,Z.jsx)(p_,{children:o.urls.map(e=>(0,Z.jsx)(D_,{onClick:()=>void A(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Z.jsx)(d_,{value:o.preferredUrl})]}),(0,Z.jsx)(h_,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var r_=k.div`
    position: relative;
    display: flex;
`,i_=k.button`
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
`,a_=k.div`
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
`,o_=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,s_=k.span`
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
`,c_=k.button`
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
`,l_=k.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,u_=k.div`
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
`;function d_({value:e}){let t=T(),n=(0,W.useMemo)(()=>t_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Z.jsx)(m_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var f_=k.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,p_=k.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,m_=k.div`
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
`,h_=k.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,g_=k.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,__=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,v_=k.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,y_=k.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,b_=k.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x_=k.button`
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
`,S_=k.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,C_=k.button`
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
`,w_=k.button`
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
`,T_=k.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,E_=k.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,D_=k.button`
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
`;function O_(){let e=T();return(0,Z.jsx)(k_,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var k_=k.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function A_({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=T(),[u,d]=(0,W.useState)(!1),f=o??u,p=s??d,m=(0,W.useRef)(null);(0,W.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,W.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Js.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,Z.jsxs)(j_,{ref:m,children:[(0,Z.jsx)(M_,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,Z.jsx)(Ot,{size:14}):(0,Z.jsx)(Ct,{size:14})}),f&&(0,Z.jsxs)(N_,{children:[(0,Z.jsxs)(P_,{children:[(0,Z.jsx)(ht,{size:11}),l(`view`)]}),(0,Z.jsxs)(I_,{children:[(0,Z.jsxs)(L_,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Z.jsx)(Ct,{size:12}),` `,l(`list`)]}),(0,Z.jsxs)(L_,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Z.jsx)(Ot,{size:12}),` `,l(`grid`)]})]}),(0,Z.jsxs)(P_,{children:[(0,Z.jsx)(Ct,{size:11}),l(`list_icon_size`)]}),(0,Z.jsxs)(R_,{children:[(0,Z.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Z.jsxs)(z_,{children:[e.iconSize,`px`]})]}),(0,Z.jsxs)(P_,{children:[(0,Z.jsx)(Ot,{size:11}),l(`grid_size`)]}),(0,Z.jsxs)(R_,{children:[(0,Z.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Z.jsxs)(z_,{children:[e.gridSize,`px`]})]}),(0,Z.jsxs)(P_,{children:[(0,Z.jsx)(qt,{size:11}),l(`columns`),(0,Z.jsx)(O_,{}),(0,Z.jsx)(F_,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),Js.map(e=>(0,Z.jsxs)(B_,{children:[(0,Z.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,Z.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,Z.jsxs)(B_,{children:[(0,Z.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,Z.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,Z.jsxs)(P_,{children:[(0,Z.jsx)(en,{size:11}),l(`preview_panel`),(0,Z.jsx)(O_,{})]}),(0,Z.jsxs)(B_,{children:[(0,Z.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,Z.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var j_=k.div`
    position: relative;
    display: flex;
    height: 100%;
`,M_=k.button`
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
`,N_=k.div`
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
`,P_=k.div`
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
`,F_=k.button`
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
`,I_=k.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,L_=k.button`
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
`,R_=k.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,z_=k.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,B_=k.label`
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
`,V_=e=>(0,Z.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Z.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),H_=e=>(0,Z.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Z.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),U_=e=>(0,Z.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Z.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),W_=e=>(0,Z.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Z.jsx)(`path`,{d:`M2 5h6`})}),G_=e=>(0,Z.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Z.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),K_=e=>(0,Z.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Z.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Z.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function q_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:E,canDetails:D,onToggleDetails:ne,shortcuts:O,currentFolder:k}){let re=T(),ie=te(),ae=j(),[A,oe]=(0,W.useState)({left:!1,right:!1}),[se,ce]=(0,W.useState)(null),[le,ue]=(0,W.useState)(null),de=(0,W.useRef)(null),fe=(0,W.useRef)(null),pe=(0,W.useRef)(null),me=(0,W.useCallback)(()=>{let e=fe.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;oe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,W.useEffect)(()=>{me();let e=fe.current;if(!e)return;let t=new ResizeObserver(me);return t.observe(e),()=>t.disconnect()},[me,e.length]),(0,W.useEffect)(()=>()=>{de.current&&window.clearTimeout(de.current.timer)},[]),(0,W.useEffect)(()=>{pe.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let M=e=>fe.current?.scrollBy({left:e,behavior:`smooth`}),N=()=>{de.current&&window.clearTimeout(de.current.timer),de.current=null,ue(null)};return(0,Z.jsxs)(Z_,{children:[(0,Z.jsx)(Q_,{children:(0,Z.jsx)(_n,{size:19})}),(0,Z.jsxs)($_,{children:[A.left&&(0,Z.jsx)(tv,{onClick:()=>M(-180),title:re(`scroll_tabs_left`),type:`button`,children:(0,Z.jsx)(V_,{})}),(0,Z.jsx)(ev,{onScroll:me,onWheel:e=>{let t=fe.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:fe,children:e.map(e=>(0,Z.jsxs)(nv,{$active:e.id===t,$dragging:se===e.id,$dropTarget:le===e.id,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Xo(t.dataTransfer)||!J_(e)||(t.preventDefault(),de.current?.id===e.id))return;N(),ue(e.id);let n=window.setTimeout(()=>{i(e.id),de.current=null},500);de.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(de.current?.id===e.id||le===e.id)&&N()},onDragEnd:()=>{ce(null),N()},onDragOver:t=>{(se||Xo(t.dataTransfer)&&J_(e))&&(t.preventDefault(),Xo(t.dataTransfer)&&(t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`))},onDragStart:()=>ce(e.id),onDrop:t=>{if(t.preventDefault(),se)s(se,e.id);else if(J_(e)&&Xo(t.dataTransfer)){let{paths:n,move:r}=Zo(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ce(null),N()},onClick:()=>i(e.id),ref:e.id===t?pe:void 0,title:e.path||e.title,type:`button`,children:[(0,Z.jsx)(Y_,{tab:e}),(0,Z.jsx)(rv,{children:e.title}),e.partner&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(iv,{children:`|`}),(0,Z.jsx)(X_,{place:e.partner.place}),(0,Z.jsx)(rv,{children:e.partner.title})]}),(0,Z.jsx)(av,{"data-shortcut":zr(O.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:re(`close_tab`),children:(0,Z.jsx)(U_,{})})]},e.id))}),A.right&&(0,Z.jsx)(tv,{onClick:()=>M(180),title:re(`scroll_tabs_right`),type:`button`,children:(0,Z.jsx)(H_,{})}),(0,Z.jsx)(ov,{"data-shortcut":zr(O.newTab),onClick:o,title:re(`new_tab`),type:`button`,children:(0,Z.jsx)(ln,{size:13})})]}),(0,Z.jsx)(sv,{...ae}),(0,Z.jsxs)(cv,{children:[(0,Z.jsx)(uv,{$active:C,"data-shortcut":zr(O.splitView),disabled:!w,onClick:ee,title:re(C?`close_split_view`:`split_view`),type:`button`,children:(0,Z.jsx)(qt,{size:15})}),(0,Z.jsx)(uv,{$active:E,"data-shortcut":zr(O.detailsPanel),disabled:!D,onClick:ne,title:re(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Z.jsx)(ht,{size:15})}),(0,Z.jsxs)(lv,{$active:x,"data-shortcut":zr(O.fileTray),onClick:S,title:re(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Z.jsx)(It,{size:14}),b>0&&(0,Z.jsx)(wh,{children:b>9?`9+`:b})]}),(0,Z.jsx)(dh,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:zr(O.closedTabsPanel)}),(0,Z.jsx)(Yh,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:zr(O.historyPanel)}),(0,Z.jsx)(n_,{currentFolder:k,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:zr(O.sharePanel)}),(0,Z.jsx)(Th,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:zr(O.statusCenter)}),(0,Z.jsx)(A_,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:zr(O.viewMenu)}),(0,Z.jsx)(dv,{onClick:ie.minimize,title:re(`minimize`),type:`button`,children:(0,Z.jsx)(W_,{})}),(0,Z.jsx)(dv,{onClick:ie.toggleMaximize,title:ie.maximized?re(`restore`):re(`maximize`),type:`button`,children:ie.maximized?(0,Z.jsx)(K_,{}):(0,Z.jsx)(G_,{})}),(0,Z.jsx)(fv,{onClick:ie.close,title:re(`close`),type:`button`,children:(0,Z.jsx)(U_,{})})]})]})}function J_(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Y_({tab:e}){switch(e.kind){case`home`:return(0,Z.jsx)(Nt,{size:13});case`settings`:return(0,Z.jsx)(yt,{size:13});case`recycle`:return(0,Z.jsx)(En,{size:13});default:return e.archive?(0,Z.jsx)(on,{size:13}):(0,Z.jsx)(X_,{place:e.place})}}function X_({place:e}){return e?(0,Z.jsx)(qa,{place:e,size:13}):(0,Z.jsx)(V,{size:13})}var Z_=k.header`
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
`,Q_=k.span`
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
`,$_=k.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,ev=k.div`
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
`,tv=k.button`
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
`,nv=k.button`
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
`,rv=k.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,iv=k.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,av=k.span`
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
`,ov=k.button`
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
`,sv=k.div`
    flex: 1;
    min-width: 28px;
`,cv=k.div`
    display: flex;
    flex-shrink: 0;
`,lv=k.button`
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
`,uv=k.button`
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
`,dv=k.button`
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
`,fv=k(dv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function pv(){let[e,t]=(0,W.useState)(null),n=(0,W.useRef)(null),r=(0,W.useRef)(void 0);return(0,W.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,bi.createPortal)((0,Z.jsx)(mv,{tooltip:e}),document.body):null}function mv({tooltip:e}){let t=(0,W.useRef)(null),[n,r]=(0,W.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,W.useState)(()=>e.bottom+6);return(0,W.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Z.jsxs)(hv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Z.jsx)(gv,{children:e.text}),e.shortcut&&(0,Z.jsx)(_v,{children:e.shortcut})]})}var hv=k.div`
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
`,gv=k.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,_v=k.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,vv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function yv(e){return`"${e.replaceAll(`"`,``)}"`}function bv(e){let t=document.documentElement.style;for(let n of vv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${yv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function xv(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function Sv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=T(),a=(0,W.useRef)(null);return(0,W.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,bi.createPortal)((0,Z.jsx)(Cv,{children:(0,Z.jsxs)(wv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Z.jsxs)(Tv,{children:[(0,Z.jsx)(bn,{size:15}),i(`pair_for_sharing`)]}),(0,Z.jsx)(Ev,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Z.jsx)(Dv,{children:t}),(0,Z.jsx)(Ov,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Z.jsxs)(kv,{children:[(0,Z.jsx)(Av,{onClick:r,type:`button`,children:i(`reject`)}),(0,Z.jsx)(jv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Cv=k.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${nt}
`,wv=k.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${st}
`,Tv=k.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Ev=k.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Dv=k.div`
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
`,Ov=k.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,kv=k.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Av=k.button`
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
`,jv=k(Av)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Mv=new Map;function Nv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Pv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Fv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Nv(e,t);if(r.length===0)return;let i=Mv.get(n);i||(i=new Map,Mv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Iv(e){Mv.delete(e)}function Lv(e,t){let n=Mv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Pv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);Math.abs(r.scrollTop-o)>1&&(r.scrollTop=o),i.left>0&&(r.scrollLeft=i.left),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Rv=k.button`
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
`,zv=k.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Bv=`modulepreload`,Vv=function(e){return`/`+e},Hv={},Uv=function(e){return e.pathname.endsWith(`.css`)},Wv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Gv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Vv(t,n);let r=s(t),i=Uv(r);return Wv(Hv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Bv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Kv=(0,W.lazy)(()=>Gv(()=>import(`./OverviewView-ByRa1kZk.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),qv=(0,W.lazy)(()=>Gv(()=>import(`./SettingsView-BFbNaWky.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5,6]))),Jv=(0,W.lazy)(()=>Gv(()=>import(`./GalleryView-Duq9KIJa.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2,5]))),Yv=(0,W.lazy)(()=>Gv(()=>import(`./RecycleView-Bfy3idCY.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5,6]))),Xv=0,Zv=new Set;function Qv(e){Zv.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var $v=20,ey=4e3,ty=2e4,ny=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ry(e){return e.history[e.index]??Qu(`home`)}function iy(e){return $u(ry(e))??`files`}function ay(e){let t=ry(e);return $u(t)?``:e.listing?.path||t}function oy(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||iy(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function sy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function cy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||F().iconSize,gridSize:e.view?.gridSize||t.gridSize||F().gridSize,sort:e.view?.sort??F().sort,sortDescending:e.view?.sortDescending??F().sortDescending,columns:t.columns??F().columns??[]}}function ly(e=Qu(`home`)){return Xv+=1,{id:`tab-${Xv}`,listing:null,loading:!$u(e),error:null,history:[e],index:0,fresh:!0,view:null}}function uy(e){return e instanceof Error?e.message:String(e)}function dy(e){let t=Ns(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ps(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function fy(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function py(e){return y(e)?Se(e):void 0}function my(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function hy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function gy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function _y(){let e=T(),[t,r]=(0,W.useState)(()=>[ly()]),[o,c]=(0,W.useState)(()=>t[0].id),[u,d]=(0,W.useState)(null),[f,m]=(0,W.useState)(()=>{let e=ft(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[h,C]=(0,W.useState)([]),[w,ee]=(0,W.useState)([]),[te,D]=(0,W.useState)(null),[k,ie]=(0,W.useState)(null),[A,j]=(0,W.useState)(null),se=oe(),ce=Vn(),[de,fe]=(0,W.useState)(null);(0,W.useEffect)(()=>(qn(e=>fe(e)),()=>qn(null)),[]),(0,W.useEffect)(()=>{if(!de)return;let t=null,n=!0;return Tr(de.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Er(e)},()=>void 0),()=>{n=!1,Er(t)}},[de]);let[M,_e]=(0,W.useState)(ue),[ve,be]=(0,W.useState)(0),[xe,Ce]=(0,W.useState)(0),[Oe,Ae]=(0,W.useState)(0),[ze,Be]=(0,W.useState)(ue),[He,We]=(0,W.useState)(0),[Ge,Ke]=(0,W.useState)(0),[Je,Xe]=(0,W.useState)(0),[L,Qe]=(0,W.useState)(0),$e=(0,W.useRef)(L);$e.current=L;let[tt,nt]=(0,W.useState)([]),[rt,at]=(0,W.useState)(10),[R,st]=(0,W.useState)(null),ct=re(s(R?.themeMode)),ut=(0,W.useMemo)(()=>(R?.favorites??[]).map(e=>i(e.path)),[R?.favorites]),[pt,ht]=(0,W.useState)(0),[B,gt]=(0,W.useState)(()=>kr()),[_t,vt]=(0,W.useState)(0),[bt,xt]=(0,W.useState)(0),[Ct,V]=(0,W.useState)(0),[Tt,Et]=(0,W.useState)(!0),[Dt,Ot]=(0,W.useState)(()=>{let e=ft(`yafm.preview.width`,320);return e>=220?e:320}),[kt,At]=(0,W.useState)(null),[jt,Nt]=(0,W.useState)(null),[Ft,It]=(0,W.useState)({kind:null,info:null}),[Lt,H]=(0,W.useState)(`primary`),[zt,Bt]=(0,W.useState)(null),[Vt,Ht]=(0,W.useState)(null),[Ut,Wt]=(0,W.useState)(null),[Gt,Kt]=(0,W.useState)(null),[qt,Jt]=(0,W.useState)(null),[Yt,Xt]=(0,W.useState)({primary:0,secondary:0}),[Qt,$t]=(0,W.useState)({primary:null,secondary:null}),[en,tn]=(0,W.useState)(null),[rn,an]=(0,W.useState)([]),[sn,cn]=(0,W.useState)(!1),[un,dn]=(0,W.useState)(null),mn=(0,W.useRef)(null),[hn,gn]=(0,W.useState)(null),[_n,vn]=(0,W.useState)(``),yn=(0,W.useRef)([]),bn=(0,W.useRef)([]),[U,xn]=(0,W.useState)([]),[Sn,Cn]=(0,W.useState)([]),[wn,Tn]=(0,W.useState)(!1),Dn=(0,W.useMemo)(()=>wn?new Set(Sn.map(e=>e.path)):new Set,[Sn,wn]),[On,kn]=(0,W.useState)(!1),[An,jn]=(0,W.useState)([]),[Mn,Nn]=(0,W.useState)(null),Pn=(0,W.useRef)(0),[Fn,In]=(0,W.useState)(()=>{let e=Re(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?sy({x:e.x,y:e.y}):sy({x:Math.max(20,window.innerWidth-340),y:110})}),Ln=(0,W.useCallback)(()=>{In(e=>sy(e)),kn(!0)},[]),G=t.find(e=>e.id===o)??t[0],K=iy(G),Rn=ry(G),zn=ay(G),Bn=K===`files`?G.listing?.parent??dy(zn):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Hn=K===`files`&&q!==void 0,Un=q?ay(q):``,Wn=q?q.listing?.parent??dy(Un):null,Gn=Hn&&q&&Lt===`secondary`?q:G,Kn=R?.defaultView??F(),Jn=cy(Gn,Kn);(0,W.useEffect)(()=>{g(R?.accentColor,R?.secondaryColor,ct)},[R?.accentColor,R?.secondaryColor,ct]),(0,W.useEffect)(()=>{bv(R?.fonts)},[R?.fonts]),(0,W.useEffect)(()=>{l(R?.timeFormat,R?.timeFormatPattern),_(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,W.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,W.useEffect)(()=>(Te(e=>new Promise(t=>{Nn({id:++Pn.current,prompt:e,resolve:t})})),()=>Te(null)),[]),(0,W.useEffect)(()=>{H(`primary`)},[o]),(0,W.useEffect)(()=>{Be(ue),Ke(0),Xe(0)},[K]),(0,W.useEffect)(()=>{Ke(0)},[ze.query,ze.matchCase,ze.regex]),(0,W.useEffect)(()=>{Ke(e=>Je===0?0:Math.min(e,Je-1))},[Je]);let Xn=Jn.columns.includes(`linkCount`),$n=(0,W.useMemo)(()=>{let e={},t=Wa(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[i(e)]=t;for(let t of h)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=h.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??R?.placeIcons?.[t]??null}}return e},[h,R]),er=(0,W.useMemo)(()=>({places:$n,useIcons:R?.systemIcons===!1}),[$n,R?.systemIcons]),ir=R?.defaultView?.showImages??F().showImages,or=R?.defaultView?.imageStripHeight??F().imageStripHeight,sr=K===`home`?(0,Z.jsx)(Pt,{size:13}):K===`settings`?(0,Z.jsx)(yt,{size:13}):K===`recycle`?(0,Z.jsx)(En,{size:13}):K===`gallery`?(0,Z.jsx)(Mt,{size:13}):void 0,cr=M.open&&M.query.length>0,ur=(0,W.useDeferredValue)(M),dr=(0,W.useMemo)(()=>cr&&Gn.listing?Gn.listing.entries.filter(e=>Ze(e.isDirectory?Zr(er,e.fullPath,e.name):e.name,ur)).map(e=>e.fullPath):[],[cr,ur,Gn.listing,er]);(0,W.useEffect)(()=>{be(0)},[M.query,M.matchCase,M.regex,Gn.listing?.path]);let fr=dr.length===0?-1:Math.min(ve,dr.length-1),pr=(0,W.useRef)(null),mr=(0,W.useRef)(Gn.id);mr.current=Gn.id;let hr=Gn.id,gr=ry(Gn);(0,W.useEffect)(()=>{let e=pr.current;if(!e)return;let t=t=>Fv(e,t.target,mr.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let yr=(0,W.useRef)(null);(0,W.useEffect)(()=>{let e=yr.current;yr.current={id:hr,location:gr},e&&e.id===hr&&e.location!==gr&&Iv(hr)},[hr,gr]),(0,W.useEffect)(()=>{let e=pr.current;if(e)return Lv(e,hr)},[hr,gr]);let br=(0,W.useCallback)(()=>{_e(e=>({...e,open:!1,query:``})),be(0)},[]),xr=(0,W.useCallback)(()=>{_e(e=>({...e,open:!0})),Ce(e=>e+1)},[]),Dr=(0,W.useCallback)(()=>{Be(e=>({...e,open:!0})),We(e=>e+1)},[]),Or=(0,W.useCallback)(()=>{Be(ue),Ke(0),Xe(0)},[]),Ar=(0,W.useCallback)(e=>{Ke(t=>Je===0?0:(Math.min(t,Je-1)+e+Je)%Je)},[Je]),jr=(0,W.useCallback)(e=>{_e(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ce(e=>e+1)},[]),Mr=(0,W.useCallback)(e=>{be(t=>dr.length===0?0:(Math.min(t,dr.length-1)+e+dr.length)%dr.length)},[dr.length]),X=(0,W.useRef)({tabs:t,activeId:o,activePane:Lt});X.current={tabs:t,activeId:o,activePane:Lt};let Rr=(0,W.useRef)(R);Rr.current=R;let Br=(0,W.useRef)(!1),Hr=(0,W.useRef)([]),Ur=(0,W.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Wr=(0,W.useRef)(new Map),Gr=(0,W.useCallback)(e=>{let t=(Wr.current.get(e)??0)+1;return Wr.current.set(e,t),()=>Wr.current.get(e)===t},[]),Kr=(0,W.useRef)(new Map),qr=(0,W.useRef)(new Map),Yr=(0,W.useRef)(new Map),Qr=(0,W.useCallback)((e,t)=>{let n=Yr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),$r=(0,W.useCallback)(e=>{let t=Kr.current.get(e.path),n=qr.current.get(e.path),r=Qr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Qr]),ei=(0,W.useCallback)((e,t)=>{E.available&&t&&e===oy(X.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),ti=(0,W.useCallback)(async(e,t,n)=>{if(!(t&&Ms(t)))try{let r=(await I(t,Xn)).listing;if(!n()||!r)return;Ur(e,e=>e.loading?{listing:$r({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Xn,Ur,$r]),Q=(0,W.useCallback)(async(e,t,r=!1)=>{let i=Gr(e);br(),ei(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Ur(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&ti(e,t,i);let n=t&&Ms(t)?await Fs(t):await N(t,!0,Xn,$e.current,t?py(t):void 0,e);if(!i())return;Ur(e,e=>({listing:$r(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!Ms(n.path)&&Ue(n.path).then(()=>ht(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?ay(a):``,s=dy(o),c=uy(n);if(o&&me(c)){let n=p(o),a=await et(n,!!Se(n));if(a){he(n,a),i()&&Q(e,t,r);return}}Ur(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Gr,Xn,Ur,ei,br,ti,$r]),ni=(0,W.useRef)(new Set),ri=(0,W.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||iy(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||ai.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(ni.current.add(a))try{let t=await it(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Ur(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Qr(a.path,t.entries)],total:t.total}}})}catch{}finally{ni.current.delete(a)}},[Qr,Ur]),ai=(0,W.useRef)(new Set),oi=(0,W.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&iy(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&ai.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await it(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(ey,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Qr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Ur(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{ai.current.delete(e)}},[Qr,Ur]),[si,ci]=(0,W.useState)(0),li=(0,W.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await oi(e),(X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ci(e=>e+1)},[oi]),ui=Gn.id,di=iy(Gn),fi=Gn.listing?.entries.length??0,pi=Gn.listing?.total??0;(0,W.useEffect)(()=>{M.open&&M.query.length!==0&&(di!==`files`||fi>=pi||oi(ui))},[M.open,M.query,ui,di,fi,pi,oi]),(0,W.useEffect)(()=>{if(Jn.mode!==`grid`||di!==`files`||fi>=pi||pi>ty||Ms(Gn.listing?.path??``))return;let e=window.setTimeout(()=>void oi(ui),300);return()=>window.clearTimeout(e)},[Jn.mode,ui,di,fi,pi,oi,Gn.listing?.path]);let mi=(0,W.useCallback)((e,t)=>{let n=ed(t);n&&($u(n)?(br(),Gr(e),Ur(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Gr,Q,Ur,br]),hi=(0,W.useCallback)(async(e,t,n)=>{if(br(),$u(t)){Gr(e),Ur(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Gr(e);ei(e,t),Ur(e,()=>({index:n,listing:null,loading:!0,error:null}));try{Ms(t)||ti(e,t,r);let n=Ms(t)?await Fs(t):await N(t,!0,Xn,$e.current,py(t),e);if(!r())return;Ur(e,()=>({listing:$r(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=uy(i);if(me(a)){let i=p(t),a=await et(i,!!Se(i));if(a){he(i,a),r()&&hi(e,t,n);return}}Ur(e,()=>({listing:{path:t,parent:dy(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:uy(i)}))}},[Gr,Xn,Ur,ei,br,ti,$r]),gi=(0,W.useCallback)((e,t=!0)=>{let n=ly(e??Qu(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!$u(e)&&Q(n.id,e),n.id},[Q]),vi=(0,W.useCallback)(e=>{for(let t of X.current.tabs)iy(t)===`files`&&n(ay(t),e)&&Q(t.id,e,!0)},[Q]),yi=(0,W.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Ur(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Ur]),bi=(0,W.useRef)([]);(0,W.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=bi.current.filter(t=>!e.has(t));bi.current=[...e],n.length>0&&ot(n)},[t]);let Si=(0,W.useCallback)((e,t=!1)=>{t?gi(Qu(e)):mi(X.current.activeId,Qu(e))},[gi,mi]),Ci=(0,W.useCallback)(()=>{let e=mn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),wi=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(bn.current.push(ry(i)),bn.current.length>$v&&bn.current.shift(),xn([...bn.current])),a.length===0){let e=ly();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),Ti=(0,W.useCallback)(()=>{let e=bn.current.pop();if(!e)return;xn([...bn.current]);let t={...ly(e),fresh:!1};r(e=>[...e,t]),c(t.id),iy(t)===`files`&&Q(t.id,ay(t))},[Q]),Ei=(0,W.useCallback)(e=>{let t=bn.current,n=t[e];if(!n)return;t.splice(e,1),xn([...t]);let i={...ly(n),fresh:!1};r(e=>[...e,i]),c(i.id),iy(i)===`files`&&Q(i.id,ay(i))},[Q]),Di=(0,W.useCallback)((e,t=!1)=>{t?gi(e):mi(oy(X.current),e??Qu(`home`))},[mi,gi]),Oi=(0,W.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),ki=(0,W.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||iy(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Ur(t,()=>({splitWith:void 0})),H(`primary`);return}let a=ay(n),o={...ly(a),hidden:!0};r(e=>[...e,o]),Ur(t,()=>({splitWith:o.id})),Q(o.id,a),H(`primary`)},[Q,Ur]),Ai=(0,W.useCallback)(e=>{Ot(e),le(`yafm.preview.width`,e)},[]),ji=(0,W.useCallback)((e,t,n)=>It(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Mi=(0,W.useCallback)((e,t)=>ji(`gallery`,e,t),[ji]),Ni=(0,W.useCallback)((e,t)=>ji(`recycle`,e,t),[ji]),Fi=Hn?Lt===`secondary`?jt??kt:kt??jt:kt,Ii=Hn&&Lt===`secondary`?Yt.secondary:Yt.primary,Li=K===`files`?Fi:Ft.kind===K?Ft.info:null,Ri=K===`files`?Ii>1?b(e,Ii,`k_1_item_selected`,`count_items_selected`):void 0:Ft.kind===K?Ft.note:void 0,zi=(0,W.useMemo)(()=>K===`files`&&G.listing?my(e,G.listing):_n,[K,G.listing,e,_n]),Bi=K===`files`?G.listing?.git??null:null,Vi=(0,W.useRef)(null),Hi=e=>{e.preventDefault();let t=Vi.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);m(r),le(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ui=(e,t,n)=>{t&&Bt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Wi=(0,W.useCallback)((e,t)=>{Xt(n=>n[e]===t?n:{...n,[e]:t})},[]),Gi=(0,W.useCallback)(e=>Wi(`primary`,e),[Wi]),Ki=(0,W.useCallback)(e=>Wi(`secondary`,e),[Wi]),qi=(e,t)=>{Yt[e]!==0&&$t(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Ji=async(e,t=!1)=>{let n=zt;if(Bt(null),!n)return;let r=e===null?await ar(n.directory,t):await lr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;br(),tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Yi=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===oy(X.current));t&&t.index>0&&hi(t.id,t.history[t.index-1],t.index-1)},[hi]),Xi=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===oy(X.current));t&&t.index<t.history.length-1&&hi(t.id,t.history[t.index+1],t.index+1)},[hi]),Zi=(0,W.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===oy(X.current));t&&iy(t)===`files`&&t.listing?.parent&&Di(t.listing.parent)},[Di]),Qi=(0,W.useRef)(null),$i=(0,W.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),ea=(0,W.useCallback)(e=>{e.length!==0&&(jn(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Ln())},[Ln]),ta=(0,W.useCallback)(async e=>{let t=await tr(e);t.length!==0&&ea(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[ea]),na=(0,W.useCallback)(e=>{let t=new Set(e);jn(e=>e.filter(e=>!t.has(e.path)))},[]),ra=(0,W.useCallback)(async e=>{let t=Rr.current;if(!t)return;let n=await tr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};st(o),await lt(o),vt(e=>e+1)},[]),ia=(0,W.useCallback)(async e=>{let t=Rr.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};st(a),await lt(a),vt(e=>e+1)},[]),aa=(0,W.useCallback)(()=>jn([]),[]),oa=(0,W.useRef)(-1),sa=(0,W.useCallback)(e=>{Cn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Tn(e.move),e.entries.length>0&&Ln()},[Ln]),ca=(0,W.useCallback)(async()=>{if(E.available)try{let e=await J();oa.current=e.sequence,sa(e)}catch{}},[sa]),la=(0,W.useCallback)(async e=>{e.length!==0&&await Yn(e,!1)&&await ca()},[ca]),ua=(0,W.useRef)(An);ua.current=An;let da=(0,W.useRef)(On);da.current=On;let fa=(0,W.useRef)(!1);(0,W.useEffect)(()=>{let e=R?.trayAutoShow??z().trayAutoShow,t=t=>{e&&Xo(t)&&(da.current||(fa.current=!0),Ln())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{fa.current&&window.setTimeout(()=>{fa.current&&ua.current.length===0&&kn(!1),fa.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Ln,R?.trayAutoShow]),(0,W.useEffect)(()=>{let e=()=>In(e=>sy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let pa=(0,W.useCallback)(async()=>{let e=ua.current;if(e.length>0){let t=await tr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));jn(e=>e.filter(e=>n.has(e.path)))}await ca()},[ca]),ma=(0,W.useCallback)(()=>{pa(),V(e=>e+1),$i()},[pa,$i]),ga=(0,W.useCallback)(e=>{let t=sy(e);In(t),Ee(`yafm.tray.position`,t)},[]),_a=(0,W.useCallback)(()=>{fa.current=!1,On?kn(!1):Ln()},[Ln,On]),va=(0,W.useCallback)(async(t,n,r)=>{let i=await Zn(t,n,r);i.cancelled||(i.ok?(r&&na(t),V(e=>e+1),$i(),ca()):Pe(i.error??e(`the_files_could_not_be_transferred`)))},[$i,ca,na]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Cr(),t=n&&e.some(e=>{let t=yn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});yn.current=e,an(e),t&&cn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ya=(0,W.useCallback)(()=>{wr().then(()=>Cr().then(e=>{yn.current=e,an(e)},()=>void 0))},[]);(0,W.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await J();if(!e||t.sequence===oa.current)return;oa.current=t.sequence,sa(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[sa]);let ba=(0,W.useCallback)(async e=>{let t=e?await _r():await vr();t.ok?(V(e=>e+1),$i()):t.error&&!t.error.startsWith(`Nothing to`)&&Pe(t.error)},[$i]),xa=(0,W.useRef)(Xn);(0,W.useEffect)(()=>{xa.current!==Xn&&(xa.current=Xn,$i())},[Xn,$i]);let Sa=(0,W.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||iy(r)!==`files`)return;let i=ay(r),a=Rr.current?.defaultView??F(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||F().iconSize,gridSize:r.view?.gridSize||a.gridSize||F().gridSize,sort:r.view?.sort??F().sort,sortDescending:r.view?.sortDescending??F().sortDescending,...t};Ur(e,()=>({view:o})),Qi.current!==null&&window.clearTimeout(Qi.current),Qi.current=window.setTimeout(()=>{Qi.current=null,Ye(i,o)},250)},[Ur]),Ca=(0,W.useCallback)(e=>{Sa(oy(X.current),e)},[Sa]),wa=(0,W.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),columns:e}};st(n),lt(n)},[]),Ta=(0,W.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),showImages:e}};st(n),lt(n)},[]),Ea=(0,W.useCallback)(e=>{let t=Rr.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??F(),imageStripHeight:e}};st(n),lt(n)},[]),Da=(0,W.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||iy(i)!==`files`||!i.listing)return;let a=ay(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Ur(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Le(a,t,n,r)},[Ur]),Oa=(0,W.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=cy(n,Rr.current?.defaultView??F());Sa(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,ay(n),!0)},[Sa,Q]),ka=(0,W.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),Aa=(0,W.useCallback)(()=>{ge().then(C,()=>C([]))},[]),ja=(0,W.useCallback)(e=>{let t=(e.openTabs??[]).map(ed).filter(e=>e!==null);if(t.length===0)return!1;let n=t.map(e=>({...ly(e),fresh:!1})),i=Math.min(Math.max(e.activeTab??0,0),n.length-1);r(n),c(n[i].id);let a=n[i];return(iy(a)===`files`?Q(a.id,ay(a),!0):Promise.resolve()).then(()=>{for(let e of n)e!==a&&iy(e)===`files`&&Q(e.id,ay(e),!0)}),!0},[Q]),Ma=(0,W.useCallback)(e=>{let t=Hr.current;if(Hr.current=[],t.length===0)return;let n=t.filter(e=>!Zv.has(e));for(let e of t)n.includes(e)||Qv(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){mi(r[0].id,n[0]),Qv(n[0]);for(let e of n.slice(1))gi(e),Qv(e);return}let i=n.map(e=>{let t=gi(e);return Qv(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[gi,mi]),Na=(0,W.useCallback)(()=>{qe().then(e=>{st(e),at(e.recentLimit);let t=Nr(e.shortcuts);gt(t),Fr(Pr(t,`openInNewTab`)),vt(e=>e+1),Br.current||(Br.current=!0,Ma(e.restoreTabs&&ja(e)))},()=>{at(10),Br.current=!0,Ma(!1)})},[Ma,ja]),Pa=(0,W.useCallback)(()=>{Me().then(nt,()=>nt([]))},[]),Fa=(0,W.useCallback)(()=>{je().then(ee,()=>ee([]))},[]),Ia=t.filter(e=>!e.hidden),La=Ia.map(ry),Ra=La.join(`
`),za=Math.max(Ia.findIndex(e=>e.id===o),0);(0,W.useEffect)(()=>{if(!R?.restoreTabs)return;let e=setTimeout(()=>void Fe(La,za),700);return()=>clearTimeout(e)},[Ra,za,R?.restoreTabs]),(0,W.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&iy(n)===`files`&&Q(n.id,ay(n),!0),Aa(),Na(),Fa(),ae().then(D,()=>D(null))},[Q,Aa,Na,Fa]),(0,W.useEffect)(()=>{if(O().then(ie,()=>ie(null)),E.available)return E.on(e=>{let t=e;t.type===`update.checked`&&t.data&&ie(t.data)})},[]),(0,W.useEffect)(()=>{if(E.available)return E.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&d({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Pe(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Pe(n.data.error??e(`pairing_failed`))}})},[e]),(0,W.useEffect)(()=>{let e=setInterval(Fa,3e4);return()=>clearInterval(e)},[Fa]),(0,W.useEffect)(()=>{K===`home`&&(Pa(),Fa())},[K,G.id,Pa,Fa]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`)return;let n=t.data.path;De(n).then(e=>{Object.keys(e).length!==0&&(gy(Yr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>{if(t.listing?.path!==n)return t;let r=!1,i=t.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...t,listing:{...t.listing,entries:i}}:t}):t))},()=>void 0)})},[]),(0,W.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>E.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=X.current,i=t.data.startup===!0;i&&Zv.has(n)?Qv(n):i&&!Br.current?Hr.current.includes(n)||Hr.current.push(n):(i&&r.length===1&&r[0].fresh?mi(r[0].id,n):$u(n)?mi(oy(X.current),n):gi(n),i&&Qv(n))});return E.send({type:`app.ready`}),e},[mi,gi]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.measure`||typeof t.data?.path!=`string`)return;let n=t.data.path;dt(n).then(({sizes:e,counts:t})=>{Object.keys(e).length>0&&(hy(Kr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>t.listing?.path===n?{...t,listing:{...t.listing,folderSizes:{...t.listing.folderSizes,...e}}}:t):t)),Object.keys(t).length>0&&(hy(qr.current,n,t),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...t}}}:e):e))},()=>void 0)})},[]),(0,W.useEffect)(()=>{let e=e=>{if(Vr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Yi();return}if(e.key===`BrowserForward`){e.preventDefault(),Xi();return}if(e.key===`Escape`&&M.open){e.preventDefault(),br();return}let t=Lr(e);if(Y(B,`closeTab`,t)&&(e.preventDefault(),wi(oy(X.current))),Y(B,`newTab`,t)&&(e.preventDefault(),gi()),Y(B,`reopenTab`,t)&&(e.preventDefault(),Ti()),Y(B,`goBack`,t)&&(e.preventDefault(),Yi()),Y(B,`goForward`,t)&&(e.preventDefault(),Xi()),Y(B,`goUp`,t)&&(e.preventDefault(),Zi()),Y(B,`find`,t)&&(e.preventDefault(),K===`files`?xr():Dr()),Y(B,`location`,t)&&(e.preventDefault(),xt(e=>e+1)),Y(B,`home`,t)){e.preventDefault();let t=h.find(e=>e.kind===`home`)?.path;t&&Di(t)}Y(B,`iconsView`,t)&&(e.preventDefault(),K===`files`&&Ca({mode:`grid`})),Y(B,`detailsView`,t)&&(e.preventDefault(),K===`files`&&Ca({mode:`list`})),Y(B,`nextTab`,t)&&(e.preventDefault(),Oi(1)),Y(B,`previousTab`,t)&&(e.preventDefault(),Oi(-1)),Y(B,`hidden`,t)&&(e.preventDefault(),Ve().then(()=>{V(e=>e+1),$i()})),Y(B,`undo`,t)&&(e.preventDefault(),ba(!0)),Y(B,`redo`,t)&&(e.preventDefault(),ba(!1)),Y(B,`statusCenter`,t)&&(e.preventDefault(),dn(null),cn(e=>!e)),Y(B,`historyPanel`,t)&&(e.preventDefault(),cn(!1),dn(e=>e===`history`?null:`history`)),Y(B,`sharePanel`,t)&&(e.preventDefault(),cn(!1),dn(e=>e===`share`?null:`share`)),Y(B,`closedTabsPanel`,t)&&(e.preventDefault(),cn(!1),dn(e=>e===`closedTabs`?null:`closedTabs`)),Y(B,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(cn(!1),dn(e=>e===`view`?null:`view`))),Y(B,`fileTray`,t)&&(e.preventDefault(),_a()),Y(B,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&Et(e=>!e)),Y(B,`overview`,t)&&(e.preventDefault(),dn(null),cn(!1),Si(`home`)),Y(B,`recycleBin`,t)&&(e.preventDefault(),dn(null),cn(!1),Si(`recycle`)),Y(B,`gallery`,t)&&(e.preventDefault(),dn(null),cn(!1),Si(`gallery`)),Y(B,`settings`,t)&&(e.preventDefault(),dn(null),cn(!1),Si(`settings`)),Y(B,`sidebar`,t)&&(e.preventDefault(),Ci()),Y(B,`splitView`,t)?(e.preventDefault(),ki()):Object.keys(B).some(e=>e!==`openInNewTab`&&Y(B,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),jr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,K,M.open,wi,Ti,gi,Yi,Xi,Zi,xr,Dr,br,jr,Ca,Oi,Di,h,$i,ba,ki,Si,Ci,_a]),(0,W.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yi()):(e.button===4||e.button===9)&&(e.preventDefault(),Xi())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Yi,Xi]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Yi();break;case`forward`:Xi()}})},[Yi,Xi]);let Ba=(0,W.useMemo)(()=>{let e=new Set;for(let n of t){if(iy(n)!==`files`)continue;let t=ay(n);if(t&&!Ms(t)){if(y(t)){let n=dy(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Va=Ba.join(`\0`);(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.watch`,payload:{paths:Ba,owner:`app`}})},[Va,o]);let Ha=iy(Gn)===`files`?ay(Gn):``;(0,W.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:Ha||null}})},[Ha]),(0,W.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=X.current.tabs.filter(e=>iy(e)===`files`&&n(ay(e),r)),a=X.current.tabs.filter(e=>{let t=ay(e);return iy(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){pe(r);for(let e of a){let t=X.current.tabs.find(t=>t.id===e.id),i=t?ay(t):``;t&&iy(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Q(e.id,i,!0)}i.length!==0&&N(r,!1,Xn).then(e=>{let t=t=>$r({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=X.current.tabs.find(e=>e.id===r.id);i&&iy(i)===`files`&&n(ay(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=X.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&iy(i)===`files`&&n(ay(i),e.path)&&Ur(r.id,()=>({listing:t(i.listing??void 0)}))},300):Ur(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[Xn,Q,Ur,$r]);let Ua=G.index>0,Ga=G.index<G.history.length-1,Ka=(e,t)=>{let r=cy(e,Kn),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,Z.jsx)(rc,{platform:te?.platform,confirmDelete:R?.confirmDelete??z().confirmDelete,cutPaths:Dn,previewVideoAudio:R?.previewVideoAudio??z().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??z().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?At:Nt,onActivate:()=>H(t?`primary`:`secondary`),enableShortcuts:(!Hn||(t?Lt===`primary`:Lt===`secondary`))&&(!a||o),error:e.error,find:e.id===Gn.id?{...M,currentPath:fr<0?null:dr[fr]}:void 0,selectMatchesToken:e.id===Gn.id?Oe:0,imageStripHeight:or,listing:e.listing,loading:e.loading,onImageStripHeight:Ea,readOnly:a&&!o||Ms(e.listing?.path??``),onOpen:(t,n)=>{n?gi(t):Q(e.id,t)},onOpenFile:(t,n)=>{Ms(t)?Ls(t).catch(e=>void Pe(uy(e))):S(t)?R?.archiveHandler??z().archiveHandler?n?gi(t):Q(e.id,t):Ne(t):y(t)?(async()=>{let e=await we(t,$e.current,py(t));if(!e.path&&me(e.error)){let n=p(t),r=Se(n);r&&ye(n);let i=await et(n,!!r);i&&(he(n,i),e=await we(t,$e.current,i))}e.path?Ne(e.path):e.error&&Pe(e.error)})():Ne(t)},onRefresh:()=>{let t=e.listing?.path;t&&vi(t)},onLoadMore:()=>void ri(e.id),onLoadRest:()=>void oi(e.id),onEnsureComplete:()=>void li(e.id),selectAllToken:e.id===Gn.id?si:0,onRename:yi,onSelectionCountChange:t?Gi:Ki,onSetTags:(t,n,r)=>Da(e.id,t,n,r),selectionMenuRequest:t?Qt.primary:Qt.secondary,onSort:t=>Oa(e.id,t),onPaste:ma,onClipboardChanged:()=>void ca(),onTransfer:va,onAddToTray:e=>void ta(e),onAddFavorite:e=>void ra(e),onRemoveFavorite:e=>void ia(e),favoritePaths:ut,onExtractArchive:(e,t)=>void eo(e,t),onOpenAsArchive:e=>void $a(e),onAddToStartMenu:(e,t,n)=>void Qa(e,t,n),openOnSingleClick:R?.openOnSingleClick??z().openOnSingleClick,pendingRename:en&&t===(Lt===`primary`)&&n(en.directory,e.listing?.path??``)?en.path:null,pendingRenameToken:en?.token??0,refreshToken:Ct,shortcuts:B,showCheckboxes:R?.showCheckboxes??z().showCheckboxes,showImages:ir,view:r})},qa=M.open&&(0,Z.jsx)(Sm,{current:fr,focusToken:xe,matchCase:M.matchCase,mode:M.mode,onClose:br,onMatchCase:()=>_e(e=>({...e,matchCase:!e.matchCase})),onMode:()=>_e(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Mr(1),onPrevious:()=>Mr(-1),onQuery:e=>_e(t=>({...t,query:e})),onRegex:()=>_e(e=>({...e,regex:!e.regex})),query:M.query,regex:M.regex,total:dr.length,onSelectMatches:dr.length>0?()=>Ae(e=>e+1):void 0}),Ja=K===`files`&&y(zn),Ya=Ja&&x(zn),Xa=Ja&&G.listing?.archiveEncrypted===!0,Za=async(t,n,r=!1)=>{let i=p(t),a=await P(i,n,$e.current,py(i),r);if(!a.ok&&me(a.error)){let e=Se(i);e&&ye(i);let t=await et(i,!!e);t&&(he(i,t),a=await P(i,n,$e.current,t,r))}a.ok?(vi(n),ke(),Q(G.id,n,!0)):Pe(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Qa=async(t,n,r)=>{let i=await Qn(t,n,r);i.ok?r&&!i.pinned&&Pe(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Pe(i.error??e(`could_not_add_the_shortcut`))},$a=async t=>{await mt(t)?(a(t),Q(G.id,t)):Pe(e(`this_file_could_not_be_opened_as_an_archive`))},eo=async(e,t)=>{let r=p(e),i=dy(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await ii(i);e&&await Za(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,zn)?G.listing?.entries??[]:(await N(r,!1,!1,$e.current,py(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${fy(r)}`:i;await Za(r,l,a)},to=async e=>{Ja&&await eo(zn,e)},no=async()=>{Ja&&await eo(zn,`choose`)},ro=(0,Z.jsxs)(Sy,{children:[(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goBack),disabled:!Ua,onClick:e=>{G.index>0&&Ir(e)?gi(G.history[G.index-1]):Yi()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Z.jsx)(pn,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goForward),disabled:!Ga,onClick:e=>{G.index<G.history.length-1&&Ir(e)?gi(G.history[G.index+1]):Xi()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Z.jsx)(Zt,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goUp),disabled:K!==`files`||!Bn,onClick:e=>{Bn&&(Ir(e)?gi(Bn):Di(Bn))},title:e(`up_one_level`),type:`button`,children:(0,Z.jsx)(Rt,{})}),(0,Z.jsx)(km,{focusToken:bt,icon:sr,label:K===`files`?void 0:e(Ju[K]),onContextMenu:K===`files`?(e,t,n)=>Kt({x:t,y:n,path:e}):void 0,onNavigate:Di,path:K===`files`?zn:Rn}),K===`files`&&(!Ja||Ya)&&(0,Z.jsx)(Cy,{onClick:e=>Ui(e,zn,()=>void Q(G.id,zn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Z.jsx)(ln,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.find),onClick:()=>K===`files`?xr():Dr(),title:e(`search`),type:`button`,children:(0,Z.jsx)(nn,{})}),Yt.primary>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(zv,{}),(0,Z.jsx)(Cy,{onClick:e=>qi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Z.jsx)(St,{})})]}),(0,Z.jsx)(`span`,{ref:gn,style:{display:`contents`}}),Ja&&(0,Z.jsxs)(wy,{children:[(0,Z.jsx)(zv,{}),Xa&&(0,Z.jsxs)(Ty,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Z.jsx)(fn,{size:12}),e(`encrypted`)]}),(0,Z.jsx)(Cy,{onClick:()=>void no(),onContextMenu:e=>{e.preventDefault(),Ht({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Z.jsx)(on,{})}),(0,Z.jsx)(xi,{icon:(0,Z.jsx)(wt,{size:15}),onChange:e=>{let t=Number(e);Qe(t),$e.current=t,Ja&&Q(G.id,zn,!0)},options:ny.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(ny.find(e=>e.value===String(L))?.label??`auto`)}`,value:String(L)})]})]}),io=ze.open?{...ze,index:Ge}:null,ao=t=>{let n=$u(t);return n?e(Ju[n]):Zr(er,t,nd(t)||e(`files`))};return(0,Z.jsx)(Jr,{value:er,children:(0,Z.jsxs)(vy,{$rounded:se,children:[(0,Z.jsx)(jd,{settings:R,theme:ct}),(0,Z.jsx)(q_,{activeId:G.id,closedTabs:U,onClose:wi,onNewTab:()=>gi(),onRestoreClosed:Ei,onReorder:ka,onTransferToTab:va,onSelect:c,onViewChange:Ca,onColumns:wa,onShowImages:Ta,showImages:ir,tasks:rn,onClearTasks:ya,activityOpen:sn,onActivityOpenChange:cn,panel:un,onPanelChange:dn,trayCount:An.length+Sn.length,trayVisible:On,onToggleTray:_a,split:Hn,canSplit:K===`files`,onToggleSplit:ki,details:Tt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>Et(e=>!e),currentFolder:K===`files`&&!Ms(zn)?zn:``,shortcuts:B,view:Jn,tabs:t.filter(e=>!e.hidden).map(n=>{let r=iy(n),i=ay(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?ay(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Xr(er,i):void 0,archive:r===`files`&&y(i),split:!!a,title:r===`files`?Zr(er,i,v(i)||e(`files`)):e(Ju[r]),partner:a?{title:Zr(er,o,v(o)||e(`files`)),place:Xr(er,o)}:void 0}})}),(0,Z.jsxs)(yy,{children:[(0,Z.jsx)(Gm,{activeKind:K,asideRef:mn,currentPath:K===`files`?Rn:``,drives:w,historyVersion:pt,onNavigate:Di,onOpenView:Si,homePath:h.find(e=>e.kind===`home`)?.path??``,places:h,recent:tt,recentLimit:rt,version:_t}),(0,Z.jsxs)(by,{ref:pr,children:[(0,Z.jsxs)(jy,{children:[(0,Z.jsxs)(My,{children:[K!==`files`&&ro,(0,Z.jsx)(xy,{children:(0,Z.jsxs)(W.Suspense,{fallback:null,children:[K!==`files`&&ze.open&&(0,Z.jsx)(Sm,{current:Ge,focusToken:He,matchCase:ze.matchCase,mode:ze.mode,onClose:Or,onMatchCase:()=>Be(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Be(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ar(1),onPrevious:()=>Ar(-1),onQuery:e=>Be(t=>({...t,query:e})),onRegex:()=>Be(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:ze.query,regex:ze.regex,total:Je,onSelectMatches:K===`gallery`||K===`recycle`?()=>Ae(e=>e+1):void 0}),K===`files`?Hn&&q?(0,Z.jsxs)(Dy,{ref:Vi,children:[(0,Z.jsxs)(Oy,{style:{flex:f},children:[(0,Z.jsxs)(Ey,{$active:Lt===`primary`,onPointerDown:()=>H(`primary`),children:[(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goBack),disabled:!Ua,onClick:e=>{let t=G.index-1;t<0||(Ir(e)?gi(G.history[t]):hi(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Z.jsx)(pn,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goForward),disabled:!Ga,onClick:e=>{let t=G.index+1;t>=G.history.length||(Ir(e)?gi(G.history[t]):hi(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Z.jsx)(Zt,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goUp),disabled:!Bn,onClick:e=>{Bn&&(Ir(e)?gi(Bn):Q(G.id,Bn))},title:e(`up_one_level`),type:`button`,children:(0,Z.jsx)(Rt,{})}),(0,Z.jsx)(km,{focusToken:Lt===`primary`?bt:void 0,onContextMenu:(e,t,n)=>Kt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?gi(e):void Q(G.id,e),path:zn}),(0,Z.jsx)(Cy,{onClick:e=>Ui(e,zn,()=>void Q(G.id,zn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Z.jsx)(ln,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.find),onClick:xr,title:e(`search`),type:`button`,children:(0,Z.jsx)(nn,{})}),Yt.primary>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(zv,{}),(0,Z.jsx)(Cy,{onClick:e=>qi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Z.jsx)(St,{})})]})]}),Ka(G,!0),Lt===`primary`&&qa]}),(0,Z.jsx)(ky,{onDoubleClick:()=>m(.5),onPointerDown:Hi,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Z.jsxs)(Oy,{$enter:!0,style:{flex:1-f},children:[(0,Z.jsxs)(Ey,{$active:Lt===`secondary`,onPointerDown:()=>H(`secondary`),children:[(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||(Ir(e)?gi(q.history[t]):hi(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Z.jsx)(pn,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||(Ir(e)?gi(q.history[t]):hi(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Wt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Z.jsx)(Zt,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.goUp),disabled:!Wn,onClick:e=>{Wn&&(Ir(e)?gi(Wn):Q(q.id,Wn))},title:e(`up_one_level`),type:`button`,children:(0,Z.jsx)(Rt,{})}),(0,Z.jsx)(km,{focusToken:Lt===`secondary`?bt:void 0,onContextMenu:(e,t,n)=>Kt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?gi(e):void Q(q.id,e),path:Un}),(0,Z.jsx)(Cy,{onClick:e=>Ui(e,Un,()=>void Q(q.id,Un,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Z.jsx)(ln,{})}),(0,Z.jsx)(Cy,{"data-shortcut":zr(B.find),onClick:xr,title:e(`search`),type:`button`,children:(0,Z.jsx)(nn,{})}),Yt.secondary>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(zv,{}),(0,Z.jsx)(Cy,{onClick:e=>qi(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Z.jsx)(St,{})})]})]}),Ka(q,!1),Lt===`secondary`&&qa]})]}):(0,Z.jsxs)(Z.Fragment,{children:[ro,(0,Z.jsxs)(Ay,{children:[Ka(G,!0),qa]})]}):K===`home`?(0,Z.jsx)(Kv,{platform:te?.platform,drives:w,find:io,historyVersion:pt,onSearchMatches:Xe,homePath:h.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Fa,onHistoryChanged:()=>ht(e=>e+1),onAddToTray:e=>void ta(e),onAddFavorite:e=>void ra(e),onRemoveFavorite:e=>void ia(e),favoritePaths:ut,onExtractArchive:(e,t)=>void eo(e,t),onOpenAsArchive:e=>void $a(e),onAddToStartMenu:(e,t,n)=>void Qa(e,t,n),settingsVersion:_t,theme:ct,onOpen:Di,onLayoutChanged:Na,onPlacesChanged:C,onRecentCleared:Pa,places:h,recent:tt,recentLimit:rt,visibilityVersion:Ct}):K===`settings`?(0,Z.jsx)(qv,{appInfo:te,find:io,focusSection:A,onSearchMatches:Xe,onSettingsChanged:Na}):K===`gallery`?(0,Z.jsx)(Jv,{platform:te?.platform,toolbarSlot:hn,onStatusChange:vn,confirmDelete:R?.confirmDelete??z().confirmDelete,find:io,onSearchMatches:Xe,openOnSingleClick:R?.openOnSingleClick??z().openOnSingleClick,onAddToTray:e=>void ta(e),onAddFavorite:e=>void ra(e),onRemoveFavorite:e=>void ia(e),favoritePaths:ut,onExtractArchive:(e,t)=>void eo(e,t),onOpenAsArchive:e=>void $a(e),onAddToStartMenu:(e,t,n)=>void Qa(e,t,n),shortcuts:B,showCheckboxes:R?.showCheckboxes??z().showCheckboxes,selectMatchesToken:Oe,onPreviewChange:Mi,view:Jn}):(0,Z.jsx)(Yv,{find:io,toolbarSlot:hn,onStatusChange:vn,onOpenLocation:Di,onShowDetails:()=>Et(!0),platform:te?.platform,selectMatchesToken:Oe,onPreviewChange:Ni})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Z.jsx)(ha,{emptyNote:e(`nothing_selected`),info:Li,onWidth:Ai,open:Tt,selectionNote:Ri,videoAudio:R?.previewVideoAudio??z().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??z().previewVideoAutoplay,width:Dt})]}),(0,Z.jsxs)(Ly,{children:[(0,Z.jsx)(`span`,{children:zi}),te?(0,Z.jsxs)(Ny,{children:[(0,Z.jsx)(Fu,{}),Bi&&(0,Z.jsx)(ql,{git:Bi}),(0,Z.jsxs)(`span`,{children:[`v`,te.version,` · `,te.platform]}),te.debug&&(0,Z.jsx)(Iy,{children:`debug`}),k?.available&&(0,Z.jsxs)(Py,{onClick:e=>{j(`updates`),Si(`settings`,Ir(e))},title:e(`version_version_is_available`,{version:k.latest}),type:`button`,children:[(0,Z.jsx)(Fy,{}),e(`update_available`)]})]}):(0,Z.jsxs)(Ny,{children:[Bi&&(0,Z.jsx)(ql,{git:Bi}),(0,Z.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Z.jsx)(ns,{clipboardItems:Sn,clipboardMove:wn,currentDirectory:K===`files`?Rn:``,items:An,onAdd:e=>void ta(e),onClear:aa,onClose:()=>kn(!1),onCopyToClipboard:e=>void la(e),onPosition:ga,onRemove:na,onTransfer:va,position:Fn,visible:On}),zt&&(0,Z.jsx)(_i,{creationOnly:!0,directory:zt.directory,menu:{x:zt.x,y:zt.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:e=>void Ji(e),onCreateFolder:e=>void Ji(null,e),shortcuts:B}),Gt&&(0,Z.jsx)(_i,{allowCompression:!0,directory:dy(Gt.path)??Gt.path,menu:{x:Gt.x,y:Gt.y,paths:[Gt.path]},onAddToTray:e=>void ta(e),onAddFavorite:e=>void ra(e),onRemoveFavorite:e=>void ia(e),favoritePaths:ut,onExtractArchive:(e,t)=>void eo(e,t),onOpenAsArchive:e=>void $a(e),onAddToStartMenu:(e,t,n)=>void Qa(e,t,n),onArchiveCreated:e=>{e&&vi(dy(Gt.path)??Gt.path)},onClose:()=>Kt(null),onCompressTo:(e,t)=>Jt({paths:e,name:t}),onCopy:(e,t)=>void Yn(e,t),onDelete:e=>void rr(e,!1).then(()=>vi(dy(Gt.path)??Gt.path)),onOpen:(e,t)=>t?gi(e):void Q(G.id,e),onOpenFile:e=>void Ne(e),onPaste:e=>void nr(e).then(t=>{t.ok&&vi(e)}),onRefresh:()=>vi(Gt.path),shortcuts:B,target:{path:Gt.path,isDirectory:!0}}),qt&&(0,Z.jsx)(Pi,{initialDirectory:dy(Gt?.path??zn)??zn,initialName:qt.name,onCancel:()=>Jt(null),onCompress:async e=>{let t=await Sr(qt.paths,e);return!t.ok&&t.error&&Pe(t.error),t.ok}}),Ut&&(0,Z.jsx)(Ie,{items:[{label:ao(Ut.tab.history[Ut.tab.index]??``),icon:(0,Z.jsx)(td,{location:Ut.tab.history[Ut.tab.index]??``}),tooltip:Ut.tab.history[Ut.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Ut.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Ut.direction===`back`?e<Ut.tab.index:e>Ut.tab.index).sort((e,t)=>Ut.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:ao(e),icon:(0,Z.jsx)(td,{location:e}),tooltip:e,onSelect:()=>{let n=Ut.tab;Wt(null),hi(n.id,e,t)}}))],onClose:()=>Wt(null),x:Ut.x,y:Ut.y}),Vt&&(0,Z.jsx)(Ie,{items:[{label:e(`extract_here`),onSelect:()=>void to(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void to(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void to(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void to(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void to(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void to(`auto-delete`)}],onClose:()=>Ht(null),x:Vt.x,y:Vt.y}),Mn&&(0,Z.jsx)(Id,{action:Mn.prompt.action,delaySeconds:Mn.prompt.delaySeconds,hits:Mn.prompt.hits,onCancel:()=>{Mn.resolve(!1),Nn(null)},onConfirm:()=>{Mn.resolve(!0),Nn(null)},permanent:Mn.prompt.permanent},Mn.id),(0,Z.jsx)(ef,{}),(0,Z.jsx)(fm,{}),(0,Z.jsx)(dm,{}),ce&&(0,Z.jsx)(ff,{request:ce}),de&&(0,Z.jsx)(Lp,{conflicts:de.conflicts,move:de.move,defaultAction:R?.conflictDefaultAction??z().conflictDefaultAction,remember:R?.conflictRememberChoice??z().conflictRememberChoice,onResolve:e=>{de.resolve(e),fe(null)}}),u&&(0,Z.jsx)(Sv,{code:u.code,deviceName:u.deviceName,onAccept:()=>{ks(u.requestId,!0),d(null)},onReject:()=>{ks(u.requestId,!1),d(null)}}),(0,Z.jsx)(pv,{}),(0,Z.jsx)(ne,{})]})})}var vy=k.div`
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
`,yy=k.div`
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
`,by=k.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,xy=k.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Be}
`,Sy=k.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,Cy=Rv,wy=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Ty=k.span`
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
`,Ey=k.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,Dy=k.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Oy=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?nt:``}
`,ky=k.div`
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
`,Ay=k.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,jy=k.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,My=k.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ny=k.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Py=k.button`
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
`,Fy=k.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Iy=k.span`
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
`,Ly=k.footer`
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
`;async function Ry(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ie()?`dark`:`light`;var zy=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,zy),window.addEventListener(`pagehide`,ct);var By=document.getElementById(`root`),Vy=new URLSearchParams(window.location.search).get(`picker`),Hy=Vy===`folder`||Vy===`file`||Vy===`save`?(0,W.lazy)(()=>Gv(()=>import(`./PickerWindow-BD6ccoHK.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,5,8,0,6]))):null,Uy=Hy===null?Promise.resolve(null):Ry().catch(()=>null);if(By){let e=e=>{pt(),(0,On.createRoot)(By).render((0,Z.jsx)(W.StrictMode,{children:(0,Z.jsx)(D,{children:Hy===null?(0,Z.jsx)(_y,{}):(0,Z.jsx)(W.Suspense,{fallback:null,children:(0,Z.jsx)(Hy,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Vy===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Vy===`save`})})})}))};Promise.all([tt().catch(()=>null),Uy]).then(([t,n])=>{t!==null&&(Or(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{ti as $,Es as A,Ps as B,td as C,Vs as D,Js as E,Ws as F,qa as G,Fo as H,Bs as I,Wa as J,za as K,Us as L,Hs as M,Os as N,Rs as O,Ds as P,ii as Q,Ks as R,ud as S,rc as T,ho as U,qo as V,ao as W,_i as X,xi as Y,ai as Z,pd as _,Ln as _t,xv as a,Nr as at,_d as b,G as bt,Gm as c,Mr as ct,dm as d,tr as dt,Xr as et,Lp as f,lr as ft,Ad as g,Pn as gt,Id as h,An as ht,vv as i,Rr as it,zs as j,Gs as k,km as l,Ir as lt,ef as m,Nn as mt,Rv as n,Lr as nt,A_ as o,Ar as ot,cf as p,ar as pt,Ka as q,zv as r,kr as rt,O_ as s,jr as st,Gv as t,Yr as tt,Sm as u,Yn as ut,fd as v,Mn as vt,rd as w,vd as x,jn as xt,md as y,Fn as yt,As as z};