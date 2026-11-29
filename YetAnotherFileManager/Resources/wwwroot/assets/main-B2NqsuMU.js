const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BPkklPrS.js","assets/dist-Ct-XC0S-.js","assets/selectionMenu-BlKLysOI.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/Icons-DVNseQq_.js","assets/textSearch-ZsB1XytB.js","assets/SettingsView-By4eybmP.js","assets/GalleryView-Ds9p1qGi.js","assets/RecycleView-DQlFYlfy.js","assets/PickerWindow-RKZR69cc.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,S as T,T as E,_ as D,b as O,g as te,i as k,k as A,m as j,p as ne,r as re,u as M,v as ie,y as N}from"./dist-Ct-XC0S-.js";import{A as ae,At as oe,C as se,Ct as ce,D as le,Dt as ue,E as de,Et as P,Ft as fe,G as pe,H as me,It as he,J as F,L as ge,Mt as _e,Nt as ve,O as ye,Ot as be,P as I,Pt as xe,Q as Se,R as Ce,S as we,T as Te,Tt as Ee,U as De,V as Oe,W as L,Y as ke,Z as Ae,_ as je,_t as Me,a as Ne,at as Pe,b as Fe,bt as Ie,c as Le,ct as Re,d as ze,et as Be,f as Ve,g as He,h as Ue,ht as We,i as Ge,it as Ke,jt as qe,k as Je,kt as Ye,l as Xe,lt as R,m as Ze,mt as Qe,o as $e,p as et,q as tt,s as nt,t as z,tt as rt,u as it,ut as at,v as ot,vt as st,w as ct,wt as lt,x as ut,y as dt,z as ft}from"./selectionMenu-BlKLysOI.js";import{$ as pt,A as B,B as mt,C as ht,E as gt,F as _t,G as vt,I as yt,J as bt,K as xt,L as St,M as Ct,N as wt,O as Tt,P as Et,R as Dt,S as Ot,St as kt,T as At,U as jt,V as Mt,X as Nt,Y as Pt,Z as Ft,_ as It,_t as Lt,a as Rt,at as V,b as zt,c as Bt,ct as Vt,d as H,dt as Ht,et as Ut,f as Wt,ft as Gt,g as Kt,h as qt,ht as Jt,i as Yt,it as Xt,j as Zt,k as Qt,l as $t,lt as en,m as tn,mt as nn,n as rn,nt as an,o as on,ot as sn,p as cn,pt as ln,q as un,r as dn,rt as fn,s as pn,st as mn,t as hn,tt as gn,u as _n,ut as vn,v as yn,vt as bn,w as xn,x as Sn,xt as Cn,y as wn,yt as Tn,z as En}from"./Icons-DVNseQq_.js";var U=ee(C(),1),Dn=r(),On={managed:0,private:0,workingSet:0,available:0};async function kn(){return E.available?await E.request(`app.memory`):On}async function An(){return E.available?await E.request(`app.memory.trim`):On}async function jn(){E.available&&await E.request(`app.openCrashDumps`)}var Mn={registered:!1,pathMatches:!1,registeredPath:null};async function Nn(){return E.available?await E.request(`app.scheme`):Mn}async function Pn(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):Mn}var Fn={supported:!1,mode:`none`,active:!1,error:null};async function In(){return E.available?await E.request(`app.startup`):Fn}async function W(e){return E.available?await E.request(`app.startup.set`,{mode:e}):Fn}var G=null,Ln=new Set;function Rn(e){G=e,Ln.forEach(e=>e(G))}function zn(){G=null,Ln.forEach(e=>e(null))}function Bn(){let[e,t]=(0,U.useState)(G);return(0,U.useEffect)(()=>(Ln.add(t),()=>{Ln.delete(t)}),[]),e}async function K(e){return E.available?(await E.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function Vn(e){return E.available?await E.request(`fs.operation.properties.hash`,{path:e}):null}async function Hn(e){return E.available?await E.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function Un(e){return E.available?await E.request(`fs.operation.properties.details`,{path:e}):null}async function Wn(e){return E.available?(await E.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Gn=null;function Kn(e){Gn=e}function qn(e,t){return e.length===0||!Gn?Promise.resolve([]):new Promise(n=>Gn?.({conflicts:e,move:t,resolve:n}))}async function Jn(e,t=!1){return!E.available||e.length===0?!1:(await E.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function Yn(){return E.available?(await E.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function Xn(){return E.available?await E.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function Zn(e,t,n,r){if(!E.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await q(e,t,n);if(i.length>0){let e=await qn(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await $n({action:n?`move`:`write`},i=>E.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function Qn(e,t,n){return E.available?await E.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function q(e,t,n){return!E.available||e.length===0?[]:(await E.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function $n(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await fe({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function er(e){return!E.available||e.length===0?[]:(await E.request(`fs.paths.info`,{paths:e})).entries}async function tr(e,t=!1,n){if(!E.available)return{ok:!1,created:[]};if(!n){let t=await Xn(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await q(r,e,t.move);if(i.length>0){let e=await qn(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await $n({action:t?`move`:`write`},t=>E.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function nr(e,t=!1,n=!1){if(!E.available||e.length===0)return{ok:!1,error:null};let r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await fe({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function rr(e,t){return E.available?await $n({action:`rename`},n=>E.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function ir(e,t=!1){return E.available?await E.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function ar(e){if(!E.available)return null;let t=await E.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function or(e,t){return E.available?await E.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function sr(e,t,n){return E.available?await E.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function cr(e,t){return E.available?await E.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function lr(e){if(!E.available||e.length===0)return;let t=await E.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&Rn({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function ur(e){E.available&&e.length!==0&&await E.request(`fs.operation.systemProperties`,{paths:e})}async function dr(e){return!E.available||e.length===0?{ok:!1,error:null}:await E.request(`fs.share`,{paths:e})}async function fr(e){E.available&&await E.request(`fs.operation.openWith`,{path:e})}async function pr(e){E.available&&await E.request(`fs.operation.terminal`,{path:e})}async function mr(e){return E.available?await E.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function hr(e,t){return E.available?(await E.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function gr(){return E.available?await E.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function _r(){return E.available?await E.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function vr(e){E.available&&await E.request(`fs.operation.showInExplorer`,{path:e})}async function yr(e){return!E.available||e.length===0?{verbs:[],safe:!0}:await E.request(`shell.verbs`,{paths:e})}async function br(e,t,n,r){E.available&&e.length!==0&&await E.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function xr(e,t){return!E.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await E.request(`fs.operation.compress`,{...t,paths:e})}async function Sr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Cr(){E.available&&await E.request(`app.tasks.clear`)}async function wr(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Tr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var J={};function Er(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Or(r);J=t,Mr=jr(J,`openInNewTab`)}function Dr(){return{...J}}function Or(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function kr(e){return e.join(`|`)}function Y(e){let t={};for(let[n,r]of Object.entries(e))t[n]=kr(r);return t}function Ar(e){let t={...J};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Or(r));return t}function X(e,t,n){return e[t]?.includes(n)??!1}function jr(e,t){return e[t]?.[0]??``}var Mr=``;function Nr(e){Mr=e.trim()}function Pr(e){let t=Mr.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Fr(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Ir(e){return e.split(`+`).filter(Boolean).map(e=>Rr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Lr(e){return(e??[]).filter(Boolean).map(Ir).join(` / `)}var Rr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function zr(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Br=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Vr={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Hr(e){let t=Wr(e);for(let{kind:e}of Br)if(Vr[e].has(t))return e;return null}function Ur(e){return Hr(e)!==null}function Wr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Gr=(0,U.createContext)({places:{},useIcons:!1}),Kr=Gr.Provider;function Z(){return(0,U.useContext)(Gr)}function qr(e,t){return e.places[i(t)]}function Jr(e,t,n){return qr(e,t)?.name||n}var Q=w(),Yr={file:Zt,folder:Ct,text:bn,code:Kt,image:jt,video:Cn,audio:on,archive:rn,pdf:gn,executable:Tt,font:wt,database:Sn,config:It,spreadsheet:ln,presentation:mn,document:ht},Xr={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Zr(e){let t=e.lastIndexOf(`.`);return t>0?Xr[e.slice(t).toLowerCase()]??`file`:`file`}function Qr({name:e,size:t}){let n=Yr[e??`file`]??Zt;return(0,Q.jsx)(n,{size:t})}var $r={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ei(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r($r[Zr(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}async function ti(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ni(e){return ti(`folder`,[],e??``)}function ri(e){return ti(`file`,e??[],``)}async function ii(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function ai(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var oi=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],si=null,ci=0,li=new Set;function ui(){ci+=1;for(let e of li)e()}function di(e){return li.add(e),()=>li.delete(e)}function fi(){return ci}function pi(e){si=e,ui()}function mi(){return(0,U.useSyncExternalStore)(di,fi,fi),si}function hi({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:te=!1,platform:k,onCompressTo:A,onArchiveCreated:j,gitEntries:ne,onGitChanged:re}){let M=T(),ie=mi(),N=y(t),ae=k===`windows`,[oe,se]=(0,U.useState)({verbs:[],safe:!0,loading:!1}),[ce,le]=(0,U.useState)({recommended:[],other:[],loading:!1}),[ue,de]=(0,U.useState)(null),P=(0,U.useRef)(0),fe=(0,U.useRef)(0),pe=e?.paths.length===1,me=e?.background?t?[t]:[]:e?.paths??[],he=e?.background?t||null:pe&&n?.isDirectory?n.path:null;if((0,U.useEffect)(()=>{if(!e){se({verbs:[],safe:!0,loading:!1}),le({recommended:[],other:[],loading:!1});return}let t=++P.current;se({verbs:[],safe:!0,loading:ae&&me.length>0&&!N}),ae&&me.length>0&&!N&&yr(me).then(e=>{P.current===t&&se({...e,loading:!1})},()=>{P.current===t&&se({verbs:[],safe:!0,loading:!1})});let r=++fe.current;!N&&pe&&n&&ae?(le({recommended:[],other:[],loading:!0}),mr(n.path).then(e=>{fe.current===r&&le({...e,loading:!1})},()=>{fe.current===r&&le({recommended:[],other:[],loading:!1})})):le({recommended:[],other:[],loading:!1})},[e,pe,n?.path,n?.isDirectory,me.length,N]),(0,U.useEffect)(()=>{if(!e||N||!he){de(null);return}let t=!0;return ar(he).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,he,N]),!e)return null;let F=[],ge=[],_e=new Set((ee??[]).map(i)),ve=e.background?t?[t]:[]:e.paths,ye=ve.length>0&&ve.every(e=>_e.has(i(e))),be=()=>n?I(n.path,n.isDirectory):`Archive`,I=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},xe=async(e,n=be())=>{let r=await xr(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?j?.(r.path,!0):je(r.error??M(`could_not_create_the_archive`))},Se=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},Ce=new Map(Object.entries(ne??{}).map(([e,t])=>[e.toLowerCase(),t])),we=e=>Ce.get(v(e).toLowerCase())??null,Te=async(e,t)=>{let n=await ii(e,t);n.ok?re?.():je(n.error??M(`git_index_change_failed`))},Ee=async()=>{if(!he||ue===null)return;let e=await or(he,!ue);e.ok?(de(e.enabled),b?.()):je(e.error??M(`could_not_change_the_case_sensitivity`))},De=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await sr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await sr(e,t,`${a}\\${_i(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():je(o.error??M(`could_not_create_the_link`))},Oe=async e=>{if(!n)return;let r=await ni(t);r&&await De(e,n.path,r,v(n.path),e.endsWith(`-copy`))},L=async e=>{let n=ie?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await De(n,r.path,t,v(r.path),a&&!s)}},ke=async()=>{let t=(await er(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&pi({paths:t})},Ae=()=>{let e=ie?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:M(`cancel_selected_link`),icon:(0,Q.jsx)(wn,{size:14}),onSelect:()=>pi(null)},...t?[{label:M(`hard_link`),icon:(0,Q.jsx)(Zt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard`)}]:[],{label:M(`symbolic_link`),icon:(0,Q.jsx)(Zt,{size:14}),separatorBefore:!t,onSelect:()=>void L(`symbolic-file`)},...n?[...ae?[{label:M(`directory_junction`),icon:(0,Q.jsx)(Ct,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,Q.jsx)(yn,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,Q.jsx)(yn,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[]]};if(e.background){if(h&&ge.push({label:M(`new_folder`),icon:(0,Q.jsx)(sn,{size:16}),shortcut:Lr(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:M(`folder`),icon:(0,Q.jsx)(Ct,{size:14}),onSelect:()=>h(!1)}),!N&&ae&&e.push({label:M(`case_sensitive_folder`),icon:(0,Q.jsx)(_n,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...oi.map((e,t)=>({label:`${M(e.label)} (${e.extension})`,icon:(0,Q.jsx)(Zt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),F.push({label:M(`new`),icon:(0,Q.jsx)(sn,{size:14}),children:e,onSelect:()=>void 0})}if(N||F.push({label:M(`create_link`),icon:(0,Q.jsx)(Ht,{size:14}),disabled:!ie,children:Ae(),onSelect:()=>void 0}),_)return(0,Q.jsx)(Ne,{items:F,onClose:o,quick:ge,x:e.x,y:e.y});!N&&s&&F.push({label:M(`open_in_new_tab`),icon:(0,Q.jsx)(sn,{size:14}),onSelect:()=>s(t,!0)}),F.push({label:M(`copy_as_path`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void Se([t])}),x&&F.push({label:M(`add_to_file_tray`),icon:(0,Q.jsx)(Ft,{size:14}),onSelect:()=>x([t])}),!N&&(ye?w:C)&&F.push({label:M(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,Q.jsx)(mt,{size:14}):(0,Q.jsx)(En,{size:14}),onSelect:()=>ye?w?.([t]):C?.([t])}),!N&&ue!==null&&F.push({label:M(`case_sensitive_names`),icon:(0,Q.jsx)(_n,{size:14}),checked:ue,onSelect:()=>void Ee()}),!N&&te&&(F.push({label:M(`open_in_terminal`),icon:(0,Q.jsx)(Lt,{size:14}),onSelect:()=>void pr(t)}),F.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(Ct,{size:14}),separatorBefore:!0,onSelect:()=>void vr(t)})),m&&ge.push({label:M(`paste`),icon:(0,Q.jsx)(Ut,{size:16}),disabled:!a,shortcut:Lr(r.paste),onSelect:()=>m(t)}),N||ge.push({label:M(`properties`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Lr(r.properties),onSelect:()=>void lr([t])})}else{if(l&&F.push({label:M(`choose`),icon:(0,Q.jsx)(H,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&F.push({label:M(`open`),icon:(0,Q.jsx)(Yt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&F.push({label:M(`open_in_new_tab`),icon:(0,Q.jsx)(sn,{size:14}),onSelect:()=>s(n.path,!0)}),m&&F.push({label:M(`paste_into_folder`),icon:(0,Q.jsx)(Ut,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),N||F.push({label:M(`open_in_terminal`),icon:(0,Q.jsx)(Lt,{size:14}),onSelect:()=>void pr(n.path)})),!N&&pe&&n&&!n.isDirectory&&D&&F.push({label:M(`open_as_archive`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>D(n.path)}),!N&&re&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=we(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:M(`git_stage`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Te(n,!1)}),t.length>0&&r.push({label:M(`git_unstage`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Te(t,!0)}),r.length>0&&F.push({label:M(`git`),icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!N&&pe&&n&&!n.isDirectory&&S(n.path)&&E&&F.push({label:M(`extract_archive`),icon:(0,Q.jsx)(rn,{size:14}),separatorBefore:!0,children:[{label:M(`extract_here`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>E(n.path,`here`)},{label:M(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>E(n.path,`named`)},{label:M(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:M(`extract_here_and_delete`),icon:(0,Q.jsx)(rn,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:M(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:M(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:M(`extract_to`),icon:(0,Q.jsx)(Ct,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),k===`windows`&&!N&&pe&&n&&O&&F.push({label:M(`add_to_start_menu`),icon:(0,Q.jsx)(nn,{size:14}),separatorBefore:!0,children:[{label:M(`add_to_user_start_menu`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:M(`pin_to_user_start_menu`),icon:(0,Q.jsx)(Xt,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:M(`add_to_global_start_menu`),icon:(0,Q.jsx)(St,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:M(`pin_to_global_start_menu`),icon:(0,Q.jsx)(Xt,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!N&&ae&&pe&&n){let e=[];if(ce.loading)e.push({label:M(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ce.recommended)e.push({label:t.name,group:M(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(Tt,{size:14}),onSelect:()=>void hr(n.path,t.path).then(e=>{e||fr(n.path)})});for(let t of ce.other)e.push({label:t.name,group:M(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(Tt,{size:14}),onSelect:()=>void hr(n.path,t.path).then(e=>{e||fr(n.path)})})}e.push({label:M(`choose_another_app`),icon:(0,Q.jsx)(Tt,{size:14}),separatorBefore:!0,onSelect:()=>void fr(n.path)}),F.push({label:M(`open_with_2`),icon:(0,Q.jsx)(Tt,{size:14}),children:e,onSelect:()=>void fr(n.path)})}if(!N&&k===`windows`&&e.paths.length>0&&F.push({label:M(`share`),icon:(0,Q.jsx)(Ht,{size:14}),separatorBefore:!0,onSelect:()=>void dr(e.paths).then(e=>{e.ok||je(e.error??M(`could_not_open_the_share_sheet`))})}),N||F.push({label:M(`compress`),icon:(0,Q.jsx)(rn,{size:14}),separatorBefore:!0,children:[{label:M(`compress_to_zip`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>void xe(e.paths)},{label:M(`compress_to`),icon:(0,Q.jsx)(rn,{size:14}),onSelect:()=>A?.(e.paths,be())}],onSelect:()=>void 0}),!N&&(e?.paths.length??0)>0){let e=[{label:M(`select_link_source`),icon:(0,Q.jsx)(Ht,{size:14}),onSelect:()=>void ke()},...ie?[{label:M(`cancel_selected_link`),icon:(0,Q.jsx)(wn,{size:14}),onSelect:()=>pi(null)}]:[],...pe&&n?n.isDirectory?[{label:M(`symbolic_link`),icon:(0,Q.jsx)(Ct,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-folder`)},...ae?[{label:M(`directory_junction`),icon:(0,Q.jsx)(Ct,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:M(`smart_copy`),icon:(0,Q.jsx)(yn,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:M(`smart_mirror`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:M(`multi_version_smart_copy`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:M(`hardlink_copy`),icon:(0,Q.jsx)(yn,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:M(`symbolic_link_copy`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[{label:M(`symbolic_link`),icon:(0,Q.jsx)(Zt,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-file`)},{label:M(`hard_link`),icon:(0,Q.jsx)(Zt,{size:14}),onSelect:()=>void Oe(`hard`)}]:[]];F.push({label:M(`create_link`),icon:(0,Q.jsx)(Ht,{size:14}),children:e,onSelect:()=>void 0})}!N&&n?.isDirectory&&ue!==null&&F.push({label:M(`case_sensitive_names`),icon:(0,Q.jsx)(_n,{size:14}),checked:ue,onSelect:()=>void Ee()}),F.push({label:M(`copy_as_path`),icon:(0,Q.jsx)(yn,{size:14}),onSelect:()=>void Se(e.paths)}),x&&F.push({label:M(`add_to_file_tray`),icon:(0,Q.jsx)(Ft,{size:14}),onSelect:()=>x(e.paths)}),!N&&(ye?w:C)&&F.push({label:M(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,Q.jsx)(mt,{size:14}):(0,Q.jsx)(En,{size:14}),onSelect:()=>ye?w?.(ve):C?.(ve)}),N||F.push({label:M(ae?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(Ct,{size:14}),separatorBefore:!0,onSelect:()=>void vr(ve[0])}),p&&ge.push({label:M(`cut`),icon:(0,Q.jsx)(zt,{size:16}),shortcut:Lr(r.cut),onSelect:()=>p(e.paths,!0)},{label:M(`copy`),icon:(0,Q.jsx)(yn,{size:16}),shortcut:Lr(r.copy),onSelect:()=>p(e.paths,!1)}),pe&&n&&d&&ge.push({label:M(`rename`),icon:(0,Q.jsx)(an,{size:16}),shortcut:Lr(r.rename),onSelect:()=>d(n.path)}),f&&ge.push({label:M(`delete`),icon:(0,Q.jsx)(Tn,{size:16}),danger:!0,shortcut:Lr(r.delete),onSelect:()=>f(e.paths)}),N||ge.push({label:M(`properties`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Lr(r.properties),onSelect:()=>void lr(e.paths)})}if(oe.loading)F.push({label:M(`more_actions`),icon:(0,Q.jsx)(Tt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(oe.verbs.length>0){let e={items:[],children:new Map};for(let t of oe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(gi,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void br(me,oe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(gi,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];F.push({label:M(oe.safe?`more_actions`:`more_actions_extensions`),icon:(0,Q.jsx)(Tt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(Ne,{items:F,onClose:o,quick:ge,x:e.x,y:e.y})}function gi({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(Yt,{size:14});case`document`:return(0,Q.jsx)(ht,{size:14});case`cut`:return(0,Q.jsx)(zt,{size:14});case`copy`:return(0,Q.jsx)(yn,{size:14});case`paste`:return(0,Q.jsx)(Ut,{size:14});case`trash`:return(0,Q.jsx)(Tn,{size:14});case`pencil`:return(0,Q.jsx)(an,{size:14});case`gear`:return(0,Q.jsx)(_t,{size:14});case`star`:return(0,Q.jsx)(nn,{size:14});case`pin`:return(0,Q.jsx)(Xt,{size:14});case`executable`:return(0,Q.jsx)(Tt,{size:14});case`share`:return(0,Q.jsx)(Ht,{size:14});case`arrow`:return(0,Q.jsx)(Yt,{size:14});default:return(0,Q.jsx)(hn,{size:14})}}function _i(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var vi=f();function yi({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=T(),[l,u]=(0,U.useState)(null),d=(0,U.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,U.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(bi,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,Q.jsx)(xi,{children:f?.label??``}):(0,Q.jsx)(Si,{children:a}),a===void 0&&(0,Q.jsx)(Ci,{children:(0,Q.jsx)(Wt,{size:11})})]}),l&&(0,vi.createPortal)((0,Q.jsx)(wi,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,Q.jsxs)(Ti,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,Q.jsx)(Ei,{children:t.label}),t.value===e&&(0,Q.jsx)(H,{size:11})]},t.value))}),document.body)]})}var bi=A.button`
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
`,Di=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Oi=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],ki=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ai=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],ji=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Mi({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=T(),a=(0,U.useRef)(null),[o,s]=(0,U.useState)(e),[c,l]=(0,U.useState)(t),[u,d]=(0,U.useState)(`zip`),[f,p]=(0,U.useState)(`5`),[m,h]=(0,U.useState)(`default`),[g,_]=(0,U.useState)(`none`),[v,y]=(0,U.useState)(``),[b,x]=(0,U.useState)(`0`),[S,C]=(0,U.useState)(!1);(0,U.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Di.find(e=>e.value===u)??Di[0],ee=u===`zip`||u===`zipx`,E=g!==`none`,D=ee||u===`7z`,O=u===`zip`||u===`7z`,te=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});C(!1),e&&n()};return(0,vi.createPortal)((0,Q.jsx)(Ni,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)(Pi,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(Fi,{children:i(`compress_to`)}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`archive_name`)}),(0,Q.jsx)(Ri,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,Q.jsx)(zi,{children:w.extension})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`format`)}),(0,Q.jsx)(yi,{onChange:e=>d(e),options:Di.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`method`)}),(0,Q.jsx)(yi,{disabled:!ee,onChange:h,options:Oi.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`encryption`)}),(0,Q.jsx)(yi,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:ki.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`password`)}),(0,Q.jsx)(Ri,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`split_volumes`)}),(0,Q.jsx)(yi,{disabled:!O,onChange:x,options:Ai.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{children:[(0,Q.jsx)(Li,{children:i(`compression_level`)}),(0,Q.jsx)(yi,{disabled:!w.level,onChange:p,options:ji.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(Ii,{$stack:!0,children:[(0,Q.jsx)(Li,{children:i(`destination`)}),(0,Q.jsxs)(Bi,{children:[(0,Q.jsx)(Vi,{title:o,children:o}),(0,Q.jsx)(Ui,{disabled:S,onClick:()=>void ni(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(Hi,{children:[(0,Q.jsx)(Ui,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(Wi,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void te(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ni=A.div`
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
`;function Gi({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),o=(0,U.useRef)(null);return(0,U.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,vi.createPortal)((0,Q.jsx)(qi,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(Ji,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Yi,{children:a(`the_program_is_running`)}),(0,Q.jsx)(Xi,{children:t}),(0,Q.jsx)(Zi,{children:e.map(e=>(0,Q.jsx)(Ki,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(aa,{children:[(0,Q.jsx)(oa,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(oa,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Ki({program:e,title:t}){let n=P(e.path,!1,!0);return(0,Q.jsxs)(Qi,{title:e.path,children:[(0,Q.jsx)($i,{children:n?(0,Q.jsx)(ea,{alt:``,src:n}):(0,Q.jsx)(ta,{})}),(0,Q.jsxs)(na,{children:[(0,Q.jsx)(ra,{children:e.name}),(0,Q.jsx)(ia,{children:t})]})]})}var qi=A.div`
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
`,sa=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ca=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),la=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),ua=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),da=new Set([...la,...ua]),fa=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function pa({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=T(),[l,u]=(0,U.useState)(!1),[d,f]=(0,U.useState)(!1),[p,m]=(0,U.useState)(!1),[h,g]=(0,U.useState)(0),[_,v]=(0,U.useState)(0),[y,b]=(0,U.useState)(null),[x,S]=(0,U.useState)(!1),[C,w]=(0,U.useState)(!1),ee=(0,U.useRef)(null),E=(0,U.useRef)(null),D=(0,U.useRef)(null),O=(0,U.useRef)(null),[te,k]=(0,U.useState)(()=>{let e=ut(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,j=Ee(A),ne=e?ma(e.name):``,re=!!e&&!e.isDirectory&&sa.has(ne),M=!!e&&!e.isDirectory&&ca.has(ne),ie=!!e&&!e.isDirectory&&da.has(ne),N=!!e&&!e.isDirectory&&fa.has(ne),ae=!!e&&!e.isDirectory&&ne===`pdf`,ce=oe(re?j:null,512,e?.modified??0),le=ie&&la.has(ne),ue=oe(ie&&!le?j:null,1024,e?.modified??0),de=be(le?j:null,e?.modified??0,ne),fe=be(re||M?j:null,e?.modified??0,ne),pe=Ye(ae?j:null,e?.modified??0),me=P(!re&&!M&&!ie&&!N&&!ae?j:null,e?.isDirectory??!1);if((0,U.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,U.useEffect)(()=>{if(!j||!N){b(null),S(!1);return}let e=!0;return S(!0),b(null),Se(j).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[j,N]),!e&&!s)return null;let he=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},F=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},_e=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},ve=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),se(`yafm.preview.media.height`,n)},ye=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(ga,{$open:r,children:[r&&(0,Q.jsx)(_a,{onPointerDown:he,onPointerMove:F,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(va,{ref:E,style:{width:r?t:0},children:(0,Q.jsxs)(ya,{children:[(0,Q.jsx)(Ct,{size:56}),(0,Q.jsx)(`span`,{children:s})]})})]});let I=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(ga,{$open:r,children:[r&&(0,Q.jsx)(_a,{onPointerDown:he,onPointerMove:F,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(va,{ref:E,style:{width:r?t:0},children:[(0,Q.jsx)(ba,{style:{height:te},children:re&&fe&&!l?(0,Q.jsxs)(Sa,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,Q.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:I,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:ce??void 0,preload:`metadata`,ref:ee,src:fe}),(0,Q.jsx)(Ca,{$visible:!d,onClick:I,title:c(`play`),type:`button`,children:(0,Q.jsx)(V,{size:28})}),(0,Q.jsxs)(wa,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Ta,{children:[(0,Q.jsx)(`span`,{children:ha(_)}),(0,Q.jsx)(`span`,{children:ha(h)})]}),(0,Q.jsx)(Ea,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):M&&fe?(0,Q.jsx)(`audio`,{controls:!0,src:fe}):ie&&(de??ue)?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:de??ue}):ae&&pe&&!C?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:pe}):ae?(0,Q.jsx)(Zt,{size:64}):N?(0,Q.jsx)(Da,{children:x||!y?(0,Q.jsx)(ka,{children:c(`loading`)}):y.error?(0,Q.jsx)(ka,{children:y.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Oa,{children:y.text}),y.truncated&&(0,Q.jsx)(ka,{children:c(`showing_the_first_256_kb`)})]})}):re&&ce?(0,Q.jsx)(`img`,{alt:``,src:ce}):me?(0,Q.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,Q.jsx)(Ct,{size:64}):(0,Q.jsx)(Zt,{size:64})}),(0,Q.jsx)(xa,{onDoubleClick:()=>{k(210),se(`yafm.preview.media.height`,210)},onPointerDown:_e,onPointerMove:ve,onPointerUp:ye,title:c(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Aa,{children:[(0,Q.jsx)(ja,{title:e.path,children:e.name}),o&&(0,Q.jsx)(Ma,{children:o}),(0,Q.jsx)(Na,{children:e.fields.map(e=>(0,Q.jsxs)(Pa,{children:[(0,Q.jsx)(Fa,{children:e.label}),(0,Q.jsx)(Ia,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)(ct,{value:e.time})})]},e.label))})]})]})]})}function ma(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ha(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var ga=A.div`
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
`,La=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],Ra=[...La],za={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Ba={folder:e=>(0,Q.jsx)(Ct,{size:e}),home:e=>(0,Q.jsx)(Mt,{size:e}),desktop:e=>(0,Q.jsx)(Ot,{size:e}),documents:e=>(0,Q.jsx)(xn,{size:e}),downloads:e=>(0,Q.jsx)(At,{size:e}),pictures:e=>(0,Q.jsx)(fn,{size:e}),music:e=>(0,Q.jsx)(Pt,{size:e}),videos:e=>(0,Q.jsx)(kt,{size:e}),drive:e=>(0,Q.jsx)(gt,{size:e}),image:e=>(0,Q.jsx)(jt,{size:e}),video:e=>(0,Q.jsx)(Cn,{size:e}),audio:e=>(0,Q.jsx)(on,{size:e}),text:e=>(0,Q.jsx)(bn,{size:e}),code:e=>(0,Q.jsx)(Kt,{size:e}),clock:e=>(0,Q.jsx)(cn,{size:e}),star:e=>(0,Q.jsx)(nn,{size:e}),file:e=>(0,Q.jsx)(Zt,{size:e}),archive:e=>(0,Q.jsx)(rn,{size:e}),pdf:e=>(0,Q.jsx)(gn,{size:e}),executable:e=>(0,Q.jsx)(Tt,{size:e}),font:e=>(0,Q.jsx)(wt,{size:e}),database:e=>(0,Q.jsx)(Sn,{size:e}),config:e=>(0,Q.jsx)(It,{size:e}),spreadsheet:e=>(0,Q.jsx)(ln,{size:e}),presentation:e=>(0,Q.jsx)(mn,{size:e}),document:e=>(0,Q.jsx)(ht,{size:e}),app:e=>(0,Q.jsx)(hn,{size:e}),gear:e=>(0,Q.jsx)(_t,{size:e}),pin:e=>(0,Q.jsx)(Xt,{size:e}),trash:e=>(0,Q.jsx)(Tn,{size:e}),overview:e=>(0,Q.jsx)(Nt,{size:e}),book:e=>(0,Q.jsx)(pn,{size:e}),briefcase:e=>(0,Q.jsx)(Bt,{size:e}),cloud:e=>(0,Q.jsx)(qt,{size:e}),gamepad:e=>(0,Q.jsx)(Et,{size:e}),camera:e=>(0,Q.jsx)($t,{size:e}),terminal:e=>(0,Q.jsx)(Lt,{size:e}),server:e=>(0,Q.jsx)(vn,{size:e}),package:e=>(0,Q.jsx)(Ft,{size:e}),globe:e=>(0,Q.jsx)(St,{size:e}),heart:e=>(0,Q.jsx)(En,{size:e}),share:e=>(0,Q.jsx)(vn,{size:e}),favorites:e=>(0,Q.jsx)(En,{size:e})};function Va(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ha(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??La)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||Ra.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Va(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${za[n]??n}${Ua(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Ua(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Wa({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ue(n);if(r)return(0,Q.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Ba[e.icon]:void 0;if(i)return(0,Q.jsx)(Q.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,Q.jsx)(Ct,{size:t});case`recent`:return(0,Q.jsx)(cn,{size:t});case`frequent`:return(0,Q.jsx)(nn,{size:t});case`drives`:return(0,Q.jsx)(gt,{size:t});case`home`:return(0,Q.jsx)(Mt,{size:t});case`share`:return(0,Q.jsx)(vn,{size:t});case`favorites`:return(0,Q.jsx)(En,{size:t});default:return(0,Q.jsx)(Ct,{size:t})}}function Ga({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=ue(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Ba[e.icon]?(0,Q.jsx)(Q.Fragment,{children:Ba[e.icon](t)}):(0,Q.jsx)(Ct,{size:t})}var Ka=`yafm.colors.saved`,qa=`yafm.colors.history`,Ja=24,Ya=16,Xa=0,Za=new Set;function Qa(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function $a(e,t){let n=Fe(e),r=new Set,i=[];for(let e of n??[]){let n=Qa(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function eo(){return $a(Ka,Ja)}function to(){return $a(qa,Ya)}function no(){Xa+=1;for(let e of Za)e()}function ro(e){let t=Qa(e);if(!t)return;let n=[t,...to().filter(e=>e!==t)].slice(0,Ya);we(qa,n),no()}function io(e){let t=Qa(e);if(!t)return;let n=[t,...eo().filter(e=>e!==t)].slice(0,Ja);we(Ka,n),no()}function ao(e){let t=Qa(e);t&&(we(Ka,eo().filter(e=>e!==t)),no())}function oo(e){return Za.add(e),()=>{Za.delete(e)}}function so(){let e=(0,U.useSyncExternalStore)(oo,()=>Xa);return(0,U.useMemo)(()=>({saved:eo(),history:to()}),[e])}function co(e){let t=Qa(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function lo({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function uo({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function fo({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function po({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=T(),s=(0,U.useRef)(null),c=(0,U.useRef)(null),l=(0,U.useRef)(null),u=(0,U.useRef)(!1),d=(0,U.useRef)(!1),[f,p]=(0,U.useState)(!1),[m,h]=(0,U.useState)(null),g=co(e)??{r:0,g:0,b:0},[_,v]=(0,U.useState)(()=>uo(g)),[y,b]=(0,U.useState)(e),{saved:x,history:S}=so(),C=lo(fo(_)),w=fo(_),[ee,E]=(0,U.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,U.useRef)(C);D.current=C;let O=(0,U.useCallback)(()=>{p(!1),d.current&&=(ro(D.current),!1)},[]),te=e=>{v(e);let n=lo(fo(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(uo({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,U.useEffect)(()=>{if(f)return;let t=co(e);t&&(v(uo(t)),b(e))},[e,f]),(0,U.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,U.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,U.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let j=()=>{if(n)return;if(f){O();return}let t=co(e);t&&(v(uo(t)),b(e)),p(!0)},ne=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));te({..._,s:n,v:r})},re=e=>{let n=co(e);n&&(v(uo(n)),b(e),D.current=e,d.current=!1,t(e),ro(e),p(!1))},M=Qa(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(mo,{$variant:a,"aria-label":i??r,disabled:n,onClick:j,ref:s,title:r,type:`button`,children:(0,Q.jsx)(ho,{$color:M})}),f&&m&&(0,vi.createPortal)((0,Q.jsxs)(go,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(_o,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ne(e)},onPointerMove:e=>{u.current&&ne(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(vo,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:M}})}),(0,Q.jsx)(yo,{"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(bo,{children:[(0,Q.jsx)(xo,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Qa(n),i=r?co(r):null;i&&(v(uo(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(Eo,{onClick:()=>io(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(sn,{size:11})})]}),(0,Q.jsx)(So,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(Co,{children:[(0,Q.jsx)(wo,{children:e.toUpperCase()}),(0,Q.jsx)(To,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,Q.jsxs)(Do,{children:[(0,Q.jsx)(Oo,{children:o(`saved_colors`)}),(0,Q.jsx)(ko,{children:x.map(e=>(0,Q.jsxs)(Ao,{children:[(0,Q.jsx)(jo,{$color:e,onClick:()=>re(e),title:e,type:`button`}),(0,Q.jsx)(Mo,{onClick:t=>{t.stopPropagation(),ao(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(wn,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(Do,{children:[(0,Q.jsx)(Oo,{children:o(`color_history`)}),(0,Q.jsx)(ko,{children:S.map(e=>(0,Q.jsx)(jo,{$color:e,onClick:()=>re(e),title:e,type:`button`},e))})]})]}),document.body)]})}var mo=A.button`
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
`,No=`#64748b`;function Po(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Fo({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=T(),[c,l]=(0,U.useState)(``),[u,d]=(0,U.useState)(`#2dd4bf`),f=(0,U.useRef)(null);(0,U.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,vi.createPortal)((0,Q.jsxs)(Io,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(Lo,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(Ro,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:11})})]}),(0,Q.jsxs)(zo,{children:[p.length===0&&(0,Q.jsx)(Ho,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Bo,{children:[(0,Q.jsx)(po,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(Vo,{$color:t,$ink:Po(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(H,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(Uo,{children:[(0,Q.jsx)(po,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(Wo,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Io=A.div`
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
`;function Go({path:e,name:t,isDirectory:n,size:r=18}){let i=P(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(Ct,{size:r}):(0,Q.jsx)(Qr,{name:Zr(t),size:r})}var Ko=`application/x-yafm-paths`,qo=[Ko,`text/uri-list`];function Jo(e){return e?.types.some(e=>qo.includes(e.toLowerCase()))??!1}function Yo(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Ko);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Zo).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Xo=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Zo(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Xo?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Qo(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function $o(e,t,n=!0){e.dataTransfer.setData(Ko,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Qo).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function es({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=T(),[h,g]=(0,U.useState)(()=>new Set),[_,v]=(0,U.useState)(!1),y=(0,U.useRef)(null),b=(0,U.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,U.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,U.useRef)(null);if((0,U.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Jo(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Yo(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},te=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},j=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},ne=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},re=(t,n)=>{let r=h.has(t.path);return(0,Q.jsxs)(fs,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{$o(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,Q.jsx)(ps,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,Q.jsx)(H,{size:8})}),(0,Q.jsx)(Go,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,Q.jsxs)(ms,{children:[(0,Q.jsx)(hs,{children:t.name}),(0,Q.jsx)(gs,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},M=e=>{Jo(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(ts,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:M,onDragOver:M,onDrop:e=>{let{paths:t}=Yo(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Q.jsxs)(ns,{onPointerDown:O,onPointerMove:te,onPointerUp:k,children:[(0,Q.jsxs)(rs,{children:[(0,Q.jsx)(Ft,{size:12}),m(`tray`),(0,Q.jsx)(is,{children:ee})]}),(0,Q.jsxs)(as,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(os,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,Q.jsx)(os,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Q.jsx)(ss,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]})]}),(0,Q.jsxs)(cs,{children:[(0,Q.jsxs)(us,{children:[m(`in_this_app`),(0,Q.jsx)(is,{children:t.length})]}),t.length===0&&(0,Q.jsx)(ls,{children:m(`drag_files_or_folders_here`)}),t.map(e=>re(e,!0)),n.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(us,{$clipboard:!0,children:[m(`clipboard`),(0,Q.jsx)(is,{children:n.length}),r&&(0,Q.jsx)(ds,{children:m(`cut`)})]}),n.map(e=>re(e,r))]})]}),(0,Q.jsxs)(_s,{children:[(0,Q.jsx)(vs,{$plain:!0,disabled:b.length===0,onClick:j,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Q.jsx)(vs,{disabled:h.size===0||!o,onClick:ne,type:`button`,children:m(`move_here`)}),(0,Q.jsx)(vs,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var ts=A.div`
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
`,ys={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function bs(){return E.available?await E.request(`share.list`):ys}async function xs(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):ys}async function Ss(e){return E.available?await E.request(`share.remove`,{id:e}):ys}async function Cs(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):ys}async function ws(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Ts(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Es(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function Ds(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function Os(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}var ks=`yafm://share/`;function As(e){return e.toLowerCase().startsWith(ks)}function js(e){if(!As(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ms(e,t,n=``){let r=`${ks}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Ns(e){let t=js(e);if(!t||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await E.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Ms(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Ms(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Ps(e){let t=js(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Fs(e){await Ae(await Ps(e))}async function Is(){return E.available?await E.request(`share.certificate`):null}async function Ls(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function Rs(){return await E.request(`share.certificate.reset`)}async function zs(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function Bs(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function Vs(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Hs(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Us(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function Ws(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var Gs=60,Ks=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],qs=new Set,Js=`yafm.columnWidths`,Ys=`yafm.reset-column-widths`,Xs=64,Zs=720,Qs=160,$s=190,ec=120;function tc({listing:e,loading:t,error:r,find:i=ye,view:a,showImages:o,imageStripHeight:s=$s,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Dr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:E,cutPaths:D=qs,onTransfer:O,onAddToTray:te,platform:k,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onPaste:N,confirmDelete:oe=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:le=!1,showDetails:ue=!0,onPreviewInfo:de,onActivate:P,groupOf:fe,onGridScroll:pe,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:F=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:ve,selectionMenuId:be,singleSelect:I=!1,pendingRename:xe=null,pendingRenameToken:Se=0,selectMatchesToken:Ce=0,onLoadMore:Te,onLoadRest:Ee,onEnsureComplete:De,selectAllToken:Oe=0}){let L=T(),ke=Z(),Ae=(0,U.useRef)(null),Me=(0,U.useRef)(null),Ne=(0,U.useRef)(null),Pe=(0,U.useRef)(null),Ie=(0,U.useRef)(0),Le=(0,U.useRef)(null),[Re,ze]=(0,U.useState)({top:0,height:640}),Be=(0,U.useRef)(null),Ve=(0,U.useRef)(null),He=(0,U.useRef)(!1),Ue=(0,U.useRef)(!1),We=(0,U.useRef)(null),Ke=(0,U.useRef)(null),[qe,Je]=(0,U.useState)(null),[Ye,Xe]=(0,U.useState)(s),[R,Ze]=(0,U.useState)(()=>new Set),[Qe,$e]=(0,U.useState)(()=>Fe(Js)??{}),et=(0,U.useRef)(R),tt=(0,U.useRef)([]);et.current=R,(0,U.useEffect)(()=>ge?.([...R]),[R,ge]),(0,U.useEffect)(()=>_e?.(R.size),[R,_e]),(0,U.useEffect)(()=>{let e=ve;if(!e||e.token===it.current)return;it.current=e.token;let t=[...et.current];t.length!==0&&(rt({x:e.x,y:e.y,paths:t,background:!1}),Yn().then(vt,()=>vt(!1)))},[ve]);let[nt,rt]=(0,U.useState)(null),it=(0,U.useRef)(0),[at,ot]=(0,U.useState)(null),[st,ct]=(0,U.useState)(null),[lt,dt]=(0,U.useState)(null),ft=(0,U.useRef)(lt);ft.current=lt;let pt=(0,U.useRef)(0),B=(0,U.useRef)(P);B.current=P;let[mt,ht]=(0,U.useState)(()=>{let e=ut(`yafm.preview.width`,320);return e>=220?e:320}),gt=(0,U.useCallback)(e=>{ht(e),se(`yafm.preview.width`,e)},[]),[_t,vt]=(0,U.useState)(!1),yt=(0,U.useCallback)((e,t)=>{let n=[...et.current];n.length!==0&&(rt({x:e,y:t,paths:n,background:!1}),Yn().then(vt,()=>vt(!1)))},[]);(0,U.useEffect)(()=>{if(be)return z(be,R.size>0?yt:null),()=>z(be,null)},[be,R,yt]),(0,U.useEffect)(()=>{Ze(new Set),dt(null),rt(null),Ve.current=null},[e?.path]),(0,U.useEffect)(()=>{Xe(s)},[s]),(0,U.useEffect)(()=>{Ze(new Set),dt(null),Ve.current=null},[C]);let bt=e=>{Be.current={y:e.clientY,height:Ye},e.currentTarget.setPointerCapture(e.pointerId)},xt=e=>{let t=Be.current;if(!t)return;let n=Math.max(ec,Math.round(window.innerHeight*.7));Xe(Math.min(n,Math.max(ec,t.height+t.y-e.clientY)))},St=e=>{Be.current&&(Be.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ye))},Ct=()=>{Xe($s),c?.($s)},wt=i.query.length>0,Tt=(0,U.useMemo)(()=>Ks.filter(e=>a.columns?.includes(e.id)),[a.columns]),Et=a.columns?.includes(`linkTarget`)??!1,Dt=(0,U.useCallback)(e=>Math.min(Zs,Math.max(Xs,Qe[e.id]??e.width)),[Qe]),Ot=(0,U.useMemo)(()=>`minmax(160px, 1fr) ${Tt.map(e=>`${Dt(e)}px`).join(` `)}`.trim(),[Tt,Dt]),kt=(0,U.useRef)(null),At=(0,U.useRef)(null),jt=()=>Math.floor(At.current?.getBoundingClientRect().width??Qs),Mt=e=>{let t=Tt[0];t&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:t.id,start:Dt(t)},startX:e.clientX,nameStart:jt()})},Nt=(e,t)=>{let n=Tt[t],r=Tt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),kt.current={left:{id:n.id,start:Dt(n)},right:{id:r.id,start:Dt(r)},startX:e.clientX,nameStart:0})},Pt=e=>$e(t=>{let n={...t};return delete n[e],we(Js,n),n});(0,U.useEffect)(()=>{let e=e=>{let t=kt.current;if(!t)return;let n=e.clientX-t.startX;$e(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Qs),i=Math.min(Math.min(Zs,t.left.start+r),Math.max(Xs,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Zs,Math.max(Xs,t.left.start+n)),a=Math.min(Math.min(Zs,r-Xs),Math.max(Math.max(Xs,r-Zs),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{kt.current&&(kt.current=null,$e(e=>(we(Js,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,U.useEffect)(()=>{let e=()=>$e(()=>(we(Js,{}),{}));return window.addEventListener(Ys,e),()=>window.removeEventListener(Ys,e)},[]);let Ft=(0,U.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),It=i?.mode??`dim`,Lt=(0,U.useDeferredValue)(Ft),Rt=(0,U.useRef)(null),V=(0,U.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,wt,Lt,It,ke,a.sort,a.sortDescending,L,D],i=r=>{let i=r.isDirectory?qr(ke,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:wt?ae(a,Lt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=Rt.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=oc(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);wt&&It!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?sc([...o.rows,...t],a,e,L):cc(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!wt||It===`dim`||e.ranges!==null);d=l?t:sc(t,a,e,L)}return Rt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,wt,Lt,It,ke,a.sort,a.sortDescending,L,D]);tt.current=V,(0,U.useEffect)(()=>{Oe!==0&&Ze(new Set(tt.current.map(e=>e.entry.fullPath)))},[Oe]),(0,U.useEffect)(()=>{Ce!==0&&Ze(new Set(tt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ce]);let zt=Math.max(40,a.iconSize+20),Bt=(Te!==void 0||Ee!==void 0)&&!wt?Math.max(V.length,e?.total??0):V.length,Vt=Math.min(Math.max(0,Math.floor(Re.top/zt)-4),Bt),Ht=Math.min(Bt,Vt+Math.ceil(Re.height/zt)+10),Ut=Math.min(Ht,V.length),Wt=(0,U.useMemo)(()=>V.slice(Math.min(Vt,V.length),Ut),[V,Vt,Ut]),Gt=Math.max(0,Ht-Math.max(Vt,V.length));(0,U.useEffect)(()=>{V.length===0||Bt<=V.length||(Vt>=V.length?Ee?Ee():Te?.():Ht>=V.length&&Te?.())},[Te,Ee,V.length,Bt,Vt,Ht]),(0,U.useEffect)(()=>{let e=Pe.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,ze({top:0,height:e.clientHeight});let t=()=>ze(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,U.useEffect)(()=>{ze(e=>({...e,top:0})),Pe.current&&(Pe.current.scrollTop=0)},[e?.path]),(0,U.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===i.currentPath),t=Pe.current;if(e<0||!t)return;let n=e*zt;(n<t.scrollTop||n+zt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ae.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,V,zt]);let[Kt,qt]=(0,U.useState)({section:0,line:0}),[Jt,Yt]=(0,U.useState)({columns:0,header:44,gap:10,margin:22}),Xt=(0,U.useRef)(null),Zt=a.mode===`grid`,Qt=(0,U.useMemo)(()=>{if(!Zt)return[];if(!fe)return dc(V,uc);let e=[];for(let t of V){let n=fe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[V,Zt,fe]);(0,U.useLayoutEffect)(()=>{let e=We.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Jt.margin;Yt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,$t]=(0,U.useState)(0);(0,U.useEffect)(()=>{let e=We.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>$t(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let en=(0,U.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,Jt.columns),{header:n,gap:r,margin:i}=Jt,o=0;return{items:Qt.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===Qt.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Qt,Jt,a.gridSize]),tn=(0,U.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=en;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Kt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Kt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[en,Kt]),nn=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{let e=We.current,t=Xt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=wc(en,Math.max(0,r-e.clientHeight/2));qt(e=>e.section===i.section&&e.line===i.line?e:i)},[en.columns,en.tile,en.header,en.gap,en.margin]),(0,U.useLayoutEffect)(()=>{let e=nn.current,t=We.current,n=Xt.current;if(nn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Kt]);let rn=(0,U.useRef)(0),an=(0,U.useCallback)(e=>{rn.current===0&&(rn.current=requestAnimationFrame(()=>{rn.current=0;let t=Xt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=tn;if(r<a-2||r+i*1.5>a+o){let e=wc(en,Math.max(0,r-i));qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Te?.()}))},[en,tn,Te]);(0,U.useEffect)(()=>()=>{Ie.current!==0&&cancelAnimationFrame(Ie.current),rn.current!==0&&cancelAnimationFrame(rn.current)},[]);let on=(0,U.useCallback)(e=>{for(let t=0;t<en.items.length;t++){let r=en.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/en.columns),a=en.items[t].start+(i>0?en.header+i*(en.tile+en.gap):0);return nn.current={top:a},qt({section:t,line:i}),!0}return!1},[en]);(0,U.useEffect)(()=>{let e=Me.current;if(!e||e.length===0)return;let t=e.filter(e=>V.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;Me.current=null;let r=t[0],i=V.findIndex(e=>n(e.entry.fullPath,r));Ze(new Set(t)),Ve.current=r,a.mode===`list`&&Pe.current&&i>=0?Pe.current.scrollTop=Math.max(0,i*zt-Pe.current.clientHeight/2):on(r)},[V,zt,a.mode,on]),(0,U.useEffect)(()=>{nn.current=null,qt({section:0,line:0}),We.current&&(We.current.scrollTop=0)},[e?.path]),(0,U.useEffect)(()=>{Kt.section<Qt.length||(nn.current=null,qt({section:0,line:0}),We.current&&(We.current.scrollTop=0))},[Qt.length,Kt.section]),(0,U.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&on(i.currentPath)},[i.currentPath,on,a.mode]);let sn=(0,U.useMemo)(()=>o?V.filter(e=>!e.entry.isDirectory&&Ur(e.entry.name)):[],[V,o]),cn=sn.length,ln=(0,U.useMemo)(()=>sn.slice(0,Gs),[sn]),un=(0,U.useMemo)(()=>o?dc(ln,lc):[],[ln,o]),dn=(0,U.useMemo)(()=>un.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[un]),fn=dn.filter(e=>R.has(e)).length,pn=dn.length>0&&fn===dn.length,mn=fn>0&&!pn,hn=(0,U.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),gn=(0,U.useMemo)(()=>Zt?Qt.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):hn,[hn,Zt,Qt]),_n=V.length>0&&R.size>=V.length,vn=R.size>0&&!_n,yn=()=>{I||(_n?En():Ze(new Set(hn)))},bn=(0,U.useCallback)((e,t)=>{I||e.length===0||(Ze(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ve.current=e[0]??null))},[I]),xn=e?.path??``,Sn=(0,U.useCallback)((e,t)=>{if(I){Ve.current=t,Ze(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ze(r=>{if(e.shiftKey&&Ve.current!==null){let e=hn.indexOf(Ve.current),i=hn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(hn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ve.current=t,e}return Ve.current=t,new Set([t])})},[hn,I]),Cn=(0,U.useCallback)((e,t)=>{Ue.current=!1,Sn(e,t)},[Sn]),wn=(0,U.useCallback)((e,t)=>{Ue.current=!0,Sn(e,t)},[Sn]),Tn=(0,U.useCallback)(e=>{I?(Ve.current=e,Ze(new Set([e]))):(Ve.current=e,Ze(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),En=(0,U.useCallback)(()=>{Ve.current=null,Ue.current=!1,Ze(new Set)},[]);(0,U.useEffect)(()=>{if(Se===0||!xe||pt.current===Se||!e?.entries.some(e=>e.fullPath===xe))return;pt.current=Se,Ve.current=xe,Ze(new Set([xe])),dt({path:xe,value:v(xe)});let t=V.findIndex(e=>e.entry.fullPath===xe),n=Pe.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*zt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(xe)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,e,xe,Se,zt,V,a.mode]),(0,U.useEffect)(()=>{if(!lt)return;let e=V.findIndex(e=>e.entry.fullPath===lt.path),t=Pe.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*zt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(lt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,lt,zt,V,a.mode]);let Dn=(0,U.useCallback)(()=>rt(null),[]),On=(0,U.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,Pr(t)):p?.(e.fullPath,Pr(t))},[f,p]),kn=(0,U.useCallback)((e,t,n)=>{Je({entry:e,x:t,y:n})},[]),An=(0,U.useRef)(null),jn=(0,U.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;$o(e,R.has(n)?[...R]:[n])},[R]),Mn=(0,U.useCallback)(e=>{if(!Jo(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);An.current=t?.dataset.directory===`true`?t.dataset.path??xn:xn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[xn]),Nn=(0,U.useCallback)(e=>{if(F)return;let{paths:t,move:n}=Yo(e),r=An.current??xn;An.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[xn,O,F]),Pn=(0,U.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||!t&&!he)return;let n=et.current;t&&!n.has(t)&&Ze(new Set([t])),t&&(Ve.current=t);let r=t?n.has(t)?[...n]:[t]:[];rt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Yn().then(vt,()=>vt(!1))},[he,xn]),Fn=(0,U.useCallback)(()=>w?.(),[w]),In=(e,t)=>{Ve.current=e,Ze(new Set([e])),t&&dt({path:e,value:v(e)}),Fn()},W=at&&(0,Q.jsx)(Mi,{initialDirectory:xn,initialName:at.name,onCancel:()=>ot(null),onCompress:async e=>{let t=await xr(at.paths,e);return!t.ok||!t.path?(je(t.error??L(`could_not_create_the_archive`)),!1):(In(t.path,!1),!0)}}),G=async(e,t=!1)=>{let n=e,r=t;if(e.some(As)){let t=[];for(let n of e)if(!As(n))t.push(n);else{if(tt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){je(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Ps(n))}catch(e){je(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Jn(n,r)&&(vt(!0),E?.())},Ln=async e=>{if(!e)return;let t=await tr(e);t.cancelled||(t.ok?(Me.current=t.created,Fn(),N?.()):je(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},Rn=async(e,t=!1)=>{if(!xn)return;let n=e===null?await ir(xn,t):await cr(xn,e);!n.ok||n.path===null?je(n.error??L(`could_not_create_the_item`)):(Ve.current=n.path,Ze(new Set([n.path])),dt({path:n.path,value:v(n.path)}),Fn())},zn=e=>{Ze(new Set([e.fullPath])),Ve.current=e.fullPath,dt({path:e.fullPath,value:e.name})},Bn=(0,U.useCallback)(e=>dt(t=>t&&{...t,value:e}),[]),K=(0,U.useCallback)(()=>dt(null),[]),Vn=(0,U.useCallback)(async()=>{let e=ft.current;if(dt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=tt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await rr(e.path,t);r.ok?(En(),r.path&&ee?.(e.path,r.path),Fn(),window.setTimeout(()=>Fn(),250)):je(r.error??L(`could_not_rename_the_entry`))},[En,ee,Fn,L]),Hn=async(e,t=!1)=>{if((t||oe)&&!await Un(e,t))return;let n=t,r=await nr(e,n);if(!r.ok&&r.needsPermanent){if(!await Un(e,!0))return;n=!0,r=await nr(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await Wn(e,n,r.running??[],!1))return;r=await nr(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await Wn(e,n,r.running??[],!0);else if(r.ok)En(),Fn();else{if(r.cancelled)return;je(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Un=(0,U.useCallback)((e,t)=>new Promise(n=>ct({paths:e,permanent:t,resolve:n})),[]),Wn=(0,U.useCallback)((e,t,n,r)=>new Promise(i=>ct({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Gn=(0,U.useCallback)(e=>{ct(t=>(t?.resolve(e),null))},[]),Kn=(0,U.useCallback)(()=>Ue.current&&Ke.current!==null,[]),qn=(0,U.useCallback)(()=>Kn()?dn:gn,[Kn,dn,gn]),Xn=(0,U.useCallback)(e=>{let t=Kn(),n=t?Ke.current:a.mode===`grid`?We.current:Pe.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=qn();if(r.length===0)return;let i=Ve.current&&r.includes(Ve.current)?Ve.current:R.size===1?[...R][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:rc(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ze(new Set([u])),Ve.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[qn,R,Kn,a.mode]);(0,U.useEffect)(()=>{if(!S||nt)return;let e=e=>{if(zr(e.target))return;B.current?.();let t=Fr(e),n=[...R],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Xn(t.slice(5));else if(t===`home`||t===`end`){let n=qn();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ze(new Set([r])),Ve.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else X(x,`copy`,t)&&i(()=>{n.length>0&&G(n)}),X(x,`duplicate`,t)&&i(()=>{n.length!==0&&xn&&Zn(n,xn,!1).then(e=>{e.ok&&(e.created.length>0&&Ze(new Set(e.created)),Fn())})}),X(x,`cut`,t)&&i(()=>{n.length>0&&G(n,!0)}),X(x,`paste`,t)&&i(()=>void Ln(xn)),X(x,`delete`,t)&&i(()=>{n.length>0&&Hn(n)}),X(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Hn(n,!0)}),X(x,`selectAll`,t)&&i(()=>{let e=He.current&&o&&ln.length>0?ln.map(e=>e.entry.fullPath):hn;Ze(new Set(e)),De?.(),Ve.current=e[0]??null}),X(x,`invertSelection`,t)&&i(()=>{Ze(new Set(hn.filter(e=>!R.has(e)))),Ve.current=hn[0]??null}),X(x,`rename`,t)&&r&&i(()=>void zn(r)),X(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),X(x,`newFolder`,t)&&i(()=>void Rn(null)),X(x,`terminal`,t)&&i(()=>void pr(xn)),X(x,`properties`,t)&&i(()=>void lr(n.length>0?n:xn?[xn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[hn,G,Rn,xn,S,nt,f,p,qn,Ln,Hn,zn,V,R,x,Xn]);let Qn=st?.running?(0,Q.jsx)(Gi,{confirmLabel:st.permanent?L(`delete`):L(`move`),message:st.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Ec(st.programs),target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}):L(`programs_are_using_target_continue`,{programs:Ec(st.programs),target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}),onCancel:()=>Gn(!1),onConfirm:st.blocked?void 0:()=>Gn(!0),programs:st.programs??[]}):st?(0,Q.jsx)(Ge,{confirmLabel:st.permanent?L(`delete`):L(`move`),danger:st.permanent,message:st.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:st.paths.length===1?L(`this_item`):L(`count_items`,{count:st.paths.length})}),onCancel:()=>Gn(!1),onConfirm:()=>Gn(!0),open:!0,title:st.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,q=(0,U.useMemo)(()=>{if(!e||R.size===0)return null;let t=hn.find(e=>R.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[hn,e,V,R]),$n=(0,U.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),er=(0,U.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:L(`type`),value:ei(q.name,q.isDirectory,q.linkTarget,L)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...q.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:q.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:q.fullPath},{label:L(`size`),value:q.isDirectory?t===void 0?`—`:h(t):h(q.size)},...q.isDirectory?[{label:L(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:L(`modified`),value:d(q.modified),time:q.modified},{label:L(`created`),value:d(q.created),time:q.created},{label:L(`link_status`),value:q.linkTarget==null?q.linkCount>1?L(`hard_link`):`—`:q.linkValid?`ok`:L(`broken`)},...q.linkTarget?[{label:L(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:L(`links`),value:String(q.linkCount)}]:[],{label:L(`attributes`),value:[q.isHidden?L(`hidden`):``,q.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,q,L]),ar=nt?.paths.length===1?nt.paths[0]:null,or=ar?V.find(e=>e.entry.fullPath===ar)?.entry:void 0,sr=or?{path:or.fullPath,isDirectory:or.isDirectory}:null,ur=er??$n,dr=(0,U.useRef)(de);dr.current=de,(0,U.useEffect)(()=>{dr.current?.(ur)},[de,ur]);let fr=ue&&ur&&(0,Q.jsx)(pa,{info:ur,onWidth:gt,selectionNote:R.size>1?b(L,R.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:le,width:mt});return r&&!e?(0,Q.jsx)(Bl,{children:(0,Q.jsx)(Hl,{children:r})}):!e&&!t?(0,Q.jsx)(Bl,{children:(0,Q.jsx)(Vl,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,Q.jsxs)(Kc,{onPointerDown:P,children:[(0,Q.jsxs)(qc,{children:[(0,Q.jsxs)(tl,{ref:We,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||En()},onContextMenu:e=>Pn(e),onDragOver:Mn,onDragStart:jn,onDrop:Nn,onScroll:e=>{let t=e.currentTarget;pe?.(t),an(t)},children:[_&&V.length>0&&(0,Q.jsxs)(Uc,{children:[(0,Q.jsx)(Vc,{$checked:!I&&_n,$partial:!I&&vn,"aria-label":L(_n?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),yn()},title:L(_n?`select_none`:`select_all`),type:`button`,children:_n?(0,Q.jsx)(H,{size:10}):vn?(0,Q.jsx)(Hc,{}):null}),(0,Q.jsx)(`span`,{children:L(_n?`select_none`:`select_all`)})]}),t&&!e?(0,Q.jsx)(sl,{$size:a.gridSize,children:(0,Q.jsx)(jc,{size:a.gridSize})}):(0,Q.jsxs)(`div`,{ref:Xt,children:[(0,Q.jsx)(nl,{"aria-hidden":`true`,style:{height:tn.top}}),(0,Q.jsx)(Nc,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:tn.parts,gridSize:a.gridSize,innerRef:Ae,onContextMenu:Pn,onOpen:f,onOpenFile:p,onRenameCancel:K,onRenameChange:Bn,onRenameCommit:Vn,onSelect:Cn,onToggle:Tn,onTogglePaths:I?void 0:bn,openOnSingleClick:y,renaming:lt,searching:wt,selected:R,showCheckboxes:_,showTarget:Et}),(0,Q.jsx)(nl,{"aria-hidden":`true`,style:{height:Math.max(0,tn.total-tn.top-tn.height)}})]}),!t&&e&&V.length===0&&(0,Q.jsx)(zl,{children:(0,Q.jsx)(Vl,{children:r??(wt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),me]}),nt&&(0,Q.jsx)(hi,{canPaste:_t,directory:xn,platform:k,allowCompression:!0,menu:nt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:In,gitEntries:e?.git?.entries,onGitChanged:Fn,onClose:Dn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:G,onCreateFile:e=>void Rn(e),onCreateFolder:e=>void Rn(null,e),onDelete:Hn,onOpen:f,onOpenFile:p,onPaste:Ln,onRefresh:Fn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&zn(t)},shortcuts:x,target:sr}),W,Qn]}),fr]}):(0,Q.jsxs)(Kc,{onPointerDown:P,children:[(0,Q.jsxs)(qc,{children:[(0,Q.jsxs)(Jc,{onScroll:e=>{Pe.current&&Pe.current.scrollLeft!==e.currentTarget.scrollLeft&&(Pe.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ne,style:{gridTemplateColumns:Ot},children:[(0,Q.jsxs)(Rc,{ref:At,children:[_&&(0,Q.jsx)(Vc,{$checked:!I&&_n,$partial:!I&&vn,"aria-label":L(_n?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),yn()},title:L(_n?`select_none`:`select_all`),type:`button`,children:_n?(0,Q.jsx)(H,{size:10}):vn?(0,Q.jsx)(Hc,{}):null}),(0,Q.jsxs)(Yc,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),nc(a,`name`)]}),(0,Q.jsx)(Bc,{"aria-label":L(`resize_column`),onDoubleClick:()=>Tt[0]&&Pt(Tt[0].id),onPointerDown:Mt,role:`separator`})]}),Tt.map((e,t)=>(0,Q.jsxs)(zc,{children:[(0,Q.jsxs)(Yc,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),nc(a,e.id)]}),t<Tt.length-1&&(0,Q.jsx)(Bc,{"aria-label":L(`resize_column`),onDoubleClick:()=>Pt(e.id),onPointerDown:e=>Nt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(Xc,{onClick:e=>{e.target===e.currentTarget&&En()},onContextMenu:e=>Pn(e),onDragOver:Mn,onDragStart:jn,onDrop:Nn,onScroll:e=>{let t=e.currentTarget;Ne.current&&Ne.current.scrollLeft!==t.scrollLeft&&(Ne.current.scrollLeft=t.scrollLeft),Le.current=t,Ie.current===0&&(Ie.current=requestAnimationFrame(()=>{Ie.current=0;let e=Le.current;e&&ze(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Pe,children:[t&&!e?(0,Q.jsx)(kc,{template:Ot,columns:Tt.length}):(0,Q.jsxs)(Q.Fragment,{children:[Vt>0&&(0,Q.jsx)(`div`,{style:{height:Vt*zt}}),Wt.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(Fc,{current:wt&&n===i.currentPath,dim:wt&&t.ranges===null,height:zt,iconSize:a.iconSize,innerRef:Ae,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Pn,onOpen:On,onRenameCancel:K,onRenameChange:Bn,onRenameCommit:Vn,onSelect:Cn,onTagEdit:kn,onToggle:Tn,openOnSingleClick:y,renaming:lt?.path===n?{value:lt.value}:null,row:t,selected:R.has(n),showCheckboxes:_,showTarget:Et,template:Ot,visible:Tt},n)}),Gt>0&&Array.from({length:Gt},(e,t)=>(0,Q.jsx)(Ac,{height:zt},`pending-${t}`)),Ht<Bt&&(0,Q.jsx)(`div`,{style:{height:(Bt-Ht)*zt}})]}),!t&&e&&V.length===0&&(0,Q.jsx)(Bl,{children:(0,Q.jsx)(Vl,{children:r??(wt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&sn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Zc,{onDoubleClick:Ct,onPointerDown:bt,onPointerMove:xt,onPointerUp:St,title:L(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Qc,{onPointerEnter:()=>{He.current=!0},onPointerLeave:()=>{He.current=!1},style:{height:Ye},children:[(0,Q.jsxs)($c,{children:[_&&!I&&dn.length>0&&(0,Q.jsx)(Vc,{$checked:pn,$partial:mn,"aria-label":L(pn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),bn(dn,!pn)},title:L(pn?`select_none`:`select_all`),type:`button`,children:pn?(0,Q.jsx)(H,{size:10}):mn?(0,Q.jsx)(Hc,{}):null}),L(`preview`),(0,Q.jsx)(el,{children:cn>Gs?`${ln.length} / ${cn}`:cn})]}),(0,Q.jsx)(tl,{ref:Ke,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||En()},onContextMenu:e=>Pn(e),children:(0,Q.jsx)(Nc,{counts:e?.counts,currentPath:wt?i.currentPath:null,groups:un,gridSize:a.gridSize,onContextMenu:Pn,onOpen:f,onOpenFile:p,onSelect:wn,onToggle:Tn,onTogglePaths:I?void 0:bn,openOnSingleClick:y,searching:wt,selected:R,showCheckboxes:_,showTarget:Et})})]})]}),qe&&e&&(0,Q.jsx)(Fo,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(qe.entry.name,e,t),onClose:()=>Je(null),tags:e.tags[qe.entry.name]??[],x:qe.x,y:qe.y}),nt&&(0,Q.jsx)(hi,{canPaste:_t,directory:xn,platform:k,allowCompression:!0,menu:nt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:j,favoritePaths:ne,onExtractArchive:re,onOpenAsArchive:M,onAddToStartMenu:ie,onArchiveCreated:In,gitEntries:e?.git?.entries,onGitChanged:Fn,onClose:Dn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:G,onCreateFile:e=>void Rn(e),onCreateFolder:e=>void Rn(null,e),onDelete:Hn,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:Ln,onRefresh:Fn,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&zn(t)},shortcuts:x,target:sr}),W,Qn]}),fr]})}function nc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function rc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ic=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ac(e,t,n,r){switch(t.sort){case`type`:return ei(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function oc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=ac(r.entry,e,t,n),o=ac(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ic.compare(String(a),String(o));return e.sortDescending?-s:s}}function sc(e,t,n,r){let i=new Map(e.map(e=>[e,ac(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ic.compare(String(r),String(a));return t.sortDescending?-o:o})}function cc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var lc=Br.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Hr(t.entry.name)===e})),uc=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...lc.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function dc(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function fc(e){return Math.max(24,Math.min(e-56,160))}function pc(e,t,n,r,i){switch(e){case`type`:return ei(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Dc(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function mc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function hc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(mc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function gc(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function _c(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function vc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(mc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${_c(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${_c(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function yc(e,t){return`${e(`git_changes_inside`)}\n${vc(e,t)}`}function bc({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(Rl,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var xc=new WeakMap,Sc=new Map;function Cc(e){let t=Sc.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=xc.get(n.target);xc.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Sc.set(e,t)),t}function wc(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Tc(e,t,n){let r=Cc(n);return xc.set(e,t),r.observe(e),()=>{xc.delete(e),r.unobserve(e)}}function Ec(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Dc(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function Oc({entry:e,size:t=18}){let n=T(),r=(0,U.useRef)(null),[i,a]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Tc(e,()=>a(!0),`250px`)}},[i]);let o=P(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=ue(s);return(0,Q.jsxs)(Ic,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:e.iconSource.slice(5),size:t}):c?(0,Q.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,Q.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,Q.jsx)(Ct,{size:t}):(0,Q.jsx)(Qr,{name:Zr(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(Lc,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(un,{size:Math.max(8,Math.round(t*.52))})})]})}function kc({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(cl,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(fl,{children:[(0,Q.jsx)(ul,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(ul,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(ul,{style:{width:t%2==0?44:92}},t))]},r))})}function Ac({height:e}){return(0,Q.jsxs)(ll,{style:{height:e},children:[(0,Q.jsx)(ul,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(ul,{style:{width:`34%`}})]})}function jc({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(Ml,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(Nl,{children:(0,Q.jsx)(ul,{style:{height:e,width:e}})}),(0,Q.jsx)(Fl,{children:(0,Q.jsx)(ul,{style:{height:9,width:`${t}%`}})})]},n))})}var Mc=(0,U.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=T(),x=Z(),S=!e.entry.isDirectory&&Ur(e.entry.name),C=(0,U.useRef)(null),[w,ee]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Tc(e,()=>ee(!0),`400px`)}},[S,w]);let E=oe(S&&w?e.entry.fullPath:null,192,e.entry.modified),[D,O]=(0,U.useState)(!1),te=S&&E!==null&&!D,k=e.entry.fullPath,A=t=>{e.entry.isDirectory?v(k,Pr(t)):y?.(k,Pr(t))};return(0,Q.jsxs)(Ml,{$current:t,$dim:n,$image:te,$selected:s,onClick:e=>{m(e,k),l&&A(e)},onContextMenu:e=>_(e,k),onDoubleClick:e=>{l||A(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!u,children:[c&&(0,Q.jsx)(Gc,{$checked:s,onClick:e=>{e.stopPropagation(),g(k)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,Q.jsx)(H,{size:10})}),(0,Q.jsxs)(Nl,{children:[te?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:E}):(0,Q.jsx)(Pl,{children:e.place&&x.useIcons?(0,Q.jsx)(Ga,{place:e.place,size:r}):(0,Q.jsx)(Oc,{entry:e.entry,size:r})}),e.git&&(0,Q.jsx)(bl,{code:e.git,mark:!0,title:e.entry.isDirectory?yc(b,e.git):vc(b,e.git)}),e.repository&&(0,Q.jsx)(gl,{title:b(`git_repository`),children:(0,Q.jsx)(yt,{size:9})})]}),(0,Q.jsxs)(Fl,{children:[u?(0,Q.jsx)(Pc,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,Q.jsx)(Il,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(bc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(ml,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(un,{size:9}),b(`encrypted`)]}),e.cut&&(0,Q.jsxs)(wl,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(zt,{size:9}),b(`cut`)]}),(0,Q.jsx)(Ll,{children:e.entry.isDirectory?i===void 0?ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ei(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,Q.jsxs)(El,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(vt,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Nc({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=T();return(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,Q.jsxs)(rl,{children:[e.headerShown!==!1&&(0,Q.jsxs)(il,{children:[c&&p&&!ee&&x.length>0&&(0,Q.jsx)(Vc,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,Q.jsx)(H,{size:10}):w?(0,Q.jsx)(Hc,{}):null}),b(e.label),(0,Q.jsx)(al,{children:e.total??e.rows.length}),(0,Q.jsx)(ol,{})]}),(0,Q.jsx)(sl,{$size:t,children:e.rows.map(e=>(0,Q.jsx)(Mc,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:fc(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Pc({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(Tl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Fc=(0,U.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=T(),ee=Z(),E=e.entry.fullPath;return(0,Q.jsxs)(dl,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,Q.jsxs)(fl,{children:[i&&(0,Q.jsx)(Wc,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,Q.jsx)(H,{size:10})}),e.place&&ee.useIcons?(0,Q.jsx)(Ic,{children:(0,Q.jsx)(Ga,{place:e.place,size:s})}):(0,Q.jsx)(Oc,{entry:e.entry,size:s}),h?(0,Q.jsx)(Pc,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,Q.jsx)(pl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(bc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(ml,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(un,{size:9}),w(`encrypted`)]}),e.git&&(0,Q.jsx)(bl,{code:e.git,title:e.entry.isDirectory?yc(w,e.git):vc(w,e.git)}),e.repository&&(0,Q.jsxs)(hl,{title:w(`git_repository`),children:[(0,Q.jsx)(yt,{size:9}),w(`git`)]}),e.cut&&(0,Q.jsxs)(wl,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(zt,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,Q.jsxs)(El,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(vt,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,Q.jsx)(Dl,{children:t.id===`tags`?(0,Q.jsx)(Ol,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,Q.jsx)(kl,{$color:t,$ink:Po(t),children:e},e)}):(0,Q.jsx)(Al,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(jl,{children:w(`broken`)}):t.id===`modified`?(0,Q.jsx)(ct,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)(ct,{value:e.entry.created}):pc(t.id,e.entry,d,f,w)},t.id))]})}),Ic=A.span`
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
`,Lc=A.span`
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
`,Rc=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,zc=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Bc=A.span`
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
`,Vc=A.button`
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
`,Hc=A.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Uc=A.div`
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
`,Wc=A.button`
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
`,Gc=A(Wc)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Kc=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,qc=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Jc=A.div`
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
`,Yc=A.button`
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
`,Xc=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Zc=A.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,Qc=A.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,$c=A.div`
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
`,el=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,tl=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,nl=A.div`
    flex: none;
`,rl=A.section`
    & + & {
        margin-top: 22px;
    }
`,il=A.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,al=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,ol=A.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,sl=A.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,cl=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,ll=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,ul=A.span`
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
`,dl=A.div`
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
`,fl=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,pl=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,ml=A.span`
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
`,hl=A.span`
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
`,gl=A.span`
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
`;function _l(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function vl(e){return`color-mix(in srgb, ${_l(e)} 62%, var(--text-primary))`}function yl(e,t){return`color-mix(in srgb, ${_l(e)} ${t}%, transparent)`}function bl({code:e,title:t,mark:n=!1}){let r=n?Cl:Sl;return(0,Q.jsx)(xl,{$mark:n,title:t,children:hc(e).map(t=>(0,Q.jsx)(r,{$tone:gc(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var xl=A.span`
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
`,Sl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>yl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>yl(e,12)};
    color: ${({$tone:e})=>vl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Cl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>yl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>yl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>vl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,wl=A.span`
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
`,Tl=A.input`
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
`,El=A.span`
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
`,Dl=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ol=A.button`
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
`,kl=A.span`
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
`,Al=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,jl=A.span`
    color: #fca5a5;
`,Ml=A.div`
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
`,Nl=A.div`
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
`,Pl=A.span`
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
`,Fl=A.div`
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
`,Il=A.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ll=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Rl=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,zl=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Bl=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Vl=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Hl=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Ul=50,Wl=160;function Gl({git:e}){let t=T(),n=(0,U.useRef)(null),r=(0,U.useRef)(null),i=(0,U.useRef)(0),a=(0,U.useRef)(!1),[o,s]=(0,U.useState)(!1),[c,l]=(0,U.useState)(null),[u,d]=(0,U.useState)([]),[f,p]=(0,U.useState)(!1),[m,h]=(0,U.useState)(!1),[g,_]=(0,U.useState)(null),v=Kl(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,U.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await ai(e,n,Ul);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,U.useCallback)(()=>s(!1),[]),w=(0,U.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,U.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,U.useEffect)(()=>{s(!1)},[e.root]),(0,U.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)($l,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(yt,{size:11}),(0,Q.jsx)(eu,{children:y}),v===`synced`&&(0,Q.jsx)(nu,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(H,{size:9})}),v===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(nu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(nu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Q.jsx)(tu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(ru,{children:e.changed})]}),o&&c&&(0,vi.createPortal)((0,Q.jsxs)(iu,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(au,{children:[(0,Q.jsxs)(ou,{children:[(0,Q.jsx)(yt,{size:12}),t(`git`)]}),(0,Q.jsx)(su,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),(0,Q.jsx)(cu,{title:e.root,children:e.root}),(0,Q.jsxs)(lu,{children:[(0,Q.jsxs)(uu,{title:y,children:[(0,Q.jsx)(yt,{size:10}),y]}),e.upstream&&(0,Q.jsxs)(du,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(fu,{$state:v,children:[v===`synced`&&(0,Q.jsx)(H,{size:9}),ee]})]}),e.changed>0&&(0,Q.jsxs)(pu,{children:[(0,Q.jsx)(mu,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(hu,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(gu,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(_u,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Wl&&w()},ref:r,children:[u.length===0&&!g&&(0,Q.jsx)(Du,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(Jl,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(Au,{children:t(`git_loading_commits`)}),g&&(0,Q.jsxs)(Ou,{children:[(0,Q.jsx)(`span`,{children:g}),(0,Q.jsx)(ku,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Kl(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ql(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Jl({commit:e}){let t=ql(e),n=t.slice(0,2);return(0,Q.jsxs)(vu,{children:[(0,Q.jsxs)(yu,{children:[(0,Q.jsx)(bu,{title:e.hash,children:e.short}),(0,Q.jsx)(xu,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Su,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(Cu,{children:`·`}),(0,Q.jsx)(ct,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(wu,{children:[n.map(e=>(0,Q.jsx)(Tu,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(Eu,{children:[`+`,t.length-n.length]})]})]})]})}function Yl(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Xl(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Zl=`#58c982`,Ql=`#e7b341`,$l=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Xl(Zl,50):Xl(Ql,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Xl(Zl,10):Xl(Ql,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Yl(e===`synced`?Zl:Ql)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Xl(Zl,70):Xl(Ql,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,eu=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tu=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Yl(Ql)};
`,nu=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Yl(e===`synced`?Zl:Ql)};
`,ru=A.span`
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
`,iu=A.div`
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
    ${Xe}
`,au=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ou=A.span`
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
`,su=A.button`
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
`,cu=A.div`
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
`,lu=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,uu=A.span`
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
`,du=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fu=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Xl(Zl,50):Xl(Ql,55)};
    background: ${({$state:e})=>e===`synced`?Xl(Zl,10):Xl(Ql,12)};
    color: ${({$state:e})=>Yl(e===`synced`?Zl:Ql)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,pu=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,mu=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,hu=A.div`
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
`,gu=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,_u=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,vu=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,yu=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,bu=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,xu=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Su=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Cu=A.span`
    opacity: 0.6;
`,wu=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Tu=A.span`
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
`,Eu=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Du=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Ou=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,ku=A.button`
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
`,Au=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,ju=1500,Mu=20;function Nu(){let e=T(),t=(0,U.useRef)(null),[n,r]=(0,U.useState)(null),[i,a]=(0,U.useState)(!1),[o,s]=(0,U.useState)(null);(0,U.useEffect)(()=>{let e=!0,t=()=>Oe().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,ju);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,U.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,U.useCallback)(()=>a(!1),[]);return(0,U.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Pu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(Jt,{size:11}),(0,Q.jsx)(Fu,{children:u>9?`9+`:u})]}),i&&o&&(0,vi.createPortal)((0,Q.jsxs)(Iu,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Lu,{children:[(0,Q.jsxs)(Ru,{children:[(0,Q.jsx)(Jt,{size:12}),e(`background_tasks`)]}),(0,Q.jsx)(zu,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),(0,Q.jsxs)(Bu,{children:[c.length>0&&(0,Q.jsxs)(Vu,{children:[(0,Q.jsxs)(Hu,{children:[e(`index_tasks`),(0,Q.jsx)(Uu,{children:c.length})]}),c.slice(0,Mu).map(e=>(0,Q.jsx)(Wu,{title:e,children:e},e)),c.length>Mu&&(0,Q.jsxs)(Gu,{children:[`+`,c.length-Mu]})]}),l.length>0&&(0,Q.jsxs)(Vu,{children:[(0,Q.jsxs)(Hu,{children:[e(`encryption`),(0,Q.jsx)(Uu,{children:l.length})]}),l.slice(0,Mu).map(e=>(0,Q.jsx)(Wu,{title:e,children:e},e)),l.length>Mu&&(0,Q.jsxs)(Gu,{children:[`+`,l.length-Mu]})]})]})]}),document.body)]})}var Pu=A.button`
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
`,Fu=A.span`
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
`,Iu=A.div`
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
    ${Xe}
`,Lu=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,Ru=A.span`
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
`,zu=A.button`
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
`,Bu=A.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,Vu=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Hu=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Uu=A.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Wu=A.div`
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
`,Gu=A.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,Ku={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`},qu=`yafm://`,Ju={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`};function Yu(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Xu(e){return`${qu}${e===`home`?`overview`:e}`}function Zu(e){return Yu(e)?Ju[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Qu(e){let t=e.trim();if(t.length===0)return null;if(!Yu(t))return t;let n=Ju[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Xu(n):null}function $u({location:e,size:t=13}){switch(Zu(e)){case`home`:return(0,Q.jsx)(Mt,{size:t});case`settings`:return(0,Q.jsx)(_t,{size:t});case`recycle`:return(0,Q.jsx)(Tn,{size:t});case`gallery`:return(0,Q.jsx)(Ct,{size:t});default:return y(e)?(0,Q.jsx)(rn,{size:t}):(0,Q.jsx)(Ct,{size:t})}}function ed(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function td(){let e=T();return t=>{let n=Zu(t);return n?e(Ku[n]):ed(t)}}var nd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,rd=`/assets/bloom-BpfZWiaG.mp4`,id=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,ad=`/assets/drift-BRBSQL2_.mp4`,od=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,sd=`/assets/ember-CtSz0YxR.mp4`,cd=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],ld=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],ud=[{id:`builtin:video:drift`,name:`drift`,url:ad,poster:id},{id:`builtin:video:ember`,name:`ember`,url:sd,poster:od},{id:`builtin:video:bloom`,name:`bloom`,url:rd,poster:nd}],dd=ld.map(e=>({...e,variants:cd.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:_d(vd(e.id,t,!1)),lightUrl:_d(vd(e.id,t,!0))}))})),fd=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>cd.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:_d(yd(e.id,t,!1)),lightUrl:_d(yd(e.id,t,!0))}))),pd=new Map([...dd.flatMap(e=>e.variants),...fd].map(e=>[e.id,e])),md=new Map(ud.map(e=>[e.id,e]));function hd(e,t=`dark`){if(md.has(e))return md.get(e).url;let n=pd.get(e)??pd.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function gd(e){return md.has(e)}function _d(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function vd(e,t,n){return e===`dunes`?Td(t,n):e===`tide`?Ed(t,n):wd(t,n)}function yd(e,t,n){return e===`skyline`?xd(t,n):e===`orbit`?Sd(t,n):bd(t,n)}function bd({accent:e,secondary:t},n){let r=$(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=$(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=$(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=$(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=$(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function xd({accent:e,secondary:t},n){let r=$(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=$(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=$(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=$(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Sd({accent:e,secondary:t},n){let r=$(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=$(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=$(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    </svg>`}function Cd(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function $(e,t,n){let[r,i,a]=Cd(e),[o,s,c]=Cd(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function wd({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Td({accent:e,secondary:t},n){let r=$(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=$(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=$(e,t,.25),o=$(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=$(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=$(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}function Ed({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
</svg>`}var Dd=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Od(e){return Dd.test(e)}function kd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=be(i),o=n?.startsWith(`builtin:`)?hd(n,t):r??a,s=r===null?i===null?n!==null&&gd(n):Od(i):Od(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??at().backgroundBlur}px) saturate(${e?.backgroundSaturation??at().backgroundSaturation}%) brightness(${e?.backgroundBrightness??at().backgroundBrightness}%)`;return(0,Q.jsxs)(Ad,{"aria-hidden":!0,children:[s?(0,Q.jsx)(Md,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,Q.jsx)(jd,{src:o,style:{filter:l}}),(0,Q.jsx)(Nd,{})]})}var Ad=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,jd=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Md=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Nd=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Pd({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=T(),s=(0,U.useRef)(null),[c,l]=(0,U.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,U.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,vi.createPortal)((0,Q.jsx)(Rd,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(zd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Bd,{children:o(`protected_folder`)}),(0,Q.jsx)(Vd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(Hd,{children:t.map(e=>(0,Q.jsxs)(Ud,{children:[(0,Q.jsx)(Wd,{children:e.path}),(0,Q.jsx)(Gd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(Kd,{children:Fd(o,u,r??!1)}),(0,Q.jsx)(qd,{children:Id(o,u)}),(0,Q.jsx)(Jd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(Yd,{children:[(0,Q.jsx)(Xd,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(Zd,{disabled:c>0,onClick:a,type:`button`,children:c>0?Ld(o,u,c):Ld(o,u,0)})]})]})}),document.body)}function Fd(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Id(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Ld(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Rd=A.div`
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
`,zd=A.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Bd=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Vd=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Hd=A.div`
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
`,Ud=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Wd=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Gd=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Kd=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,qd=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Jd=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Yd=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Xd=A.button`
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
`,Zd=A.button`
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
`;function Qd(){let e=T(),[t,n]=(0,U.useState)(null),r=(0,U.useRef)(null),i=(0,U.useRef)(null);(0,U.useEffect)(()=>(Ue(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ue(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,U.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,vi.createPortal)((0,Q.jsx)($d,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(ef,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(tf,{children:e(`notice`)}),(0,Q.jsx)(nf,{children:t}),(0,Q.jsx)(rf,{children:(0,Q.jsx)(af,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var $d=A.div`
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
`,ef=A.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,tf=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,nf=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,rf=A.div`
    display: flex;
    justify-content: flex-end;
`,af=A.button`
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
`;function of({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=T(),a=(0,U.useRef)(null),o=(0,U.useRef)(null),[s,c]=(0,U.useState)(null);return(0,U.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,U.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,U.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,vi.createPortal)((0,Q.jsxs)(sf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Ba).map(n=>(0,Q.jsx)(cf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Ba[n](16)},n)),(0,Q.jsx)(cf,{onClick:async()=>{let e=await ri([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(sn,{size:13})}),r&&(0,Q.jsx)(cf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(wn,{size:12})})]}),document.body)]})}var sf=A.div`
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
`,cf=A.button`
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
`,lf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function uf({request:e}){let t=T(),n=(0,U.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,U.useState)(`general`),[s,c]=(0,U.useState)(e.items[0]),[l,u]=(0,U.useState)(s.name),[d,f]=(0,U.useState)(xf(s,`ReadOnly`)),[p,m]=(0,U.useState)(xf(s,`Hidden`)),[g,_]=(0,U.useState)(xf(s,`Archive`)),[y,b]=(0,U.useState)(s.unixModeValue??0),[x,S]=(0,U.useState)(!1),[C,w]=(0,U.useState)(null),[ee,E]=(0,U.useState)(null),[D,O]=(0,U.useState)(!1),te=(0,U.useRef)(!1),[k,A]=(0,U.useState)(null),[j,ne]=(0,U.useState)(0),[re,M]=(0,U.useState)(``),[ie,N]=(0,U.useState)([]),[ae,oe]=(0,U.useState)({}),[se,le]=(0,U.useState)(!1),[ue,de]=(0,U.useState)(!1),[P,fe]=(0,U.useState)(!1),pe=(0,U.useRef)(!1),me=r&&!s.error,he=r&&!s.directory&&!s.error,F=me&&l.trim()!==s.name,ge=me&&i&&(d!==xf(s,`ReadOnly`)||p!==xf(s,`Hidden`)||!s.directory&&g!==xf(s,`Archive`)),_e=me&&!i&&y!==(s.unixModeValue??0),ve=me&&!i&&(_e||se&&s.directory),ye=k!==null&&!gf(ie,k.tags),be=k!==null&&j!==k.rating,I=k!==null&&re!==(k.comment??``),xe=k!==null&&!_f(ae,k.colors),Se=ye||be||I||xe,Ce=F||ge||ve||Se,we=e=>{c(e),u(e.name),f(xf(e,`ReadOnly`)),m(xf(e,`Hidden`)),_(xf(e,`Archive`)),b(e.unixModeValue??0)},Te=async()=>{if(!Ce||x)return!0;S(!0),w(null);try{let e=s.path;if(F){let n=await rr(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ge||ve){let n=await Hn({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?se:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(Se){if(!await Wn({path:e,tags:ye?ie:void 0,rating:be?j:void 0,comment:I?re:void 0,colors:xe?ae:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...ie],rating:j,comment:re.length>0?re:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:ae[e.name]??e.color})),colors:{...ae}})}if(F&&!ge&&!_e){let t=await K(e);t&&we(t)}return!0}finally{S(!1)}},Ee=()=>zn(),De=async()=>{await Te()&&Ee()};(0,U.useEffect)(()=>{a===`hashes`&&!te.current&&he&&(te.current=!0,O(!0),Vn(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,he,s.path]),(0,U.useEffect)(()=>{a===`details`&&!pe.current&&r&&(pe.current=!0,Un(s.path).then(e=>{e&&(A(e),ne(e.rating),M(e.comment??``),N(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await K(s.path);e&&we(e)},L=async e=>{if(fe(!1),!me)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Ie(n,r,i)?(c(e=>({...e,iconSource:i})),ce()):w(t(`could_not_change_the_properties`))};return(0,U.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),zn()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,vi.createPortal)((0,Q.jsx)(Cf,{onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,Q.jsxs)(wf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(Tf,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Df,{disabled:!me,onClick:()=>fe(e=>!e),title:me?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(bf,{info:s})}),P&&(0,Q.jsx)(of,{allowDefault:!0,onClose:()=>fe(!1),onPick:e=>void L(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Q.jsxs)(Of,{children:[(0,Q.jsx)(Af,{"aria-label":t(`name`),disabled:!me,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:l}),(0,Q.jsx)(jf,{children:ei(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Df,{children:(0,Q.jsx)(Ct,{size:30})}),(0,Q.jsxs)(Of,{children:[(0,Q.jsx)(kf,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(jf,{children:t(`selection`)})]})]})}),(0,Q.jsx)(Mf,{}),r&&(0,Q.jsxs)(Nf,{role:`tablist`,children:[(0,Q.jsx)(Pf,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(Pf,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,Q.jsx)(Pf,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(Pf,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(Ff,{children:[r?s.error?(0,Q.jsx)(Op,{children:s.error}):a===`general`?(0,Q.jsx)(df,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:me,onRefresh:()=>void Oe(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,Q.jsx)(ff,{info:s,editable:me&&k!==null,allTags:k?.allTags??[],tags:ie,colors:ae,rating:j,comment:re,onTags:N,onColors:oe,onRating:ne,onComment:M}):a===`hashes`?(0,Q.jsx)(pf,{hashes:ee,hashing:D}):(0,Q.jsx)(mf,{info:s,mode:y,recursive:se,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,Q.jsx)(wp,{children:e.items.map(e=>(0,Q.jsxs)(Tp,{children:[(0,Q.jsx)(Ep,{title:e.path,children:e.name}),(0,Q.jsx)(Dp,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,Q.jsx)(Op,{children:C})]}),(0,Q.jsx)(Mf,{}),(0,Q.jsxs)(kp,{children:[i&&(0,Q.jsx)(jp,{onClick:()=>void ur(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Ap,{}),(0,Q.jsx)(Mp,{disabled:x,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Mp,{disabled:x,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Mp,{disabled:x||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function df({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=T(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,Q.jsxs)(Lf,{children:[(0,Q.jsxs)(Rf,{children:[(0,Q.jsx)(zf,{children:d(`general`)}),(0,Q.jsx)(Bf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,Q.jsx)(Vt,{size:12})})]}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(vf,{label:d(`type`),value:ei(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(vf,{label:d(`location`),value:f,wrap:!0}),(0,Q.jsx)(vf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(vf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(vf,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(vf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(vf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(vf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,Q.jsx)(vf,{label:d(`attributes`),value:(0,Q.jsxs)(pp,{children:[(0,Q.jsx)(yf,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,Q.jsx)(yf,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,Q.jsx)(yf,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,Q.jsx)(vf,{label:d(`attributes`),value:e.attributes.map(e=>Sf(d,e)).join(`, `)||`—`}),(0,Q.jsx)(vf,{label:d(`created`),value:(0,Q.jsx)(hf,{value:e.created})}),(0,Q.jsx)(vf,{label:d(`modified`),value:(0,Q.jsx)(hf,{value:e.modified})}),(0,Q.jsx)(vf,{label:d(`accessed`),value:(0,Q.jsx)(hf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(Hf,{children:[(0,Q.jsxs)(Uf,{children:[(0,Q.jsx)(`span`,{children:d(`free_space`)}),(0,Q.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,Q.jsx)(Wf,{children:(0,Q.jsx)(Gf,{$tone:t(m),$width:Math.round(m*100)})}),(0,Q.jsxs)(Kf,{children:[Math.round((1-m)*100),`%`]})]})]})}function ff({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=T(),[f,p]=(0,U.useState)(``),[m,h]=(0,U.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(Lf,{children:[(0,Q.jsx)(Rf,{children:(0,Q.jsx)(zf,{children:d(`details`)})}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(vf,{label:d(`type`),value:ei(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(vf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(vf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(vf,{label:d(`permissions`),value:(0,Q.jsx)(hp,{children:e.unixMode})})]}),(0,Q.jsxs)(qf,{children:[(0,Q.jsx)(Jf,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(Xf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(Zf,{children:[(0,Q.jsx)(po,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(Qf,{$color:n,$ink:Po(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(H,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(Yf,{children:[(0,Q.jsx)(po,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)($f,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(ep,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(sn,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(qf,{children:[(0,Q.jsx)(Jf,{children:d(`rating`)}),(0,Q.jsx)(tp,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(np,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(nn,{size:16})},e))})]}),(0,Q.jsxs)(qf,{children:[(0,Q.jsx)(Jf,{children:d(`comment`)}),(0,Q.jsx)(rp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function pf({hashes:e,hashing:t}){let n=T(),[r,i]=(0,U.useState)(``);if(t||!e)return(0,Q.jsxs)(gp,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Op,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(If,{children:a.map(e=>(0,Q.jsx)(vf,{label:e.name,value:(0,Q.jsxs)(_p,{children:[(0,Q.jsx)(vp,{children:e.value}),(0,Q.jsx)(yp,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(yn,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(bp,{children:[(0,Q.jsx)(xp,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(Sp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(Cp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function mf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=T(),c=(0,U.useMemo)(()=>lf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>lf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=lf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(Lf,{children:[(0,Q.jsx)(Rf,{children:(0,Q.jsx)(zf,{children:s(`permissions`)})}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(vf,{label:s(`permissions`),value:(0,Q.jsx)(hp,{children:c})}),e.owner&&(0,Q.jsx)(vf,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(vf,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(qf,{children:[(0,Q.jsx)(Jf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(ip,{children:[(0,Q.jsx)(ap,{children:s(e)}),(0,Q.jsx)(op,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(qf,{children:[(0,Q.jsxs)(sp,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(cp,{children:[(0,Q.jsx)(up,{}),(0,Q.jsx)(up,{children:s(`read`)}),(0,Q.jsx)(up,{children:s(`write`)}),(0,Q.jsx)(up,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(lp,{children:[(0,Q.jsx)(up,{children:s(e)}),lf.filter(t=>t.group===e).map(e=>(0,Q.jsx)(up,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(qf,{children:(0,Q.jsx)(yf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function hf({value:e}){let t=(0,U.useSyncExternalStore)(de,Te),n=d(e),r=o(e,t);return(0,Q.jsxs)(`span`,{children:[n,r!==n&&(0,Q.jsxs)(Vf,{children:[` · `,r]})]})}function gf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function _f(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function vf({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(dp,{children:e}),(0,Q.jsx)(fp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function yf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(mp,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function bf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=ue(n),i=P(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:t.slice(5),size:30}):r?(0,Q.jsx)(Ef,{alt:``,src:r}):i?(0,Q.jsx)(Ef,{alt:``,src:i}):e.directory?(0,Q.jsx)(Ct,{size:30}):(0,Q.jsx)(Zt,{size:30})}function xf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Sf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Cf=A.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${$e}
`,wf=A.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,Tf=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Ef=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Df=A.button`    display: grid;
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
`,Of=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,kf=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Af=A.input`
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
`,jf=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mf=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Nf=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Pf=A.button`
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
`,Ff=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,If=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Lf=A.div`
    display: flex;
    flex-direction: column;
`,Rf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,zf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Bf=A.button`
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
`,Vf=A.span`
    color: var(--text-muted);
`,Hf=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Uf=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Wf=A.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,Gf=A.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Kf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,qf=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Jf=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,Yf=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Xf=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Zf=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Qf=A.button`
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
`,$f=A.input`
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
`,ep=A.button`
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
`,tp=A.div`
    display: flex;
    gap: 2px;
`,np=A.button`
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
`,rp=A.textarea`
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
`,ip=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ap=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,op=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,sp=A.button`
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
`,cp=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,lp=A.div`
    display: contents;
`,up=A.div`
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
`,dp=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,fp=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,pp=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,mp=A.label`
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
`,hp=A.span`
    font-family: var(--font-mono);
`,gp=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,_p=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,vp=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,yp=A.button`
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
`,bp=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,xp=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Sp=A.input`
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
`,Cp=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,wp=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Tp=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Ep=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Op=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,kp=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Ap=A.div`
    flex: 1;
`,jp=A.button`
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
`,Mp=A.button`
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
`,Np=`yafm.conflicts.last`;function Pp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Fp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=T(),c=(r?Pp(Fe(Np)):null)??Pp(n),[l,u]=(0,U.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,U.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,U.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,vi.createPortal)((0,Q.jsx)(Lp,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Q.jsxs)(Rp,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(zp,{children:[(0,Q.jsx)(Bp,{children:a??s(`copy_conflicts`)}),(0,Q.jsx)(Vp,{children:o??(0,Q.jsxs)(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(qp,{children:[(0,Q.jsx)(Jp,{children:s(`apply_to_all`)}),(0,Q.jsx)(rm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(rm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,Q.jsx)(rm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,Q.jsx)(Hp,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(Up,{children:[(0,Q.jsxs)(Wp,{children:[(0,Q.jsxs)(Gp,{title:e.source,children:[(0,Q.jsx)(Ip,{directory:e.directory,path:e.source}),(0,Q.jsx)(Yp,{children:e.name})]}),(0,Q.jsx)(Kp,{children:`→`}),(0,Q.jsxs)(Gp,{title:e.destination,children:[(0,Q.jsx)(Ip,{directory:e.directory,path:e.destination}),(0,Q.jsx)(Yp,{children:e.name})]}),e.samePath?(0,Q.jsx)(Zp,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(Xp,{$older:!1,$newer:!1}):(0,Q.jsx)(Xp,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(Qp,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)($p,{children:s(`source`)}),(0,Q.jsx)($p,{children:s(`destination`)}),(0,Q.jsxs)(em,{children:[s(`modified`),n&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(tm,{$new:a,children:d(e.sourceModified)}),(0,Q.jsx)(tm,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,Q.jsxs)(em,{children:[s(`created`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(tm,{$new:o,children:d(e.sourceCreated)}),(0,Q.jsx)(tm,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(em,{children:s(`size`)}),(0,Q.jsx)(tm,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,Q.jsx)(tm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,Q.jsxs)(nm,{children:[(0,Q.jsx)(rm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(rm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Q.jsx)(rm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(im,{children:[(0,Q.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(am,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(Zp,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(om,{children:[(0,Q.jsx)(sm,{}),(0,Q.jsx)(cm,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Q.jsx)(cm,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];we(Np,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Ip({path:e,directory:t}){let n=P(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(Ct,{size:22}):(0,Q.jsx)(Zt,{size:22})}var Lp=A.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${$e}
`,Rp=A.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,zp=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Bp=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Vp=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Hp=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Up=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Wp=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Gp=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Kp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,qp=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Jp=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Yp=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xp=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Zp=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Qp=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,$p=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,em=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,tm=A.span`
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
`,nm=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,rm=A.button`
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
`,im=A.div`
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
`,am=A.button`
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
`,om=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,sm=A.div`
    flex: 1;
`,cm=A.button`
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
`;function lm(){let e=T(),[t,n]=(0,U.useState)(null);(0,U.useEffect)(()=>E.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(Ge,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function um(){let e=T(),[t,n]=(0,U.useState)(null),[r,i]=(0,U.useState)(``),a=(0,U.useRef)(null),o=(0,U.useRef)(null);(0,U.useEffect)(()=>(He((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>He(null)),[]),(0,U.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,vi.createPortal)((0,Q.jsx)(dm,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(fm,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(pm,{children:e(`archive_password`)}),(0,Q.jsx)(mm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(hm,{title:t.archive,children:t.archive}),(0,Q.jsx)(gm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(_m,{children:[(0,Q.jsx)(vm,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(ym,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var dm=A.div`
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
`,fm=A.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${it}
`,pm=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,mm=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,hm=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gm=A.input`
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
`,_m=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,vm=A.button`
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
`,ym=A(vm)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function bm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=T(),v=(0,U.useRef)(null),y=c??_(`search_this_folder`);(0,U.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(xm,{children:[(0,Q.jsx)(en,{}),(0,Q.jsx)(Sm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Cm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(wm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(H,{size:12})}),(0,Q.jsx)(wm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(Wt,{size:12})}),(0,Q.jsx)(wm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(Wt,{size:12})})]}),(0,Q.jsx)(Tm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(Tm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(Em,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(B,{size:12}):(0,Q.jsx)(Qt,{size:12})}),(0,Q.jsx)(wm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(wn,{size:12})})]})}var xm=A.div`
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
    ${ze}
`,Sm=A.input`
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
`,Cm=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,wm=A.button`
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
`,Tm=A.button`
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
`,Em=A(Tm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Dm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=T(),s=Z(),[c,l]=(0,U.useState)(!1),[u,d]=(0,U.useState)(``),[f,p]=(0,U.useState)([]),[m,h]=(0,U.useState)(0),[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(null),[b,x]=(0,U.useState)(null),S=(0,U.useRef)(null),C=(0,U.useRef)(null),w=(0,U.useRef)(0);(0,U.useEffect)(()=>{if(!As(e)){x(null);return}let t=js(e);if(!t){x(null);return}let n=!0;return ws().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,U.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,U.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,U.useEffect)(()=>{c&&S.current?.select()},[c]),(0,U.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,U.useEffect)(()=>{if(!c){p([]);return}let e=jm(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{me(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let D=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,U.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(Lm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Q.jsxs)(Vm,{children:[(0,Q.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?D(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,Q.jsx)(Hm,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(wn,{size:12})}),(0,Q.jsx)(Hm,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(H,{size:14})})]}),f.length>0&&g&&(0,vi.createPortal)((0,Q.jsx)(Rm,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Q.jsxs)(zm,{$active:t===m,onClick:t=>D(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Q.jsx)(Go,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(Bm,{children:e.name})]},e.path))}),document.body)]});let O=t?[{label:t,path:e,icon:n}]:Om(e,b)??Am(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Mm,{onClick:ee,title:o(`click_to_type_a_path`),children:O.map((t,n)=>(0,Q.jsxs)(Nm,{$last:n===O.length-1,children:[n>0&&(0,Q.jsx)(Fm,{children:(0,Q.jsx)(Wt,{size:9})}),(0,Q.jsxs)(Im,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(Pm,{children:(0,Q.jsx)(Ga,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(Pm,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Q.jsx)(Ne,{items:[{label:o(`open`),icon:(0,Q.jsx)(Yt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(sn,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(yn,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Yu(v.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(Tt,{size:14}),onSelect:()=>void fr(v.path)},{label:o(`properties`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>void lr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Om(e,t){let n=js(e);if(!n)return null;let r=Ms(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(vn,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function km(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Am(e,t){let r=km(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function jm(e){if(Yu(e)||As(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Mm=A.div`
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
`,Nm=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Pm=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Fm=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Im=A.button`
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
`,Lm=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Rm=A.div`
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
`,zm=A.button`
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
`,Bm=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vm=A.div`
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
`,Hm=A.button`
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
`;function Um({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,U.useState)([]),x=T(),[S,C]=(0,U.useState)(null),w=Z();(0,U.useEffect)(()=>{We().then(e=>{C(e),b(Ha(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,U.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,Q.jsxs)(Zm,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(Qm,{children:[!f.includes(`home`)&&(0,Q.jsxs)(rh,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Pr(e)),title:x(`overview`),type:`button`,children:[(0,Q.jsx)(Nt,{}),(0,Q.jsx)(ah,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,Q.jsxs)(rh,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Pr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(Tn,{}),(0,Q.jsx)(ah,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,Q.jsxs)(rh,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Pr(e)),title:x(`gallery`),type:`button`,children:[(0,Q.jsx)(jt,{}),(0,Q.jsx)(ah,{children:x(`gallery`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,Q.jsxs)(eh,{children:[(0,Q.jsxs)(rh,{as:`div`,$active:!1,children:[(0,Q.jsx)(ih,{children:(0,Q.jsx)(Wa,{panel:e,size:16})}),(0,Q.jsx)(ah,{children:x(e.title)})]}),(0,Q.jsx)(th,{children:(0,Q.jsxs)(nh,{children:[e.kind===`quick`&&ee(e).map(e=>(0,Q.jsxs)(rh,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Pr(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Ga,{place:e}),(0,Q.jsx)(ah,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=qr(w,e.path);return(0,Q.jsxs)(rh,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Pr(t)):void Ae(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,Q.jsx)(Ga,{place:t}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(ah,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,Q.jsx)(Km,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)(rh,{$active:D&&n(o,e.name),onClick:t=>g(e.name,Pr(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(gt,{}),(0,Q.jsxs)(ah,{children:[u(e),(0,Q.jsxs)(oh,{children:[h(e.freeSpace),` free`]}),(0,Q.jsx)(sh,{children:(0,Q.jsx)(ch,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,Q.jsx)(Jm,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,Q.jsx)(qm,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,Q.jsx)(Ym,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,Q.jsx)($m,{children:(0,Q.jsxs)(rh,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Pr(e)),title:x(`settings`),type:`button`,children:[(0,Q.jsx)(_t,{}),(0,Q.jsx)(ah,{children:x(`settings`)})]})})]})}var Wm=10,Gm=40;function Km({historyVersion:e=0,onNavigate:t}){let n=T(),[r,i]=(0,U.useState)(null),a=Z();return(0,U.useEffect)(()=>{pe().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=qr(a,e.path);return(0,Q.jsxs)(rh,{$active:!1,onClick:n=>t(e.path,Pr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Ga,{place:r}):(0,Q.jsx)(Go,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(ah,{children:r?.name||e.name})]},e.path)})}function qm({onNavigate:e}){let t=T(),[n,r]=(0,U.useState)(null);(0,U.useEffect)(()=>{ws().then(r,()=>r([]))},[]),(0,U.useEffect)(()=>E.on(e=>{let t=e;t.type===`share.peers`&&t.data?.peers&&r(t.data.peers)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)(rh,{as:`div`,$active:!1,children:(0,Q.jsx)(ah,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)(rh,{$active:!1,onClick:r=>e(Ms(t.id,n.id),Pr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(vn,{size:16}),(0,Q.jsxs)(ah,{children:[n.name,(0,Q.jsx)(oh,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Jm({favorites:e,onNavigate:t}){let n=T(),r=Z();return e.length===0?(0,Q.jsx)(rh,{as:`div`,$active:!1,children:(0,Q.jsx)(ah,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=qr(r,e.path);return(0,Q.jsxs)(rh,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Pr(n)):void Ae(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Ga,{place:n}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(ah,{children:n?.name||e.name})]},e.path)})})}function Ym({path:e,onNavigate:t}){let[r,i]=(0,U.useState)(null);(0,U.useEffect)(()=>{e&&(i(null),me(e,!1).then(i,()=>i(null)))},[e]),(0,U.useEffect)(()=>{if(e&&E.available)return E.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&me(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Wm),s=a.filter(e=>!e.isDirectory).slice(0,Gm);return(0,Q.jsxs)(Q.Fragment,{children:[o.map(e=>(0,Q.jsx)(Xm,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,Q.jsx)(Xm,{entry:e,onNavigate:t},e.fullPath))]})}function Xm({entry:e,onNavigate:t}){let n=Z(),r=qr(n,e.fullPath);return(0,Q.jsxs)(rh,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Pr(n)):void Ae(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Ga,{place:r}):(0,Q.jsx)(Go,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(ah,{children:r?.name||e.name})]})}var Zm=A.aside`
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

    &:not(:hover):not(:focus-within) ${()=>oh},
    &:not(:hover):not(:focus-within) ${()=>sh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Qm=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,$m=A(Qm)`
    margin-top: auto;
`,eh=A.div`
    display: flex;
    flex-direction: column;
`,th=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Zm}:hover ${eh}:hover > &,
    ${Zm}:focus-within ${eh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,nh=A.div`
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
`,rh=A.button`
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
`,ih=A.span`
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
`,ah=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oh=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,sh=A.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,ch=A.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function lh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=td(),s=(0,U.useRef)(null),c=r;return(0,U.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,Q.jsxs)(uh,{ref:s,children:[(0,Q.jsx)(dh,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(tn,{size:15})}),n&&(0,Q.jsxs)(fh,{children:[(0,Q.jsxs)(ph,{children:[(0,Q.jsxs)(mh,{children:[(0,Q.jsx)(tn,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(hh,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),e.length===0?(0,Q.jsx)(xh,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(gh,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Zu(n);return(0,Q.jsxs)(_h,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)($u,{location:n}),(0,Q.jsxs)(vh,{children:[(0,Q.jsx)(yh,{children:o(n)}),(0,Q.jsx)(bh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var uh=A.div`
    position: relative;
    display: flex;
`,dh=A.button`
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
`,fh=A.div`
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
    ${Xe}
`,ph=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,mh=A.span`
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
`,hh=A.button`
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
`,gh=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,_h=A.button`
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
`,vh=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,yh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bh=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xh=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Sh=A.span`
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
`;function Ch({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=(0,U.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,U.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,Q.jsxs)(Th,{ref:o,children:[(0,Q.jsxs)(Eh,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,Q.jsx)(Jt,{size:13}),c>0&&(0,Q.jsx)(Sh,{children:c>9?`9+`:c})]}),n&&(0,Q.jsxs)(Dh,{children:[(0,Q.jsxs)(Oh,{children:[(0,Q.jsxs)(kh,{children:[(0,Q.jsx)(Jt,{size:12}),a(`status_center`)]}),(0,Q.jsxs)(Ah,{children:[(0,Q.jsx)(jh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,Q.jsx)(Mh,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]})]}),e.length===0?(0,Q.jsx)(Ph,{children:a(`no_operations_yet`)}):(0,Q.jsx)(Nh,{children:e.map(e=>(0,Q.jsx)(wh,{task:e},e.id))})]})]})}function wh({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,Q.jsxs)(Fh,{children:[(0,Q.jsxs)(Ih,{children:[(0,Q.jsx)(Lh,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(H,{size:10}):e.state===`failed`?(0,Q.jsx)(wn,{size:10}):(0,Q.jsx)(Rh,{})}),(0,Q.jsx)(zh,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,Q.jsxs)(Bh,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(Bh,{children:[e.done,` / `,e.total]})]}),i&&(0,Q.jsx)(Vh,{children:(0,Q.jsx)(Hh,{$percent:r,$indeterminate:t===0})}),e.error&&(0,Q.jsx)(Uh,{children:e.error})]})}var Th=A.div`
    position: relative;
    display: flex;
`,Eh=A.button`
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
`,Dh=A.div`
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
    ${Xe}
`,Oh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,kh=A.span`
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
`,Ah=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,jh=A.button`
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
`,Mh=A.button`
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
`,Nh=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Ph=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Fh=A.div`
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
`,Ih=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Lh=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Rh=A.span`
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
`,zh=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bh=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Vh=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Hh=A.div`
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
`,Uh=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Wh(){if(!E.available)return[];try{return(await R.readBlock(`/history`)).rows.map(e=>{let t=Kh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function Gh(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function Kh(e){return typeof e==`string`?e:``}function qh({open:e,onOpenChange:t,shortcut:n=``}){let r=T(),[i,a]=(0,U.useState)([]),[o,s]=(0,U.useState)(!1),c=(0,U.useRef)(null),l=t,u=()=>void Wh().then(a,()=>a([]));(0,U.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await Gh(e),u()}finally{s(!1)}};return(0,Q.jsxs)(Xh,{ref:c,children:[(0,Q.jsx)(Zh,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)(cn,{size:14})}),e&&(0,Q.jsxs)(Qh,{children:[(0,Q.jsxs)($h,{children:[(0,Q.jsxs)(eg,{children:[(0,Q.jsx)(cn,{size:12}),r(`history`)]}),(0,Q.jsx)(tg,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),i.length===0?(0,Q.jsx)(ug,{children:r(`no_operations_yet`)}):(0,Q.jsx)(ng,{children:i.map(e=>(0,Q.jsxs)(rg,{children:[(0,Q.jsxs)(ig,{children:[(0,Q.jsxs)(ag,{children:[(0,Q.jsx)(Yh,{label:e.label}),Jh(r,e.label)]}),(0,Q.jsx)(og,{children:m(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(sg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(cg,{children:(0,Q.jsx)(lg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Jh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Yh({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(Tn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(yn,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(an,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(rn,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(sn,{size:13}):(0,Q.jsx)(Yt,{size:13})}var Xh=A.div`
    position: relative;
    display: flex;
`,Zh=A.button`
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
`,Qh=A.div`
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
    ${Xe}
`,$h=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,eg=A.span`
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
`,tg=A.button`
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
`,ng=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,rg=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,ig=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,ag=A.span`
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
`,og=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,sg=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cg=A.div`
    display: flex;
    justify-content: flex-end;
`,lg=A.button`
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
`,ug=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,dg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(dg||{}),fg=[0,1],pg=[1,0],mg=[2,3],hg=[3,2],gg={L:fg,M:pg,Q:mg,H:hg},_g=/^\d*$/,vg=/^[A-Z0-9 $%*+./:-]*$/,yg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,bg=1,xg=40,Sg=3,Cg=3,wg=40,Tg=10,Eg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Dg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Og=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<bg||e>xg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,dg.Timing),this.setFunctionModule(e,6,e%2==0,dg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Ag(r,e));this.setFunctionModule(8,7,Ag(r,6)),this.setFunctionModule(8,8,Ag(r,7)),this.setFunctionModule(7,8,Ag(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Ag(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Ag(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Ag(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Ag(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,dg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,dg.Alignment)}setFunctionModule(e,t,n,r=dg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Gg(t,n))throw RangeError(`Invalid argument`);let r=Dg[n[0]][t],i=Eg[n[0]][t],a=Math.floor(Wg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Kg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=qg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Wg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Ag(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Sg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*wg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*wg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Sg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*wg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*wg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Cg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Tg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function kg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Ag(e,t){return!!(e>>>t&1)}var jg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Mg=[1,10,12,14],Ng=[2,9,11,13],Pg=[4,8,16,16];function Fg(e,t){return e[Math.floor((t+7)/17)+1]}function Ig(e){let t=[];for(let n of e)kg(n,8,t);return new jg(Pg,e.length,t)}function Lg(e){if(!Bg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);kg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new jg(Mg,e.length,t)}function Rg(e){if(!Vg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=yg.indexOf(e.charAt(n))*45;r+=yg.indexOf(e.charAt(n+1)),kg(r,11,t)}return n<e.length&&kg(yg.indexOf(e.charAt(n)),6,t),new jg(Ng,e.length,t)}function zg(e){return e===``?[]:Bg(e)?[Lg(e)]:Vg(e)?[Rg(e)]:[Ig(Ug(e))]}function Bg(e){return _g.test(e)}function Vg(e){return vg.test(e)}function Hg(e,t){let n=0;for(let r of e){let e=Fg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Ug(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Wg(e){if(e<bg||e>xg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Gg(e,t){return Math.floor(Wg(e)/8)-Eg[t[0]][e]*Dg[t[0]][e]}function Kg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Jg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Jg(n,2)}return t}function qg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Jg(t,e))}return n}function Jg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Yg(e,t,n=1,r=40,i=-1,a=!0){if(!(bg<=n&&n<=r&&r<=xg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Gg(o,t)*8,i=Hg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[pg,mg,hg])a&&s<=Gg(o,e)*8&&(t=e);let c=[];for(let t of e){kg(t.mode[0],4,c),kg(t.numChars,Fg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Gg(o,t)*8;kg(0,Math.min(4,l-c.length),c),kg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)kg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Og(o,t,u,i)}function Xg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?zg(e):Array.isArray(e)?[Ig(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Yg(c,gg[n],i,a,o,r),u=Zg({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Zg(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=dg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Qg(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function $g(e,t={}){let n=Xg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Qg(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Qg(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function e_({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=T(),[o,s]=(0,U.useState)(null),[c,l]=(0,U.useState)(!1),u=(0,U.useRef)(null),d=r;(0,U.useEffect)(()=>{if(!t)return;let e=()=>void bs().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,U.useEffect)(()=>{let e=()=>void bs().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,Q.jsxs)(t_,{ref:u,children:[(0,Q.jsxs)(n_,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,Q.jsx)(vn,{size:15}),o&&o.shares.length>0&&(0,Q.jsx)(Sh,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,Q.jsxs)(r_,{children:[(0,Q.jsxs)(i_,{children:[(0,Q.jsxs)(a_,{children:[(0,Q.jsx)(Ht,{size:12}),a(`share`)]}),(0,Q.jsx)(o_,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),(0,Q.jsxs)(s_,{children:[(0,Q.jsxs)(c_,{children:[(0,Q.jsx)(hn,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,Q.jsx)(p_,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,Q.jsx)(m_,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,Q.jsxs)(h_,{children:[(0,Q.jsxs)(g_,{children:[(0,Q.jsx)(__,{title:e.path,children:e.name}),(0,Q.jsx)(y_,{disabled:c,onClick:()=>void f(()=>Ss(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,Q.jsx)(wn,{size:10})})]}),(0,Q.jsx)(v_,{title:e.path,children:e.path}),(0,Q.jsxs)(b_,{children:[(0,Q.jsxs)(x_,{$active:e.mode===`client`,onClick:()=>void f(()=>Cs(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(hn,{size:11}),a(`app`)]}),(0,Q.jsxs)(x_,{$active:e.mode===`web`,onClick:()=>void f(()=>Cs(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(St,{size:11}),a(`web`)]})]})]},e.id)),(0,Q.jsxs)(S_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>xs(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(sn,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,Q.jsxs)(C_,{children:[(0,Q.jsxs)(w_,{children:[(0,Q.jsx)(St,{size:12}),a(`browser_access`)]}),(0,Q.jsxs)(u_,{children:[(0,Q.jsx)(d_,{children:o.urls.map(e=>(0,Q.jsx)(T_,{onClick:()=>void M(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,Q.jsx)(l_,{value:o.preferredUrl})]}),(0,Q.jsx)(p_,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var t_=A.div`
    position: relative;
    display: flex;
`,n_=A.button`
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
`,r_=A.div`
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
    ${Xe}
`,i_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,a_=A.span`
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
`,o_=A.button`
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
`,s_=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,c_=A.div`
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
`;function l_({value:e}){let t=T(),n=(0,U.useMemo)(()=>$g(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(f_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var u_=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,d_=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,f_=A.div`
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
`,p_=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,m_=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,h_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,g_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,__=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,v_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,y_=A.button`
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
`,b_=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,x_=A.button`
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
`,S_=A.button`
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
`,C_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,w_=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,T_=A.button`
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
`;function E_(){let e=T();return(0,Q.jsx)(D_,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var D_=A.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function O_({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=T(),[u,d]=(0,U.useState)(!1),f=o??u,p=s??d,m=(0,U.useRef)(null);(0,U.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,U.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=Ks.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,Q.jsxs)(k_,{ref:m,children:[(0,Q.jsx)(A_,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,Q.jsx)(Dt,{size:14}):(0,Q.jsx)(xt,{size:14})}),f&&(0,Q.jsxs)(j_,{children:[(0,Q.jsxs)(M_,{children:[(0,Q.jsx)(pt,{size:11}),l(`view`)]}),(0,Q.jsxs)(P_,{children:[(0,Q.jsxs)(F_,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,Q.jsx)(xt,{size:12}),` `,l(`list`)]}),(0,Q.jsxs)(F_,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,Q.jsx)(Dt,{size:12}),` `,l(`grid`)]})]}),(0,Q.jsxs)(M_,{children:[(0,Q.jsx)(xt,{size:11}),l(`list_icon_size`)]}),(0,Q.jsxs)(I_,{children:[(0,Q.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,Q.jsxs)(L_,{children:[e.iconSize,`px`]})]}),(0,Q.jsxs)(M_,{children:[(0,Q.jsx)(Dt,{size:11}),l(`grid_size`)]}),(0,Q.jsxs)(I_,{children:[(0,Q.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,Q.jsxs)(L_,{children:[e.gridSize,`px`]})]}),(0,Q.jsxs)(M_,{children:[(0,Q.jsx)(Gt,{size:11}),l(`columns`),(0,Q.jsx)(E_,{}),(0,Q.jsx)(N_,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),Ks.map(e=>(0,Q.jsxs)(R_,{children:[(0,Q.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,Q.jsxs)(R_,{children:[(0,Q.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,Q.jsxs)(M_,{children:[(0,Q.jsx)(Qt,{size:11}),l(`preview_panel`),(0,Q.jsx)(E_,{})]}),(0,Q.jsxs)(R_,{children:[(0,Q.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,Q.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var k_=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,A_=A.button`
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
`,j_=A.div`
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
`,M_=A.div`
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
`,N_=A.button`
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
`,P_=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,F_=A.button`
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
`,I_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,L_=A.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,R_=A.label`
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
`,z_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),B_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),V_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),H_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),U_=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),W_=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function G_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:E,canDetails:O,onToggleDetails:te,shortcuts:k,currentFolder:A}){let j=T(),ne=D(),re=N(),[M,ie]=(0,U.useState)({left:!1,right:!1}),[ae,oe]=(0,U.useState)(null),[se,ce]=(0,U.useState)(null),le=(0,U.useRef)(null),ue=(0,U.useRef)(null),de=(0,U.useRef)(null),P=(0,U.useCallback)(()=>{let e=ue.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ie(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,U.useEffect)(()=>{P();let e=ue.current;if(!e)return;let t=new ResizeObserver(P);return t.observe(e),()=>t.disconnect()},[P,e.length]),(0,U.useEffect)(()=>()=>{le.current&&window.clearTimeout(le.current.timer)},[]),(0,U.useEffect)(()=>{de.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let fe=e=>ue.current?.scrollBy({left:e,behavior:`smooth`}),pe=()=>{le.current&&window.clearTimeout(le.current.timer),le.current=null,ce(null)};return(0,Q.jsxs)(Y_,{children:[(0,Q.jsx)(X_,{children:(0,Q.jsx)(hn,{size:19})}),(0,Q.jsxs)(Z_,{children:[M.left&&(0,Q.jsx)($_,{onClick:()=>fe(-180),title:j(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(z_,{})}),(0,Q.jsx)(Q_,{onScroll:P,onWheel:e=>{let t=ue.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:ue,children:e.map(e=>(0,Q.jsxs)(ev,{$active:e.id===t,$dragging:ae===e.id,$dropTarget:se===e.id,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Jo(t.dataTransfer)||!K_(e)||(t.preventDefault(),le.current?.id===e.id))return;pe(),ce(e.id);let n=window.setTimeout(()=>{i(e.id),le.current=null},500);le.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(le.current?.id===e.id||se===e.id)&&pe()},onDragEnd:()=>{oe(null),pe()},onDragOver:t=>{(ae||Jo(t.dataTransfer)&&K_(e))&&(t.preventDefault(),Jo(t.dataTransfer)&&(t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`))},onDragStart:()=>oe(e.id),onDrop:t=>{if(t.preventDefault(),ae)s(ae,e.id);else if(K_(e)&&Jo(t.dataTransfer)){let{paths:n,move:r}=Yo(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}oe(null),pe()},onClick:()=>i(e.id),ref:e.id===t?de:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(q_,{tab:e}),(0,Q.jsx)(tv,{children:e.title}),e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(nv,{children:`|`}),(0,Q.jsx)(J_,{place:e.partner.place}),(0,Q.jsx)(tv,{children:e.partner.title})]}),(0,Q.jsx)(rv,{"data-shortcut":Lr(k.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:j(`close_tab`),children:(0,Q.jsx)(V_,{})})]},e.id))}),M.right&&(0,Q.jsx)($_,{onClick:()=>fe(180),title:j(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(B_,{})}),(0,Q.jsx)(iv,{"data-shortcut":Lr(k.newTab),onClick:o,title:j(`new_tab`),type:`button`,children:(0,Q.jsx)(sn,{size:13})})]}),(0,Q.jsx)(av,{...re}),(0,Q.jsxs)(ov,{children:[(0,Q.jsx)(cv,{$active:C,"data-shortcut":Lr(k.splitView),disabled:!w,onClick:ee,title:j(C?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(Gt,{size:15})}),(0,Q.jsx)(cv,{$active:E,"data-shortcut":Lr(k.detailsPanel),disabled:!O,onClick:te,title:j(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(pt,{size:15})}),(0,Q.jsxs)(sv,{$active:x,"data-shortcut":Lr(k.fileTray),onClick:S,title:j(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)(Ft,{size:14}),b>0&&(0,Q.jsx)(Sh,{children:b>9?`9+`:b})]}),(0,Q.jsx)(lh,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:Lr(k.closedTabsPanel)}),(0,Q.jsx)(qh,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:Lr(k.historyPanel)}),(0,Q.jsx)(e_,{currentFolder:A,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:Lr(k.sharePanel)}),(0,Q.jsx)(Ch,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:Lr(k.statusCenter)}),(0,Q.jsx)(O_,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:Lr(k.viewMenu)}),(0,Q.jsx)(lv,{onClick:ne.minimize,title:j(`minimize`),type:`button`,children:(0,Q.jsx)(H_,{})}),(0,Q.jsx)(lv,{onClick:ne.toggleMaximize,title:ne.maximized?j(`restore`):j(`maximize`),type:`button`,children:ne.maximized?(0,Q.jsx)(W_,{}):(0,Q.jsx)(U_,{})}),(0,Q.jsx)(uv,{onClick:ne.close,title:j(`close`),type:`button`,children:(0,Q.jsx)(V_,{})})]})]})}function K_(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function q_({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(Mt,{size:13});case`settings`:return(0,Q.jsx)(_t,{size:13});case`recycle`:return(0,Q.jsx)(Tn,{size:13});default:return e.archive?(0,Q.jsx)(rn,{size:13}):(0,Q.jsx)(J_,{place:e.place})}}function J_({place:e}){return e?(0,Q.jsx)(Ga,{place:e,size:13}):(0,Q.jsx)(Ct,{size:13})}var Y_=A.header`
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
`,X_=A.span`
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
`,Z_=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Q_=A.div`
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
`,$_=A.button`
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
`,ev=A.button`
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
`,tv=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nv=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,rv=A.span`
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
`,iv=A.button`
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
`,av=A.div`
    flex: 1;
    min-width: 28px;
`,ov=A.div`
    display: flex;
    flex-shrink: 0;
`,sv=A.button`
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
`,cv=A.button`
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
`,lv=A.button`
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
`,uv=A(lv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function dv(){let[e,t]=(0,U.useState)(null),n=(0,U.useRef)(null),r=(0,U.useRef)(void 0);return(0,U.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,vi.createPortal)((0,Q.jsx)(fv,{tooltip:e}),document.body):null}function fv({tooltip:e}){let t=(0,U.useRef)(null),[n,r]=(0,U.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,U.useState)(()=>e.bottom+6);return(0,U.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(pv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(mv,{children:e.text}),e.shortcut&&(0,Q.jsx)(hv,{children:e.shortcut})]})}var pv=A.div`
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
`,mv=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,hv=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,gv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function _v(e){return`"${e.replaceAll(`"`,``)}"`}function vv(e){let t=document.documentElement.style;for(let n of gv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${_v(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function yv(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function bv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=T(),a=(0,U.useRef)(null);return(0,U.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,vi.createPortal)((0,Q.jsx)(xv,{children:(0,Q.jsxs)(Sv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(Cv,{children:[(0,Q.jsx)(vn,{size:15}),i(`pair_for_sharing`)]}),(0,Q.jsx)(wv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Q.jsx)(Tv,{children:t}),(0,Q.jsx)(Ev,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Dv,{children:[(0,Q.jsx)(Ov,{onClick:r,type:`button`,children:i(`reject`)}),(0,Q.jsx)(kv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var xv=A.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${$e}
`,Sv=A.div`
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
`,Cv=A.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,wv=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Tv=A.div`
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
`,Ev=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Dv=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Ov=A.button`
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
`,kv=A(Ov)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Av=A.button`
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
`,jv=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Mv=`modulepreload`,Nv=function(e){return`/`+e},Pv={},Fv=function(e){return e.pathname.endsWith(`.css`)},Iv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Lv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Nv(t,n);let r=s(t),i=Fv(r);return Iv(Pv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Mv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Rv=(0,U.lazy)(()=>Lv(()=>import(`./OverviewView-BPkklPrS.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),zv=(0,U.lazy)(()=>Lv(()=>import(`./SettingsView-By4eybmP.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5,6]))),Bv=(0,U.lazy)(()=>Lv(()=>import(`./GalleryView-Ds9p1qGi.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2,5]))),Vv=(0,U.lazy)(()=>Lv(()=>import(`./RecycleView-DQlFYlfy.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5,6]))),Hv=0,Uv=new Set;function Wv(e){Uv.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var Gv=20,Kv=4e3,qv=2e4,Jv=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Yv(e){return e.history[e.index]??Xu(`home`)}function Xv(e){return Zu(Yv(e))??`files`}function Zv(e){let t=Yv(e);return Zu(t)?``:e.listing?.path||t}function Qv(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Xv(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function $v(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function ey(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||I().iconSize,gridSize:e.view?.gridSize||t.gridSize||I().gridSize,sort:e.view?.sort??I().sort,sortDescending:e.view?.sortDescending??I().sortDescending,columns:t.columns??I().columns??[]}}function ty(e=Xu(`home`)){return Hv+=1,{id:`tab-${Hv}`,listing:null,loading:!Zu(e),error:null,history:[e],index:0,fresh:!0,view:null}}function ny(e){return e instanceof Error?e.message:String(e)}function ry(e){let t=js(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ms(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function iy(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function ay(e){return y(e)?_e(e):void 0}function oy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function sy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function cy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function ly(){let e=T(),[t,r]=(0,U.useState)(()=>[ty()]),[o,c]=(0,U.useState)(()=>t[0].id),[u,d]=(0,U.useState)(null),[f,m]=(0,U.useState)(()=>{let e=ut(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[h,C]=(0,U.useState)([]),[w,ee]=(0,U.useState)([]),[D,O]=(0,U.useState)(null),[A,ne]=(0,U.useState)(null),[M,N]=(0,U.useState)(null),ae=ie(),oe=Bn(),[ue,de]=(0,U.useState)(null);(0,U.useEffect)(()=>(Kn(e=>de(e)),()=>Kn(null)),[]),(0,U.useEffect)(()=>{if(!ue)return;let t=null,n=!0;return wr(ue.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Tr(e)},()=>void 0),()=>{n=!1,Tr(t)}},[ue]);let[P,fe]=(0,U.useState)(le),[pe,ye]=(0,U.useState)(0),[be,Se]=(0,U.useState)(0),[Te,Ee]=(0,U.useState)(0),[Oe,Ie]=(0,U.useState)(le),[Le,ze]=(0,U.useState)(0),[Ve,He]=(0,U.useState)(0),[Ue,Ge]=(0,U.useState)(0),[Ye,Xe]=(0,U.useState)(0),R=(0,U.useRef)(Ye);R.current=Ye;let[Qe,$e]=(0,U.useState)([]),[et,nt]=(0,U.useState)(10),[z,it]=(0,U.useState)(null),ot=j(s(z?.themeMode)),ct=(0,U.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[dt,pt]=(0,U.useState)(0),[B,mt]=(0,U.useState)(()=>Dr()),[ht,gt]=(0,U.useState)(0),[vt,yt]=(0,U.useState)(0),[xt,Ct]=(0,U.useState)(0),[wt,Tt]=(0,U.useState)(!0),[Et,Dt]=(0,U.useState)(()=>{let e=ut(`yafm.preview.width`,320);return e>=220?e:320}),[Ot,kt]=(0,U.useState)(null),[At,Mt]=(0,U.useState)(null),[Pt,Ft]=(0,U.useState)({kind:null,info:null}),[It,Lt]=(0,U.useState)(`primary`),[V,zt]=(0,U.useState)(null),[Bt,Vt]=(0,U.useState)(null),[H,Ht]=(0,U.useState)(null),[Ut,Wt]=(0,U.useState)(null),[Gt,Kt]=(0,U.useState)(null),[qt,Jt]=(0,U.useState)({primary:0,secondary:0}),[Xt,Zt]=(0,U.useState)({primary:null,secondary:null}),[Qt,$t]=(0,U.useState)(null),[tn,nn]=(0,U.useState)([]),[an,on]=(0,U.useState)(!1),[cn,ln]=(0,U.useState)(null),fn=(0,U.useRef)(null),[pn,mn]=(0,U.useState)(null),[hn,gn]=(0,U.useState)(``),_n=(0,U.useRef)([]),vn=(0,U.useRef)([]),[yn,bn]=(0,U.useState)([]),[xn,Sn]=(0,U.useState)([]),[Cn,wn]=(0,U.useState)(!1),En=(0,U.useMemo)(()=>Cn?new Set(xn.map(e=>e.path)):new Set,[xn,Cn]),[Dn,On]=(0,U.useState)(!1),[kn,An]=(0,U.useState)([]),[jn,Mn]=(0,U.useState)(null),Nn=(0,U.useRef)(0),[Pn,Fn]=(0,U.useState)(()=>{let e=Fe(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?$v({x:e.x,y:e.y}):$v({x:Math.max(20,window.innerWidth-340),y:110})}),In=(0,U.useCallback)(()=>{Fn(e=>$v(e)),On(!0)},[]),W=t.find(e=>e.id===o)??t[0],G=Xv(W),Ln=Yv(W),Rn=Zv(W),zn=G===`files`?W.listing?.parent??ry(Rn):null,K=W.splitWith?t.find(e=>e.id===W.splitWith):void 0,Vn=G===`files`&&K!==void 0,Hn=K?Zv(K):``,Un=K?K.listing?.parent??ry(Hn):null,Wn=Vn&&K&&It===`secondary`?K:W,Gn=z?.defaultView??I(),qn=ey(Wn,Gn);(0,U.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,ot)},[z?.accentColor,z?.secondaryColor,ot]),(0,U.useEffect)(()=>{vv(z?.fonts)},[z?.fonts]),(0,U.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,U.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,U.useEffect)(()=>(he(e=>new Promise(t=>{Mn({id:++Nn.current,prompt:e,resolve:t})})),()=>he(null)),[]),(0,U.useEffect)(()=>{Lt(`primary`)},[o]),(0,U.useEffect)(()=>{Ie(le),He(0),Ge(0)},[G]),(0,U.useEffect)(()=>{He(0)},[Oe.query,Oe.matchCase,Oe.regex]),(0,U.useEffect)(()=>{He(e=>Ue===0?0:Math.min(e,Ue-1))},[Ue]);let Yn=qn.columns.includes(`linkCount`),q=(0,U.useMemo)(()=>{let e={},t=Ha(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of h)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=h.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[h,z]),$n=(0,U.useMemo)(()=>({places:q,useIcons:z?.systemIcons===!1}),[q,z?.systemIcons]),rr=z?.defaultView?.showImages??I().showImages,ar=z?.defaultView?.imageStripHeight??I().imageStripHeight,or=G===`home`?(0,Q.jsx)(Nt,{size:13}):G===`settings`?(0,Q.jsx)(_t,{size:13}):G===`recycle`?(0,Q.jsx)(Tn,{size:13}):G===`gallery`?(0,Q.jsx)(jt,{size:13}):void 0,sr=P.open&&P.query.length>0,lr=(0,U.useDeferredValue)(P),ur=(0,U.useMemo)(()=>sr&&Wn.listing?Wn.listing.entries.filter(e=>Je(e.isDirectory?Jr($n,e.fullPath,e.name):e.name,lr)).map(e=>e.fullPath):[],[sr,lr,Wn.listing,$n]);(0,U.useEffect)(()=>{ye(0)},[P.query,P.matchCase,P.regex,Wn.listing?.path]);let dr=ur.length===0?-1:Math.min(pe,ur.length-1),fr=(0,U.useCallback)(()=>{fe(e=>({...e,open:!1,query:``})),ye(0)},[]),pr=(0,U.useCallback)(()=>{fe(e=>({...e,open:!0})),Se(e=>e+1)},[]),mr=(0,U.useCallback)(()=>{Ie(e=>({...e,open:!0})),ze(e=>e+1)},[]),hr=(0,U.useCallback)(()=>{Ie(le),He(0),Ge(0)},[]),vr=(0,U.useCallback)(e=>{He(t=>Ue===0?0:(Math.min(t,Ue-1)+e+Ue)%Ue)},[Ue]),yr=(0,U.useCallback)(e=>{fe(t=>({...t,open:!0,query:t.open?t.query+e:e})),Se(e=>e+1)},[]),br=(0,U.useCallback)(e=>{ye(t=>ur.length===0?0:(Math.min(t,ur.length-1)+e+ur.length)%ur.length)},[ur.length]),J=(0,U.useRef)({tabs:t,activeId:o,activePane:It});J.current={tabs:t,activeId:o,activePane:It};let Er=(0,U.useRef)(z);Er.current=z;let Or=(0,U.useRef)(!1),kr=(0,U.useRef)([]),Y=(0,U.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Mr=(0,U.useRef)(new Map),Ir=(0,U.useCallback)(e=>{let t=(Mr.current.get(e)??0)+1;return Mr.current.set(e,t),()=>Mr.current.get(e)===t},[]),Rr=(0,U.useRef)(new Map),Br=(0,U.useRef)(new Map),Vr=(0,U.useRef)(new Map),Hr=(0,U.useCallback)((e,t)=>{let n=Vr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Ur=(0,U.useCallback)(e=>{let t=Rr.current.get(e.path),n=Br.current.get(e.path),r=Hr(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Hr]),Wr=(0,U.useCallback)((e,t)=>{E.available&&t&&e===Qv(J.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),Gr=(0,U.useCallback)(async(e,t,n)=>{if(!(t&&As(t)))try{let r=(await De(t,Yn)).listing;if(!n()||!r)return;Y(e,e=>e.loading?{listing:Ur({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Yn,Y,Ur]),Z=(0,U.useCallback)(async(e,t,r=!1)=>{let i=Ir(e);fr(),Wr(e,t);let a=!r||!J.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Y(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Gr(e,t,i);let n=t&&As(t)?await Ns(t):await me(t,!0,Yn,R.current,t?ay(t):void 0,e);if(!i())return;Y(e,e=>({listing:Ur(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!As(n.path)&&Be(n.path).then(()=>pt(e=>e+1))}catch(n){if(!i())return;let a=J.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?Zv(a):``,s=ry(o),c=ny(n);if(o&&ve(c)){let n=p(o),a=await Ze(n,!!_e(n));if(a){xe(n,a),i()&&Z(e,t,r);return}}Y(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ir,Yn,Y,Wr,fr,Gr,Ur]),Yr=(0,U.useRef)(new Set),Xr=(0,U.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||Xv(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Zr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Yr.current.add(a))try{let t=await tt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Y(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Hr(a.path,t.entries)],total:t.total}}})}catch{}finally{Yr.current.delete(a)}},[Hr,Y]),Zr=(0,U.useRef)(new Set),Qr=(0,U.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&Xv(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Zr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await tt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(Kv,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Hr(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Y(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Zr.current.delete(e)}},[Hr,Y]),[$r,ei]=(0,U.useState)(0),ti=(0,U.useCallback)(async e=>{let t=J.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await Qr(e),(J.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ei(e=>e+1)},[Qr]),ri=Wn.id,ii=Xv(Wn),ai=Wn.listing?.entries.length??0,oi=Wn.listing?.total??0;(0,U.useEffect)(()=>{P.open&&P.query.length!==0&&(ii!==`files`||ai>=oi||Qr(ri))},[P.open,P.query,ri,ii,ai,oi,Qr]),(0,U.useEffect)(()=>{if(qn.mode!==`grid`||ii!==`files`||ai>=oi||oi>qv||As(Wn.listing?.path??``))return;let e=window.setTimeout(()=>void Qr(ri),300);return()=>window.clearTimeout(e)},[qn.mode,ri,ii,ai,oi,Qr,Wn.listing?.path]);let si=(0,U.useCallback)((e,t)=>{let n=Qu(t);n&&(Zu(n)?(fr(),Ir(e),Y(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Z(e,n))},[Ir,Z,Y,fr]),ci=(0,U.useCallback)(async(e,t,n)=>{if(fr(),Zu(t)){Ir(e),Y(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ir(e);Wr(e,t),Y(e,()=>({index:n,listing:null,loading:!0,error:null}));try{As(t)||Gr(e,t,r);let n=As(t)?await Ns(t):await me(t,!0,Yn,R.current,ay(t),e);if(!r())return;Y(e,()=>({listing:Ur(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=ny(i);if(ve(a)){let i=p(t),a=await Ze(i,!!_e(i));if(a){xe(i,a),r()&&ci(e,t,n);return}}Y(e,()=>({listing:{path:t,parent:ry(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:ny(i)}))}},[Ir,Yn,Y,Wr,fr,Gr,Ur]),li=(0,U.useCallback)((e,t=!0)=>{let n=ty(e??Xu(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!Zu(e)&&Z(n.id,e),n.id},[Z]),ui=(0,U.useCallback)(e=>{for(let t of J.current.tabs)Xv(t)===`files`&&n(Zv(t),e)&&Z(t.id,e,!0)},[Z]),di=(0,U.useCallback)((e,t)=>{let r=v(t);for(let i of J.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Y(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Y]),fi=(0,U.useRef)([]);(0,U.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=fi.current.filter(t=>!e.has(t));fi.current=[...e],n.length>0&&rt(n)},[t]);let pi=(0,U.useCallback)((e,t=!1)=>{t?li(Xu(e)):si(J.current.activeId,Xu(e))},[li,si]),mi=(0,U.useCallback)(()=>{let e=fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),gi=(0,U.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(vn.current.push(Yv(i)),vn.current.length>Gv&&vn.current.shift(),bn([...vn.current])),a.length===0){let e=ty();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),_i=(0,U.useCallback)(()=>{let e=vn.current.pop();if(!e)return;bn([...vn.current]);let t={...ty(e),fresh:!1};r(e=>[...e,t]),c(t.id),Xv(t)===`files`&&Z(t.id,Zv(t))},[Z]),vi=(0,U.useCallback)(e=>{let t=vn.current,n=t[e];if(!n)return;t.splice(e,1),bn([...t]);let i={...ty(n),fresh:!1};r(e=>[...e,i]),c(i.id),Xv(i)===`files`&&Z(i.id,Zv(i))},[Z]),bi=(0,U.useCallback)((e,t=!1)=>{t?li(e):si(Qv(J.current),e??Xu(`home`))},[si,li]),xi=(0,U.useCallback)(e=>{let{tabs:t,activeId:n}=J.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Si=(0,U.useCallback)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);if(!n||Xv(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Y(t,()=>({splitWith:void 0})),Lt(`primary`);return}let a=Zv(n),o={...ty(a),hidden:!0};r(e=>[...e,o]),Y(t,()=>({splitWith:o.id})),Z(o.id,a),Lt(`primary`)},[Z,Y]),Ci=(0,U.useCallback)(e=>{Dt(e),se(`yafm.preview.width`,e)},[]),wi=(0,U.useCallback)((e,t,n)=>Ft(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ti=(0,U.useCallback)((e,t)=>wi(`gallery`,e,t),[wi]),Ei=(0,U.useCallback)((e,t)=>wi(`recycle`,e,t),[wi]),Di=Vn?It===`secondary`?At??Ot:Ot??At:Ot,Oi=Vn&&It===`secondary`?qt.secondary:qt.primary,ki=G===`files`?Di:Pt.kind===G?Pt.info:null,Ai=G===`files`?Oi>1?b(e,Oi,`k_1_item_selected`,`count_items_selected`):void 0:Pt.kind===G?Pt.note:void 0,ji=(0,U.useMemo)(()=>G===`files`&&W.listing?oy(e,W.listing):hn,[G,W.listing,e,hn]),Ni=G===`files`?W.listing?.git??null:null,Pi=(0,U.useRef)(null),Fi=e=>{e.preventDefault();let t=Pi.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);m(r),se(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Ii=(e,t,n)=>{t&&zt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Li=(0,U.useCallback)((e,t)=>{Jt(n=>n[e]===t?n:{...n,[e]:t})},[]),Ri=(0,U.useCallback)(e=>Li(`primary`,e),[Li]),zi=(0,U.useCallback)(e=>Li(`secondary`,e),[Li]),Bi=(e,t)=>{qt[e]!==0&&Zt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Vi=async(e,t=!1)=>{let n=V;if(zt(null),!n)return;let r=e===null?await ir(n.directory,t):await cr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;fr(),$t(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Hi=(0,U.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Qv(J.current));t&&t.index>0&&ci(t.id,t.history[t.index-1],t.index-1)},[ci]),Ui=(0,U.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Qv(J.current));t&&t.index<t.history.length-1&&ci(t.id,t.history[t.index+1],t.index+1)},[ci]),Wi=(0,U.useCallback)(()=>{let{tabs:e}=J.current,t=e.find(e=>e.id===Qv(J.current));t&&Xv(t)===`files`&&t.listing?.parent&&bi(t.listing.parent)},[bi]),Gi=(0,U.useRef)(null),Ki=(0,U.useCallback)(()=>{for(let e of J.current.tabs)e.listing&&Z(e.id,e.listing.path,!0)},[Z]),qi=(0,U.useCallback)(e=>{e.length!==0&&(An(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),In())},[In]),Ji=(0,U.useCallback)(async e=>{let t=await er(e);t.length!==0&&qi(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[qi]),Yi=(0,U.useCallback)(e=>{let t=new Set(e);An(e=>e.filter(e=>!t.has(e.path)))},[]),Xi=(0,U.useCallback)(async e=>{let t=Er.current;if(!t)return;let n=await er(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};it(o),await st(o),gt(e=>e+1)},[]),Zi=(0,U.useCallback)(async e=>{let t=Er.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};it(a),await st(a),gt(e=>e+1)},[]),Qi=(0,U.useCallback)(()=>An([]),[]),$i=(0,U.useRef)(-1),ea=(0,U.useCallback)(e=>{Sn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),wn(e.move),e.entries.length>0&&In()},[In]),ta=(0,U.useCallback)(async()=>{if(E.available)try{let e=await Xn();$i.current=e.sequence,ea(e)}catch{}},[ea]),na=(0,U.useCallback)(async e=>{e.length!==0&&await Jn(e,!1)&&await ta()},[ta]),ra=(0,U.useRef)(kn);ra.current=kn;let ia=(0,U.useRef)(Dn);ia.current=Dn;let aa=(0,U.useRef)(!1);(0,U.useEffect)(()=>{let e=z?.trayAutoShow??at().trayAutoShow,t=t=>{e&&Jo(t)&&(ia.current||(aa.current=!0),In())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{aa.current&&window.setTimeout(()=>{aa.current&&ra.current.length===0&&On(!1),aa.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[In,z?.trayAutoShow]),(0,U.useEffect)(()=>{let e=()=>Fn(e=>$v(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let oa=(0,U.useCallback)(async()=>{let e=ra.current;if(e.length>0){let t=await er(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));An(e=>e.filter(e=>n.has(e.path)))}await ta()},[ta]),sa=(0,U.useCallback)(()=>{oa(),Ct(e=>e+1),Ki()},[oa,Ki]),ca=(0,U.useCallback)(e=>{let t=$v(e);Fn(t),we(`yafm.tray.position`,t)},[]),la=(0,U.useCallback)(()=>{aa.current=!1,Dn?On(!1):In()},[In,Dn]),ua=(0,U.useCallback)(async(t,n,r)=>{let i=await Zn(t,n,r);i.cancelled||(i.ok?(r&&Yi(t),Ct(e=>e+1),Ki(),ta()):je(i.error??e(`the_files_could_not_be_transferred`)))},[Ki,ta,Yi]);(0,U.useEffect)(()=>{if(E.available)return Sr().then(e=>{_n.current=e,nn(e)},()=>void 0),E.on(e=>{let t=e;if(t.type!==`app.tasks.changed`||!Array.isArray(t.data?.tasks))return;let n=t.data.tasks,r=n.some(e=>{let t=_n.current.find(t=>t.id===e.id);return!t||t.state!==e.state});_n.current=n,nn(n),r&&on(!0)})},[]);let da=(0,U.useCallback)(()=>{Cr().then(()=>Sr().then(e=>{_n.current=e,nn(e)},()=>void 0))},[]);(0,U.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Xn();if(!e||t.sequence===$i.current)return;$i.current=t.sequence,ea(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[ea]);let fa=(0,U.useCallback)(async e=>{let t=e?await gr():await _r();t.ok?(Ct(e=>e+1),Ki()):t.error&&!t.error.startsWith(`Nothing to`)&&je(t.error)},[Ki]),ma=(0,U.useRef)(Yn);(0,U.useEffect)(()=>{ma.current!==Yn&&(ma.current=Yn,Ki())},[Yn,Ki]);let ha=(0,U.useCallback)((e,t)=>{let{tabs:n}=J.current,r=n.find(t=>t.id===e);if(!r||Xv(r)!==`files`)return;let i=Zv(r),a=Er.current?.defaultView??I(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||I().iconSize,gridSize:r.view?.gridSize||a.gridSize||I().gridSize,sort:r.view?.sort??I().sort,sortDescending:r.view?.sortDescending??I().sortDescending,...t};Y(e,()=>({view:o})),Gi.current!==null&&window.clearTimeout(Gi.current),Gi.current=window.setTimeout(()=>{Gi.current=null,Ke(i,o)},250)},[Y]),ga=(0,U.useCallback)(e=>{ha(Qv(J.current),e)},[ha]),_a=(0,U.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),columns:e}};it(n),st(n)},[]),va=(0,U.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),showImages:e}};it(n),st(n)},[]),ya=(0,U.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),imageStripHeight:e}};it(n),st(n)},[]),ba=(0,U.useCallback)((e,t,n,r)=>{let i=J.current.tabs.find(t=>t.id===e);if(!i||Xv(i)!==`files`||!i.listing)return;let a=Zv(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Y(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Pe(a,t,n,r)},[Y]),xa=(0,U.useCallback)((e,t)=>{let n=J.current.tabs.find(t=>t.id===e);if(!n)return;let r=ey(n,Er.current?.defaultView??I());ha(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Z(e,Zv(n),!0)},[ha,Z]),Sa=(0,U.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),Ca=(0,U.useCallback)(()=>{F().then(C,()=>C([]))},[]),wa=(0,U.useCallback)(e=>{let t=(e.openTabs??[]).map(Qu).filter(e=>e!==null);if(t.length===0)return!1;let n=t.map(e=>({...ty(e),fresh:!1})),i=Math.min(Math.max(e.activeTab??0,0),n.length-1);r(n),c(n[i].id);let a=n[i];return(Xv(a)===`files`?Z(a.id,Zv(a),!0):Promise.resolve()).then(()=>{for(let e of n)e!==a&&Xv(e)===`files`&&Z(e.id,Zv(e),!0)}),!0},[Z]),Ta=(0,U.useCallback)(e=>{let t=kr.current;if(kr.current=[],t.length===0)return;let n=t.filter(e=>!Uv.has(e));for(let e of t)n.includes(e)||Wv(e);if(n.length===0)return;let{tabs:r}=J.current;if(!e&&r.length===1&&r[0].fresh){si(r[0].id,n[0]),Wv(n[0]);for(let e of n.slice(1))li(e),Wv(e);return}let i=n.map(e=>{let t=li(e);return Wv(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[li,si]),Ea=(0,U.useCallback)(()=>{We().then(e=>{it(e),nt(e.recentLimit);let t=Ar(e.shortcuts);mt(t),Nr(jr(t,`openInNewTab`)),gt(e=>e+1),Or.current||(Or.current=!0,Ta(e.restoreTabs&&wa(e)))},()=>{nt(10),Or.current=!0,Ta(!1)})},[Ta,wa]),Da=(0,U.useCallback)(()=>{ke().then($e,()=>$e([]))},[]),Oa=(0,U.useCallback)(()=>{L().then(ee,()=>ee([]))},[]),ka=t.filter(e=>!e.hidden),Aa=ka.map(Yv),ja=Aa.join(`
`),Ma=Math.max(ka.findIndex(e=>e.id===o),0);(0,U.useEffect)(()=>{if(!z?.restoreTabs)return;let e=setTimeout(()=>void Me(Aa,Ma),700);return()=>clearTimeout(e)},[ja,Ma,z?.restoreTabs]),(0,U.useEffect)(()=>{let{tabs:e,activeId:t}=J.current,n=e.find(e=>e.id===t);n&&n.fresh&&Xv(n)===`files`&&Z(n.id,Zv(n),!0),Ca(),Ea(),Oa(),re().then(O,()=>O(null))},[Z,Ca,Ea,Oa]),(0,U.useEffect)(()=>{if(k().then(ne,()=>ne(null)),E.available)return E.on(e=>{let t=e;t.type===`update.checked`&&t.data&&ne(t.data)})},[]),(0,U.useEffect)(()=>{if(E.available)return E.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&d({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&je(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&je(n.data.error??e(`pairing_failed`))}})},[e]),(0,U.useEffect)(()=>{let e=setInterval(Oa,3e4);return()=>clearInterval(e)},[Oa]),(0,U.useEffect)(()=>{G===`home`&&(Da(),Oa())},[G,W.id,Da,Oa]),(0,U.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`||!t.data.encrypted)return;let{path:n,encrypted:i}=t.data;cy(Vr.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>{if(e.listing?.path!==n)return e;let t=!1,r=e.listing.entries.map(e=>e.isEncrypted||i[e.name]!==!0?e:(t=!0,{...e,isEncrypted:!0}));return t?{...e,listing:{...e.listing,entries:r}}:e}):e)})},[]),(0,U.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>E.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=J.current,i=t.data.startup===!0;i&&Uv.has(n)?Wv(n):i&&!Or.current?kr.current.includes(n)||kr.current.push(n):(i&&r.length===1&&r[0].fresh?si(r[0].id,n):Zu(n)?si(Qv(J.current),n):li(n),i&&Wv(n))});return E.send({type:`app.ready`}),e},[si,li]),(0,U.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.sizes`||typeof t.data?.path!=`string`||!t.data.sizes)return;let{path:n,sizes:i}=t.data;sy(Rr.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,folderSizes:{...e.listing.folderSizes,...i}}}:e):e)})},[]),(0,U.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.counts`||typeof t.data?.path!=`string`||!t.data.counts)return;let{path:n,counts:i}=t.data;sy(Br.current,n,i),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...i}}}:e):e)})},[]),(0,U.useEffect)(()=>{let e=e=>{if(zr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Hi();return}if(e.key===`BrowserForward`){e.preventDefault(),Ui();return}if(e.key===`Escape`&&P.open){e.preventDefault(),fr();return}let t=Fr(e);if(X(B,`closeTab`,t)&&(e.preventDefault(),gi(Qv(J.current))),X(B,`newTab`,t)&&(e.preventDefault(),li()),X(B,`reopenTab`,t)&&(e.preventDefault(),_i()),X(B,`goBack`,t)&&(e.preventDefault(),Hi()),X(B,`goForward`,t)&&(e.preventDefault(),Ui()),X(B,`goUp`,t)&&(e.preventDefault(),Wi()),X(B,`find`,t)&&(e.preventDefault(),G===`files`?pr():mr()),X(B,`location`,t)&&(e.preventDefault(),yt(e=>e+1)),X(B,`home`,t)){e.preventDefault();let t=h.find(e=>e.kind===`home`)?.path;t&&bi(t)}X(B,`iconsView`,t)&&(e.preventDefault(),G===`files`&&ga({mode:`grid`})),X(B,`detailsView`,t)&&(e.preventDefault(),G===`files`&&ga({mode:`list`})),X(B,`nextTab`,t)&&(e.preventDefault(),xi(1)),X(B,`previousTab`,t)&&(e.preventDefault(),xi(-1)),X(B,`hidden`,t)&&(e.preventDefault(),Re().then(()=>{Ct(e=>e+1),Ki()})),X(B,`undo`,t)&&(e.preventDefault(),fa(!0)),X(B,`redo`,t)&&(e.preventDefault(),fa(!1)),X(B,`statusCenter`,t)&&(e.preventDefault(),ln(null),on(e=>!e)),X(B,`historyPanel`,t)&&(e.preventDefault(),on(!1),ln(e=>e===`history`?null:`history`)),X(B,`sharePanel`,t)&&(e.preventDefault(),on(!1),ln(e=>e===`share`?null:`share`)),X(B,`closedTabsPanel`,t)&&(e.preventDefault(),on(!1),ln(e=>e===`closedTabs`?null:`closedTabs`)),X(B,`viewMenu`,t)&&(e.preventDefault(),G===`files`&&(on(!1),ln(e=>e===`view`?null:`view`))),X(B,`fileTray`,t)&&(e.preventDefault(),la()),X(B,`detailsPanel`,t)&&(e.preventDefault(),(G===`files`||G===`recycle`||G===`gallery`)&&Tt(e=>!e)),X(B,`overview`,t)&&(e.preventDefault(),ln(null),on(!1),pi(`home`)),X(B,`recycleBin`,t)&&(e.preventDefault(),ln(null),on(!1),pi(`recycle`)),X(B,`gallery`,t)&&(e.preventDefault(),ln(null),on(!1),pi(`gallery`)),X(B,`settings`,t)&&(e.preventDefault(),ln(null),on(!1),pi(`settings`)),X(B,`sidebar`,t)&&(e.preventDefault(),mi()),X(B,`splitView`,t)?(e.preventDefault(),Si()):Object.keys(B).some(e=>e!==`openInNewTab`&&X(B,e,t))||G!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),yr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,G,P.open,gi,_i,li,Hi,Ui,Wi,pr,mr,fr,yr,ga,xi,bi,h,Ki,fa,Si,pi,mi,la]),(0,U.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Hi()):(e.button===4||e.button===9)&&(e.preventDefault(),Ui())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Hi,Ui]),(0,U.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Hi();break;case`forward`:Ui()}})},[Hi,Ui]);let Na=(0,U.useMemo)(()=>{let e=new Set;for(let n of t){if(Xv(n)!==`files`)continue;let t=Zv(n);if(t&&!As(t)){if(y(t)){let n=ry(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Pa=Na.join(`\0`);(0,U.useEffect)(()=>{E.available&&E.send({type:`fs.watch`,payload:{paths:Na,owner:`app`}})},[Pa,o]);let Fa=Xv(Wn)===`files`?Zv(Wn):``;(0,U.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:Fa||null}})},[Fa]),(0,U.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=J.current.tabs.filter(e=>Xv(e)===`files`&&n(Zv(e),r)),a=J.current.tabs.filter(e=>{let t=Zv(e);return Xv(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){lt(r);for(let e of a){let t=J.current.tabs.find(t=>t.id===e.id),i=t?Zv(t):``;t&&Xv(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Z(e.id,i,!0)}i.length!==0&&me(r,!1,Yn).then(e=>{let t=t=>Ur({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=J.current.tabs.find(e=>e.id===r.id);i&&Xv(i)===`files`&&n(Zv(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=J.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&Xv(i)===`files`&&n(Zv(i),e.path)&&Y(r.id,()=>({listing:t(i.listing??void 0)}))},300):Y(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[Yn,Z,Y,Ur]);let Ia=W.index>0,La=W.index<W.history.length-1,Ra=(e,t)=>{let r=ey(e,Gn),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,Q.jsx)(tc,{platform:D?.platform,confirmDelete:z?.confirmDelete??at().confirmDelete,cutPaths:En,previewVideoAudio:z?.previewVideoAudio??at().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??at().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?kt:Mt,onActivate:()=>Lt(t?`primary`:`secondary`),enableShortcuts:(!Vn||(t?It===`primary`:It===`secondary`))&&(!a||o),error:e.error,find:e.id===Wn.id?{...P,currentPath:dr<0?null:ur[dr]}:void 0,selectMatchesToken:e.id===Wn.id?Te:0,imageStripHeight:ar,listing:e.listing,loading:e.loading,onImageStripHeight:ya,readOnly:a&&!o||As(e.listing?.path??``),onOpen:(t,n)=>{n?li(t):Z(e.id,t)},onOpenFile:(t,n)=>{As(t)?Fs(t).catch(e=>void je(ny(e))):S(t)?z?.archiveHandler??at().archiveHandler?n?li(t):Z(e.id,t):Ae(t):y(t)?(async()=>{let e=await Ce(t,R.current,ay(t));if(!e.path&&ve(e.error)){let n=p(t),r=_e(n);r&&qe(n);let i=await Ze(n,!!r);i&&(xe(n,i),e=await Ce(t,R.current,i))}e.path?Ae(e.path):e.error&&je(e.error)})():Ae(t)},onRefresh:()=>{let t=e.listing?.path;t&&ui(t)},onLoadMore:()=>void Xr(e.id),onLoadRest:()=>void Qr(e.id),onEnsureComplete:()=>void ti(e.id),selectAllToken:e.id===Wn.id?$r:0,onRename:di,onSelectionCountChange:t?Ri:zi,onSetTags:(t,n,r)=>ba(e.id,t,n,r),selectionMenuRequest:t?Xt.primary:Xt.secondary,onSort:t=>xa(e.id,t),onPaste:sa,onClipboardChanged:()=>void ta(),onTransfer:ua,onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),openOnSingleClick:z?.openOnSingleClick??at().openOnSingleClick,pendingRename:Qt&&t===(It===`primary`)&&n(Qt.directory,e.listing?.path??``)?Qt.path:null,pendingRenameToken:Qt?.token??0,refreshToken:xt,shortcuts:B,showCheckboxes:z?.showCheckboxes??at().showCheckboxes,showImages:rr,view:r})},za=P.open&&(0,Q.jsx)(bm,{current:dr,focusToken:be,matchCase:P.matchCase,mode:P.mode,onClose:fr,onMatchCase:()=>fe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>fe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>br(1),onPrevious:()=>br(-1),onQuery:e=>fe(t=>({...t,query:e})),onRegex:()=>fe(e=>({...e,regex:!e.regex})),query:P.query,regex:P.regex,total:ur.length,onSelectMatches:ur.length>0?()=>Ee(e=>e+1):void 0}),Ba=G===`files`&&y(Rn),Va=Ba&&x(Rn),Ua=Ba&&W.listing?.archiveEncrypted===!0,Wa=async(t,n,r=!1)=>{let i=p(t),a=await ge(i,n,R.current,ay(i),r);if(!a.ok&&ve(a.error)){let e=_e(i);e&&qe(i);let t=await Ze(i,!!e);t&&(xe(i,t),a=await ge(i,n,R.current,t,r))}a.ok?(ui(n),ce(),Z(W.id,n,!0)):je(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Ga=async(t,n,r)=>{let i=await Qn(t,n,r);i.ok?r&&!i.pinned&&je(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):je(i.error??e(`could_not_add_the_shortcut`))},Ka=async t=>{await ft(t)?(a(t),Z(W.id,t)):je(e(`this_file_could_not_be_opened_as_an_archive`))},qa=async(e,t)=>{let r=p(e),i=ry(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await ni(i);e&&await Wa(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,Rn)?W.listing?.entries??[]:(await me(r,!1,!1,R.current,ay(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${iy(r)}`:i;await Wa(r,l,a)},Ja=async e=>{Ba&&await qa(Rn,e)},Ya=async()=>{Ba&&await qa(Rn,`choose`)},Xa=(0,Q.jsxs)(my,{children:[(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goBack),disabled:!Ia,onClick:e=>{W.index>0&&Pr(e)?li(W.history[W.index-1]):Hi()},onContextMenu:e=>{W.index<=0||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:W,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(dn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goForward),disabled:!La,onClick:e=>{W.index<W.history.length-1&&Pr(e)?li(W.history[W.index+1]):Ui()},onContextMenu:e=>{W.index>=W.history.length-1||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:W,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Yt,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goUp),disabled:G!==`files`||!zn,onClick:e=>{zn&&(Pr(e)?li(zn):bi(zn))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(Rt,{})}),(0,Q.jsx)(Dm,{focusToken:vt,icon:or,label:G===`files`?void 0:e(Ku[G]),onContextMenu:G===`files`?(e,t,n)=>Wt({x:t,y:n,path:e}):void 0,onNavigate:bi,path:G===`files`?Rn:Ln}),G===`files`&&(!Ba||Va)&&(0,Q.jsx)(hy,{onClick:e=>Ii(e,Rn,()=>void Z(W.id,Rn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(sn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.find),onClick:()=>G===`files`?pr():mr(),title:e(`search`),type:`button`,children:(0,Q.jsx)(en,{})}),qt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(jv,{}),(0,Q.jsx)(hy,{onClick:e=>Bi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]}),(0,Q.jsx)(`span`,{ref:mn,style:{display:`contents`}}),Ba&&(0,Q.jsxs)(gy,{children:[(0,Q.jsx)(jv,{}),Ua&&(0,Q.jsxs)(_y,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(un,{size:12}),e(`encrypted`)]}),(0,Q.jsx)(hy,{onClick:()=>void Ya(),onContextMenu:e=>{e.preventDefault(),Vt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Q.jsx)(rn,{})}),(0,Q.jsx)(yi,{icon:(0,Q.jsx)(St,{size:15}),onChange:e=>{let t=Number(e);Xe(t),R.current=t,Ba&&Z(W.id,Rn,!0)},options:Jv.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Jv.find(e=>e.value===String(Ye))?.label??`auto`)}`,value:String(Ye)})]})]}),Za=Oe.open?{...Oe,index:Ve}:null,Qa=t=>{let n=Zu(t);return n?e(Ku[n]):Jr($n,t,ed(t)||e(`files`))};return(0,Q.jsx)(Kr,{value:$n,children:(0,Q.jsxs)(uy,{$rounded:ae,children:[(0,Q.jsx)(kd,{settings:z,theme:ot}),(0,Q.jsx)(G_,{activeId:W.id,closedTabs:yn,onClose:gi,onNewTab:()=>li(),onRestoreClosed:vi,onReorder:Sa,onTransferToTab:ua,onSelect:c,onViewChange:ga,onColumns:_a,onShowImages:va,showImages:rr,tasks:tn,onClearTasks:da,activityOpen:an,onActivityOpenChange:on,panel:cn,onPanelChange:ln,trayCount:kn.length+xn.length,trayVisible:Dn,onToggleTray:la,split:Vn,canSplit:G===`files`,onToggleSplit:Si,details:wt,canDetails:G===`files`||G===`recycle`||G===`gallery`,onToggleDetails:()=>Tt(e=>!e),currentFolder:G===`files`&&!As(Rn)?Rn:``,shortcuts:B,view:qn,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Xv(n),i=Zv(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?Zv(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?qr($n,i):void 0,archive:r===`files`&&y(i),split:!!a,title:r===`files`?Jr($n,i,v(i)||e(`files`)):e(Ku[r]),partner:a?{title:Jr($n,o,v(o)||e(`files`)),place:qr($n,o)}:void 0}})}),(0,Q.jsxs)(dy,{children:[(0,Q.jsx)(Um,{activeKind:G,asideRef:fn,currentPath:G===`files`?Ln:``,drives:w,historyVersion:dt,onNavigate:bi,onOpenView:pi,homePath:h.find(e=>e.kind===`home`)?.path??``,places:h,recent:Qe,recentLimit:et,version:ht}),(0,Q.jsxs)(fy,{children:[(0,Q.jsxs)(Cy,{children:[(0,Q.jsxs)(wy,{children:[G!==`files`&&Xa,(0,Q.jsx)(py,{children:(0,Q.jsxs)(U.Suspense,{fallback:null,children:[G!==`files`&&Oe.open&&(0,Q.jsx)(bm,{current:Ve,focusToken:Le,matchCase:Oe.matchCase,mode:Oe.mode,onClose:hr,onMatchCase:()=>Ie(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ie(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>vr(1),onPrevious:()=>vr(-1),onQuery:e=>Ie(t=>({...t,query:e})),onRegex:()=>Ie(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Oe.query,regex:Oe.regex,total:Ue,onSelectMatches:G===`gallery`||G===`recycle`?()=>Ee(e=>e+1):void 0}),G===`files`?Vn&&K?(0,Q.jsxs)(yy,{ref:Pi,children:[(0,Q.jsxs)(by,{style:{flex:f},children:[(0,Q.jsxs)(vy,{$active:It===`primary`,onPointerDown:()=>Lt(`primary`),children:[(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goBack),disabled:!Ia,onClick:e=>{let t=W.index-1;t<0||(Pr(e)?li(W.history[t]):ci(W.id,W.history[t],t))},onContextMenu:e=>{W.index<=0||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:W,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(dn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goForward),disabled:!La,onClick:e=>{let t=W.index+1;t>=W.history.length||(Pr(e)?li(W.history[t]):ci(W.id,W.history[t],t))},onContextMenu:e=>{W.index>=W.history.length-1||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:W,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Yt,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goUp),disabled:!zn,onClick:e=>{zn&&(Pr(e)?li(zn):Z(W.id,zn))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(Rt,{})}),(0,Q.jsx)(Dm,{focusToken:It===`primary`?vt:void 0,onContextMenu:(e,t,n)=>Wt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?li(e):void Z(W.id,e),path:Rn}),(0,Q.jsx)(hy,{onClick:e=>Ii(e,Rn,()=>void Z(W.id,Rn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(sn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.find),onClick:pr,title:e(`search`),type:`button`,children:(0,Q.jsx)(en,{})}),qt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(jv,{}),(0,Q.jsx)(hy,{onClick:e=>Bi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]})]}),Ra(W,!0),It===`primary`&&za]}),(0,Q.jsx)(xy,{onDoubleClick:()=>m(.5),onPointerDown:Fi,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(by,{$enter:!0,style:{flex:1-f},children:[(0,Q.jsxs)(vy,{$active:It===`secondary`,onPointerDown:()=>Lt(`secondary`),children:[(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goBack),disabled:K.index<=0,onClick:e=>{let t=K.index-1;t<0||(Pr(e)?li(K.history[t]):ci(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(dn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goForward),disabled:K.index>=K.history.length-1,onClick:e=>{let t=K.index+1;t>=K.history.length||(Pr(e)?li(K.history[t]):ci(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Ht({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Yt,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.goUp),disabled:!Un,onClick:e=>{Un&&(Pr(e)?li(Un):Z(K.id,Un))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(Rt,{})}),(0,Q.jsx)(Dm,{focusToken:It===`secondary`?vt:void 0,onContextMenu:(e,t,n)=>Wt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?li(e):void Z(K.id,e),path:Hn}),(0,Q.jsx)(hy,{onClick:e=>Ii(e,Hn,()=>void Z(K.id,Hn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(sn,{})}),(0,Q.jsx)(hy,{"data-shortcut":Lr(B.find),onClick:pr,title:e(`search`),type:`button`,children:(0,Q.jsx)(en,{})}),qt.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(jv,{}),(0,Q.jsx)(hy,{onClick:e=>Bi(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(bt,{})})]})]}),Ra(K,!1),It===`secondary`&&za]})]}):(0,Q.jsxs)(Q.Fragment,{children:[Xa,(0,Q.jsxs)(Sy,{children:[Ra(W,!0),za]})]}):G===`home`?(0,Q.jsx)(Rv,{platform:D?.platform,drives:w,find:Za,historyVersion:dt,onSearchMatches:Ge,homePath:h.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Oa,onHistoryChanged:()=>pt(e=>e+1),onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),settingsVersion:ht,theme:ot,onOpen:bi,onLayoutChanged:Ea,onPlacesChanged:C,onRecentCleared:Da,places:h,recent:Qe,recentLimit:et,visibilityVersion:xt}):G===`settings`?(0,Q.jsx)(zv,{appInfo:D,find:Za,focusSection:M,onSearchMatches:Ge,onSettingsChanged:Ea}):G===`gallery`?(0,Q.jsx)(Bv,{platform:D?.platform,toolbarSlot:pn,onStatusChange:gn,confirmDelete:z?.confirmDelete??at().confirmDelete,find:Za,onSearchMatches:Ge,openOnSingleClick:z?.openOnSingleClick??at().openOnSingleClick,onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??at().showCheckboxes,selectMatchesToken:Te,onPreviewChange:Ti,view:qn}):(0,Q.jsx)(Vv,{find:Za,toolbarSlot:pn,onStatusChange:gn,onOpenLocation:bi,onShowDetails:()=>Tt(!0),platform:D?.platform,selectMatchesToken:Te,onPreviewChange:Ei})]})},G)]}),(G===`files`||G===`gallery`||G===`recycle`)&&(0,Q.jsx)(pa,{emptyNote:e(`nothing_selected`),info:ki,onWidth:Ci,open:wt,selectionNote:Ai,videoAudio:z?.previewVideoAudio??at().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??at().previewVideoAutoplay,width:Et})]}),(0,Q.jsxs)(ky,{children:[(0,Q.jsx)(`span`,{children:ji}),D?(0,Q.jsxs)(Ty,{children:[(0,Q.jsx)(Nu,{}),Ni&&(0,Q.jsx)(Gl,{git:Ni}),(0,Q.jsxs)(`span`,{children:[`v`,D.version,` · `,D.platform]}),D.debug&&(0,Q.jsx)(Oy,{children:`debug`}),A?.available&&(0,Q.jsxs)(Ey,{onClick:e=>{N(`updates`),pi(`settings`,Pr(e))},title:e(`version_version_is_available`,{version:A.latest}),type:`button`,children:[(0,Q.jsx)(Dy,{}),e(`update_available`)]})]}):(0,Q.jsxs)(Ty,{children:[Ni&&(0,Q.jsx)(Gl,{git:Ni}),(0,Q.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Q.jsx)(es,{clipboardItems:xn,clipboardMove:Cn,currentDirectory:G===`files`?Ln:``,items:kn,onAdd:e=>void Ji(e),onClear:Qi,onClose:()=>On(!1),onCopyToClipboard:e=>void na(e),onPosition:ca,onRemove:Yi,onTransfer:ua,position:Pn,visible:Dn}),V&&(0,Q.jsx)(hi,{creationOnly:!0,directory:V.directory,menu:{x:V.x,y:V.y,paths:[],background:!0},onClose:()=>zt(null),onCreateFile:e=>void Vi(e),onCreateFolder:e=>void Vi(null,e),shortcuts:B}),Ut&&(0,Q.jsx)(hi,{allowCompression:!0,directory:ry(Ut.path)??Ut.path,menu:{x:Ut.x,y:Ut.y,paths:[Ut.path]},onAddToTray:e=>void Ji(e),onAddFavorite:e=>void Xi(e),onRemoveFavorite:e=>void Zi(e),favoritePaths:ct,onExtractArchive:(e,t)=>void qa(e,t),onOpenAsArchive:e=>void Ka(e),onAddToStartMenu:(e,t,n)=>void Ga(e,t,n),onArchiveCreated:e=>{e&&ui(ry(Ut.path)??Ut.path)},onClose:()=>Wt(null),onCompressTo:(e,t)=>Kt({paths:e,name:t}),onCopy:(e,t)=>void Jn(e,t),onDelete:e=>void nr(e,!1).then(()=>ui(ry(Ut.path)??Ut.path)),onOpen:(e,t)=>t?li(e):void Z(W.id,e),onOpenFile:e=>void Ae(e),onPaste:e=>void tr(e).then(t=>{t.ok&&ui(e)}),onRefresh:()=>ui(Ut.path),shortcuts:B,target:{path:Ut.path,isDirectory:!0}}),Gt&&(0,Q.jsx)(Mi,{initialDirectory:ry(Ut?.path??Rn)??Rn,initialName:Gt.name,onCancel:()=>Kt(null),onCompress:async e=>{let t=await xr(Gt.paths,e);return!t.ok&&t.error&&je(t.error),t.ok}}),H&&(0,Q.jsx)(Ne,{items:[{label:Qa(H.tab.history[H.tab.index]??``),icon:(0,Q.jsx)($u,{location:H.tab.history[H.tab.index]??``}),tooltip:H.tab.history[H.tab.index]??``,disabled:!0,onSelect:()=>void 0},...H.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>H.direction===`back`?e<H.tab.index:e>H.tab.index).sort((e,t)=>H.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Qa(e),icon:(0,Q.jsx)($u,{location:e}),tooltip:e,onSelect:()=>{let n=H.tab;Ht(null),ci(n.id,e,t)}}))],onClose:()=>Ht(null),x:H.x,y:H.y}),Bt&&(0,Q.jsx)(Ne,{items:[{label:e(`extract_here`),onSelect:()=>void Ja(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ja(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ja(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ja(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ja(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ja(`auto-delete`)}],onClose:()=>Vt(null),x:Bt.x,y:Bt.y}),jn&&(0,Q.jsx)(Pd,{action:jn.prompt.action,delaySeconds:jn.prompt.delaySeconds,hits:jn.prompt.hits,onCancel:()=>{jn.resolve(!1),Mn(null)},onConfirm:()=>{jn.resolve(!0),Mn(null)},permanent:jn.prompt.permanent},jn.id),(0,Q.jsx)(Qd,{}),(0,Q.jsx)(um,{}),(0,Q.jsx)(lm,{}),oe&&(0,Q.jsx)(uf,{request:oe}),ue&&(0,Q.jsx)(Fp,{conflicts:ue.conflicts,move:ue.move,defaultAction:z?.conflictDefaultAction??at().conflictDefaultAction,remember:z?.conflictRememberChoice??at().conflictRememberChoice,onResolve:e=>{ue.resolve(e),de(null)}}),u&&(0,Q.jsx)(bv,{code:u.code,deviceName:u.deviceName,onAccept:()=>{Ds(u.requestId,!0),d(null)},onReject:()=>{Ds(u.requestId,!1),d(null)}}),(0,Q.jsx)(dv,{}),(0,Q.jsx)(te,{})]})})}var uy=A.div`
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
`,dy=A.div`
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
`,fy=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,py=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${Le}
`,my=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,hy=Av,gy=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,_y=A.span`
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
`,vy=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,yy=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,by=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?$e:``}
`,xy=A.div`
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
        ${Ve}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Sy=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Cy=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,wy=A.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ty=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Ey=A.button`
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
`,Dy=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Oy=A.span`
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
`,ky=A.footer`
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
`;async function Ay(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=ne()?`dark`:`light`;var jy=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,jy),window.addEventListener(`pagehide`,ot);var My=document.getElementById(`root`),Ny=new URLSearchParams(window.location.search).get(`picker`),Py=Ny===`folder`||Ny===`file`||Ny===`save`?(0,U.lazy)(()=>Lv(()=>import(`./PickerWindow-RKZR69cc.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,5,8,0,6]))):null,Fy=Py===null?Promise.resolve(null):Ay().catch(()=>null);if(My){let e=e=>{dt(),(0,Dn.createRoot)(My).render((0,Q.jsx)(U.StrictMode,{children:(0,Q.jsx)(O,{children:Py===null?(0,Q.jsx)(ly,{}):(0,Q.jsx)(U.Suspense,{fallback:null,children:(0,Q.jsx)(Py,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Ny===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Ny===`save`})})})}))};Promise.all([Qe().catch(()=>null),Fy]).then(([t,n])=>{t!==null&&(Er(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{qr as $,Ls as A,Go as B,$u as C,zs as D,Ks as E,Rs as F,La as G,po as H,Vs as I,yi as J,Wa as K,Ws as L,Es as M,Ts as N,Is as O,Hs as P,Qr as Q,Os as R,cd as S,tc as T,ro as U,No as V,Ga as W,ri as X,hi as Y,ni as Z,dd as _,jn as _t,yv as a,Or as at,hd as b,An as bt,Um as c,Pr as ct,lm as d,cr as dt,Z as et,Fp as f,ir as ft,Od as g,In as gt,Pd as h,Nn as ht,gv as i,Ar as it,Bs as j,Us as k,Dm as l,Jn as lt,Qd as m,kn as mt,Av as n,Dr as nt,O_ as o,kr as ot,of as p,Mn as pt,Ha as q,jv as r,Ir as rt,E_ as s,Y as st,Lv as t,Fr as tt,bm as u,er as ut,ud as v,Pn as vt,td as w,gd as x,fd as y,W as yt,Ms as z};