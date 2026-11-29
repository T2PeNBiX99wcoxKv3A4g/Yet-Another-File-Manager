const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-DGXvyFoW.js","assets/dist-Ct-XC0S-.js","assets/selectionMenu-CYfdatC1.js","assets/theme-C8KR5QIf.js","assets/theme--y6MTsAR.css","assets/Icons-DVNseQq_.js","assets/textSearch-DC4W4xzS.js","assets/SettingsView-B1l88618.js","assets/GalleryView-DegYAsbJ.js","assets/RecycleView-D6gAcgJB.js","assets/PickerWindow-RwSPTc_a.js"])))=>i.map(i=>d[i]);
import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,f as u,h as d,k as f,l as p,m,p as h,r as g,s as _,u as v,v as y,w as b,x,y as S}from"./theme-C8KR5QIf.js";import{A as C,C as w,N as ee,S as T,T as E,_ as D,b as O,g as te,i as k,k as A,m as ne,p as re,r as ie,u as j,v as ae,y as M}from"./dist-Ct-XC0S-.js";import{A as oe,At as se,C as ce,D as le,Dt as ue,E as de,Et as fe,Ft as pe,G as N,H as P,It as me,J as he,L as F,Lt as ge,Mt as _e,Nt as ve,O as ye,Ot as be,P as I,Pt as xe,Q as Se,R as Ce,Rt as we,S as Te,St as Ee,T as De,Tt as Oe,U as L,V as ke,W as Ae,Y as je,Z as Me,_ as Ne,_t as Pe,a as Fe,at as Ie,b as Le,bt as Re,c as ze,ct as Be,d as Ve,et as He,f as Ue,g as We,h as Ge,ht as Ke,i as qe,it as Je,jt as Ye,k as Xe,kt as R,l as Ze,lt as Qe,m as $e,mt as et,o as tt,p as nt,q as rt,s as it,t as z,tt as at,u as ot,ut as B,v as st,vt as ct,w as lt,wt as ut,x as dt,y as ft,z as pt}from"./selectionMenu-CYfdatC1.js";import{$ as mt,A as V,B as ht,C as gt,E as _t,F as vt,G as yt,I as bt,J as xt,K as St,L as Ct,M as H,N as wt,O as Tt,P as Et,R as Dt,S as Ot,St as kt,T as At,U as jt,V as Mt,X as Nt,Y as Pt,Z as Ft,_ as It,_t as U,a as Lt,at as Rt,b as zt,c as Bt,ct as Vt,d as Ht,dt as Ut,et as Wt,f as Gt,ft as Kt,g as qt,h as Jt,ht as Yt,i as Xt,it as Zt,j as Qt,k as $t,l as en,lt as tn,m as nn,mt as rn,n as an,nt as on,o as sn,ot as cn,p as ln,pt as un,q as dn,r as fn,rt as pn,s as mn,st as hn,t as gn,tt as _n,u as vn,ut as yn,v as W,vt as bn,w as xn,x as Sn,xt as Cn,y as wn,yt as Tn,z as En}from"./Icons-DVNseQq_.js";var G=ee(C(),1),Dn=r(),On={managed:0,private:0,workingSet:0,available:0};async function kn(){return E.available?await E.request(`app.memory`):On}async function An(){return E.available?await E.request(`app.memory.trim`):On}async function jn(){E.available&&await E.request(`app.openCrashDumps`)}var Mn={registered:!1,pathMatches:!1,registeredPath:null};async function Nn(){return E.available?await E.request(`app.scheme`):Mn}async function Pn(e){return E.available?await E.request(`app.scheme.set`,{enabled:e}):Mn}var Fn={supported:!1,mode:`none`,active:!1,error:null};async function In(){return E.available?await E.request(`app.startup`):Fn}async function K(e){return E.available?await E.request(`app.startup.set`,{mode:e}):Fn}var q=null,Ln=new Set;function Rn(e){q=e,Ln.forEach(e=>e(q))}function zn(){q=null,Ln.forEach(e=>e(null))}function Bn(){let[e,t]=(0,G.useState)(q);return(0,G.useEffect)(()=>(Ln.add(t),()=>{Ln.delete(t)}),[]),e}async function J(e){return E.available?(await E.request(`fs.operation.properties.info`,{paths:[e]}))?.[0]??null:null}async function Vn(e){return E.available?await E.request(`fs.operation.properties.hash`,{path:e}):null}async function Hn(e){return E.available?await E.request(`fs.operation.properties.edit`,e):{ok:!1,error:null}}async function Un(e){return E.available?await E.request(`fs.operation.properties.details`,{path:e}):null}async function Wn(e){return E.available?(await E.request(`fs.operation.properties.details.set`,e))?.ok!==!1:!1}var Gn=null;function Kn(e){Gn=e}function qn(e,t){return e.length===0||!Gn?Promise.resolve([]):new Promise(n=>Gn?.({conflicts:e,move:t,resolve:n}))}async function Jn(e,t=!1){return!E.available||e.length===0?!1:(await E.request(t?`fs.clipboard.cut`:`fs.clipboard.copy`,{paths:e})).ok}async function Yn(){return E.available?(await E.request(`fs.clipboard.hasFiles`)).hasFiles:!1}async function Y(){return E.available?await E.request(`fs.clipboard.files`):{entries:[],move:!1,sequence:0}}async function Xn(e,t,n,r){if(!E.available||e.length===0)return{ok:!1,error:`nothing_to_transfer`,created:[]};if(!r){let i=await Qn(e,t,n);if(i.length>0){let e=await qn(i,n);if(e===null)return{ok:!1,error:null,created:[],cancelled:!0};r=e}}return await $n({action:n?`move`:`write`},i=>E.request(`fs.operation.transfer`,{paths:e,target:t,move:n,decisions:r??null,confirm:i}),e=>({ok:e.ok,error:e.error,created:e.created}),()=>({ok:!1,error:null,created:[],cancelled:!0}))}async function Zn(e,t,n){return E.available?await E.request(`fs.shell.startMenu`,{path:e,scope:t,pin:n}):{ok:!1,path:null,pinned:!1,error:null}}async function Qn(e,t,n){return!E.available||e.length===0?[]:(await E.request(`fs.operation.transfer.conflicts`,{paths:e,target:t,move:n})).conflicts??[]}async function $n(e,t,n,r){let i=await t();for(let n=0;n<2&&i.required&&i.token&&i.protected?.length;n++){if(!await ge({hits:i.protected,delaySeconds:i.delaySeconds??5,action:e.action,permanent:e.permanent}))return r();i=await t(i.token)}return n(i)}async function er(e){return!E.available||e.length===0?[]:(await E.request(`fs.paths.info`,{paths:e})).entries}async function tr(e,t=!1,n){if(!E.available)return{ok:!1,created:[]};if(!n){let t=await Y(),r=t.entries.filter(e=>e.exists).map(e=>e.path);if(r.length>0){let i=await Qn(r,e,t.move);if(i.length>0){let e=await qn(i,t.move);if(e===null)return{ok:!1,created:[],cancelled:!0};n=e}}}return await $n({action:t?`move`:`write`},t=>E.request(`fs.clipboard.paste`,{directory:e,decisions:n??null,confirm:t}),e=>({ok:e.ok,created:e.created??[]}),()=>({ok:!1,created:[],cancelled:!0}))}async function nr(e,t=!1,n=!1){if(!E.available||e.length===0)return{ok:!1,error:null};let r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n}),i=!1;for(let a=0;a<2&&r.required&&r.token&&r.protected?.length;a++){if(!await ge({hits:r.protected,delaySeconds:r.delaySeconds??5,action:`delete`,permanent:t})){i=!0;break}r=await E.request(`fs.operation.delete`,{paths:e,permanent:t,runningConfirmed:n,confirm:r.token})}return i?{...r,ok:!1,cancelled:!0}:r}async function rr(e,t){return E.available?await $n({action:`rename`},n=>E.request(`fs.operation.rename`,{path:e,name:t,confirm:n}),e=>({ok:e.ok,path:e.path,error:e.error}),()=>({ok:!1,path:null,error:null,cancelled:!0})):{ok:!1,path:null,error:`Renaming needs the desktop app.`}}async function ir(e,t=!1){return E.available?await E.request(`fs.operation.newFolder`,{directory:e,caseSensitive:t}):{ok:!1,path:null,error:`Creating folders needs the desktop app.`}}async function ar(e){if(!E.available)return null;let t=await E.request(`fs.caseSensitive.get`,{path:e});return t.ok?t.enabled:null}async function or(e,t){return E.available?await E.request(`fs.caseSensitive.set`,{path:e,enabled:t}):{ok:!1,enabled:t,error:`Case-sensitive folders need the desktop app.`}}async function sr(e,t,n){return E.available?await E.request(`fs.link.create`,{kind:e,source:t,link:n}):{ok:!1,link:null,error:`Creating links needs the desktop app.`}}async function cr(e,t){return E.available?await E.request(`fs.operation.newFile`,{directory:e,extension:t}):{ok:!1,path:null,error:`Creating files needs the desktop app.`}}async function lr(e){if(!E.available||e.length===0)return;let t=await E.request(`fs.operation.properties`,{paths:e});!t.system&&t.items?.length&&Rn({items:t.items,canUseSystemSheet:!!t.canUseSystemSheet})}async function ur(e){E.available&&e.length!==0&&await E.request(`fs.operation.systemProperties`,{paths:e})}async function dr(e){return!E.available||e.length===0?{ok:!1,error:null}:await E.request(`fs.share`,{paths:e})}async function fr(e){E.available&&await E.request(`fs.operation.openWith`,{path:e})}async function pr(e){E.available&&await E.request(`fs.operation.terminal`,{path:e})}async function mr(e){return E.available?await E.request(`fs.openWith.programs`,{path:e}):{recommended:[],other:[]}}async function hr(e,t){return E.available?(await E.request(`fs.openWith.program`,{filePath:e,programPath:t})).ok:!1}async function gr(){return E.available?await E.request(`fs.history.undo`):{ok:!1,error:`Undo needs the desktop app.`,paths:[]}}async function _r(){return E.available?await E.request(`fs.history.redo`):{ok:!1,error:`Redo needs the desktop app.`,paths:[]}}async function vr(e){E.available&&await E.request(`fs.operation.showInExplorer`,{path:e})}async function yr(e){return!E.available||e.length===0?{verbs:[],safe:!0}:await E.request(`shell.verbs`,{paths:e})}async function br(e,t,n,r){E.available&&e.length!==0&&await E.request(`shell.invoke`,{paths:e,safe:t,verb:n,offset:r})}async function xr(e,t){return!E.available||e.length===0?{ok:!1,path:null,error:`Compressing needs the desktop app.`}:await E.request(`fs.operation.compress`,{...t,paths:e})}async function Sr(){return E.available?(await E.request(`app.tasks`)).tasks:[]}async function Cr(){E.available&&await E.request(`app.tasks.clear`)}async function wr(e,t){return E.available?(await E.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Tr(e,t=null){E.available&&e&&await E.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}var X={};function Er(e){let t={};for(let[n,r]of Object.entries(e??{}))t[n]=Or(r);X=t,Nr=Mr(X,`openInNewTab`)}function Dr(){return{...X}}function Or(e){return(e??``).split(`|`).map(e=>e.trim()).filter(Boolean)}function kr(e){return e.join(`|`)}function Ar(e){let t={};for(let[n,r]of Object.entries(e))t[n]=kr(r);return t}function jr(e){let t={...X};for(let[n,r]of Object.entries(e??{}))n in t&&(t[n]=Or(r));return t}function Z(e,t,n){return e[t]?.includes(n)??!1}function Mr(e,t){return e[t]?.[0]??``}var Nr=``;function Pr(e){Nr=e.trim()}function Fr(e){let t=Nr.split(`+`).filter(Boolean);return t.length!==0&&t.every(t=>t===`ctrl`?e.ctrlKey:t===`alt`?e.altKey:t===`shift`&&e.shiftKey)}function Ir(e){let t=[];e.ctrlKey&&t.push(`ctrl`),e.altKey&&t.push(`alt`),e.shiftKey&&t.push(`shift`),e.metaKey&&t.push(`meta`);let n=e.key.toLowerCase();return n!==`control`&&n!==`alt`&&n!==`shift`&&n!==`meta`&&t.push(n===` `?`space`:n),t.join(`+`)}function Lr(e){return e.split(`+`).filter(Boolean).map(e=>zr[e]??(e.length===1?e.toUpperCase():e.charAt(0).toUpperCase()+e.slice(1))).join(` + `)}function Rr(e){return(e??[]).filter(Boolean).map(Lr).join(` / `)}var zr={arrowleft:`←`,arrowright:`→`,arrowup:`↑`,arrowdown:`↓`,backspace:`Backspace`,delete:`delete`,enter:`Enter`,escape:`Esc`,space:`Space`,tab:`Tab`};function Br(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName):!1}var Vr=[{kind:`image`,label:`images`},{kind:`video`,label:`videos`},{kind:`document`,label:`documents`},{kind:`audio`,label:`audio`},{kind:`design`,label:`design_files`}],Hr={image:new Set([`.jpg`,`.jpeg`,`.png`,`.gif`,`.webp`,`.bmp`,`.avif`,`.heic`,`.heif`,`.tif`,`.tiff`,`.svg`,`.ico`,`.tga`,`.dds`,`.hdr`,`.exr`,`.pcx`,`.dib`,`.jxl`,`.jpe`,`.jfif`,`.apng`]),video:new Set([`.mp4`,`.m4v`,`.mov`,`.wmv`,`.avi`,`.mkv`,`.webm`,`.mpg`,`.mpeg`,`.3gp`,`.3g2`,`.ts`,`.m2ts`,`.mts`,`.flv`,`.ogv`,`.asf`,`.vob`,`.rm`,`.rmvb`]),document:new Set([`.pdf`,`.xps`,`.oxps`,`.doc`,`.docx`,`.xls`,`.xlsx`,`.ppt`,`.pptx`,`.odt`,`.ods`,`.odp`]),audio:new Set([`.mp3`,`.m4a`,`.aac`,`.flac`,`.wav`,`.ogg`,`.oga`,`.opus`,`.wma`]),design:new Set([`.psd`,`.psb`,`.ai`,`.eps`])};function Ur(e){let t=Gr(e);for(let{kind:e}of Vr)if(Hr[e].has(t))return e;return null}function Wr(e){return Ur(e)!==null}function Gr(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t).toLowerCase():``}var Kr=(0,G.createContext)({places:{},useIcons:!1}),qr=Kr.Provider;function Q(){return(0,G.useContext)(Kr)}function Jr(e,t){return e.places[i(t)]}function Yr(e,t,n){return Jr(e,t)?.name||n}var $=w(),Xr={file:Qt,folder:H,text:bn,code:qt,image:jt,video:Cn,audio:sn,archive:an,pdf:_n,executable:Tt,font:wt,database:Sn,config:It,spreadsheet:un,presentation:hn,document:gt},Zr={".png":`image`,".jpg":`image`,".jpeg":`image`,".gif":`image`,".webp":`image`,".bmp":`image`,".svg":`image`,".ico":`image`,".avif":`image`,".tif":`image`,".tiff":`image`,".mp4":`video`,".mkv":`video`,".avi":`video`,".mov":`video`,".webm":`video`,".wmv":`video`,".flv":`video`,".m4v":`video`,".mpg":`video`,".mpeg":`video`,".mp3":`audio`,".flac":`audio`,".wav":`audio`,".ogg":`audio`,".m4a":`audio`,".aac":`audio`,".wma":`audio`,".opus":`audio`,".zip":`archive`,".rar":`archive`,".7z":`archive`,".tar":`archive`,".gz":`archive`,".bz2":`archive`,".xz":`archive`,".zst":`archive`,".iso":`archive`,".cs":`code`,".js":`code`,".mjs":`code`,".ts":`code`,".tsx":`code`,".jsx":`code`,".py":`code`,".java":`code`,".kt":`code`,".rs":`code`,".go":`code`,".c":`code`,".h":`code`,".cpp":`code`,".hpp":`code`,".csproj":`code`,".sln":`code`,".json":`code`,".xml":`code`,".yml":`code`,".yaml":`code`,".toml":`code`,".sh":`code`,".ps1":`code`,".bat":`code`,".cmd":`code`,".lua":`code`,".html":`code`,".css":`code`,".scss":`code`,".txt":`text`,".md":`text`,".log":`text`,".rtf":`document`,".pdf":`pdf`,".doc":`document`,".docx":`document`,".odt":`document`,".pages":`document`,".xls":`spreadsheet`,".xlsx":`spreadsheet`,".csv":`spreadsheet`,".ods":`spreadsheet`,".ppt":`presentation`,".pptx":`presentation`,".odp":`presentation`,".exe":`executable`,".msi":`executable`,".com":`executable`,".appimage":`executable`,".dll":`executable`,".lnk":`executable`,".ttf":`font`,".otf":`font`,".woff":`font`,".woff2":`font`,".db":`database`,".sqlite":`database`,".sqlite3":`database`,".mdb":`database`,".ini":`config`,".cfg":`config`,".conf":`config`,".env":`config`,".properties":`config`};function Qr(e){let t=e.lastIndexOf(`.`);return t>0?Zr[e.slice(t).toLowerCase()]??`file`:`file`}function $r({name:e,size:t}){let n=Xr[e??`file`]??Qt;return(0,$.jsx)(n,{size:t})}var ei={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ti(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=e.lastIndexOf(`.`),o=a>0&&a<e.length-1?e.slice(a+1).toUpperCase():``,s=r(ei[Qr(e)]??`file`);return o.length>0?`${o} ${s}`:r(`file`)}async function ni(e,t,n){return E.available?(await E.request(`pick.open`,{mode:e,extensions:t,initial:n},2147483647))?.paths[0]??null:null}function ri(e){return ni(`folder`,[],e??``)}function ii(e){return ni(`file`,e??[],``)}async function ai(e,t){if(!E.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await E.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function oi(e,t=0,n=50){if(!E.available)throw Error(`Git is unavailable in the browser preview.`);return await E.request(`git.log`,{path:e,skip:t,limit:n})}var si=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],ci=null,li=0,ui=new Set;function di(){li+=1;for(let e of ui)e()}function fi(e){return ui.add(e),()=>ui.delete(e)}function pi(){return li}function mi(e){ci=e,di()}function hi(){return(0,G.useSyncExternalStore)(fi,pi,pi),ci}function gi({menu:e,directory:t,target:n,shortcuts:r,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:b,onAddToTray:x,onAddFavorite:C,onRemoveFavorite:w,favoritePaths:ee,onExtractArchive:E,onOpenAsArchive:D,onAddToStartMenu:O,allowCompression:te=!1,platform:k,onCompressTo:A,onArchiveCreated:ne,gitEntries:re,onGitChanged:ie}){let j=T(),ae=hi(),M=y(t),oe=k===`windows`,[se,ce]=(0,G.useState)({verbs:[],safe:!0,loading:!1}),[le,ue]=(0,G.useState)({recommended:[],other:[],loading:!1}),[de,fe]=(0,G.useState)(null),pe=(0,G.useRef)(0),N=(0,G.useRef)(0),P=e?.paths.length===1,me=e?.background?t?[t]:[]:e?.paths??[],he=e?.background?t||null:P&&n?.isDirectory?n.path:null;if((0,G.useEffect)(()=>{if(!e){ce({verbs:[],safe:!0,loading:!1}),ue({recommended:[],other:[],loading:!1});return}let t=++pe.current;ce({verbs:[],safe:!0,loading:oe&&me.length>0&&!M}),oe&&me.length>0&&!M&&yr(me).then(e=>{pe.current===t&&ce({...e,loading:!1})},()=>{pe.current===t&&ce({verbs:[],safe:!0,loading:!1})});let r=++N.current;!M&&P&&n&&oe?(ue({recommended:[],other:[],loading:!0}),mr(n.path).then(e=>{N.current===r&&ue({...e,loading:!1})},()=>{N.current===r&&ue({recommended:[],other:[],loading:!1})})):ue({recommended:[],other:[],loading:!1})},[e,P,n?.path,n?.isDirectory,me.length,M]),(0,G.useEffect)(()=>{if(!e||M||!he){fe(null);return}let t=!0;return ar(he).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,he,M]),!e)return null;let F=[],ge=[],_e=new Set((ee??[]).map(i)),ve=e.background?t?[t]:[]:e.paths,ye=ve.length>0&&ve.every(e=>_e.has(i(e))),be=()=>n?I(n.path,n.isDirectory):`Archive`,I=(e,t)=>{let n=v(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},xe=async(e,n=be())=>{let r=await xr(e,{directory:t,name:n,format:`zip`,level:5});r.ok&&r.path?ne?.(r.path,!0):Ne(r.error??j(`could_not_create_the_archive`))},Se=async e=>{try{await navigator.clipboard.writeText(e.join(`
`))}catch{}},Ce=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),we=e=>Ce.get(v(e).toLowerCase())??null,Te=async(e,t)=>{let n=await ai(e,t);n.ok?ie?.():Ne(n.error??j(`git_index_change_failed`))},Ee=async()=>{if(!he||de===null)return;let e=await or(he,!de);e.ok?(fe(e.enabled),b?.()):Ne(e.error??j(`could_not_change_the_case_sensitivity`))},De=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await sr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await sr(e,t,`${a}\\${vi(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():Ne(o.error??j(`could_not_create_the_link`))},Oe=async e=>{if(!n)return;let r=await ri(t);r&&await De(e,n.path,r,v(n.path),e.endsWith(`-copy`))},L=async e=>{let n=ae?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let a=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(a&&!r.isDirectory)continue;let o=r.path.replace(/[\\/][^\\/]+$/,``),s=i(o)===i(t);await De(n,r.path,t,v(r.path),a&&!s)}},ke=async()=>{let t=(await er(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&mi({paths:t})},Ae=()=>{let e=ae?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(wn,{size:14}),onSelect:()=>mi(null)},...t?[{label:j(`hard_link`),icon:(0,$.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,$.jsx)(Qt,{size:14}),separatorBefore:!t,onSelect:()=>void L(`symbolic-file`)},...n?[...oe?[{label:j(`directory_junction`),icon:(0,$.jsx)(H,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[]]};if(e.background){if(h&&ge.push({label:j(`new_folder`),icon:(0,$.jsx)(cn,{size:16}),shortcut:Rr(r.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:j(`folder`),icon:(0,$.jsx)(H,{size:14}),onSelect:()=>h(!1)}),!M&&oe&&e.push({label:j(`case_sensitive_folder`),icon:(0,$.jsx)(vn,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...si.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,$.jsx)(Qt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),F.push({label:j(`new`),icon:(0,$.jsx)(cn,{size:14}),children:e,onSelect:()=>void 0})}if(M||F.push({label:j(`create_link`),icon:(0,$.jsx)(Ut,{size:14}),disabled:!ae,children:Ae(),onSelect:()=>void 0}),_)return(0,$.jsx)(Fe,{items:F,onClose:o,quick:ge,x:e.x,y:e.y});!M&&s&&F.push({label:j(`open_in_new_tab`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>s(t,!0)}),F.push({label:j(`copy_as_path`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Se([t])}),x&&F.push({label:j(`add_to_file_tray`),icon:(0,$.jsx)(Ft,{size:14}),onSelect:()=>x([t])}),!M&&(ye?w:C)&&F.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,$.jsx)(ht,{size:14}):(0,$.jsx)(En,{size:14}),onSelect:()=>ye?w?.([t]):C?.([t])}),!M&&de!==null&&F.push({label:j(`case_sensitive_names`),icon:(0,$.jsx)(vn,{size:14}),checked:de,onSelect:()=>void Ee()}),!M&&te&&(F.push({label:j(`open_in_terminal`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>void pr(t)}),F.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(H,{size:14}),separatorBefore:!0,onSelect:()=>void vr(t)})),m&&ge.push({label:j(`paste`),icon:(0,$.jsx)(Wt,{size:16}),disabled:!a,shortcut:Rr(r.paste),onSelect:()=>m(t)}),M||ge.push({label:j(`properties`),icon:(0,$.jsx)(vt,{size:16}),shortcut:Rr(r.properties),onSelect:()=>void lr([t])})}else{if(l&&F.push({label:j(`choose`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&F.push({label:j(`open`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&F.push({label:j(`open_in_new_tab`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>s(n.path,!0)}),m&&F.push({label:j(`paste_into_folder`),icon:(0,$.jsx)(Wt,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),M||F.push({label:j(`open_in_terminal`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>void pr(n.path)})),!M&&P&&n&&!n.isDirectory&&D&&F.push({label:j(`open_as_archive`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>D(n.path)}),!M&&ie&&e.paths.length>0){let t=[],n=[];for(let r of e.paths){let e=we(r);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&n.push(r),e!==`??`&&e[0]!==`.`&&t.push(r))}let r=[];n.length>0&&r.push({label:j(`git_stage`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void Te(n,!1)}),t.length>0&&r.push({label:j(`git_unstage`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void Te(t,!0)}),r.length>0&&F.push({label:j(`git`),icon:(0,$.jsx)(bt,{size:14}),separatorBefore:!0,children:r,onSelect:()=>void 0})}if(!M&&P&&n&&!n.isDirectory&&S(n.path)&&E&&F.push({label:j(`extract_archive`),icon:(0,$.jsx)(an,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>E(n.path,`here`)},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>E(n.path,`named`)},{label:j(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>E(n.path,`auto`)},{label:j(`extract_here_and_delete`),icon:(0,$.jsx)(an,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`here-delete`)},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>E(n.path,`named-delete`)},{label:j(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>E(n.path,`auto-delete`)},{label:j(`extract_to`),icon:(0,$.jsx)(H,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`choose`)}],onSelect:()=>void 0}),k===`windows`&&!M&&P&&n&&O&&F.push({label:j(`add_to_start_menu`),icon:(0,$.jsx)(rn,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,$.jsx)(rn,{size:14}),onSelect:()=>O(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,$.jsx)(Zt,{size:14}),onSelect:()=>O(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,$.jsx)(Ct,{size:14}),separatorBefore:!0,onSelect:()=>O(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,$.jsx)(Zt,{size:14}),onSelect:()=>O(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&oe&&P&&n){let e=[];if(le.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of le.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Tt,{size:14}),onSelect:()=>void hr(n.path,t.path).then(e=>{e||fr(n.path)})});for(let t of le.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Tt,{size:14}),onSelect:()=>void hr(n.path,t.path).then(e=>{e||fr(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,$.jsx)(Tt,{size:14}),separatorBefore:!0,onSelect:()=>void fr(n.path)}),F.push({label:j(`open_with_2`),icon:(0,$.jsx)(Tt,{size:14}),children:e,onSelect:()=>void fr(n.path)})}if(!M&&k===`windows`&&e.paths.length>0&&F.push({label:j(`share`),icon:(0,$.jsx)(Ut,{size:14}),separatorBefore:!0,onSelect:()=>void dr(e.paths).then(e=>{e.ok||Ne(e.error??j(`could_not_open_the_share_sheet`))})}),M||F.push({label:j(`compress`),icon:(0,$.jsx)(an,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>void xe(e.paths)},{label:j(`compress_to`),icon:(0,$.jsx)(an,{size:14}),onSelect:()=>A?.(e.paths,be())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,$.jsx)(Ut,{size:14}),onSelect:()=>void ke()},...ae?[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(wn,{size:14}),onSelect:()=>mi(null)}]:[],...P&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,$.jsx)(H,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-folder`)},...oe?[{label:j(`directory_junction`),icon:(0,$.jsx)(H,{size:14}),onSelect:()=>void Oe(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Oe(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Oe(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Oe(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,$.jsx)(Qt,{size:14}),separatorBefore:!0,onSelect:()=>void Oe(`symbolic-file`)},{label:j(`hard_link`),icon:(0,$.jsx)(Qt,{size:14}),onSelect:()=>void Oe(`hard`)}]:[]];F.push({label:j(`create_link`),icon:(0,$.jsx)(Ut,{size:14}),children:e,onSelect:()=>void 0})}!M&&n?.isDirectory&&de!==null&&F.push({label:j(`case_sensitive_names`),icon:(0,$.jsx)(vn,{size:14}),checked:de,onSelect:()=>void Ee()}),F.push({label:j(`copy_as_path`),icon:(0,$.jsx)(W,{size:14}),onSelect:()=>void Se(e.paths)}),x&&F.push({label:j(`add_to_file_tray`),icon:(0,$.jsx)(Ft,{size:14}),onSelect:()=>x(e.paths)}),!M&&(ye?w:C)&&F.push({label:j(ye?`remove_from_favorites`:`add_to_favorites`),icon:ye?(0,$.jsx)(ht,{size:14}):(0,$.jsx)(En,{size:14}),onSelect:()=>ye?w?.(ve):C?.(ve)}),M||F.push({label:j(oe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(H,{size:14}),separatorBefore:!0,onSelect:()=>void vr(ve[0])}),p&&ge.push({label:j(`cut`),icon:(0,$.jsx)(zt,{size:16}),shortcut:Rr(r.cut),onSelect:()=>p(e.paths,!0)},{label:j(`copy`),icon:(0,$.jsx)(W,{size:16}),shortcut:Rr(r.copy),onSelect:()=>p(e.paths,!1)}),P&&n&&d&&ge.push({label:j(`rename`),icon:(0,$.jsx)(on,{size:16}),shortcut:Rr(r.rename),onSelect:()=>d(n.path)}),f&&ge.push({label:j(`delete`),icon:(0,$.jsx)(Tn,{size:16}),danger:!0,shortcut:Rr(r.delete),onSelect:()=>f(e.paths)}),M||ge.push({label:j(`properties`),icon:(0,$.jsx)(vt,{size:16}),shortcut:Rr(r.properties),onSelect:()=>void lr(e.paths)})}if(se.loading)F.push({label:j(`more_actions`),icon:(0,$.jsx)(Tt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(se.verbs.length>0){let e={items:[],children:new Map};for(let t of se.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(_i,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void br(me,se.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(_i,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];F.push({label:j(se.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(Tt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Fe,{items:F,onClose:o,quick:ge,x:e.x,y:e.y})}function _i({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Xt,{size:14});case`document`:return(0,$.jsx)(gt,{size:14});case`cut`:return(0,$.jsx)(zt,{size:14});case`copy`:return(0,$.jsx)(W,{size:14});case`paste`:return(0,$.jsx)(Wt,{size:14});case`trash`:return(0,$.jsx)(Tn,{size:14});case`pencil`:return(0,$.jsx)(on,{size:14});case`gear`:return(0,$.jsx)(vt,{size:14});case`star`:return(0,$.jsx)(rn,{size:14});case`pin`:return(0,$.jsx)(Zt,{size:14});case`executable`:return(0,$.jsx)(Tt,{size:14});case`share`:return(0,$.jsx)(Ut,{size:14});case`arrow`:return(0,$.jsx)(Xt,{size:14});default:return(0,$.jsx)(gn,{size:14})}}function vi(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var yi=f();function bi({value:e,options:t,onChange:n,disabled:r,width:i,icon:a,tooltip:o,zIndex:s=3200}){let c=T(),[l,u]=(0,G.useState)(null),d=(0,G.useRef)(null),f=t.find(t=>t.value===e)??t[0];return(0,G.useEffect)(()=>{if(!l)return;let e=()=>u(null),t=t=>{let n=t.target;n instanceof Node&&d.current?.contains(n)||n instanceof Element&&n.closest(`[data-select-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[l]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(xi,{$icon:a!==void 0,"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(l){u(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;let n=t.length*31+10,r=e.bottom+4+n>window.innerHeight;u({left:e.left,width:e.width,top:r?void 0:e.bottom+4,bottom:r?window.innerHeight-e.top+4:void 0})},ref:d,style:i&&!a?{width:i}:void 0,title:o??f?.title,type:`button`,children:[a===void 0?(0,$.jsx)(Si,{children:f?.label??``}):(0,$.jsx)(Ci,{children:a}),a===void 0&&(0,$.jsx)(wi,{children:(0,$.jsx)(Gt,{size:11})})]}),l&&(0,yi.createPortal)((0,$.jsx)(Ti,{"aria-label":c(`options`),"data-select-menu":`true`,$menuZIndex:s,role:`listbox`,style:{bottom:l.bottom,left:l.left,minWidth:l.width,top:l.top},children:t.map(t=>(0,$.jsxs)(Ei,{$active:t.value===e,"aria-selected":t.value===e,onClick:()=>{n(t.value),u(null)},role:`option`,title:t.title,type:`button`,children:[(0,$.jsx)(Di,{children:t.label}),t.value===e&&(0,$.jsx)(Ht,{size:11})]},t.value))}),document.body)]})}var xi=A.button`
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
`,Si=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ci=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-secondary);
`,wi=A.span`
    display: inline-flex;
    flex-shrink: 0;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ti=A.div`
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
    ${it}
`,Ei=A.button`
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
`,Di=A.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oi=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ki=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ai=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ji=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Mi=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Ni({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=T(),a=(0,G.useRef)(null),[o,s]=(0,G.useState)(e),[c,l]=(0,G.useState)(t),[u,d]=(0,G.useState)(`zip`),[f,p]=(0,G.useState)(`5`),[m,h]=(0,G.useState)(`default`),[g,_]=(0,G.useState)(`none`),[v,y]=(0,G.useState)(``),[b,x]=(0,G.useState)(`0`),[S,C]=(0,G.useState)(!1);(0,G.useEffect)(()=>{a.current?.focus(),a.current?.select();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),n()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n]);let w=Oi.find(e=>e.value===u)??Oi[0],ee=u===`zip`||u===`zipx`,E=g!==`none`,D=ee||u===`7z`,O=u===`zip`||u===`7z`,te=async()=>{if(S||!c.trim()||!o||E&&v.length===0)return;C(!0);let e=await r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:D?g:`none`,password:E?v:void 0,splitSize:O?Number(b):0});C(!1),e&&n()};return(0,yi.createPortal)((0,$.jsx)(Pi,{onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(Fi,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(Ii,{children:i(`compress_to`)}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`archive_name`)}),(0,$.jsx)(zi,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,$.jsx)(Bi,{children:w.extension})]}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`format`)}),(0,$.jsx)(bi,{onChange:e=>d(e),options:Oi.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`method`)}),(0,$.jsx)(bi,{disabled:!ee,onChange:h,options:ki.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`encryption`)}),(0,$.jsx)(bi,{disabled:!D,onChange:e=>{_(e),e===`none`&&y(``)},options:Ai.map(e=>({...e,label:i(e.label)})),value:D?g:`none`,width:236,zIndex:3700})]}),E&&(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`password`)}),(0,$.jsx)(zi,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`split_volumes`)}),(0,$.jsx)(bi,{disabled:!O,onChange:x,options:ji.map(e=>({...e,label:i(e.label)})),value:O?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(Li,{children:[(0,$.jsx)(Ri,{children:i(`compression_level`)}),(0,$.jsx)(bi,{disabled:!w.level,onChange:p,options:Mi.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(Li,{$stack:!0,children:[(0,$.jsx)(Ri,{children:i(`destination`)}),(0,$.jsxs)(Vi,{children:[(0,$.jsx)(Hi,{title:o,children:o}),(0,$.jsx)(Wi,{disabled:S,onClick:()=>void ri(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(Ui,{children:[(0,$.jsx)(Wi,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(Gi,{disabled:S||!c.trim()||E&&v.length===0,onClick:()=>void te(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Pi=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${tt}
`,Fi=A.div`
    width: min(490px, 100%);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,Ii=A.h2`
    margin: 0 0 18px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Li=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Ri=A.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,zi=A.input`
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
`,Bi=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Vi=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Hi=A.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ui=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
`,Wi=A.button`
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
`,Gi=A(Wi)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Ki({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=T(),o=(0,G.useRef)(null);return(0,G.useEffect)(()=>{o.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),r()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r]),(0,yi.createPortal)((0,$.jsx)(Ji,{onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(Yi,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Xi,{children:a(`the_program_is_running`)}),(0,$.jsx)(Zi,{children:t}),(0,$.jsx)(Qi,{children:e.map(e=>(0,$.jsx)(qi,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(oa,{children:[(0,$.jsx)(sa,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(sa,{$primary:!0,onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function qi({program:e,title:t}){let n=be(e.path,!1,!0);return(0,$.jsxs)($i,{title:e.path,children:[(0,$.jsx)(ea,{children:n?(0,$.jsx)(ta,{alt:``,src:n}):(0,$.jsx)(na,{})}),(0,$.jsxs)(ra,{children:[(0,$.jsx)(ia,{children:e.name}),(0,$.jsx)(aa,{children:t})]})]})}var Ji=A.div`
    position: fixed;
    inset: 0;
    z-index: 3600;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${tt}
`,Yi=A.div`
    width: min(520px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,Xi=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Zi=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Qi=A.div`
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
`,$i=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,ea=A.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,ta=A.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,na=A.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,ra=A.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ia=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,aa=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,oa=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,sa=A.button`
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
`,ca=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),la=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ua=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),da=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),fa=new Set([...ua,...da]),pa=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ma({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=T(),[l,u]=(0,G.useState)(!1),[d,f]=(0,G.useState)(!1),[p,m]=(0,G.useState)(!1),[h,g]=(0,G.useState)(0),[_,v]=(0,G.useState)(0),[y,b]=(0,G.useState)(null),[x,S]=(0,G.useState)(!1),[C,w]=(0,G.useState)(!1),ee=(0,G.useRef)(null),E=(0,G.useRef)(null),D=(0,G.useRef)(null),O=(0,G.useRef)(null),[te,k]=(0,G.useState)(()=>{let e=dt(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),A=r?e?.path??null:null,ne=ue(A),re=e?ha(e.name):``,ie=!!e&&!e.isDirectory&&ca.has(re),j=!!e&&!e.isDirectory&&la.has(re),ae=!!e&&!e.isDirectory&&fa.has(re),M=!!e&&!e.isDirectory&&pa.has(re),oe=!!e&&!e.isDirectory&&re===`pdf`,le=_e(ie?ne:null,512,e?.modified??0),de=ae&&ua.has(re),fe=_e(ae&&!de?ne:null,1024,e?.modified??0),pe=se(de?ne:null,e?.modified??0,re),N=se(ie||j?ne:null,e?.modified??0,re),P=Ye(oe?ne:null,e?.modified??0),me=be(!ie&&!j&&!ae&&!M&&!oe?ne:null,e?.isDirectory??!1);if((0,G.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),v(0),w(!1)},[A]),(0,G.useEffect)(()=>{if(!ne||!M){b(null),S(!1);return}let e=!0;return S(!0),b(null),Se(ne).then(t=>{e&&(b(t),S(!1))},()=>{e&&(b({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[ne,M]),!e&&!s)return null;let he=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},F=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ge=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ve=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},ye=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);k(n),ce(`yafm.preview.media.height`,n)},I=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(_a,{$open:r,children:[r&&(0,$.jsx)(va,{onPointerDown:he,onPointerMove:F,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(ya,{ref:E,style:{width:r?t:0},children:(0,$.jsxs)(ba,{children:[(0,$.jsx)(H,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let xe=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(_a,{$open:r,children:[r&&(0,$.jsx)(va,{onPointerDown:he,onPointerMove:F,onPointerUp:ge,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(ya,{ref:E,style:{width:r?t:0},children:[(0,$.jsx)(xa,{style:{height:te},children:ie&&N&&!l?(0,$.jsxs)(Ca,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:xe,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),v(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>v(e.currentTarget.currentTime),playsInline:!0,poster:le??void 0,preload:`metadata`,ref:ee,src:N}),(0,$.jsx)(wa,{$visible:!d,onClick:xe,title:c(`play`),type:`button`,children:(0,$.jsx)(Rt,{size:28})}),(0,$.jsxs)(Ta,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Ea,{children:[(0,$.jsx)(`span`,{children:ga(_)}),(0,$.jsx)(`span`,{children:ga(h)})]}),(0,$.jsx)(Da,{"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,v(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):j&&N?(0,$.jsx)(`audio`,{controls:!0,src:N}):ae&&(pe??fe)?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:pe??fe}):oe&&P&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:P}):oe?(0,$.jsx)(Qt,{size:64}):M?(0,$.jsx)(Oa,{children:x||!y?(0,$.jsx)(Aa,{children:c(`loading`)}):y.error?(0,$.jsx)(Aa,{children:y.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ka,{children:y.text}),y.truncated&&(0,$.jsx)(Aa,{children:c(`showing_the_first_256_kb`)})]})}):ie&&le?(0,$.jsx)(`img`,{alt:``,src:le}):me?(0,$.jsx)(`img`,{alt:``,src:me}):e.isDirectory?(0,$.jsx)(H,{size:64}):(0,$.jsx)(Qt,{size:64})}),(0,$.jsx)(Sa,{onDoubleClick:()=>{k(210),ce(`yafm.preview.media.height`,210)},onPointerDown:ve,onPointerMove:ye,onPointerUp:I,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(ja,{children:[(0,$.jsx)(Ma,{title:e.path,children:e.name}),o&&(0,$.jsx)(Na,{children:o}),(0,$.jsx)(Pa,{children:e.fields.map(e=>(0,$.jsxs)(Fa,{children:[(0,$.jsx)(Ia,{children:e.label}),(0,$.jsx)(La,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(lt,{value:e.time})})]},e.label))})]})]})]})}function ha(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ga(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var _a=A.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
`,va=A.div`
    width: 7px;
    flex-shrink: 0;
    border-left: 1px solid var(--border-color);
    cursor: col-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ya=A.aside`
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
`,ba=A.div`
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
`,xa=A.div`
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
`,Sa=A.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ca=A.div`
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
`,wa=A.button`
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
`,Ta=A.div`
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
`,Ea=A.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Da=A.input`
    width: 100%;
    height: 12px;
    margin: 0;
    accent-color: var(--accent-primary);
    cursor: pointer;
`,Oa=A.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
`,ka=A.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Aa=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,ja=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
`,Ma=A.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Na=A.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Pa=A.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Fa=A.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ia=A.span`
    color: var(--text-muted);
`,La=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`,Ra=[`quick`,`frequent`,`recent`,`home`,`drives`,`share`,`favorites`],za=[...Ra],Ba={quick:`quick_access`,recent:`recent`,frequent:`frequent`,home:`home`,drives:`drives`,share:`shared`,favorites:`favorites`},Va={folder:e=>(0,$.jsx)(H,{size:e}),home:e=>(0,$.jsx)(Mt,{size:e}),desktop:e=>(0,$.jsx)(Ot,{size:e}),documents:e=>(0,$.jsx)(xn,{size:e}),downloads:e=>(0,$.jsx)(At,{size:e}),pictures:e=>(0,$.jsx)(pn,{size:e}),music:e=>(0,$.jsx)(Pt,{size:e}),videos:e=>(0,$.jsx)(kt,{size:e}),drive:e=>(0,$.jsx)(_t,{size:e}),image:e=>(0,$.jsx)(jt,{size:e}),video:e=>(0,$.jsx)(Cn,{size:e}),audio:e=>(0,$.jsx)(sn,{size:e}),text:e=>(0,$.jsx)(bn,{size:e}),code:e=>(0,$.jsx)(qt,{size:e}),clock:e=>(0,$.jsx)(ln,{size:e}),star:e=>(0,$.jsx)(rn,{size:e}),file:e=>(0,$.jsx)(Qt,{size:e}),archive:e=>(0,$.jsx)(an,{size:e}),pdf:e=>(0,$.jsx)(_n,{size:e}),executable:e=>(0,$.jsx)(Tt,{size:e}),font:e=>(0,$.jsx)(wt,{size:e}),database:e=>(0,$.jsx)(Sn,{size:e}),config:e=>(0,$.jsx)(It,{size:e}),spreadsheet:e=>(0,$.jsx)(un,{size:e}),presentation:e=>(0,$.jsx)(hn,{size:e}),document:e=>(0,$.jsx)(gt,{size:e}),app:e=>(0,$.jsx)(gn,{size:e}),gear:e=>(0,$.jsx)(vt,{size:e}),pin:e=>(0,$.jsx)(Zt,{size:e}),trash:e=>(0,$.jsx)(Tn,{size:e}),overview:e=>(0,$.jsx)(Nt,{size:e}),book:e=>(0,$.jsx)(mn,{size:e}),briefcase:e=>(0,$.jsx)(Bt,{size:e}),cloud:e=>(0,$.jsx)(Jt,{size:e}),gamepad:e=>(0,$.jsx)(Et,{size:e}),camera:e=>(0,$.jsx)(en,{size:e}),terminal:e=>(0,$.jsx)(U,{size:e}),server:e=>(0,$.jsx)(yn,{size:e}),package:e=>(0,$.jsx)(Ft,{size:e}),globe:e=>(0,$.jsx)(Ct,{size:e}),heart:e=>(0,$.jsx)(En,{size:e}),share:e=>(0,$.jsx)(yn,{size:e}),favorites:e=>(0,$.jsx)(En,{size:e})};function Ha(e){return e.startsWith(`folder:`)?`folder`:e.split(`:`)[0]}function Ua(e){let t=e?.overviewPanels,n=e?.overviewHidden??[],r=[...new Set(t??Ra)].filter(e=>!n.includes(e)&&(e.startsWith(`folder:`)||za.some(t=>e===t||e.startsWith(`${t}:`)))),i=e?.overviewTitles??{},a=e?.overviewViews??{},o=e?.overviewIcons??{},s=e?.overviewPinned??[`quick`,`frequent`,`recent`,`drives`];return r.map(t=>{let n=Ha(t);return{id:t,kind:n,path:n===`folder`?t.slice(7):void 0,places:n===`quick`&&t!==`quick`?e?.panelPlaces?.[t]??[]:void 0,title:i[t]??(n===`folder`?t.slice(7).split(/[\\/]/).filter(Boolean).pop()??t:n===`home`?`home`:`${Ba[n]??n}${Wa(t)}`),view:a[t]===`grid`?`grid`:a[t]===`list`?`list`:n===`quick`?`grid`:`list`,icon:o[t],pinned:s.includes(t)}})}function Wa(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function Ga({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=R(n);if(r)return(0,$.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?Va[e.icon]:void 0;if(i)return(0,$.jsx)($.Fragment,{children:i(t)});switch(e.kind){case`quick`:return(0,$.jsx)(H,{size:t});case`recent`:return(0,$.jsx)(ln,{size:t});case`frequent`:return(0,$.jsx)(rn,{size:t});case`drives`:return(0,$.jsx)(_t,{size:t});case`home`:return(0,$.jsx)(Mt,{size:t});case`share`:return(0,$.jsx)(yn,{size:t});case`favorites`:return(0,$.jsx)(En,{size:t});default:return(0,$.jsx)(H,{size:t})}}function Ka({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=R(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&Va[e.icon]?(0,$.jsx)($.Fragment,{children:Va[e.icon](t)}):(0,$.jsx)(H,{size:t})}var qa=`yafm.colors.saved`,Ja=`yafm.colors.history`,Ya=24,Xa=16,Za=0,Qa=new Set;function $a(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function eo(e,t){let n=Le(e),r=new Set,i=[];for(let e of n??[]){let n=$a(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function to(){return eo(qa,Ya)}function no(){return eo(Ja,Xa)}function ro(){Za+=1;for(let e of Qa)e()}function io(e){let t=$a(e);if(!t)return;let n=[t,...no().filter(e=>e!==t)].slice(0,Xa);Te(Ja,n),ro()}function ao(e){let t=$a(e);if(!t)return;let n=[t,...to().filter(e=>e!==t)].slice(0,Ya);Te(qa,n),ro()}function oo(e){let t=$a(e);t&&(Te(qa,to().filter(e=>e!==t)),ro())}function so(e){return Qa.add(e),()=>{Qa.delete(e)}}function co(){let e=(0,G.useSyncExternalStore)(so,()=>Za);return(0,G.useMemo)(()=>({saved:to(),history:no()}),[e])}function lo(e){let t=$a(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function uo({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function fo({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function po({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function mo({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=T(),s=(0,G.useRef)(null),c=(0,G.useRef)(null),l=(0,G.useRef)(null),u=(0,G.useRef)(!1),d=(0,G.useRef)(!1),[f,p]=(0,G.useState)(!1),[m,h]=(0,G.useState)(null),g=lo(e)??{r:0,g:0,b:0},[_,v]=(0,G.useState)(()=>fo(g)),[y,b]=(0,G.useState)(e),{saved:x,history:S}=co(),C=uo(po(_)),w=po(_),[ee,E]=(0,G.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),D=(0,G.useRef)(C);D.current=C;let O=(0,G.useCallback)(()=>{p(!1),d.current&&=(io(D.current),!1)},[]),te=e=>{v(e);let n=uo(po(e));b(n),d.current=!0,t(n)},k=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||te(fo({...w,[e]:n}))},A=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,G.useEffect)(()=>{if(f)return;let t=lo(e);t&&(v(fo(t)),b(e))},[e,f]),(0,G.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,G.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,G.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||O()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),O())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,O),window.addEventListener(`resize`,O),document.addEventListener(`scroll`,O,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,O),window.removeEventListener(`resize`,O),document.removeEventListener(`scroll`,O,!0)}},[f,O]);let ne=()=>{if(n)return;if(f){O();return}let t=lo(e);t&&(v(fo(t)),b(e)),p(!0)},re=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));te({..._,s:n,v:r})},ie=e=>{let n=lo(e);n&&(v(fo(n)),b(e),D.current=e,d.current=!1,t(e),io(e),p(!1))},j=$a(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ho,{$variant:a,"aria-label":i??r,disabled:n,onClick:ne,ref:s,title:r,type:`button`,children:(0,$.jsx)(go,{$color:j})}),f&&m&&(0,yi.createPortal)((0,$.jsxs)(_o,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(vo,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,re(e)},onPointerMove:e=>{u.current&&re(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(yo,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,$.jsx)(bo,{"aria-label":o(`color`),max:359,min:0,onChange:e=>te({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(xo,{children:[(0,$.jsx)(So,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=$a(n),i=r?lo(r):null;i&&(v(fo(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Do,{onClick:()=>ao(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(cn,{size:11})})]}),(0,$.jsx)(Co,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(wo,{children:[(0,$.jsx)(To,{children:e.toUpperCase()}),(0,$.jsx)(Eo,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>A(e),onChange:t=>k(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,$.jsxs)(Oo,{children:[(0,$.jsx)(ko,{children:o(`saved_colors`)}),(0,$.jsx)(Ao,{children:x.map(e=>(0,$.jsxs)(jo,{children:[(0,$.jsx)(Mo,{$color:e,onClick:()=>ie(e),title:e,type:`button`}),(0,$.jsx)(No,{onClick:t=>{t.stopPropagation(),oo(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(wn,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Oo,{children:[(0,$.jsx)(ko,{children:o(`color_history`)}),(0,$.jsx)(Ao,{children:S.map(e=>(0,$.jsx)(Mo,{$color:e,onClick:()=>ie(e),title:e,type:`button`},e))})]})]}),document.body)]})}var ho=A.button`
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
`,go=A.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,_o=A.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${nt}
    ${ot}
`,vo=A.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,yo=A.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,bo=A.input`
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
`,xo=A.div`
    display: flex;
    gap: 5px;
`,So=A.input`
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
`,Co=A.div`
    display: flex;
    gap: 5px;
`,wo=A.label`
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
`,To=A.span`
    color: var(--text-muted);
    font-size: 9px;
`,Eo=A.input`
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
`,Do=A.button`    display: grid;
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
`,Oo=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,ko=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Ao=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,jo=A.div`
    position: relative;
`,Mo=A.button`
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
`,No=A.button`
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

    ${jo}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Po=`#64748b`;function Fo(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Io({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=T(),[c,l]=(0,G.useState)(``),[u,d]=(0,G.useState)(`#2dd4bf`),f=(0,G.useRef)(null);(0,G.useEffect)(()=>{let e=e=>{e.target?.closest(`[data-tag-menu]`)||o()},t=e=>{e.key===`Escape`&&o()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`blur`,o)}},[o]);let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,yi.createPortal)((0,$.jsxs)(Lo,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Ro,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(zo,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(wn,{size:11})})]}),(0,$.jsxs)(Bo,{children:[p.length===0&&(0,$.jsx)(Uo,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(Vo,{children:[(0,$.jsx)(mo,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Ho,{$color:t,$ink:Fo(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Ht,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(Wo,{children:[(0,$.jsx)(mo,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(`input`,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(Go,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Lo=A.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ot}
`,Ro=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,zo=A.button`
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
`,Bo=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Vo=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Ho=A.button`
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
`,Uo=A.span`
    font-size: 11px;
    color: var(--text-muted);
`,Wo=A.div`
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
`,Go=A.button`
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
`;function Ko({path:e,name:t,isDirectory:n,size:r=18}){let i=be(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(H,{size:r}):(0,$.jsx)($r,{name:Qr(t),size:r})}var qo=`application/x-yafm-paths`,Jo=[qo,`text/uri-list`];function Yo(e){return e?.types.some(e=>Jo.includes(e.toLowerCase()))??!1}function Xo(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(qo);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Qo).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Zo=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Qo(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Zo?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function $o(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function es(e,t,n=!0){e.dataTransfer.setData(qo,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map($o).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function ts({items:t,clipboardItems:n,clipboardMove:r,visible:i,position:a,currentDirectory:o,onPosition:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=T(),[h,g]=(0,G.useState)(()=>new Set),[_,v]=(0,G.useState)(!1),y=(0,G.useRef)(null),b=(0,G.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),x=(0,G.useMemo)(()=>n.filter(e=>h.has(e.path)),[n,h]),S=(0,G.useRef)(null);if((0,G.useEffect)(()=>{if(!i)return;let e=(e,t)=>{let n=S.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Yo(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Xo(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[i,c]),!i)return null;let C=new Set([...t,...n].map(e=>e.path)),w=C.size>0&&[...C].every(e=>h.has(e)),ee=C.size,E=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},D=()=>{g(w?new Set:C)},O=e=>{y.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},te=e=>{let t=y.current;t&&s({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},k=e=>{y.current&&(y.current=null,v(!1),e.currentTarget.releasePointerCapture(e.pointerId))},A=()=>{let e=b.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=b.map(e=>e.path);e.length!==0&&f(e)},re=()=>{let e=new Map;for(let t of b)e.set(t.path,!0);for(let t of x)e.has(t.path)||e.set(t.path,r);let t=[...e].filter(([,e])=>e).map(([e])=>e),n=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,o,!0),n.length>0&&p(n,o,!1),g(new Set)},ie=(t,n)=>{let r=h.has(t.path);return(0,$.jsxs)(ps,{$checked:r,draggable:!0,onClick:()=>E(t.path),onDragStart:e=>{es(e,r&&h.size>0?[...new Set([...b,...x].map(e=>e.path))]:[t.path],n)},title:t.path,children:[(0,$.jsx)(ms,{$checked:r,onClick:e=>{e.stopPropagation(),E(t.path)},type:`button`,children:r&&(0,$.jsx)(Ht,{size:8})}),(0,$.jsx)(Ko,{isDirectory:t.isDirectory,name:t.name,path:t.path,size:16}),(0,$.jsxs)(hs,{children:[(0,$.jsx)(gs,{children:t.name}),(0,$.jsx)(_s,{children:e(t.path)})]})]},`${n?`tray`:`clipboard`}:${t.path}`)},j=e=>{Yo(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(ns,{$dragging:_,"data-tray":`true`,ref:S,style:{left:a.x,top:a.y},onDragEnter:j,onDragOver:j,onDrop:e=>{let{paths:t}=Xo(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,$.jsxs)(rs,{onPointerDown:O,onPointerMove:te,onPointerUp:k,children:[(0,$.jsxs)(is,{children:[(0,$.jsx)(Ft,{size:12}),m(`tray`),(0,$.jsx)(as,{children:ee})]}),(0,$.jsxs)(os,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(ss,{onClick:D,title:m(w?`select_none`:`select_all`),type:`button`,children:m(w?`none`:`all`)}),(0,$.jsx)(ss,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,$.jsx)(cs,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]})]}),(0,$.jsxs)(ls,{children:[(0,$.jsxs)(ds,{children:[m(`in_this_app`),(0,$.jsx)(as,{children:t.length})]}),t.length===0&&(0,$.jsx)(us,{children:m(`drag_files_or_folders_here`)}),t.map(e=>ie(e,!0)),n.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(ds,{$clipboard:!0,children:[m(`clipboard`),(0,$.jsx)(as,{children:n.length}),r&&(0,$.jsx)(fs,{children:m(`cut`)})]}),n.map(e=>ie(e,r))]})]}),(0,$.jsxs)(vs,{children:[(0,$.jsx)(ys,{$plain:!0,disabled:b.length===0,onClick:ne,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,$.jsx)(ys,{disabled:h.size===0||!o,onClick:re,type:`button`,children:m(`move_here`)}),(0,$.jsx)(ys,{$danger:!0,disabled:b.length===0,onClick:A,type:`button`,children:m(`remove`)})]})]})}var ns=A.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${nt}
    ${ot}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,rs=A.div`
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
`,is=A.span`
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
`,as=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
`,os=A.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,ss=A.button`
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
`,cs=A.button`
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
`,ls=A.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,us=A.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ds=A.div`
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
`,fs=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ps=A.div`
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
`,ms=A.button`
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
`,hs=A.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,gs=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_s=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vs=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,ys=A.button`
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
`,bs={shares:[],webRunning:!1,webPort:0,urls:[],preferredUrl:null,deviceId:``,deviceName:``,fingerprint:``};async function xs(){return E.available?await E.request(`share.list`):bs}async function Ss(e,t){return E.available?await E.request(`share.add`,{path:e,mode:t}):bs}async function Cs(e){return E.available?await E.request(`share.remove`,{id:e}):bs}async function ws(e,t){return E.available?await E.request(`share.mode`,{id:e,mode:t}):bs}async function Ts(){return E.available?(await E.request(`share.peers`)).peers??[]:[]}async function Es(){return E.available?(await E.request(`share.peers.refresh`)).peers??[]:[]}async function Ds(e,t){E.available&&await E.request(`share.pair.start`,{host:e,port:t})}async function Os(e,t){E.available&&await E.request(`share.pair.respond`,{requestId:e,accept:t})}async function ks(e,t){E.available&&await E.request(`share.port`,{mode:t,port:e})}var As=`yafm://share/`;function js(e){return e.toLowerCase().startsWith(As)}function Ms(e){if(!js(e))return null;let[t,n,...r]=e.slice(13).split(`/`);return!t||!n?null:{deviceId:decodeURIComponent(t),shareId:decodeURIComponent(n),path:r.map(decodeURIComponent).join(`/`)}}function Ns(e,t,n=``){let r=`${As}${encodeURIComponent(e)}/${encodeURIComponent(t)}`,i=n.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`);return i.length>0?`${r}/${i}`:r}async function Ps(e){let t=Ms(e);if(!t||!E.available)throw Error(`This shared folder is only available in the desktop app.`);let n=await E.request(`share.browse`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});return{path:Ns(t.deviceId,t.shareId,n.path??t.path),parent:n.parent===null||n.parent===void 0?null:Ns(t.deviceId,t.shareId,n.parent),total:n.entries?.length??0,signature:0,entries:n.entries??[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}}}async function Fs(e){let t=Ms(e);if(!t||!E.available)throw Error(`This shared file is only available in the desktop app.`);let n=await E.request(`share.download`,{deviceId:t.deviceId,shareId:t.shareId,path:t.path});if(!n.localPath)throw Error(n.error??`The file could not be downloaded.`);return n.localPath}async function Is(e){await Me(await Fs(e))}async function Ls(){return E.available?await E.request(`share.certificate`):null}async function Rs(e,t){return await E.request(`share.certificate.import`,{path:e,password:t})}async function zs(){return await E.request(`share.certificate.reset`)}async function Bs(){return E.available?(await E.request(`share.devices.clear`)).devices??[]:[]}async function Vs(){return E.available?(await E.request(`share.devices.list`)).devices??[]:[]}async function Hs(e,t,n){return E.available?(await E.request(`share.devices.set`,{id:e,state:t,permanent:n})).devices??[]:[]}async function Us(e){return E.available?(await E.request(`share.devices.remove`,{id:e})).devices??[]:[]}async function Ws(){return E.available?(await E.request(`share.access.status`)).hasPassword:!1}async function Gs(e){return E.available?(await E.request(`share.access.password`,{password:e})).hasPassword:!1}var Ks=60,qs=[{id:`type`,label:`type`,width:150},{id:`size`,label:`size`,width:100},{id:`modified`,label:`modified`,width:150},{id:`created`,label:`created`,width:150},{id:`items`,label:`items`,width:70},{id:`linkCount`,label:`links`,width:70},{id:`linkStatus`,label:`link`,width:90},{id:`tags`,label:`tags`,width:150}],Js=new Set,Ys=`yafm.columnWidths`,Xs=`yafm.reset-column-widths`,Zs=64,Qs=720,$s=160,ec=190,tc=120;function nc({listing:e,loading:t,error:r,find:i=ye,view:a,showImages:o,imageStripHeight:s=ec,onImageStripHeight:c,onSort:l,onSetTags:u,onOpen:f,onOpenFile:p,onSelectEntry:m,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:y=!1,shortcuts:x=Dr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:E,cutPaths:D=Js,onTransfer:O,onAddToTray:te,platform:k,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onPaste:M,confirmDelete:se=!1,previewVideoAudio:le=!1,previewVideoAutoplay:ue=!1,showDetails:de=!0,onPreviewInfo:fe,onActivate:pe,groupOf:N,onGridScroll:P,gridFooter:me,allowBackgroundMenu:he=!0,readOnly:F=!1,onSelectionChange:ge,onSelectionCountChange:_e,selectionMenuRequest:ve,selectionMenuId:be,singleSelect:I=!1,pendingRename:xe=null,pendingRenameToken:Se=0,selectMatchesToken:Ce=0,onLoadMore:we,onLoadRest:Ee,onEnsureComplete:De,selectAllToken:Oe=0}){let L=T(),ke=Q(),Ae=(0,G.useRef)(null),je=(0,G.useRef)(null),Me=(0,G.useRef)(null),Pe=(0,G.useRef)(null),Fe=(0,G.useRef)(0),Ie=(0,G.useRef)(null),[Re,ze]=(0,G.useState)({top:0,height:640}),Be=(0,G.useRef)(null),Ve=(0,G.useRef)(null),He=(0,G.useRef)(!1),Ue=(0,G.useRef)(!1),We=(0,G.useRef)(null),Ge=(0,G.useRef)(null),[Ke,Je]=(0,G.useState)(null),[Ye,Xe]=(0,G.useState)(s),[R,Ze]=(0,G.useState)(()=>new Set),[Qe,$e]=(0,G.useState)(()=>Le(Ys)??{}),et=(0,G.useRef)(R),tt=(0,G.useRef)([]);et.current=R,(0,G.useEffect)(()=>ge?.([...R]),[R,ge]),(0,G.useEffect)(()=>_e?.(R.size),[R,_e]),(0,G.useEffect)(()=>{let e=ve;if(!e||e.token===it.current)return;it.current=e.token;let t=[...et.current];t.length!==0&&(rt({x:e.x,y:e.y,paths:t,background:!1}),Yn().then(_t,()=>_t(!1)))},[ve]);let[nt,rt]=(0,G.useState)(null),it=(0,G.useRef)(0),[at,ot]=(0,G.useState)(null),[B,st]=(0,G.useState)(null),[ct,lt]=(0,G.useState)(null),ut=(0,G.useRef)(ct);ut.current=ct;let ft=(0,G.useRef)(0),pt=(0,G.useRef)(pe);pt.current=pe;let[mt,V]=(0,G.useState)(()=>{let e=dt(`yafm.preview.width`,320);return e>=220?e:320}),ht=(0,G.useCallback)(e=>{V(e),ce(`yafm.preview.width`,e)},[]),[gt,_t]=(0,G.useState)(!1),vt=(0,G.useCallback)((e,t)=>{let n=[...et.current];n.length!==0&&(rt({x:e,y:t,paths:n,background:!1}),Yn().then(_t,()=>_t(!1)))},[]);(0,G.useEffect)(()=>{if(be)return z(be,R.size>0?vt:null),()=>z(be,null)},[be,R,vt]),(0,G.useEffect)(()=>{Ze(new Set),lt(null),rt(null),Ve.current=null},[e?.path]),(0,G.useEffect)(()=>{Xe(s)},[s]),(0,G.useEffect)(()=>{Ze(new Set),lt(null),Ve.current=null},[C]);let yt=e=>{Be.current={y:e.clientY,height:Ye},e.currentTarget.setPointerCapture(e.pointerId)},bt=e=>{let t=Be.current;if(!t)return;let n=Math.max(tc,Math.round(window.innerHeight*.7));Xe(Math.min(n,Math.max(tc,t.height+t.y-e.clientY)))},xt=e=>{Be.current&&(Be.current=null,e.currentTarget.releasePointerCapture(e.pointerId),c?.(Ye))},St=()=>{Xe(ec),c?.(ec)},Ct=i.query.length>0,H=(0,G.useMemo)(()=>qs.filter(e=>a.columns?.includes(e.id)),[a.columns]),wt=a.columns?.includes(`linkTarget`)??!1,Tt=(0,G.useCallback)(e=>Math.min(Qs,Math.max(Zs,Qe[e.id]??e.width)),[Qe]),Et=(0,G.useMemo)(()=>`minmax(160px, 1fr) ${H.map(e=>`${Tt(e)}px`).join(` `)}`.trim(),[H,Tt]),Dt=(0,G.useRef)(null),Ot=(0,G.useRef)(null),kt=()=>Math.floor(Ot.current?.getBoundingClientRect().width??$s),At=e=>{let t=H[0];t&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:t.id,start:Tt(t)},startX:e.clientX,nameStart:kt()})},jt=(e,t)=>{let n=H[t],r=H[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Dt.current={left:{id:n.id,start:Tt(n)},right:{id:r.id,start:Tt(r)},startX:e.clientX,nameStart:0})},Mt=e=>$e(t=>{let n={...t};return delete n[e],Te(Ys,n),n});(0,G.useEffect)(()=>{let e=e=>{let t=Dt.current;if(!t)return;let n=e.clientX-t.startX;$e(e=>{if(!t.right){let r=Math.max(0,t.nameStart-$s),i=Math.min(Math.min(Qs,t.left.start+r),Math.max(Zs,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Qs,Math.max(Zs,t.left.start+n)),a=Math.min(Math.min(Qs,r-Zs),Math.max(Math.max(Zs,r-Qs),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Dt.current&&(Dt.current=null,$e(e=>(Te(Ys,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,G.useEffect)(()=>{let e=()=>$e(()=>(Te(Ys,{}),{}));return window.addEventListener(Xs,e),()=>window.removeEventListener(Xs,e)},[]);let Nt=(0,G.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Pt=i?.mode??`dim`,Ft=(0,G.useDeferredValue)(Nt),It=(0,G.useRef)(null),U=(0,G.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,a.sort===`size`||a.sort===`items`?e.folderSizes:null,a.sort===`size`||a.sort===`items`?e.counts:null,Ct,Ft,Pt,ke,a.sort,a.sortDescending,L,D],i=r=>{let i=r.isDirectory?Jr(ke,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:Ct?oe(a,Ft):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},o=It.current,s=o!==null&&r.length===o.shape.length&&r.every((e,t)=>e===o.shape[t]),c=o!==null&&s&&o.entries.length<=e.entries.length&&(o.entries.length===0||o.entries[0]===e.entries[0]&&o.entries[o.entries.length-1]===e.entries[o.entries.length-1]),l=e.ordered&&(a.sort===`modified`||a.sort===`created`),u=sc(a,e,L),d;if(c&&o!==null){let t=[];for(let n=o.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);Ct&&Pt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?o.rows:[...o.rows,...t]:t.length>4e3?cc([...o.rows,...t],a,e,L):lc(o.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!Ct||Pt===`dim`||e.ranges!==null);d=l?t:cc(t,a,e,L)}return It.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,a.sort===`size`||a.sort===`items`?e?.folderSizes:null,a.sort===`size`||a.sort===`items`?e?.counts:null,Ct,Ft,Pt,ke,a.sort,a.sortDescending,L,D]);tt.current=U,(0,G.useEffect)(()=>{Oe!==0&&Ze(new Set(tt.current.map(e=>e.entry.fullPath)))},[Oe]),(0,G.useEffect)(()=>{Ce!==0&&Ze(new Set(tt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ce]);let Lt=Math.max(40,a.iconSize+20),Rt=(we!==void 0||Ee!==void 0)&&!Ct?Math.max(U.length,e?.total??0):U.length,zt=Math.min(Math.max(0,Math.floor(Re.top/Lt)-4),Rt),Bt=Math.min(Rt,zt+Math.ceil(Re.height/Lt)+10),Vt=Math.min(Bt,U.length),Ut=(0,G.useMemo)(()=>U.slice(Math.min(zt,U.length),Vt),[U,zt,Vt]),Wt=Math.max(0,Bt-Math.max(zt,U.length));(0,G.useEffect)(()=>{U.length===0||Rt<=U.length||(zt>=U.length?Ee?Ee():we?.():Bt>=U.length&&we?.())},[we,Ee,U.length,Rt,zt,Bt]),(0,G.useEffect)(()=>{let e=Pe.current;if(!e||a.mode!==`list`)return;e.scrollTop=0,ze({top:0,height:e.clientHeight});let t=()=>ze(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[a.mode]),(0,G.useEffect)(()=>{ze(e=>({...e,top:0})),Pe.current&&(Pe.current.scrollTop=0)},[e?.path]),(0,G.useEffect)(()=>{if(i.currentPath){if(a.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===i.currentPath),t=Pe.current;if(e<0||!t)return;let n=e*Lt;(n<t.scrollTop||n+Lt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ae.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,a.mode,U,Lt]);let[Gt,Kt]=(0,G.useState)({section:0,line:0}),[qt,Jt]=(0,G.useState)({columns:0,header:44,gap:10,margin:22}),Yt=(0,G.useRef)(null),Xt=a.mode===`grid`,Zt=(0,G.useMemo)(()=>{if(!Xt)return[];if(!N)return fc(U,dc);let e=[];for(let t of U){let n=N(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,rows:[t]}):r.rows.push(t)}return e},[U,Xt,N]);(0,G.useLayoutEffect)(()=>{let e=We.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:qt.margin;Jt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Qt]=(0,G.useState)(0);(0,G.useEffect)(()=>{let e=We.current;if(!e||a.mode!==`grid`)return;let t=new ResizeObserver(()=>Qt(e=>e+1));return t.observe(e),()=>t.disconnect()},[a.mode]);let $t=(0,G.useMemo)(()=>{let e=a.gridSize,t=Math.max(1,qt.columns),{header:n,gap:r,margin:i}=qt,o=0;return{items:Zt.map((a,s)=>{let c=Math.ceil(a.rows.length/t),l=c===0?0:c*e+(c-1)*r,u={section:a,start:o,height:n+l};return o=u.start+u.height+(s===Zt.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:o}},[Zt,qt,a.gridSize]),en=(0,G.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=$t;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Gt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.rows.length/t)),u=Math.min(Math.max(Gt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.rows.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,rows:c.section.rows.slice(l,l+d),total:c.section.rows.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[$t,Gt]),tn=(0,G.useRef)(null);(0,G.useLayoutEffect)(()=>{let e=We.current,t=Yt.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Tc($t,Math.max(0,r-e.clientHeight/2));Kt(e=>e.section===i.section&&e.line===i.line?e:i)},[$t.columns,$t.tile,$t.header,$t.gap,$t.margin]),(0,G.useLayoutEffect)(()=>{let e=tn.current,t=We.current,n=Yt.current;if(tn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTop=Math.max(0,r+e.top-t.clientHeight/3)},[Gt]);let nn=(0,G.useRef)(0),rn=(0,G.useCallback)(e=>{nn.current===0&&(nn.current=requestAnimationFrame(()=>{nn.current=0;let t=Yt.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=en;if(r<a-2||r+i*1.5>a+o){let e=Tc($t,Math.max(0,r-i));Kt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&we?.()}))},[$t,en,we]);(0,G.useEffect)(()=>()=>{Fe.current!==0&&cancelAnimationFrame(Fe.current),nn.current!==0&&cancelAnimationFrame(nn.current)},[]);let an=(0,G.useCallback)(e=>{for(let t=0;t<$t.items.length;t++){let r=$t.items[t].section.rows.findIndex(t=>n(t.entry.fullPath,e));if(r<0)continue;let i=Math.floor(r/$t.columns),a=$t.items[t].start+(i>0?$t.header+i*($t.tile+$t.gap):0);return tn.current={top:a},Kt({section:t,line:i}),!0}return!1},[$t]);(0,G.useEffect)(()=>{let e=je.current;if(!e||e.length===0)return;let t=e.filter(e=>U.some(t=>n(t.entry.fullPath,e)));if(t.length===0)return;je.current=null;let r=t[0],i=U.findIndex(e=>n(e.entry.fullPath,r));Ze(new Set(t)),Ve.current=r,a.mode===`list`&&Pe.current&&i>=0?Pe.current.scrollTop=Math.max(0,i*Lt-Pe.current.clientHeight/2):an(r)},[U,Lt,a.mode,an]),(0,G.useEffect)(()=>{tn.current=null,Kt({section:0,line:0}),We.current&&(We.current.scrollTop=0)},[e?.path]),(0,G.useEffect)(()=>{Gt.section<Zt.length||(tn.current=null,Kt({section:0,line:0}),We.current&&(We.current.scrollTop=0))},[Zt.length,Gt.section]),(0,G.useEffect)(()=>{i.currentPath&&a.mode===`grid`&&an(i.currentPath)},[i.currentPath,an,a.mode]);let on=(0,G.useMemo)(()=>o?U.filter(e=>!e.entry.isDirectory&&Wr(e.entry.name)):[],[U,o]),sn=on.length,cn=(0,G.useMemo)(()=>on.slice(0,Ks),[on]),ln=(0,G.useMemo)(()=>o?fc(cn,uc):[],[cn,o]),un=(0,G.useMemo)(()=>ln.flatMap(e=>e.rows.map(e=>e.entry.fullPath)),[ln]),dn=un.filter(e=>R.has(e)).length,fn=un.length>0&&dn===un.length,pn=dn>0&&!fn,mn=(0,G.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),hn=(0,G.useMemo)(()=>Xt?Zt.flatMap(e=>e.rows.map(e=>e.entry.fullPath)):mn,[mn,Xt,Zt]),gn=U.length>0&&R.size>=U.length,_n=R.size>0&&!gn,vn=()=>{I||(gn?wn():Ze(new Set(mn)))},yn=(0,G.useCallback)((e,t)=>{I||e.length===0||(Ze(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ve.current=e[0]??null))},[I]),W=e?.path??``,bn=(0,G.useCallback)((e,t)=>{if(I){Ve.current=t,Ze(new Set([t]));return}let n=e.ctrlKey||e.metaKey;Ze(r=>{if(e.shiftKey&&Ve.current!==null){let e=mn.indexOf(Ve.current),i=mn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(mn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ve.current=t,e}return Ve.current=t,new Set([t])})},[mn,I]),xn=(0,G.useCallback)((e,t)=>{Ue.current=!1,bn(e,t)},[bn]),Sn=(0,G.useCallback)((e,t)=>{Ue.current=!0,bn(e,t)},[bn]),Cn=(0,G.useCallback)(e=>{I?(Ve.current=e,Ze(new Set([e]))):(Ve.current=e,Ze(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),wn=(0,G.useCallback)(()=>{Ve.current=null,Ue.current=!1,Ze(new Set)},[]);(0,G.useEffect)(()=>{if(Se===0||!xe||ft.current===Se||!e?.entries.some(e=>e.fullPath===xe))return;ft.current=Se,Ve.current=xe,Ze(new Set([xe])),lt({path:xe,value:v(xe)});let t=U.findIndex(e=>e.entry.fullPath===xe),n=Pe.current;if(!(t<0||!n)){if(a.mode===`list`){let e=t*Lt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(xe)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,e,xe,Se,Lt,U,a.mode]),(0,G.useEffect)(()=>{if(!ct)return;let e=U.findIndex(e=>e.entry.fullPath===ct.path),t=Pe.current;if(!(e<0||!t)){if(a.mode===`list`){let n=e*Lt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ct.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Pe,ct,Lt,U,a.mode]);let Tn=(0,G.useCallback)(()=>rt(null),[]),En=(0,G.useCallback)((e,t)=>{e.isDirectory?f(e.fullPath,Fr(t)):p?.(e.fullPath,Fr(t))},[f,p]),Dn=(0,G.useCallback)((e,t,n)=>{Je({entry:e,x:t,y:n})},[]),On=(0,G.useRef)(null),kn=(0,G.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path;es(e,R.has(n)?[...R]:[n])},[R]),An=(0,G.useCallback)(e=>{if(!Yo(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);On.current=t?.dataset.directory===`true`?t.dataset.path??W:W,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[W]),jn=(0,G.useCallback)(e=>{if(F)return;let{paths:t,move:n}=Xo(e),r=On.current??W;On.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[W,O,F]),Mn=(0,G.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||!t&&!he)return;let n=et.current;t&&!n.has(t)&&Ze(new Set([t])),t&&(Ve.current=t);let r=t?n.has(t)?[...n]:[t]:[];rt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Yn().then(_t,()=>_t(!1))},[he,W]),Nn=(0,G.useCallback)(()=>w?.(),[w]),Pn=(e,t)=>{Ve.current=e,Ze(new Set([e])),t&&lt({path:e,value:v(e)}),Nn()},Fn=at&&(0,$.jsx)(Ni,{initialDirectory:W,initialName:at.name,onCancel:()=>ot(null),onCompress:async e=>{let t=await xr(at.paths,e);return!t.ok||!t.path?(Ne(t.error??L(`could_not_create_the_archive`)),!1):(Pn(t.path,!1),!0)}}),In=async(e,t=!1)=>{let n=e,r=t;if(e.some(js)){let t=[];for(let n of e)if(!js(n))t.push(n);else{if(tt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ne(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Fs(n))}catch(e){Ne(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Jn(n,r)&&(_t(!0),E?.())},K=async e=>{if(!e)return;let t=await tr(e);t.cancelled||(t.ok?(je.current=t.created,Nn(),M?.()):Ne(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},q=async(e,t=!1)=>{if(!W)return;let n=e===null?await ir(W,t):await cr(W,e);!n.ok||n.path===null?Ne(n.error??L(`could_not_create_the_item`)):(Ve.current=n.path,Ze(new Set([n.path])),lt({path:n.path,value:v(n.path)}),Nn())},Ln=e=>{Ze(new Set([e.fullPath])),Ve.current=e.fullPath,lt({path:e.fullPath,value:e.name})},Rn=(0,G.useCallback)(e=>lt(t=>t&&{...t,value:e}),[]),zn=(0,G.useCallback)(()=>lt(null),[]),Bn=(0,G.useCallback)(async()=>{let e=ut.current;if(lt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=tt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name)return;let r=await rr(e.path,t);r.ok?(wn(),r.path&&ee?.(e.path,r.path),Nn(),window.setTimeout(()=>Nn(),250)):Ne(r.error??L(`could_not_rename_the_entry`))},[wn,ee,Nn,L]),J=async(e,t=!1)=>{if((t||se)&&!await Vn(e,t))return;let n=t,r=await nr(e,n);if(!r.ok&&r.needsPermanent){if(!await Vn(e,!0))return;n=!0,r=await nr(e,!0)}if(!r.ok&&r.needsRunningConfirm){if(!await Hn(e,n,r.running??[],!1))return;r=await nr(e,n,!0)}if(!r.ok&&!r.needsRunningConfirm&&(r.running?.length??0)>0)await Hn(e,n,r.running??[],!0);else if(r.ok)wn(),Nn();else{if(r.cancelled)return;Ne(r.error??L(n?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Vn=(0,G.useCallback)((e,t)=>new Promise(n=>st({paths:e,permanent:t,resolve:n})),[]),Hn=(0,G.useCallback)((e,t,n,r)=>new Promise(i=>st({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Un=(0,G.useCallback)(e=>{st(t=>(t?.resolve(e),null))},[]),Wn=(0,G.useCallback)(()=>Ue.current&&Ge.current!==null,[]),Gn=(0,G.useCallback)(()=>Wn()?un:hn,[Wn,un,hn]),Kn=(0,G.useCallback)(e=>{let t=Wn(),n=t?Ge.current:a.mode===`grid`?We.current:Pe.current;if(!n||!t&&a.mode===`list`&&(e===`left`||e===`right`))return;let r=Gn();if(r.length===0)return;let i=Ve.current&&r.includes(Ve.current)?Ve.current:R.size===1?[...R][0]:null,o=[...n.querySelectorAll(`[data-path]`)],s=i?o.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:ic(o,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):o[0]?.dataset.path??r[0],u&&(Ze(new Set([u])),Ve.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Gn,R,Wn,a.mode]);(0,G.useEffect)(()=>{if(!S||nt)return;let e=e=>{if(Br(e.target))return;pt.current?.();let t=Ir(e),n=[...R],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),Kn(t.slice(5));else if(t===`home`||t===`end`){let n=Gn();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];Ze(new Set([r])),Ve.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Z(x,`copy`,t)&&i(()=>{n.length>0&&In(n)}),Z(x,`duplicate`,t)&&i(()=>{n.length!==0&&W&&Xn(n,W,!1).then(e=>{e.ok&&(e.created.length>0&&Ze(new Set(e.created)),Nn())})}),Z(x,`cut`,t)&&i(()=>{n.length>0&&In(n,!0)}),Z(x,`paste`,t)&&i(()=>void K(W)),Z(x,`delete`,t)&&i(()=>{n.length>0&&J(n)}),Z(x,`deletePermanently`,t)&&i(()=>{n.length>0&&J(n,!0)}),Z(x,`selectAll`,t)&&i(()=>{let e=He.current&&o&&cn.length>0?cn.map(e=>e.entry.fullPath):mn;Ze(new Set(e)),De?.(),Ve.current=e[0]??null}),Z(x,`invertSelection`,t)&&i(()=>{Ze(new Set(mn.filter(e=>!R.has(e)))),Ve.current=mn[0]??null}),Z(x,`rename`,t)&&r&&i(()=>void Ln(r)),Z(x,`open`,t)&&r&&i(()=>{r.isDirectory?f(r.fullPath):p?.(r.fullPath)}),Z(x,`newFolder`,t)&&i(()=>void q(null)),Z(x,`terminal`,t)&&i(()=>void pr(W)),Z(x,`properties`,t)&&i(()=>void lr(n.length>0?n:W?[W]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[mn,In,q,W,S,nt,f,p,Gn,K,J,Ln,U,R,x,Kn]);let qn=B?.running?(0,$.jsx)(Ki,{confirmLabel:B.permanent?L(`delete`):L(`move`),message:B.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:Dc(B.programs),target:B.paths.length===1?L(`this_item`):L(`count_items`,{count:B.paths.length})}):L(`programs_are_using_target_continue`,{programs:Dc(B.programs),target:B.paths.length===1?L(`this_item`):L(`count_items`,{count:B.paths.length})}),onCancel:()=>Un(!1),onConfirm:B.blocked?void 0:()=>Un(!0),programs:B.programs??[]}):B?(0,$.jsx)(qe,{confirmLabel:B.permanent?L(`delete`):L(`move`),danger:B.permanent,message:B.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:B.paths.length===1?L(`this_item`):L(`count_items`,{count:B.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:B.paths.length===1?L(`this_item`):L(`count_items`,{count:B.paths.length})}),onCancel:()=>Un(!1),onConfirm:()=>Un(!0),open:!0,title:B.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,Y=(0,G.useMemo)(()=>{if(!e||R.size===0)return null;let t=mn.find(e=>R.has(e));return t?U.find(e=>e.entry.fullPath===t)?.entry??null:null},[mn,e,U,R]),Zn=(0,G.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:v(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:h(t)},{label:L(`items`),value:b(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),Qn=(0,G.useMemo)(()=>{if(!Y||!e)return null;let t=Y.isDirectory?e.folderSizes[Y.name]:void 0,n=e.tags[Y.name]??[],r=Y.name.lastIndexOf(`.`),i=r>0&&r<Y.name.length-1?Y.name.slice(r+1).toUpperCase():`—`;return{name:Y.name,path:Y.fullPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.modified,created:Y.created,fields:[{label:L(`type`),value:ti(Y.name,Y.isDirectory,Y.linkTarget,L)},...Y.isDirectory&&e.repositories?.includes(Y.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...Y.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:Y.isDirectory?`—`:i},{label:L(`location`),value:e.path},{label:L(`full_path`),value:Y.fullPath},{label:L(`size`),value:Y.isDirectory?t===void 0?`—`:h(t):h(Y.size)},...Y.isDirectory?[{label:L(`items`),value:`${e.counts[Y.name]??`—`}`}]:[],{label:L(`modified`),value:d(Y.modified),time:Y.modified},{label:L(`created`),value:d(Y.created),time:Y.created},{label:L(`link_status`),value:Y.linkTarget==null?Y.linkCount>1?L(`hard_link`):`—`:Y.linkValid?`ok`:L(`broken`)},...Y.linkTarget?[{label:L(`target`),value:Y.linkTarget}]:[],...Y.linkCount>1?[{label:L(`links`),value:String(Y.linkCount)}]:[],{label:L(`attributes`),value:[Y.isHidden?L(`hidden`):``,Y.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:L(`tags`),value:n.join(`, `)}]:[]]}},[e,Y,L]),$n=nt?.paths.length===1?nt.paths[0]:null,er=$n?U.find(e=>e.entry.fullPath===$n)?.entry:void 0,ar=er?{path:er.fullPath,isDirectory:er.isDirectory}:null,or=Qn??Zn,sr=(0,G.useRef)(fe);sr.current=fe,(0,G.useEffect)(()=>{sr.current?.(or)},[fe,or]);let ur=de&&or&&(0,$.jsx)(ma,{info:or,onWidth:ht,selectionNote:R.size>1?b(L,R.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:le,videoAutoplay:ue,width:mt});return r&&!e?(0,$.jsx)(Vl,{children:(0,$.jsx)(Ul,{children:r})}):!e&&!t?(0,$.jsx)(Vl,{children:(0,$.jsx)(Hl,{children:L(`nothing_selected`)})}):a.mode===`grid`?(0,$.jsxs)(qc,{onPointerDown:pe,children:[(0,$.jsxs)(Jc,{children:[(0,$.jsxs)(nl,{ref:We,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||wn()},onContextMenu:e=>Mn(e),onDragOver:An,onDragStart:kn,onDrop:jn,onScroll:e=>{let t=e.currentTarget;P?.(t),rn(t)},children:[_&&U.length>0&&(0,$.jsxs)(Wc,{children:[(0,$.jsx)(Hc,{$checked:!I&&gn,$partial:!I&&_n,"aria-label":L(gn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),vn()},title:L(gn?`select_none`:`select_all`),type:`button`,children:gn?(0,$.jsx)(Ht,{size:10}):_n?(0,$.jsx)(Uc,{}):null}),(0,$.jsx)(`span`,{children:L(gn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(cl,{$size:a.gridSize,children:(0,$.jsx)(Mc,{size:a.gridSize})}):(0,$.jsxs)(`div`,{ref:Yt,children:[(0,$.jsx)(rl,{"aria-hidden":`true`,style:{height:en.top}}),(0,$.jsx)(Pc,{counts:e?.counts,currentPath:Ct?i.currentPath:null,groups:en.parts,gridSize:a.gridSize,innerRef:Ae,onContextMenu:Mn,onOpen:f,onOpenFile:p,onRenameCancel:zn,onRenameChange:Rn,onRenameCommit:Bn,onSelect:xn,onToggle:Cn,onTogglePaths:I?void 0:yn,openOnSingleClick:y,renaming:ct,searching:Ct,selected:R,showCheckboxes:_,showTarget:wt}),(0,$.jsx)(rl,{"aria-hidden":`true`,style:{height:Math.max(0,en.total-en.top-en.height)}})]}),!t&&e&&U.length===0&&(0,$.jsx)(Bl,{children:(0,$.jsx)(Hl,{children:r??(Ct&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})}),me]}),nt&&(0,$.jsx)(gi,{canPaste:gt,directory:W,platform:k,allowCompression:!0,menu:nt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:Pn,gitEntries:e?.git?.entries,onGitChanged:Nn,onClose:Tn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:In,onCreateFile:e=>void q(e),onCreateFolder:e=>void q(null,e),onDelete:J,onOpen:f,onOpenFile:p,onPaste:K,onRefresh:Nn,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Ln(t)},shortcuts:x,target:ar}),Fn,qn]}),ur]}):(0,$.jsxs)(qc,{onPointerDown:pe,children:[(0,$.jsxs)(Jc,{children:[(0,$.jsxs)(Yc,{onScroll:e=>{Pe.current&&Pe.current.scrollLeft!==e.currentTarget.scrollLeft&&(Pe.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Me,style:{gridTemplateColumns:Et},children:[(0,$.jsxs)(zc,{ref:Ot,children:[_&&(0,$.jsx)(Hc,{$checked:!I&&gn,$partial:!I&&_n,"aria-label":L(gn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),vn()},title:L(gn?`select_none`:`select_all`),type:`button`,children:gn?(0,$.jsx)(Ht,{size:10}):_n?(0,$.jsx)(Uc,{}):null}),(0,$.jsxs)(Xc,{onClick:()=>l(`name`),type:`button`,children:[L(`name`),rc(a,`name`)]}),(0,$.jsx)(Vc,{"aria-label":L(`resize_column`),onDoubleClick:()=>H[0]&&Mt(H[0].id),onPointerDown:At,role:`separator`})]}),H.map((e,t)=>(0,$.jsxs)(Bc,{children:[(0,$.jsxs)(Xc,{onClick:()=>l(e.id),type:`button`,children:[L(e.label),rc(a,e.id)]}),t<H.length-1&&(0,$.jsx)(Vc,{"aria-label":L(`resize_column`),onDoubleClick:()=>Mt(e.id),onPointerDown:e=>jt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Zc,{onClick:e=>{e.target===e.currentTarget&&wn()},onContextMenu:e=>Mn(e),onDragOver:An,onDragStart:kn,onDrop:jn,onScroll:e=>{let t=e.currentTarget;Me.current&&Me.current.scrollLeft!==t.scrollLeft&&(Me.current.scrollLeft=t.scrollLeft),Ie.current=t,Fe.current===0&&(Fe.current=requestAnimationFrame(()=>{Fe.current=0;let e=Ie.current;e&&ze(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Pe,children:[t&&!e?(0,$.jsx)(Ac,{template:Et,columns:H.length}):(0,$.jsxs)($.Fragment,{children:[zt>0&&(0,$.jsx)(`div`,{style:{height:zt*Lt}}),Ut.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Ic,{current:Ct&&n===i.currentPath,dim:Ct&&t.ranges===null,height:Lt,iconSize:a.iconSize,innerRef:Ae,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Mn,onOpen:En,onRenameCancel:zn,onRenameChange:Rn,onRenameCommit:Bn,onSelect:xn,onTagEdit:Dn,onToggle:Cn,openOnSingleClick:y,renaming:ct?.path===n?{value:ct.value}:null,row:t,selected:R.has(n),showCheckboxes:_,showTarget:wt,template:Et,visible:H},n)}),Wt>0&&Array.from({length:Wt},(e,t)=>(0,$.jsx)(jc,{height:Lt},`pending-${t}`)),Bt<Rt&&(0,$.jsx)(`div`,{style:{height:(Rt-Bt)*Lt}})]}),!t&&e&&U.length===0&&(0,$.jsx)(Vl,{children:(0,$.jsx)(Hl,{children:r??(Ct&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`))})})]}),o&&on.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Qc,{onDoubleClick:St,onPointerDown:yt,onPointerMove:bt,onPointerUp:xt,title:L(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)($c,{onPointerEnter:()=>{He.current=!0},onPointerLeave:()=>{He.current=!1},style:{height:Ye},children:[(0,$.jsxs)(el,{children:[_&&!I&&un.length>0&&(0,$.jsx)(Hc,{$checked:fn,$partial:pn,"aria-label":L(fn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),yn(un,!fn)},title:L(fn?`select_none`:`select_all`),type:`button`,children:fn?(0,$.jsx)(Ht,{size:10}):pn?(0,$.jsx)(Uc,{}):null}),L(`preview`),(0,$.jsx)(tl,{children:sn>Ks?`${cn.length} / ${sn}`:sn})]}),(0,$.jsx)(nl,{ref:Ge,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||wn()},onContextMenu:e=>Mn(e),children:(0,$.jsx)(Pc,{counts:e?.counts,currentPath:Ct?i.currentPath:null,groups:ln,gridSize:a.gridSize,onContextMenu:Mn,onOpen:f,onOpenFile:p,onSelect:Sn,onToggle:Cn,onTogglePaths:I?void 0:yn,openOnSingleClick:y,searching:Ct,selected:R,showCheckboxes:_,showTarget:wt})})]})]}),Ke&&e&&(0,$.jsx)(Io,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>u?.(Ke.entry.name,e,t),onClose:()=>Je(null),tags:e.tags[Ke.entry.name]??[],x:Ke.x,y:Ke.y}),nt&&(0,$.jsx)(gi,{canPaste:gt,directory:W,platform:k,allowCompression:!0,menu:nt,onAddToTray:te,onAddFavorite:A,onRemoveFavorite:ne,favoritePaths:re,onExtractArchive:ie,onOpenAsArchive:j,onAddToStartMenu:ae,onArchiveCreated:Pn,gitEntries:e?.git?.entries,onGitChanged:Nn,onClose:Tn,onCompressTo:(e,t)=>ot({paths:e,name:t}),onCopy:In,onCreateFile:e=>void q(e),onCreateFolder:e=>void q(null,e),onDelete:J,onOpen:f,onOpenExternally:g,onOpenFile:p,onSelectEntry:m,onPaste:K,onRefresh:Nn,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Ln(t)},shortcuts:x,target:ar}),Fn,qn]}),ur]})}function rc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function ic(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ac=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function oc(e,t,n,r){switch(t.sort){case`type`:return ti(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function sc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=oc(r.entry,e,t,n),o=oc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:ac.compare(String(a),String(o));return e.sortDescending?-s:s}}function cc(e,t,n,r){let i=new Map(e.map(e=>[e,oc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ac.compare(String(r),String(a));return t.sortDescending?-o:o})}function lc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}var uc=Vr.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.entry.isDirectory&&Ur(t.entry.name)===e})),dc=[{id:`folders`,label:`folders`,match:e=>e.entry.isDirectory},...uc.filter(e=>e.id===`image`||e.id===`video`),{id:`files`,label:`other_files`,match:()=>!0}];function fc(e,t){let n=t.map(e=>({id:e.id,label:e.label,rows:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].rows.push(r)}return n.filter(e=>e.rows.length>0)}function pc(e){return Math.max(24,Math.min(e-56,160))}function mc(e,t,n,r,i){switch(e){case`type`:return ti(t.name,t.isDirectory,t.linkTarget,i);case`size`:return Oc(t,n);case`modified`:return d(t.modified);case`created`:return d(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function hc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function gc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(hc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function _c(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function vc(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function yc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(hc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${vc(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${vc(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function bc(e,t){return`${e(`git_changes_inside`)}\n${yc(e,t)}`}function xc({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(zl,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var Sc=new WeakMap,Cc=new Map;function wc(e){let t=Cc.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=Sc.get(n.target);Sc.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),Cc.set(e,t)),t}function Tc(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.rows.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Ec(e,t,n){let r=wc(n);return Sc.set(e,t),r.observe(e),()=>{Sc.delete(e),r.unobserve(e)}}function Dc(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Oc(e,t){if(!e.isDirectory)return h(e.size);let n=t[e.name];return n===void 0?`—`:h(n)}function kc({entry:e,size:t=18}){let n=T(),r=(0,G.useRef)(null),[i,a]=(0,G.useState)(!1);(0,G.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Ec(e,()=>a(!0),`250px`)}},[i]);let o=be(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=R(s);return(0,$.jsxs)(Lc,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)($r,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(H,{size:t}):(0,$.jsx)($r,{name:Qr(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(Rc,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(dn,{size:Math.max(8,Math.round(t*.52))})})]})}function Ac({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(ll,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(pl,{children:[(0,$.jsx)(dl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(dl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(dl,{style:{width:t%2==0?44:92}},t))]},r))})}function jc({height:e}){return(0,$.jsxs)(ul,{style:{height:e},children:[(0,$.jsx)(dl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(dl,{style:{width:`34%`}})]})}function Mc({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(Nl,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(Pl,{children:(0,$.jsx)(dl,{style:{height:e,width:e}})}),(0,$.jsx)(Il,{children:(0,$.jsx)(dl,{style:{height:9,width:`${t}%`}})})]},n))})}var Nc=(0,G.memo)(function({row:e,current:t,dim:n,iconSize:r,itemCount:i,showTarget:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onRenameChange:d,onRenameCommit:f,onRenameCancel:p,onSelect:m,onToggle:g,onContextMenu:_,onOpen:v,onOpenFile:y}){let b=T(),x=Q(),S=!e.entry.isDirectory&&Wr(e.entry.name),C=(0,G.useRef)(null),[w,ee]=(0,G.useState)(!1);(0,G.useEffect)(()=>{if(!S||w)return;let e=C.current;if(e){if(!(`IntersectionObserver`in window))ee(!0);else return Ec(e,()=>ee(!0),`400px`)}},[S,w]);let E=_e(S&&w?e.entry.fullPath:null,192,e.entry.modified),[D,O]=(0,G.useState)(!1),te=S&&E!==null&&!D,k=e.entry.fullPath,A=t=>{e.entry.isDirectory?v(k,Fr(t)):y?.(k,Fr(t))};return(0,$.jsxs)(Nl,{$current:t,$dim:n,$image:te,$selected:s,onClick:e=>{m(e,k),l&&A(e)},onContextMenu:e=>_(e,k),onDoubleClick:e=>{l||A(e)},ref:e=>{C.current=e,t&&o&&(o.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!u,children:[c&&(0,$.jsx)(Kc,{$checked:s,onClick:e=>{e.stopPropagation(),g(k)},onDoubleClick:e=>e.stopPropagation(),title:b(s?`deselect`:`select`),type:`button`,children:s&&(0,$.jsx)(Ht,{size:10})}),(0,$.jsxs)(Pl,{children:[te?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>O(!0),src:E}):(0,$.jsx)(Fl,{children:e.place&&x.useIcons?(0,$.jsx)(Ka,{place:e.place,size:r}):(0,$.jsx)(kc,{entry:e.entry,size:r})}),e.git&&(0,$.jsx)(xl,{code:e.git,mark:!0,title:e.entry.isDirectory?bc(b,e.git):yc(b,e.git)}),e.repository&&(0,$.jsx)(_l,{title:b(`git_repository`),children:(0,$.jsx)(bt,{size:9})})]}),(0,$.jsxs)(Il,{children:[u?(0,$.jsx)(Fc,{onCancel:()=>p?.(),onChange:e=>d?.(e),onCommit:()=>f?.(),value:u.value}):(0,$.jsx)(Ll,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(xc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(hl,{title:b(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dn,{size:9}),b(`encrypted`)]}),e.cut&&(0,$.jsxs)(Tl,{title:b(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(zt,{size:9}),b(`cut`)]}),(0,$.jsx)(Rl,{children:e.entry.isDirectory?i===void 0?ti(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b):b(`type_count_items`,{type:ti(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),count:i}):b(`type_size`,{type:ti(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,b),size:h(e.entry.size)})}),a&&e.entry.linkTarget&&(0,$.jsxs)(Dl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(yt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Pc({groups:e,gridSize:t,counts:n,showTarget:r,searching:i,currentPath:a,innerRef:o,selected:s,showCheckboxes:c,openOnSingleClick:l,renaming:u,onSelect:d,onToggle:f,onTogglePaths:p,onContextMenu:m,onOpen:h,onOpenFile:g,onRenameChange:_,onRenameCommit:v,onRenameCancel:y}){let b=T();return(0,$.jsx)($.Fragment,{children:e.map(e=>{let x=e.rows.map(e=>e.entry.fullPath),S=x.filter(e=>s.has(e)).length,C=x.length>0&&S===x.length,w=S>0&&!C,ee=e.total!==void 0&&e.rows.length<e.total;return(0,$.jsxs)(il,{children:[e.headerShown!==!1&&(0,$.jsxs)(al,{children:[c&&p&&!ee&&x.length>0&&(0,$.jsx)(Hc,{$checked:C,$partial:w,"aria-label":b(C?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),p(x,!C)},title:b(C?`select_none`:`select_all`),type:`button`,children:C?(0,$.jsx)(Ht,{size:10}):w?(0,$.jsx)(Uc,{}):null}),b(e.label),(0,$.jsx)(ol,{children:e.total??e.rows.length}),(0,$.jsx)(sl,{})]}),(0,$.jsx)(cl,{$size:t,children:e.rows.map(e=>(0,$.jsx)(Nc,{current:i&&e.entry.fullPath===a,dim:i&&e.ranges===null,iconSize:pc(t),innerRef:o,itemCount:n?.[e.entry.name],onContextMenu:m,onOpen:h,onOpenFile:g,onSelect:d,onToggle:f,openOnSingleClick:l,onRenameCancel:y,onRenameChange:_,onRenameCommit:v,renaming:u?.path===e.entry.fullPath?u:null,row:e,selected:s.has(e.entry.fullPath),showCheckboxes:c,showTarget:r},e.entry.fullPath))})]},e.id)})})}function Fc({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(El,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Ic=(0,G.memo)(function({row:e,current:t,dim:n,selected:r,showCheckboxes:i,showTarget:a,openOnSingleClick:o,iconSize:s,height:c,template:l,visible:u,folderSizes:d,counts:f,tagColors:p,innerRef:m,renaming:h,onSelect:g,onToggle:_,onContextMenu:v,onOpen:y,onTagEdit:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=T(),ee=Q(),E=e.entry.fullPath;return(0,$.jsxs)(fl,{$current:t,$dim:n,$height:c,$hidden:e.entry.isHidden,$selected:r,onClick:t=>{g(t,E),o&&y(e.entry,t)},onContextMenu:e=>v(e,E),onDoubleClick:t=>{o||y(e.entry,t)},ref:t?m:void 0,style:{gridTemplateColumns:l},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!h,children:[(0,$.jsxs)(pl,{children:[i&&(0,$.jsx)(Gc,{$checked:r,onClick:e=>{e.stopPropagation(),_(E)},onDoubleClick:e=>e.stopPropagation(),title:w(r?`deselect`:`select`),type:`button`,children:r&&(0,$.jsx)(Ht,{size:10})}),e.place&&ee.useIcons?(0,$.jsx)(Lc,{children:(0,$.jsx)(Ka,{place:e.place,size:s})}):(0,$.jsx)(kc,{entry:e.entry,size:s}),h?(0,$.jsx)(Fc,{onCancel:C,onChange:x,onCommit:S,value:h.value}):(0,$.jsx)(ml,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(xc,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(hl,{title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dn,{size:9}),w(`encrypted`)]}),e.git&&(0,$.jsx)(xl,{code:e.git,title:e.entry.isDirectory?bc(w,e.git):yc(w,e.git)}),e.repository&&(0,$.jsxs)(gl,{title:w(`git_repository`),children:[(0,$.jsx)(bt,{size:9}),w(`git`)]}),e.cut&&(0,$.jsxs)(Tl,{title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(zt,{size:9}),w(`cut`)]}),a&&e.entry.linkTarget&&(0,$.jsxs)(Dl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(yt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),u.map(t=>(0,$.jsx)(Ol,{children:t.id===`tags`?(0,$.jsx)(kl,{onClick:t=>{t.stopPropagation(),b(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=p?.[e]??`#64748b`;return(0,$.jsx)(Al,{$color:t,$ink:Fo(t),children:e},e)}):(0,$.jsx)(jl,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(Ml,{children:w(`broken`)}):t.id===`modified`?(0,$.jsx)(lt,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(lt,{value:e.entry.created}):mc(t.id,e.entry,d,f,w)},t.id))]})}),Lc=A.span`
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
`,Rc=A.span`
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
`,zc=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Bc=A.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Vc=A.span`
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
`,Hc=A.button`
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
`,Uc=A.span`
    width: 7px;
    height: 2px;
    border-radius: 1px;
    background: #fff;
`,Wc=A.div`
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
`,Gc=A.button`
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
`,Kc=A(Gc)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,qc=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Jc=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Yc=A.div`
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
`,Xc=A.button`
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
`,Zc=A.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Qc=A.div`
    height: 6px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.35);
    }
`,$c=A.div`
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    min-height: 0;
    background: rgba(var(--bg-rgb), 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,el=A.div`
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
`,tl=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
`,nl=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* The window is placed by the grid itself; the browser must not move it a second time. */
    overflow-anchor: none;
    padding: 12px 14px 24px;
`,rl=A.div`
    flex: none;
`,il=A.section`
    & + & {
        margin-top: 22px;
    }
`,al=A.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ol=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,sl=A.span`
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, var(--border-color), transparent);
`,cl=A.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${({$size:e})=>e+42}px, 1fr));
    grid-auto-rows: ${({$size:e})=>e}px;
    gap: 10px;
    align-content: start;
`,ll=A.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,ul=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,dl=A.span`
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
`,fl=A.div`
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
`,pl=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,ml=A.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,hl=A.span`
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
`,gl=A.span`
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
`,_l=A.span`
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
`;function vl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function yl(e){return`color-mix(in srgb, ${vl(e)} 62%, var(--text-primary))`}function bl(e,t){return`color-mix(in srgb, ${vl(e)} ${t}%, transparent)`}function xl({code:e,title:t,mark:n=!1}){let r=n?wl:Cl;return(0,$.jsx)(Sl,{$mark:n,title:t,children:gc(e).map(t=>(0,$.jsx)(r,{$tone:_c(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Sl=A.span`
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
`,Cl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>bl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>bl(e,12)};
    color: ${({$tone:e})=>yl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,wl=A.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>bl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>bl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>yl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Tl=A.span`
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
`,El=A.input`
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
`,Dl=A.span`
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
`,Ol=A.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,kl=A.button`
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
`,Al=A.span`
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
`,jl=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,Ml=A.span`
    color: #fca5a5;
`,Nl=A.div`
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
`,Pl=A.div`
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
`,Fl=A.span`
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
`,Il=A.div`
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
`,Ll=A.span`
    width: 100%;
    overflow: hidden;
    color: ${({$broken:e})=>e?`#f87171`:`var(--text-secondary)`};
    text-align: left;
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rl=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,zl=A.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Bl=A.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Vl=A.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Hl=A.p`
    font-size: 13px;
    color: var(--text-muted);
`,Ul=A.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,Wl=50,Gl=160;function Kl({git:e}){let t=T(),n=(0,G.useRef)(null),r=(0,G.useRef)(null),i=(0,G.useRef)(0),a=(0,G.useRef)(!1),[o,s]=(0,G.useState)(!1),[c,l]=(0,G.useState)(null),[u,d]=(0,G.useState)([]),[f,p]=(0,G.useState)(!1),[m,h]=(0,G.useState)(!1),[g,_]=(0,G.useState)(null),v=ql(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,G.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await oi(e,n,Wl);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,G.useCallback)(()=>s(!1),[]),w=(0,G.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);(0,G.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-git-panel]`)||t.closest(`[data-git-chip]`))||C()},t=e=>{e.key===`Escape`&&C()},n=()=>C();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[o,C]),(0,G.useEffect)(()=>{s(!1)},[e.root]),(0,G.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let ee=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(eu,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[y,ee,e.changed>0?b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(bt,{size:11}),(0,$.jsx)(tu,{children:y}),v===`synced`&&(0,$.jsx)(ru,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Ht,{size:9})}),v===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(ru,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(ru,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,$.jsx)(nu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(iu,{children:e.changed})]}),o&&c&&(0,yi.createPortal)((0,$.jsxs)(au,{$bottom:c.bottom,$right:c.right,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(ou,{children:[(0,$.jsxs)(su,{children:[(0,$.jsx)(bt,{size:12}),t(`git`)]}),(0,$.jsx)(cu,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),(0,$.jsx)(lu,{title:e.root,children:e.root}),(0,$.jsxs)(uu,{children:[(0,$.jsxs)(du,{title:y,children:[(0,$.jsx)(bt,{size:10}),y]}),e.upstream&&(0,$.jsxs)(fu,{children:[`→ `,e.upstream]}),(0,$.jsxs)(pu,{$state:v,children:[v===`synced`&&(0,$.jsx)(Ht,{size:9}),ee]})]}),e.changed>0&&(0,$.jsxs)(mu,{children:[(0,$.jsx)(hu,{}),b(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(gu,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(_u,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(vu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Gl&&w()},ref:r,children:[u.length===0&&!g&&(0,$.jsx)(Ou,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(Yl,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(ju,{children:t(`git_loading_commits`)}),g&&(0,$.jsxs)(ku,{children:[(0,$.jsx)(`span`,{children:g}),(0,$.jsx)(Au,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function ql(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Jl(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Yl({commit:e}){let t=Jl(e),n=t.slice(0,2);return(0,$.jsxs)(yu,{children:[(0,$.jsxs)(bu,{children:[(0,$.jsx)(xu,{title:e.hash,children:e.short}),(0,$.jsx)(Su,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Cu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(wu,{children:`·`}),(0,$.jsx)(lt,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Tu,{children:[n.map(e=>(0,$.jsx)(Eu,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Du,{children:[`+`,t.length-n.length]})]})]})]})}function Xl(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Zl(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Ql=`#58c982`,$l=`#e7b341`,eu=A.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Zl(Ql,50):Zl($l,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Zl(Ql,10):Zl($l,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Xl(e===`synced`?Ql:$l)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Zl(Ql,70):Zl($l,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,tu=A.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nu=A.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Xl($l)};
`,ru=A.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Xl(e===`synced`?Ql:$l)};
`,iu=A.span`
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
`,au=A.div`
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
    ${nt}
    ${Ze}
`,ou=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,su=A.span`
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
`,cu=A.button`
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
`,lu=A.div`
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
`,uu=A.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,du=A.span`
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
`,fu=A.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pu=A.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Zl(Ql,50):Zl($l,55)};
    background: ${({$state:e})=>e===`synced`?Zl(Ql,10):Zl($l,12)};
    color: ${({$state:e})=>Xl(e===`synced`?Ql:$l)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,mu=A.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,hu=A.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,gu=A.div`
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
`,_u=A.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,vu=A.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 6px;
`,yu=A.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,bu=A.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,xu=A.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Su=A.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cu=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,wu=A.span`
    opacity: 0.6;
`,Tu=A.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Eu=A.span`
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
`,Du=A.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Ou=A.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,ku=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Au=A.button`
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
`,ju=A.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Mu=1500,Nu=20;function Pu(){let e=T(),t=(0,G.useRef)(null),[n,r]=(0,G.useState)(null),[i,a]=(0,G.useState)(!1),[o,s]=(0,G.useState)(null);(0,G.useEffect)(()=>{let e=!0,t=()=>ke().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Mu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=c.length+l.length;(0,G.useEffect)(()=>{u===0&&a(!1)},[u]);let d=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},f=(0,G.useCallback)(()=>a(!1),[]);return(0,G.useEffect)(()=>{if(!i)return;let e=e=>{let t=e.target;t instanceof Element&&(t.closest(`[data-background-panel]`)||t.closest(`[data-background-chip]`))||f()},t=e=>{e.key===`Escape`&&f()},n=()=>f();return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),window.addEventListener(`resize`,n),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t),window.removeEventListener(`resize`,n),window.removeEventListener(`blur`,n)}},[i,f]),u===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Fu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?f():d(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(Yt,{size:11}),(0,$.jsx)(Iu,{children:u>9?`9+`:u})]}),i&&o&&(0,yi.createPortal)((0,$.jsxs)(Lu,{$bottom:o.bottom,$right:o.right,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Ru,{children:[(0,$.jsxs)(zu,{children:[(0,$.jsx)(Yt,{size:12}),e(`background_tasks`)]}),(0,$.jsx)(Bu,{"aria-label":e(`close`),onClick:f,title:e(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),(0,$.jsxs)(Vu,{children:[c.length>0&&(0,$.jsxs)(Hu,{children:[(0,$.jsxs)(Uu,{children:[e(`index_tasks`),(0,$.jsx)(Wu,{children:c.length})]}),c.slice(0,Nu).map(e=>(0,$.jsx)(Gu,{title:e,children:e},e)),c.length>Nu&&(0,$.jsxs)(Ku,{children:[`+`,c.length-Nu]})]}),l.length>0&&(0,$.jsxs)(Hu,{children:[(0,$.jsxs)(Uu,{children:[e(`encryption`),(0,$.jsx)(Wu,{children:l.length})]}),l.slice(0,Nu).map(e=>(0,$.jsx)(Gu,{title:e,children:e},e)),l.length>Nu&&(0,$.jsxs)(Ku,{children:[`+`,l.length-Nu]})]})]})]}),document.body)]})}var Fu=A.button`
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
`,Iu=A.span`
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
`,Lu=A.div`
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
    ${nt}
    ${Ze}
`,Ru=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,zu=A.span`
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
`,Bu=A.button`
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
`,Vu=A.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    padding: 12px;
`,Hu=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Uu=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 2px 4px;
    font-size: 9.5px;
    font-weight: 600;
    color: var(--text-tertiary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Wu=A.span`
    min-width: 15px;
    padding: 0 4px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    text-align: center;
`,Gu=A.div`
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
`,Ku=A.span`
    padding: 2px 4px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,qu={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`},Ju=`yafm://`,Yu={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`};function Xu(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Zu(e){return`${Ju}${e===`home`?`overview`:e}`}function Qu(e){return Xu(e)?Yu[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function $u(e){let t=e.trim();if(t.length===0)return null;if(!Xu(t))return t;let n=Yu[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Zu(n):null}function ed({location:e,size:t=13}){switch(Qu(e)){case`home`:return(0,$.jsx)(Mt,{size:t});case`settings`:return(0,$.jsx)(vt,{size:t});case`recycle`:return(0,$.jsx)(Tn,{size:t});case`gallery`:return(0,$.jsx)(H,{size:t});default:return y(e)?(0,$.jsx)(an,{size:t}):(0,$.jsx)(H,{size:t})}}function td(e){let t=e.replace(/[\\/]+$/,``),n=Math.max(t.lastIndexOf(`\\`),t.lastIndexOf(`/`));return n>=0?t.slice(n+1):t}function nd(){let e=T();return t=>{let n=Qu(t);return n?e(qu[n]):td(t)}}var rd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,id=`/assets/bloom-BpfZWiaG.mp4`,ad=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,od=`/assets/drift-BRBSQL2_.mp4`,sd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,cd=`/assets/ember-CtSz0YxR.mp4`,ld=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],ud=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],dd=[{id:`builtin:video:drift`,name:`drift`,url:od,poster:ad},{id:`builtin:video:ember`,name:`ember`,url:cd,poster:sd},{id:`builtin:video:bloom`,name:`bloom`,url:id,poster:rd}],fd=ud.map(e=>({...e,variants:ld.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:vd(yd(e.id,t,!1)),lightUrl:vd(yd(e.id,t,!0))}))})),pd=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>ld.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:vd(bd(e.id,t,!1)),lightUrl:vd(bd(e.id,t,!0))}))),md=new Map([...fd.flatMap(e=>e.variants),...pd].map(e=>[e.id,e])),hd=new Map(dd.map(e=>[e.id,e]));function gd(e,t=`dark`){if(hd.has(e))return hd.get(e).url;let n=md.get(e)??md.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function _d(e){return hd.has(e)}function vd(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function yd(e,t,n){return e===`dunes`?Dd(t,n):e===`tide`?Od(t,n):Ed(t,n)}function bd(e,t,n){return e===`skyline`?Sd(t,n):e===`orbit`?Cd(t,n):xd(t,n)}function xd({accent:e,secondary:t},n){let r=Td(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=Td(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=Td(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=Td(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=Td(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1450" cy="330" r="120" fill="${Td(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function Sd({accent:e,secondary:t},n){let r=Td(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=Td(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=Td(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=Td(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <rect x="0" y="720" width="1920" height="360" fill="${Td(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function Cd({accent:e,secondary:t},n){let r=Td(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=Td(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=Td(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${Td(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${Td(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${Td(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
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
    <circle cx="1450" cy="300" r="18" fill="${Td(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function wd(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function Td(e,t,n){let[r,i,a]=wd(e),[o,s,c]=wd(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Ed({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${Td(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${Td(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${Td(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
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
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${Td(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function Dd({accent:e,secondary:t},n){let r=Td(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=Td(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=Td(e,t,.25),o=Td(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=Td(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=Td(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1480" cy="250" r="110" fill="${Td(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function Od({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${Td(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${Td(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${Td(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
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
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${Td(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var kd=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function Ad(e){return kd.test(e)}function jd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):c(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=se(i),o=n?.startsWith(`builtin:`)?gd(n,t):r??a,s=r===null?i===null?n!==null&&_d(n):Ad(i):Ad(r.split(/[?#]/)[0]);if(!n||!o)return null;let l=`blur(${e?.backgroundBlur??B().backgroundBlur}px) saturate(${e?.backgroundSaturation??B().backgroundSaturation}%) brightness(${e?.backgroundBrightness??B().backgroundBrightness}%)`;return(0,$.jsxs)(Md,{"aria-hidden":!0,children:[s?(0,$.jsx)(Pd,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:l}}):(0,$.jsx)(Nd,{src:o,style:{filter:l}}),(0,$.jsx)(Fd,{})]})}var Md=A.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,Nd=A.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Pd=A.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,Fd=A.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function Id({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=T(),s=(0,G.useRef)(null),[c,l]=(0,G.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return(0,G.useEffect)(()=>{s.current?.focus();let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200),r=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,r,!0),()=>{window.clearInterval(t),window.removeEventListener(`keydown`,r,!0)}},[n,i]),(0,yi.createPortal)((0,$.jsx)(Bd,{onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Vd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Hd,{children:o(`protected_folder`)}),(0,$.jsx)(Ud,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Wd,{children:t.map(e=>(0,$.jsxs)(Gd,{children:[(0,$.jsx)(Kd,{children:e.path}),(0,$.jsx)(qd,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Jd,{children:Ld(o,u,r??!1)}),(0,$.jsx)(Yd,{children:Rd(o,u)}),(0,$.jsx)(Xd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Zd,{children:[(0,$.jsx)(Qd,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)($d,{disabled:c>0,onClick:a,type:`button`,children:c>0?zd(o,u,c):zd(o,u,0)})]})]})}),document.body)}function Ld(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Rd(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function zd(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Bd=A.div`
    position: fixed;
    inset: 0;
    z-index: 3500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.76);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    ${tt}
`,Vd=A.div`
    width: min(560px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,Hd=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,Ud=A.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Wd=A.div`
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
`,Gd=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Kd=A.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,qd=A.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Jd=A.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Yd=A.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Xd=A.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Zd=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`,Qd=A.button`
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
`,$d=A.button`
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
`;function ef(){let e=T(),[t,n]=(0,G.useState)(null),r=(0,G.useRef)(null),i=(0,G.useRef)(null);(0,G.useEffect)(()=>(Ge(e=>new Promise(t=>{r.current=t,n(e)})),()=>Ge(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return(0,G.useEffect)(()=>{if(t===null)return;i.current?.focus();let e=e=>{(e.key===`Escape`||e.key===`Enter`)&&(e.preventDefault(),e.stopPropagation(),a())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[t]),t===null?null:(0,yi.createPortal)((0,$.jsx)(tf,{onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(nf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(rf,{children:e(`notice`)}),(0,$.jsx)(af,{children:t}),(0,$.jsx)(of,{children:(0,$.jsx)(sf,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var tf=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${tt}
`,nf=A.div`
    width: min(440px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,rf=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,af=A.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`,of=A.div`
    display: flex;
    justify-content: flex-end;
`,sf=A.button`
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
`;function cf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=T(),a=(0,G.useRef)(null),o=(0,G.useRef)(null),[s,c]=(0,G.useState)(null);return(0,G.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,G.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,G.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,yi.createPortal)((0,$.jsxs)(lf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(Va).map(n=>(0,$.jsx)(uf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:Va[n](16)},n)),(0,$.jsx)(uf,{onClick:async()=>{let e=await ii([`.png`,`.ico`,`.svg`,`.jpg`,`.jpeg`,`.webp`]);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(cn,{size:13})}),r&&(0,$.jsx)(uf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(wn,{size:12})})]}),document.body)]})}var lf=A.div`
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
    ${it}
    transform-origin: top left;
`,uf=A.button`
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
`,df=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function ff({request:e}){let t=T(),n=(0,G.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,G.useState)(`general`),[s,c]=(0,G.useState)(e.items[0]),[l,u]=(0,G.useState)(s.name),[d,f]=(0,G.useState)(Cf(s,`ReadOnly`)),[p,m]=(0,G.useState)(Cf(s,`Hidden`)),[g,_]=(0,G.useState)(Cf(s,`Archive`)),[y,b]=(0,G.useState)(s.unixModeValue??0),[x,S]=(0,G.useState)(!1),[C,w]=(0,G.useState)(null),[ee,E]=(0,G.useState)(null),[D,O]=(0,G.useState)(!1),te=(0,G.useRef)(!1),[k,A]=(0,G.useState)(null),[ne,re]=(0,G.useState)(0),[ie,j]=(0,G.useState)(``),[ae,M]=(0,G.useState)([]),[oe,se]=(0,G.useState)({}),[ce,le]=(0,G.useState)(!1),[ue,de]=(0,G.useState)(!1),[fe,pe]=(0,G.useState)(!1),N=(0,G.useRef)(!1),P=r&&!s.error,me=r&&!s.directory&&!s.error,he=P&&l.trim()!==s.name,F=P&&i&&(d!==Cf(s,`ReadOnly`)||p!==Cf(s,`Hidden`)||!s.directory&&g!==Cf(s,`Archive`)),ge=P&&!i&&y!==(s.unixModeValue??0),_e=P&&!i&&(ge||ce&&s.directory),ve=k!==null&&!vf(ae,k.tags),ye=k!==null&&ne!==k.rating,be=k!==null&&ie!==(k.comment??``),I=k!==null&&!yf(oe,k.colors),xe=ve||ye||be||I,Se=he||F||_e||xe,Ce=e=>{c(e),u(e.name),f(Cf(e,`ReadOnly`)),m(Cf(e,`Hidden`)),_(Cf(e,`Archive`)),b(e.unixModeValue??0)},we=async()=>{if(!Se||x)return!0;S(!0),w(null);try{let e=s.path;if(he){let n=await rr(e,l.trim());if(!n.ok)return w(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(F||_e){let n=await Hn({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:y,recursive:!i&&s.directory?ce:void 0});if(!n.ok)return w(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(xe){if(!await Wn({path:e,tags:ve?ae:void 0,rating:ye?ne:void 0,comment:be?ie:void 0,colors:I?oe:void 0}))return w(t(`could_not_change_the_properties`)),!1;A({tags:[...ae],rating:ne,comment:ie.length>0?ie:null,editable:!0,allTags:(k?.allTags??[]).map(e=>({...e,color:oe[e.name]??e.color})),colors:{...oe}})}if(he&&!F&&!ge){let t=await J(e);t&&Ce(t)}return!0}finally{S(!1)}},Te=()=>zn(),Ee=async()=>{await we()&&Te()};(0,G.useEffect)(()=>{a===`hashes`&&!te.current&&me&&(te.current=!0,O(!0),Vn(s.path).then(e=>E(e),()=>E({items:[]})).finally(()=>O(!1)))},[a,me,s.path]),(0,G.useEffect)(()=>{a===`details`&&!N.current&&r&&(N.current=!0,Un(s.path).then(e=>{e&&(A(e),re(e.rating),j(e.comment??``),M(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let De=async()=>{let e=await J(s.path);e&&Ce(e)},L=async e=>{if(pe(!1),!P)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=v(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Re(n,r,i)?(c(e=>({...e,iconSource:i})),Oe()):w(t(`could_not_change_the_properties`))};return(0,G.useEffect)(()=>{n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),zn()):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[]),(0,yi.createPortal)((0,$.jsx)(Tf,{onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,$.jsxs)(Ef,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Df,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(kf,{disabled:!P,onClick:()=>pe(e=>!e),title:P?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Sf,{info:s})}),fe&&(0,$.jsx)(cf,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void L(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(Af,{children:[(0,$.jsx)(Mf,{"aria-label":t(`name`),disabled:!P,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:l}),(0,$.jsx)(Nf,{children:ti(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(kf,{children:(0,$.jsx)(H,{size:30})}),(0,$.jsxs)(Af,{children:[(0,$.jsx)(jf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Nf,{children:t(`selection`)})]})]})}),(0,$.jsx)(Pf,{}),r&&(0,$.jsxs)(Ff,{role:`tablist`,children:[(0,$.jsx)(If,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(If,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),me&&(0,$.jsx)(If,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(If,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(Lf,{children:[r?s.error?(0,$.jsx)(Ap,{children:s.error}):a===`general`?(0,$.jsx)(pf,{info:s,readOnly:d,hidden:p,archive:g,windows:i,editable:P,onRefresh:()=>void De(),onReadOnly:f,onHidden:m,onArchive:_}):a===`details`?(0,$.jsx)(mf,{info:s,editable:P&&k!==null,allTags:k?.allTags??[],tags:ae,colors:oe,rating:ne,comment:ie,onTags:M,onColors:se,onRating:re,onComment:j}):a===`hashes`?(0,$.jsx)(hf,{hashes:ee,hashing:D}):(0,$.jsx)(gf,{info:s,mode:y,recursive:ce,advanced:ue,onAdvanced:de,onRecursive:le,onChange:b}):(0,$.jsx)(Ep,{children:e.items.map(e=>(0,$.jsxs)(Dp,{children:[(0,$.jsx)(Op,{title:e.path,children:e.name}),(0,$.jsx)(kp,{children:e.error?e.error:e.directory?t(`folder`):h(e.size)})]},e.path))}),C&&(0,$.jsx)(Ap,{children:C})]}),(0,$.jsx)(Pf,{}),(0,$.jsxs)(jp,{children:[i&&(0,$.jsx)(Np,{onClick:()=>void ur(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(Mp,{}),(0,$.jsx)(Pp,{disabled:x,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Pp,{disabled:x,onClick:Te,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Pp,{disabled:x||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function pf({info:e,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=T(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(zf,{children:[(0,$.jsxs)(Bf,{children:[(0,$.jsx)(Vf,{children:d(`general`)}),(0,$.jsx)(Hf,{onClick:s,title:d(`refresh`),type:`button`,children:(0,$.jsx)(Vt,{size:12})})]}),(0,$.jsxs)(Rf,{children:[(0,$.jsx)(bf,{label:d(`type`),value:ti(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(bf,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(bf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:h(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(bf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(bf,{label:d(`size_on_disk`),value:h(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(bf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(bf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(bf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),a?(0,$.jsx)(bf,{label:d(`attributes`),value:(0,$.jsxs)(hp,{children:[(0,$.jsx)(xf,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,$.jsx)(xf,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!e.directory&&(0,$.jsx)(xf,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(bf,{label:d(`attributes`),value:e.attributes.map(e=>wf(d,e)).join(`, `)||`—`}),(0,$.jsx)(bf,{label:d(`created`),value:(0,$.jsx)(_f,{value:e.created})}),(0,$.jsx)(bf,{label:d(`modified`),value:(0,$.jsx)(_f,{value:e.modified})}),(0,$.jsx)(bf,{label:d(`accessed`),value:(0,$.jsx)(_f,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Wf,{children:[(0,$.jsxs)(Gf,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[h(e.volumeFree),` / `,h(e.volumeTotal)]})]}),(0,$.jsx)(Kf,{children:(0,$.jsx)(qf,{$tone:t(m),$width:Math.round(m*100)})}),(0,$.jsxs)(Jf,{children:[Math.round((1-m)*100),`%`]})]})]})}function mf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=T(),[f,p]=(0,G.useState)(``),[m,h]=(0,G.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(zf,{children:[(0,$.jsx)(Bf,{children:(0,$.jsx)(Vf,{children:d(`details`)})}),(0,$.jsxs)(Rf,{children:[(0,$.jsx)(bf,{label:d(`type`),value:ti(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(bf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(bf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(bf,{label:d(`permissions`),value:(0,$.jsx)(_p,{children:e.unixMode})})]}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Xf,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(Qf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)($f,{children:[(0,$.jsx)(mo,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(ep,{$color:n,$ink:Fo(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Ht,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(Zf,{children:[(0,$.jsx)(mo,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(tp,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(np,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(cn,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Xf,{children:d(`rating`)}),(0,$.jsx)(rp,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(ip,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(rn,{size:16})},e))})]}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Xf,{children:d(`comment`)}),(0,$.jsx)(ap,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function hf({hashes:e,hashing:t}){let n=T(),[r,i]=(0,G.useState)(``);if(t||!e)return(0,$.jsxs)(vp,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(Ap,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Rf,{children:a.map(e=>(0,$.jsx)(bf,{label:e.name,value:(0,$.jsxs)(yp,{children:[(0,$.jsx)(bp,{children:e.value}),(0,$.jsx)(xp,{onClick:()=>void navigator.clipboard.writeText(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(W,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Sp,{children:[(0,$.jsx)(Cp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(wp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Tp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function gf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=T(),c=(0,G.useMemo)(()=>df.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>df.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=df.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(zf,{children:[(0,$.jsx)(Bf,{children:(0,$.jsx)(Vf,{children:s(`permissions`)})}),(0,$.jsxs)(Rf,{children:[(0,$.jsx)(bf,{label:s(`permissions`),value:(0,$.jsx)(_p,{children:c})}),e.owner&&(0,$.jsx)(bf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(bf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Xf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(op,{children:[(0,$.jsx)(sp,{children:s(e)}),(0,$.jsx)(cp,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(Yf,{children:[(0,$.jsxs)(lp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(up,{children:[(0,$.jsx)(fp,{}),(0,$.jsx)(fp,{children:s(`read`)}),(0,$.jsx)(fp,{children:s(`write`)}),(0,$.jsx)(fp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:s(e)}),df.filter(t=>t.group===e).map(e=>(0,$.jsx)(fp,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(Yf,{children:(0,$.jsx)(xf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function _f({value:e}){let t=(0,G.useSyncExternalStore)(de,De),n=d(e),r=o(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(Uf,{children:[` · `,r]})]})}function vf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function yf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function bf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(pp,{children:e}),(0,$.jsx)(mp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function xf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(gp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Sf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=R(n),i=be(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)($r,{name:t.slice(5),size:30}):r?(0,$.jsx)(Of,{alt:``,src:r}):i?(0,$.jsx)(Of,{alt:``,src:i}):e.directory?(0,$.jsx)(H,{size:30}):(0,$.jsx)(Qt,{size:30})}function Cf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function wf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Tf=A.div`
    position: fixed;
    inset: 0;
    z-index: 3400;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${tt}
`,Ef=A.div`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,Df=A.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Of=A.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,kf=A.button`    display: grid;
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
`,Af=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,jf=A.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mf=A.input`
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
`,Nf=A.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pf=A.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Ff=A.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,If=A.button`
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
`,Lf=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Rf=A.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,zf=A.div`
    display: flex;
    flex-direction: column;
`,Bf=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Vf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Hf=A.button`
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
`,Uf=A.span`
    color: var(--text-muted);
`,Wf=A.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Gf=A.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Kf=A.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-input);
`,qf=A.div`
    height: 100%;
    width: ${({$width:e})=>e}%;
    background: ${({$tone:e})=>e};
    border-radius: 3px;
`,Jf=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Yf=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Xf=A.div`
    color: var(--text-muted);
    font-size: 11px;
`,Zf=A.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Qf=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,$f=A.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,ep=A.button`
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
`,tp=A.input`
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
`,np=A.button`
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
`,rp=A.div`
    display: flex;
    gap: 2px;
`,ip=A.button`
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
`,ap=A.textarea`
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
`,op=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,sp=A.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,cp=A.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,lp=A.button`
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
`,up=A.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,dp=A.div`
    display: contents;
`,fp=A.div`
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
`,pp=A.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,mp=A.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,hp=A.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,gp=A.label`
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
`,_p=A.span`
    font-family: var(--font-mono);
`,vp=A.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,yp=A.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,bp=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,xp=A.button`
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
`,Sp=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Cp=A.span`
    color: var(--text-muted);
    font-size: 11px;
`,wp=A.input`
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
`,Tp=A.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Ep=A.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Dp=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Op=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Ap=A.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,jp=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
`,Mp=A.div`
    flex: 1;
`,Np=A.button`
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
`,Pp=A.button`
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
`,Fp=`yafm.conflicts.last`;function Ip(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Lp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=T(),c=(r?Ip(Le(Fp)):null)??Ip(n),[l,u]=(0,G.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,G.useRef)(null),p=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),m=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),g=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return(0,G.useEffect)(()=>{f.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),i(null)):e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[i]),(0,yi.createPortal)((0,$.jsx)(zp,{onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(Bp,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Vp,{children:[(0,$.jsx)(Hp,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(Up,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Xp,{children:s(`apply_to_all`)}),(0,$.jsx)(am,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(am,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(am,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(Wp,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(Gp,{children:[(0,$.jsxs)(Kp,{children:[(0,$.jsxs)(qp,{title:e.source,children:[(0,$.jsx)(Rp,{directory:e.directory,path:e.source}),(0,$.jsx)(Zp,{children:e.name})]}),(0,$.jsx)(Jp,{children:`→`}),(0,$.jsxs)(qp,{title:e.destination,children:[(0,$.jsx)(Rp,{directory:e.directory,path:e.destination}),(0,$.jsx)(Zp,{children:e.name})]}),e.samePath?(0,$.jsx)($p,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(Qp,{$older:!1,$newer:!1}):(0,$.jsx)(Qp,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(em,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(tm,{children:s(`source`)}),(0,$.jsx)(tm,{children:s(`destination`)}),(0,$.jsxs)(nm,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(rm,{$new:a,children:d(e.sourceModified)}),(0,$.jsx)(rm,{$new:i,children:e.targetModified>0?d(e.targetModified):`—`}),(0,$.jsxs)(nm,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(rm,{$new:o,children:d(e.sourceCreated)}),(0,$.jsx)(rm,{$new:c,children:e.targetCreated>0?d(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(nm,{children:s(`size`)}),(0,$.jsx)(rm,{$new:e.sourceSize>e.targetSize,children:h(e.sourceSize)}),(0,$.jsx)(rm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?h(e.targetSize):`—`})]})]}),(0,$.jsxs)(im,{children:[(0,$.jsx)(am,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(am,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(am,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(om,{children:[(0,$.jsx)(`input`,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(sm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)($p,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(lm,{}),(0,$.jsx)(um,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(um,{$primary:!0,disabled:!g,onClick:()=>{if(!g)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];Te(Fp,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Rp({path:e,directory:t}){let n=be(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(H,{size:22}):(0,$.jsx)(Qt,{size:22})}var zp=A.div`
    position: fixed;
    inset: 0;
    z-index: 3450;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.64);
    ${tt}
`,Bp=A.div`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,Vp=A.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Hp=A.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Up=A.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Wp=A.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Gp=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Kp=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,qp=A.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Jp=A.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Yp=A.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Xp=A.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Zp=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qp=A.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,$p=A.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,em=A.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,tm=A.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,nm=A.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,rm=A.span`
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
`,im=A.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,am=A.button`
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
`,om=A.div`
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
`,sm=A.button`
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
`,cm=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,lm=A.div`
    flex: 1;
`,um=A.button`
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
`;function dm(){let e=T(),[t,n]=(0,G.useState)(null);(0,G.useEffect)(()=>E.on(e=>{let t=e;t.type===`fs.elevation.ask`&&t.data&&n(t.data)}),[]);let r=e=>{let r=t;n(null),r&&E.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(qe,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function fm(){let e=T(),[t,n]=(0,G.useState)(null),[r,i]=(0,G.useState)(``),a=(0,G.useRef)(null),o=(0,G.useRef)(null);(0,G.useEffect)(()=>(We((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>We(null)),[]),(0,G.useEffect)(()=>{t&&window.setTimeout(()=>o.current?.focus(),0)},[t]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(!t)return null;let c=()=>{r.length>0&&s(r)};return(0,yi.createPortal)((0,$.jsx)(pm,{onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(mm,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(hm,{children:e(`archive_password`)}),(0,$.jsx)(gm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(_m,{title:t.archive,children:t.archive}),(0,$.jsx)(vm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(bm,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(xm,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var pm=A.div`
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    ${tt}
`,mm=A.div`
    width: min(430px, 100%);
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${ot}
`,hm=A.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,gm=A.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,_m=A.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vm=A.input`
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
`,ym=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
`,bm=A.button`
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
`,xm=A(bm)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`;function Sm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=T(),v=(0,G.useRef)(null),y=c??_(`search_this_folder`);(0,G.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Cm,{children:[(0,$.jsx)(tn,{}),(0,$.jsx)(wm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Tm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Em,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Ht,{size:12})}),(0,$.jsx)(Em,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(Gt,{size:12})}),(0,$.jsx)(Em,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(Gt,{size:12})})]}),(0,$.jsx)(Dm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Dm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Om,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(V,{size:12}):(0,$.jsx)($t,{size:12})}),(0,$.jsx)(Em,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(wn,{size:12})})]})}var Cm=A.div`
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
    ${Ve}
`,wm=A.input`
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
`,Tm=A.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Em=A.button`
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
`,Dm=A.button`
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
`,Om=A(Dm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function km({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=T(),s=Q(),[c,l]=(0,G.useState)(!1),[u,d]=(0,G.useState)(``),[f,p]=(0,G.useState)([]),[m,h]=(0,G.useState)(0),[g,_]=(0,G.useState)(null),[v,y]=(0,G.useState)(null),[b,x]=(0,G.useState)(null),S=(0,G.useRef)(null),C=(0,G.useRef)(null),w=(0,G.useRef)(0);(0,G.useEffect)(()=>{if(!js(e)){x(null);return}let t=Ms(e);if(!t){x(null);return}let n=!0;return Ts().then(e=>{if(!n)return;let r=e.find(e=>e.id===t.deviceId),i=r?.shares.find(e=>e.id===t.shareId);x({device:r?.name??t.deviceId,share:i?.name??t.shareId})},()=>n&&x(null)),()=>{n=!1}},[e]),(0,G.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,G.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,G.useEffect)(()=>{c&&S.current?.select()},[c]),(0,G.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,G.useEffect)(()=>{if(!c){p([]);return}let e=Nm(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{P(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let D=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,G.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(zm,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,$.jsxs)(Um,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?D(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,$.jsx)(Wm,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(wn,{size:12})}),(0,$.jsx)(Wm,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Ht,{size:14})})]}),f.length>0&&g&&(0,yi.createPortal)((0,$.jsx)(Bm,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,$.jsxs)(Vm,{$active:t===m,onClick:t=>D(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,$.jsx)(Ko,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(Hm,{children:e.name})]},e.path))}),document.body)]});let O=t?[{label:t,path:e,icon:n}]:Am(e,b)??Mm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Pm,{onClick:ee,title:o(`click_to_type_a_path`),children:O.map((t,n)=>(0,$.jsxs)(Fm,{$last:n===O.length-1,children:[n>0&&(0,$.jsx)(Lm,{children:(0,$.jsx)(Gt,{size:9})}),(0,$.jsxs)(Rm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Im,{children:(0,$.jsx)(Ka,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Im,{children:t.icon}),t.label]})]},t.path))}),v&&(0,$.jsx)(Fe,{items:[{label:o(`open`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(cn,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(W,{size:14}),separatorBefore:!0,onSelect:()=>void navigator.clipboard.writeText(v.path)},...Xu(v.path)?[{label:o(`open_with`),icon:(0,$.jsx)(Tt,{size:14}),onSelect:()=>void fr(v.path)},{label:o(`properties`),icon:(0,$.jsx)(vt,{size:14}),onSelect:()=>void lr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function Am(e,t){let n=Ms(e);if(!n)return null;let r=Ns(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(yn,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function jm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Mm(e,t){let r=jm(e),i=-1,a=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=r.findIndex(t=>n(t.path,e.path));t>i&&(i=t,a=e)}return a&&i>=0&&r.splice(0,i+1,{label:a.name,path:r[i].path,place:a}),r}function Nm(e){if(Xu(e)||js(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Pm=A.div`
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
`,Fm=A.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Im=A.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Lm=A.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Rm=A.button`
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
`,zm=A.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Bm=A.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${nt}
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
`,Vm=A.button`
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
`,Hm=A.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Um=A.div`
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
`,Wm=A.button`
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
`;function Gm({places:e,drives:r,recent:i,recentLimit:a,currentPath:o,activeKind:s,homePath:c=``,version:l=0,historyVersion:d=0,hiddenViews:f=[],hiddenPanels:p=[],asideRef:m,onNavigate:g,onOpenView:_}){let[y,b]=(0,G.useState)([]),x=T(),[S,C]=(0,G.useState)(null),w=Q();(0,G.useEffect)(()=>{Ke().then(e=>{C(e),b(Ua(e).filter(e=>e.pinned))},()=>{C(null),b([])})},[l]),(0,G.useEffect)(()=>{if(!E.available)return;let e=y.filter(e=>e.kind===`home`||e.kind===`folder`).map(e=>e.path||c).filter(e=>e.length>0);return E.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>E.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[y,c]);let ee=t=>t.id===`quick`?e:(t.places??[]).map(t=>{let r=e.find(e=>n(e.path,t));return{name:S?.placeNames?.[t]??r?.name??(v(t)||t),path:t,kind:`folder`,icon:r?.icon??S?.placeIcons?.[t]??null}}),D=s===`files`;return(0,$.jsxs)($m,{ref:m,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(eh,{children:[!f.includes(`home`)&&(0,$.jsxs)(ah,{$active:s===`home`,"data-sidebar-active":s===`home`?`true`:void 0,onClick:e=>_(`home`,Fr(e)),title:x(`overview`),type:`button`,children:[(0,$.jsx)(Nt,{}),(0,$.jsx)(sh,{children:x(`overview`)})]}),!f.includes(`recycle`)&&(0,$.jsxs)(ah,{$active:s===`recycle`,"data-sidebar-active":s===`recycle`?`true`:void 0,onClick:e=>_(`recycle`,Fr(e)),title:x(`recycle_bin`),type:`button`,children:[(0,$.jsx)(Tn,{}),(0,$.jsx)(sh,{children:x(`recycle_bin`)})]}),!f.includes(`gallery`)&&(0,$.jsxs)(ah,{$active:s===`gallery`,"data-sidebar-active":s===`gallery`?`true`:void 0,onClick:e=>_(`gallery`,Fr(e)),title:x(`gallery`),type:`button`,children:[(0,$.jsx)(jt,{}),(0,$.jsx)(sh,{children:x(`gallery`)})]})]}),y.filter(e=>!p.includes(e.kind)).map(e=>(0,$.jsxs)(nh,{children:[(0,$.jsxs)(ah,{as:`div`,$active:!1,children:[(0,$.jsx)(oh,{children:(0,$.jsx)(Ga,{panel:e,size:16})}),(0,$.jsx)(sh,{children:x(e.title)})]}),(0,$.jsx)(rh,{children:(0,$.jsxs)(ih,{children:[e.kind===`quick`&&ee(e).map(e=>(0,$.jsxs)(ah,{$active:D&&n(o,e.path),"data-sidebar-active":D&&n(o,e.path)?`true`:void 0,onClick:t=>g(e.path,Fr(t)),title:e.path,type:`button`,children:[(0,$.jsx)(Ka,{place:e}),(0,$.jsx)(sh,{children:e.name})]},e.path)),e.kind===`recent`&&i.slice(0,a).map(e=>{let t=Jr(w,e.path);return(0,$.jsxs)(ah,{$active:D&&n(o,e.path),onClick:t=>e.isDirectory?g(e.path,Fr(t)):void Me(e.path),title:e.path,type:`button`,children:[t&&w.useIcons?(0,$.jsx)(Ka,{place:t}):(0,$.jsx)(Ko,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(sh,{children:t?.name||e.name})]},e.path)}),e.kind===`frequent`&&(0,$.jsx)(Jm,{historyVersion:d,onNavigate:g}),e.kind===`drives`&&r.map(e=>{let r=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(ah,{$active:D&&n(o,e.name),onClick:t=>g(e.name,Fr(t)),title:e.name,type:`button`,children:[(0,$.jsx)(_t,{}),(0,$.jsxs)(sh,{children:[u(e),(0,$.jsxs)(ch,{children:[h(e.freeSpace),` free`]}),(0,$.jsx)(lh,{children:(0,$.jsx)(uh,{$used:r,$tone:t(r)})})]})]},e.name)}),e.kind===`favorites`&&(0,$.jsx)(Xm,{favorites:S?.favorites??[],onNavigate:g}),e.kind===`share`&&(0,$.jsx)(Ym,{onNavigate:g}),(e.kind===`home`||e.kind===`folder`)&&(0,$.jsx)(Zm,{onNavigate:g,path:e.path||c})]})})]},e.id)),!f.includes(`settings`)&&(0,$.jsx)(th,{children:(0,$.jsxs)(ah,{$active:s===`settings`,"data-sidebar-active":s===`settings`?`true`:void 0,onClick:e=>_(`settings`,Fr(e)),title:x(`settings`),type:`button`,children:[(0,$.jsx)(vt,{}),(0,$.jsx)(sh,{children:x(`settings`)})]})})]})}var Km=10,qm=40;function Jm({historyVersion:e=0,onNavigate:t}){let n=T(),[r,i]=(0,G.useState)(null),a=Q();return(0,G.useEffect)(()=>{N().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=Jr(a,e.path);return(0,$.jsxs)(ah,{$active:!1,onClick:n=>t(e.path,Fr(n)),title:b(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(Ka,{place:r}):(0,$.jsx)(Ko,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(sh,{children:r?.name||e.name})]},e.path)})}function Ym({onNavigate:e}){let t=T(),[n,r]=(0,G.useState)(null);(0,G.useEffect)(()=>{Ts().then(r,()=>r([]))},[]),(0,G.useEffect)(()=>E.on(e=>{e.type===`share.peers`&&Ts().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(ah,{as:`div`,$active:!1,children:(0,$.jsx)(sh,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(ah,{$active:!1,onClick:r=>e(Ns(t.id,n.id),Fr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(yn,{size:16}),(0,$.jsxs)(sh,{children:[n.name,(0,$.jsx)(ch,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Xm({favorites:e,onNavigate:t}){let n=T(),r=Q();return e.length===0?(0,$.jsx)(ah,{as:`div`,$active:!1,children:(0,$.jsx)(sh,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=Jr(r,e.path);return(0,$.jsxs)(ah,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Fr(n)):void Me(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(Ka,{place:n}):(0,$.jsx)(Ko,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(sh,{children:n?.name||e.name})]},e.path)})})}function Zm({path:e,onNavigate:t}){let[r,i]=(0,G.useState)(null);(0,G.useEffect)(()=>{e&&(i(null),P(e,!1).then(i,()=>i(null)))},[e]),(0,G.useEffect)(()=>{if(e&&E.available)return E.on(t=>{let r=t;r.type===`fs.changed`&&typeof r.data?.path==`string`&&n(r.data.path,e)&&P(e,!1).then(i,()=>void 0)})},[e]);let a=r?.entries??[],o=a.filter(e=>e.isDirectory).slice(0,Km),s=a.filter(e=>!e.isDirectory).slice(0,qm);return(0,$.jsxs)($.Fragment,{children:[o.map(e=>(0,$.jsx)(Qm,{entry:e,onNavigate:t},e.fullPath)),s.map(e=>(0,$.jsx)(Qm,{entry:e,onNavigate:t},e.fullPath))]})}function Qm({entry:e,onNavigate:t}){let n=Q(),r=Jr(n,e.fullPath);return(0,$.jsxs)(ah,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Fr(n)):void Me(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(Ka,{place:r}):(0,$.jsx)(Ko,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(sh,{children:r?.name||e.name})]})}var $m=A.aside`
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
`,eh=A.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,th=A(eh)`
    margin-top: auto;
`,nh=A.div`
    display: flex;
    flex-direction: column;
`,rh=A.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${$m}:hover ${nh}:hover > &,
    ${$m}:focus-within ${nh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,ih=A.div`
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
`,ah=A.button`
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
`,oh=A.span`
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
`,sh=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ch=A.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,lh=A.span`
    display: block;
    width: 100%;
    height: 3px;
    margin-top: 1px;
    border-radius: 2px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,uh=A.span`
    display: block;
    width: ${({$used:e})=>Math.min(Math.max(e,0),1)*100}%;
    height: 100%;
    border-radius: 2px;
    background: ${({$tone:e})=>e};
`;function dh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=nd(),s=(0,G.useRef)(null),c=r;return(0,G.useEffect)(()=>{if(!n)return;let e=e=>{s.current?.contains(e.target)||c(!1)},t=()=>c(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n]),(0,$.jsxs)(fh,{ref:s,children:[(0,$.jsx)(ph,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(nn,{size:15})}),n&&(0,$.jsxs)(mh,{children:[(0,$.jsxs)(hh,{children:[(0,$.jsxs)(gh,{children:[(0,$.jsx)(nn,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(_h,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),e.length===0?(0,$.jsx)(Ch,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(vh,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Qu(n);return(0,$.jsxs)(yh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(ed,{location:n}),(0,$.jsxs)(bh,{children:[(0,$.jsx)(xh,{children:o(n)}),(0,$.jsx)(Sh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var fh=A.div`
    position: relative;
    display: flex;
`,ph=A.button`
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
`,mh=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${nt}
    ${Ze}
`,hh=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,gh=A.span`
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
`,_h=A.button`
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
`,vh=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,yh=A.button`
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
`,bh=A.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,xh=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sh=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ch=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,wh=A.span`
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
`;function Th({tasks:e,onClear:t,open:n,onOpenChange:r,shortcut:i=``}){let a=T(),o=(0,G.useRef)(null),s=e.filter(e=>e.state===`running`).length,c=e.length;return(0,G.useEffect)(()=>{if(!n)return;let e=e=>{o.current?.contains(e.target)||r(!1)},t=()=>r(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,t)}},[n,r]),(0,$.jsxs)(Dh,{ref:o,children:[(0,$.jsxs)(Oh,{$active:n,"data-shortcut":i||void 0,onClick:()=>r(!n),title:s>0?b(a,s,`k_1_operation_running`,`count_operations_running`):a(`status_center`),type:`button`,children:[(0,$.jsx)(Yt,{size:13}),c>0&&(0,$.jsx)(wh,{children:c>9?`9+`:c})]}),n&&(0,$.jsxs)(kh,{children:[(0,$.jsxs)(Ah,{children:[(0,$.jsxs)(jh,{children:[(0,$.jsx)(Yt,{size:12}),a(`status_center`)]}),(0,$.jsxs)(Mh,{children:[(0,$.jsx)(Nh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:a(`clear_finished`)}),(0,$.jsx)(Ph,{onClick:()=>r(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]})]}),e.length===0?(0,$.jsx)(Ih,{children:a(`no_operations_yet`)}):(0,$.jsx)(Fh,{children:e.map(e=>(0,$.jsx)(Eh,{task:e},e.id))})]})]})}function Eh({task:e}){let t=e.bytesTotal>0?e.bytesTotal:e.total,n=e.bytesTotal>0?e.bytesDone:e.done,r=t>0?Math.min(100,n/t*100):0,i=e.state===`running`;return(0,$.jsxs)(Lh,{children:[(0,$.jsxs)(Rh,{children:[(0,$.jsx)(zh,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Ht,{size:10}):e.state===`failed`?(0,$.jsx)(wn,{size:10}):(0,$.jsx)(Bh,{})}),(0,$.jsx)(Vh,{title:e.label,children:e.label}),e.bytesTotal>0&&(0,$.jsxs)(Hh,{children:[h(e.bytesDone),` / `,h(e.bytesTotal)]}),e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(Hh,{children:[e.done,` / `,e.total]})]}),i&&(0,$.jsx)(Uh,{children:(0,$.jsx)(Wh,{$percent:r,$indeterminate:t===0})}),e.error&&(0,$.jsx)(Gh,{children:e.error})]})}var Dh=A.div`
    position: relative;
    display: flex;
`,Oh=A.button`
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
`,kh=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 348px;
    max-height: 396px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    ${nt}
    ${Ze}
`,Ah=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,jh=A.span`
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
`,Mh=A.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Nh=A.button`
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
`,Ph=A.button`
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
`,Fh=A.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 4px;
`,Ih=A.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Lh=A.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${tt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Rh=A.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,zh=A.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
`,Bh=A.span`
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
`,Vh=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hh=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Uh=A.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Wh=A.div`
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
`,Gh=A.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Kh(){if(!E.available)return[];try{return(await Qe.readBlock(`/history`)).rows.map(e=>{let t=Jh(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await E.request(`fs.history.list`)).entries}}async function qh(e){return E.available?(await E.request(`fs.history.undoTo`,{id:e})).ok:!1}function Jh(e){return typeof e==`string`?e:``}function Yh({open:e,onOpenChange:t,shortcut:n=``}){let r=T(),[i,a]=(0,G.useState)([]),[o,s]=(0,G.useState)(!1),c=(0,G.useRef)(null),l=t,u=()=>void Kh().then(a,()=>a([]));(0,G.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3),n=e=>{c.current?.contains(e.target)||l(!1)},r=()=>l(!1);return window.addEventListener(`pointerdown`,n),window.addEventListener(`blur`,r),()=>{window.clearInterval(t),window.removeEventListener(`pointerdown`,n),window.removeEventListener(`blur`,r)}},[e]);let d=async e=>{s(!0);try{await qh(e),u()}finally{s(!1)}};return(0,$.jsxs)(Qh,{ref:c,children:[(0,$.jsx)($h,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(ln,{size:14})}),e&&(0,$.jsxs)(eg,{children:[(0,$.jsxs)(tg,{children:[(0,$.jsxs)(ng,{children:[(0,$.jsx)(ln,{size:12}),r(`history`)]}),(0,$.jsx)(rg,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),i.length===0?(0,$.jsx)(fg,{children:r(`no_operations_yet`)}):(0,$.jsx)(ig,{children:i.map(e=>(0,$.jsxs)(ag,{children:[(0,$.jsxs)(og,{children:[(0,$.jsxs)(sg,{children:[(0,$.jsx)(Zh,{label:e.label}),Xh(r,e.label)]}),(0,$.jsx)(cg,{children:m(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(lg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(ug,{children:(0,$.jsx)(dg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Xh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Zh({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(Tn,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(W,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(on,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(an,{size:13}):e.startsWith(`new`)?(0,$.jsx)(cn,{size:13}):(0,$.jsx)(Xt,{size:13})}var Qh=A.div`
    position: relative;
    display: flex;
`,$h=A.button`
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
`,eg=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 390px;
    max-height: 440px;
    overflow: hidden;
    ${nt}
    ${Ze}
`,tg=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,ng=A.span`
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
`,rg=A.button`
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
`,ig=A.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
`,ag=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,og=A.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,sg=A.span`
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
`,cg=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,lg=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ug=A.div`
    display: flex;
    justify-content: flex-end;
`,dg=A.button`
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
`,fg=A.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,pg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(pg||{}),mg=[0,1],hg=[1,0],gg=[2,3],_g=[3,2],vg={L:mg,M:hg,Q:gg,H:_g},yg=/^\d*$/,bg=/^[A-Z0-9 $%*+./:-]*$/,xg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Sg=1,Cg=40,wg=3,Tg=3,Eg=40,Dg=10,Og=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],kg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Ag=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Sg||e>Cg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,pg.Timing),this.setFunctionModule(e,6,e%2==0,pg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Mg(r,e));this.setFunctionModule(8,7,Mg(r,6)),this.setFunctionModule(8,8,Mg(r,7)),this.setFunctionModule(7,8,Mg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Mg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Mg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Mg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Mg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,pg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,pg.Alignment)}setFunctionModule(e,t,n,r=pg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==qg(t,n))throw RangeError(`Invalid argument`);let r=kg[n[0]][t],i=Og[n[0]][t],a=Math.floor(Kg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Jg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Yg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Kg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Mg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=wg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Eg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Eg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Tg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Dg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function jg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Mg(e,t){return!!(e>>>t&1)}var Ng=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Pg=[1,10,12,14],Fg=[2,9,11,13],Ig=[4,8,16,16];function Lg(e,t){return e[Math.floor((t+7)/17)+1]}function Rg(e){let t=[];for(let n of e)jg(n,8,t);return new Ng(Ig,e.length,t)}function zg(e){if(!Hg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);jg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Ng(Pg,e.length,t)}function Bg(e){if(!Ug(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=xg.indexOf(e.charAt(n))*45;r+=xg.indexOf(e.charAt(n+1)),jg(r,11,t)}return n<e.length&&jg(xg.indexOf(e.charAt(n)),6,t),new Ng(Fg,e.length,t)}function Vg(e){return e===``?[]:Hg(e)?[zg(e)]:Ug(e)?[Bg(e)]:[Rg(Gg(e))]}function Hg(e){return yg.test(e)}function Ug(e){return bg.test(e)}function Wg(e,t){let n=0;for(let r of e){let e=Lg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Gg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Kg(e){if(e<Sg||e>Cg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function qg(e,t){return Math.floor(Kg(e)/8)-Og[t[0]][e]*kg[t[0]][e]}function Jg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Xg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Xg(n,2)}return t}function Yg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Xg(t,e))}return n}function Xg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Zg(e,t,n=1,r=40,i=-1,a=!0){if(!(Sg<=n&&n<=r&&r<=Cg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=qg(o,t)*8,i=Wg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[hg,gg,_g])a&&s<=qg(o,e)*8&&(t=e);let c=[];for(let t of e){jg(t.mode[0],4,c),jg(t.numChars,Lg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=qg(o,t)*8;jg(0,Math.min(4,l-c.length),c),jg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)jg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Ag(o,t,u,i)}function Qg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Vg(e):Array.isArray(e)?[Rg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Zg(c,vg[n],i,a,o,r),u=$g({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function $g(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=pg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function e_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function t_(e,t={}){let n=Qg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${e_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${e_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function n_({currentFolder:e,open:t,onOpenChange:r,shortcut:i=``}){let a=T(),[o,s]=(0,G.useState)(null),[c,l]=(0,G.useState)(!1),u=(0,G.useRef)(null),d=r;(0,G.useEffect)(()=>{if(!t)return;let e=()=>void xs().then(s,()=>void 0);e();let n=window.setInterval(e,2500),r=e=>{u.current?.contains(e.target)||d(!1)},i=()=>d(!1);return window.addEventListener(`pointerdown`,r),window.addEventListener(`blur`,i),()=>{window.clearInterval(n),window.removeEventListener(`pointerdown`,r),window.removeEventListener(`blur`,i)}},[t]),(0,G.useEffect)(()=>{let e=()=>void xs().then(s,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let f=async e=>{l(!0);try{s(await e())}finally{l(!1)}},p=o?.shares.some(t=>n(t.path,e))??!1;return(0,$.jsxs)(r_,{ref:u,children:[(0,$.jsxs)(i_,{$active:t,"data-shortcut":i||void 0,onClick:()=>d(!t),title:a(`share_folders`),type:`button`,children:[(0,$.jsx)(yn,{size:15}),o&&o.shares.length>0&&(0,$.jsx)(wh,{children:o.shares.length>9?`9+`:o.shares.length})]}),t&&(0,$.jsxs)(a_,{children:[(0,$.jsxs)(o_,{children:[(0,$.jsxs)(s_,{children:[(0,$.jsx)(Ut,{size:12}),a(`share`)]}),(0,$.jsx)(c_,{onClick:()=>d(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),(0,$.jsxs)(l_,{children:[(0,$.jsxs)(u_,{children:[(0,$.jsx)(gn,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:o?.deviceName||a(`this_device`)}),(0,$.jsx)(h_,{children:o?.fingerprint??``})]})]}),o?.shares.length===0&&(0,$.jsx)(g_,{children:a(`no_folders_are_shared_yet`)}),o?.shares.map(e=>(0,$.jsxs)(__,{children:[(0,$.jsxs)(v_,{children:[(0,$.jsx)(y_,{title:e.path,children:e.name}),(0,$.jsx)(x_,{disabled:c,onClick:()=>void f(()=>Cs(e.id)),title:a(`stop_sharing`),type:`button`,children:(0,$.jsx)(wn,{size:10})})]}),(0,$.jsx)(b_,{title:e.path,children:e.path}),(0,$.jsxs)(S_,{children:[(0,$.jsxs)(C_,{$active:e.mode===`client`,onClick:()=>void f(()=>ws(e.id,`client`)),title:a(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(gn,{size:11}),a(`app`)]}),(0,$.jsxs)(C_,{$active:e.mode===`web`,onClick:()=>void f(()=>ws(e.id,`web`)),title:a(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(Ct,{size:11}),a(`web`)]})]})]},e.id)),(0,$.jsxs)(w_,{disabled:c||e.length===0||p,onClick:()=>void f(()=>Ss(e,`client`)),title:p?a(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(cn,{size:12}),a(`share_this_folder`)]}),o?.webRunning&&(0,$.jsxs)(T_,{children:[(0,$.jsxs)(E_,{children:[(0,$.jsx)(Ct,{size:12}),a(`browser_access`)]}),(0,$.jsxs)(f_,{children:[(0,$.jsx)(p_,{children:o.urls.map(e=>(0,$.jsx)(D_,{onClick:()=>void j(e),type:`button`,children:e},e))}),o.preferredUrl&&(0,$.jsx)(d_,{value:o.preferredUrl})]}),(0,$.jsx)(h_,{children:a(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var r_=A.div`
    position: relative;
    display: flex;
`,i_=A.button`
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
`,a_=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-height: min(560px, 78vh);
    overflow: hidden;
    ${nt}
    ${Ze}
`,o_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
`,s_=A.span`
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
`,c_=A.button`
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
`,l_=A.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 14px;
`,u_=A.div`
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
`;function d_({value:e}){let t=T(),n=(0,G.useMemo)(()=>t_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(m_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var f_=A.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,p_=A.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,m_=A.div`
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
`,h_=A.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,g_=A.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,__=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`,v_=A.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,y_=A.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,b_=A.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,x_=A.button`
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
`,S_=A.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,C_=A.button`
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
`,w_=A.button`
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
`,T_=A.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,E_=A.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,D_=A.button`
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
`;function O_(){let e=T();return(0,$.jsx)(k_,{title:e(`always_applies_to_every_folder`),children:e(`global`)})}var k_=A.span`
    padding: 1px 6px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: none;
    color: var(--text-muted);
`;function A_({view:e,onChange:t,onColumns:n,showImages:r,onShowImages:i,disabled:a,open:o,onOpenChange:s,shortcut:c=``}){let l=T(),[u,d]=(0,G.useState)(!1),f=o??u,p=s??d,m=(0,G.useRef)(null);(0,G.useEffect)(()=>{if(!f)return;let e=()=>p(!1),t=e=>{m.current?.contains(e.target)||p(!1)},n=e=>{e.key===`Escape`&&p(!1)};return window.addEventListener(`pointerdown`,t),window.addEventListener(`blur`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`pointerdown`,t),window.removeEventListener(`blur`,e),window.removeEventListener(`keydown`,n)}},[f]),(0,G.useEffect)(()=>{a&&p(!1)},[a]);let h=e.columns,g=e=>{let t=new Set(h);t.has(e)?t.delete(e):t.add(e);let r=qs.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&r.push(`linkTarget`),n(r)};return(0,$.jsxs)(j_,{ref:m,children:[(0,$.jsx)(M_,{$active:f,"data-shortcut":c||void 0,disabled:a,onClick:()=>p(!f),title:l(`view`),type:`button`,children:e.mode===`grid`?(0,$.jsx)(Dt,{size:14}):(0,$.jsx)(St,{size:14})}),f&&(0,$.jsxs)(N_,{children:[(0,$.jsxs)(P_,{children:[(0,$.jsx)(mt,{size:11}),l(`view`)]}),(0,$.jsxs)(I_,{children:[(0,$.jsxs)(L_,{$on:e.mode===`list`,onClick:()=>t({mode:`list`}),type:`button`,children:[(0,$.jsx)(St,{size:12}),` `,l(`list`)]}),(0,$.jsxs)(L_,{$on:e.mode===`grid`,onClick:()=>t({mode:`grid`}),type:`button`,children:[(0,$.jsx)(Dt,{size:12}),` `,l(`grid`)]})]}),(0,$.jsxs)(P_,{children:[(0,$.jsx)(St,{size:11}),l(`list_icon_size`)]}),(0,$.jsxs)(R_,{children:[(0,$.jsx)(`input`,{"aria-label":l(`list_icon_size`),max:48,min:16,onChange:e=>t({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,$.jsxs)(z_,{children:[e.iconSize,`px`]})]}),(0,$.jsxs)(P_,{children:[(0,$.jsx)(Dt,{size:11}),l(`grid_size`)]}),(0,$.jsxs)(R_,{children:[(0,$.jsx)(`input`,{"aria-label":l(`grid_size`),max:260,min:100,onChange:e=>t({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,$.jsxs)(z_,{children:[e.gridSize,`px`]})]}),(0,$.jsxs)(P_,{children:[(0,$.jsx)(Kt,{size:11}),l(`columns`),(0,$.jsx)(O_,{}),(0,$.jsx)(F_,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:l(`reset_column_widths`),type:`button`,children:l(`reset_widths`)})]}),qs.map(e=>(0,$.jsxs)(B_,{children:[(0,$.jsx)(`input`,{checked:h.includes(e.id),onChange:()=>g(e.id),type:`checkbox`}),(0,$.jsx)(`span`,{children:l(e.label)})]},e.id)),(0,$.jsxs)(B_,{children:[(0,$.jsx)(`input`,{checked:h.includes(`linkTarget`),onChange:()=>g(`linkTarget`),type:`checkbox`}),(0,$.jsx)(`span`,{children:l(`link_target_after_the_name`)})]}),(0,$.jsxs)(P_,{children:[(0,$.jsx)($t,{size:11}),l(`preview_panel`),(0,$.jsx)(O_,{})]}),(0,$.jsxs)(B_,{children:[(0,$.jsx)(`input`,{checked:r,onChange:()=>i(!r),type:`checkbox`}),(0,$.jsx)(`span`,{children:l(`preview_under_the_list`)})]})]})]})}var j_=A.div`
    position: relative;
    display: flex;
    height: 100%;
`,M_=A.button`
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
`,N_=A.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    width: 244px;
    padding: 12px;
    ${nt}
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
`,P_=A.div`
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
`,F_=A.button`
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
`,I_=A.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,L_=A.button`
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
`,R_=A.div`
    display: flex;
    align-items: center;
    gap: 8px;

    input {
        flex: 1;
        accent-color: var(--accent-primary);
    }
`,z_=A.span`
    min-width: 34px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-align: right;
`,B_=A.label`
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
`,V_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),H_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),U_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),W_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),G_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),K_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function q_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,view:l,onViewChange:u,onColumns:d,showImages:f,onShowImages:p,tasks:m,onClearTasks:h,activityOpen:g,onActivityOpenChange:_,panel:v,onPanelChange:y,trayCount:b,trayVisible:x,onToggleTray:S,split:C,canSplit:w,onToggleSplit:ee,details:E,canDetails:O,onToggleDetails:te,shortcuts:k,currentFolder:A}){let ne=T(),re=D(),ie=M(),[j,ae]=(0,G.useState)({left:!1,right:!1}),[oe,se]=(0,G.useState)(null),[ce,le]=(0,G.useState)(null),ue=(0,G.useRef)(null),de=(0,G.useRef)(null),fe=(0,G.useRef)(null),pe=(0,G.useCallback)(()=>{let e=de.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ae(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,G.useEffect)(()=>{pe();let e=de.current;if(!e)return;let t=new ResizeObserver(pe);return t.observe(e),()=>t.disconnect()},[pe,e.length]),(0,G.useEffect)(()=>()=>{ue.current&&window.clearTimeout(ue.current.timer)},[]),(0,G.useEffect)(()=>{fe.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let N=e=>de.current?.scrollBy({left:e,behavior:`smooth`}),P=()=>{ue.current&&window.clearTimeout(ue.current.timer),ue.current=null,le(null)};return(0,$.jsxs)(Z_,{children:[(0,$.jsx)(Q_,{children:(0,$.jsx)(gn,{size:19})}),(0,$.jsxs)($_,{children:[j.left&&(0,$.jsx)(tv,{onClick:()=>N(-180),title:ne(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(V_,{})}),(0,$.jsx)(ev,{onScroll:pe,onWheel:e=>{let t=de.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:de,children:e.map(e=>(0,$.jsxs)(nv,{$active:e.id===t,$dragging:oe===e.id,$dropTarget:ce===e.id,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Yo(t.dataTransfer)||!J_(e)||(t.preventDefault(),ue.current?.id===e.id))return;P(),le(e.id);let n=window.setTimeout(()=>{i(e.id),ue.current=null},500);ue.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(ue.current?.id===e.id||ce===e.id)&&P()},onDragEnd:()=>{se(null),P()},onDragOver:t=>{(oe||Yo(t.dataTransfer)&&J_(e))&&(t.preventDefault(),Yo(t.dataTransfer)&&(t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`))},onDragStart:()=>se(e.id),onDrop:t=>{if(t.preventDefault(),oe)s(oe,e.id);else if(J_(e)&&Yo(t.dataTransfer)){let{paths:n,move:r}=Xo(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}se(null),P()},onClick:()=>i(e.id),ref:e.id===t?fe:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Y_,{tab:e}),(0,$.jsx)(rv,{children:e.title}),e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(iv,{children:`|`}),(0,$.jsx)(X_,{place:e.partner.place}),(0,$.jsx)(rv,{children:e.partner.title})]}),(0,$.jsx)(av,{"data-shortcut":Rr(k.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:ne(`close_tab`),children:(0,$.jsx)(U_,{})})]},e.id))}),j.right&&(0,$.jsx)(tv,{onClick:()=>N(180),title:ne(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(H_,{})}),(0,$.jsx)(ov,{"data-shortcut":Rr(k.newTab),onClick:o,title:ne(`new_tab`),type:`button`,children:(0,$.jsx)(cn,{size:13})})]}),(0,$.jsx)(sv,{...ie}),(0,$.jsxs)(cv,{children:[(0,$.jsx)(uv,{$active:C,"data-shortcut":Rr(k.splitView),disabled:!w,onClick:ee,title:ne(C?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(Kt,{size:15})}),(0,$.jsx)(uv,{$active:E,"data-shortcut":Rr(k.detailsPanel),disabled:!O,onClick:te,title:ne(E?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(mt,{size:15})}),(0,$.jsxs)(lv,{$active:x,"data-shortcut":Rr(k.fileTray),onClick:S,title:ne(x?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Ft,{size:14}),b>0&&(0,$.jsx)(wh,{children:b>9?`9+`:b})]}),(0,$.jsx)(dh,{onRestore:r,tabs:n,open:v===`closedTabs`,onOpenChange:e=>y(e?`closedTabs`:null),shortcut:Rr(k.closedTabsPanel)}),(0,$.jsx)(Yh,{open:v===`history`,onOpenChange:e=>y(e?`history`:null),shortcut:Rr(k.historyPanel)}),(0,$.jsx)(n_,{currentFolder:A,open:v===`share`,onOpenChange:e=>y(e?`share`:null),shortcut:Rr(k.sharePanel)}),(0,$.jsx)(Th,{tasks:m,onClear:h,open:g,onOpenChange:_,shortcut:Rr(k.statusCenter)}),(0,$.jsx)(A_,{disabled:e.find(e=>e.id===t)?.kind!==`files`,onChange:u,onColumns:d,onShowImages:p,showImages:f,view:l,open:v===`view`,onOpenChange:e=>y(e?`view`:null),shortcut:Rr(k.viewMenu)}),(0,$.jsx)(dv,{onClick:re.minimize,title:ne(`minimize`),type:`button`,children:(0,$.jsx)(W_,{})}),(0,$.jsx)(dv,{onClick:re.toggleMaximize,title:re.maximized?ne(`restore`):ne(`maximize`),type:`button`,children:re.maximized?(0,$.jsx)(K_,{}):(0,$.jsx)(G_,{})}),(0,$.jsx)(fv,{onClick:re.close,title:ne(`close`),type:`button`,children:(0,$.jsx)(U_,{})})]})]})}function J_(e){return e.kind===`files`&&(!y(e.path)||x(e.path))}function Y_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Mt,{size:13});case`settings`:return(0,$.jsx)(vt,{size:13});case`recycle`:return(0,$.jsx)(Tn,{size:13});default:return e.archive?(0,$.jsx)(an,{size:13}):(0,$.jsx)(X_,{place:e.place})}}function X_({place:e}){return e?(0,$.jsx)(Ka,{place:e,size:13}):(0,$.jsx)(H,{size:13})}var Z_=A.header`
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
`,Q_=A.span`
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
`,$_=A.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,ev=A.div`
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
`,tv=A.button`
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
`,nv=A.button`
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
`,rv=A.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,iv=A.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,av=A.span`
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
`,ov=A.button`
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
`,sv=A.div`
    flex: 1;
    min-width: 28px;
`,cv=A.div`
    display: flex;
    flex-shrink: 0;
`,lv=A.button`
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
`,uv=A.button`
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
`,dv=A.button`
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
`,fv=A(dv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function pv(){let[e,t]=(0,G.useState)(null),n=(0,G.useRef)(null),r=(0,G.useRef)(void 0);return(0,G.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,yi.createPortal)((0,$.jsx)(mv,{tooltip:e}),document.body):null}function mv({tooltip:e}){let t=(0,G.useRef)(null),[n,r]=(0,G.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,G.useState)(()=>e.bottom+6);return(0,G.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(hv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(gv,{children:e.text}),e.shortcut&&(0,$.jsx)(_v,{children:e.shortcut})]})}var hv=A.div`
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
    ${tt}
`,gv=A.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,_v=A.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,vv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function yv(e){return`"${e.replaceAll(`"`,``)}"`}function bv(e){let t=document.documentElement.style;for(let n of vv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${yv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function xv(){return E.available?(await E.request(`app.fonts`)).fonts??[]:[]}function Sv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=T(),a=(0,G.useRef)(null);return(0,G.useEffect)(()=>{a.current?.focus();let e=e=>{e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[n,r]),(0,yi.createPortal)((0,$.jsx)(Cv,{children:(0,$.jsxs)(wv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Tv,{children:[(0,$.jsx)(yn,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Ev,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Dv,{children:t}),(0,$.jsx)(Ov,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(kv,{children:[(0,$.jsx)(Av,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(jv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Cv=A.div`
    position: fixed;
    inset: 0;
    z-index: 4500;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.68);
    backdrop-filter: blur(6px);
    ${tt}
`,wv=A.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
    ${ot}
`,Tv=A.h2`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;

    svg {
        color: var(--accent-primary);
    }
`,Ev=A.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Dv=A.div`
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
`,Ov=A.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,kv=A.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Av=A.button`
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
`,jv=A(Av)`
    border-color: transparent;
    background: var(--accent-primary);
    color: #fff;

    &:hover {
        background: var(--accent-primary);
        color: #fff;
        filter: brightness(1.08);
    }
`,Mv=A.button`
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
`,Nv=A.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Pv=`modulepreload`,Fv=function(e){return`/`+e},Iv={},Lv=function(e){return e.pathname.endsWith(`.css`)},Rv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},zv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Fv(t,n);let r=s(t),i=Lv(r);return Rv(Iv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Pv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Bv=(0,G.lazy)(()=>zv(()=>import(`./OverviewView-DGXvyFoW.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6]))),Vv=(0,G.lazy)(()=>zv(()=>import(`./SettingsView-B1l88618.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([7,1,3,4,2,5,6]))),Hv=(0,G.lazy)(()=>zv(()=>import(`./GalleryView-DegYAsbJ.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([8,1,3,4,2,5]))),Uv=(0,G.lazy)(()=>zv(()=>import(`./RecycleView-D6gAcgJB.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([9,1,3,4,2,5,6]))),Wv=0,Gv=new Set;function Kv(e){Gv.add(e),E.send({type:`app.navigate.done`,payload:{path:e}})}var qv=20,Jv=4e3,Yv=2e4,Xv=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Zv(e){return e.history[e.index]??Zu(`home`)}function Qv(e){return Qu(Zv(e))??`files`}function $v(e){let t=Zv(e);return Qu(t)?``:e.listing?.path||t}function ey(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Qv(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function ty(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function ny(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||I().iconSize,gridSize:e.view?.gridSize||t.gridSize||I().gridSize,sort:e.view?.sort??I().sort,sortDescending:e.view?.sortDescending??I().sortDescending,columns:t.columns??I().columns??[]}}function ry(e=Zu(`home`)){return Wv+=1,{id:`tab-${Wv}`,listing:null,loading:!Qu(e),error:null,history:[e],index:0,fresh:!0,view:null}}function iy(e){return e instanceof Error?e.message:String(e)}function ay(e){let t=Ms(e);if(t){if(t.path.length===0)return null;let e=t.path.split(`/`).slice(0,-1).join(`/`);return Ns(t.deviceId,t.shareId,e)}let n=e.replace(/[\\/]+$/,``);if(n.length===0)return null;let r=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));return r<0?null:r===2&&n[1]===`:`?`${n.slice(0,2)}\\`:n.slice(0,r)}function oy(e){let t=v(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function sy(e){return y(e)?xe(e):void 0}function cy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return b(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:h(n)})}function ly(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function uy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function dy(){let e=T(),[t,r]=(0,G.useState)(()=>[ry()]),[o,c]=(0,G.useState)(()=>t[0].id),[u,d]=(0,G.useState)(null),[f,m]=(0,G.useState)(()=>{let e=dt(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[h,C]=(0,G.useState)([]),[w,ee]=(0,G.useState)([]),[D,O]=(0,G.useState)(null),[A,re]=(0,G.useState)(null),[j,M]=(0,G.useState)(null),oe=ae(),se=Bn(),[ue,de]=(0,G.useState)(null);(0,G.useEffect)(()=>(Kn(e=>de(e)),()=>Kn(null)),[]),(0,G.useEffect)(()=>{if(!ue)return;let t=null,n=!0;return wr(ue.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Tr(e)},()=>void 0),()=>{n=!1,Tr(t)}},[ue]);let[N,ge]=(0,G.useState)(le),[_e,ye]=(0,G.useState)(0),[be,Se]=(0,G.useState)(0),[De,ke]=(0,G.useState)(0),[Re,ze]=(0,G.useState)(le),[Ve,Ue]=(0,G.useState)(0),[We,Ge]=(0,G.useState)(0),[qe,Ye]=(0,G.useState)(0),[R,Ze]=(0,G.useState)(0),Qe=(0,G.useRef)(R);Qe.current=R;let[et,tt]=(0,G.useState)([]),[nt,it]=(0,G.useState)(10),[z,ot]=(0,G.useState)(null),st=ne(s(z?.themeMode)),lt=(0,G.useMemo)(()=>(z?.favorites??[]).map(e=>i(e.path)),[z?.favorites]),[ft,mt]=(0,G.useState)(0),[V,ht]=(0,G.useState)(()=>Dr()),[gt,_t]=(0,G.useState)(0),[yt,bt]=(0,G.useState)(0),[St,H]=(0,G.useState)(0),[wt,Tt]=(0,G.useState)(!0),[Et,Dt]=(0,G.useState)(()=>{let e=dt(`yafm.preview.width`,320);return e>=220?e:320}),[Ot,kt]=(0,G.useState)(null),[At,Mt]=(0,G.useState)(null),[Pt,Ft]=(0,G.useState)({kind:null,info:null}),[It,U]=(0,G.useState)(`primary`),[Rt,zt]=(0,G.useState)(null),[Bt,Vt]=(0,G.useState)(null),[Ht,Ut]=(0,G.useState)(null),[Wt,Gt]=(0,G.useState)(null),[Kt,qt]=(0,G.useState)(null),[Jt,Yt]=(0,G.useState)({primary:0,secondary:0}),[Zt,Qt]=(0,G.useState)({primary:null,secondary:null}),[$t,en]=(0,G.useState)(null),[nn,rn]=(0,G.useState)([]),[on,sn]=(0,G.useState)(!1),[ln,un]=(0,G.useState)(null),pn=(0,G.useRef)(null),[mn,hn]=(0,G.useState)(null),[gn,_n]=(0,G.useState)(``),vn=(0,G.useRef)([]),yn=(0,G.useRef)([]),[W,bn]=(0,G.useState)([]),[xn,Sn]=(0,G.useState)([]),[Cn,wn]=(0,G.useState)(!1),En=(0,G.useMemo)(()=>Cn?new Set(xn.map(e=>e.path)):new Set,[xn,Cn]),[Dn,On]=(0,G.useState)(!1),[kn,An]=(0,G.useState)([]),[jn,Mn]=(0,G.useState)(null),Nn=(0,G.useRef)(0),[Pn,Fn]=(0,G.useState)(()=>{let e=Le(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?ty({x:e.x,y:e.y}):ty({x:Math.max(20,window.innerWidth-340),y:110})}),In=(0,G.useCallback)(()=>{Fn(e=>ty(e)),On(!0)},[]),K=t.find(e=>e.id===o)??t[0],q=Qv(K),Ln=Zv(K),Rn=$v(K),zn=q===`files`?K.listing?.parent??ay(Rn):null,J=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Vn=q===`files`&&J!==void 0,Hn=J?$v(J):``,Un=J?J.listing?.parent??ay(Hn):null,Wn=Vn&&J&&It===`secondary`?J:K,Gn=z?.defaultView??I(),qn=ny(Wn,Gn);(0,G.useEffect)(()=>{g(z?.accentColor,z?.secondaryColor,st)},[z?.accentColor,z?.secondaryColor,st]),(0,G.useEffect)(()=>{bv(z?.fonts)},[z?.fonts]),(0,G.useEffect)(()=>{l(z?.timeFormat,z?.timeFormatPattern),_(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,G.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,G.useEffect)(()=>(we(e=>new Promise(t=>{Mn({id:++Nn.current,prompt:e,resolve:t})})),()=>we(null)),[]),(0,G.useEffect)(()=>{U(`primary`)},[o]),(0,G.useEffect)(()=>{ze(le),Ge(0),Ye(0)},[q]),(0,G.useEffect)(()=>{Ge(0)},[Re.query,Re.matchCase,Re.regex]),(0,G.useEffect)(()=>{Ge(e=>qe===0?0:Math.min(e,qe-1))},[qe]);let Yn=qn.columns.includes(`linkCount`),Qn=(0,G.useMemo)(()=>{let e={},t=Ua(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[i(e)]=t;for(let t of h)e[i(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=i(t),a=h.find(e=>i(e.path)===r);e[r]={name:n[r]??a?.name??(v(t)||t),path:t,kind:`folder`,icon:a?.icon??z?.placeIcons?.[t]??null}}return e},[h,z]),$n=(0,G.useMemo)(()=>({places:Qn,useIcons:z?.systemIcons===!1}),[Qn,z?.systemIcons]),rr=z?.defaultView?.showImages??I().showImages,ar=z?.defaultView?.imageStripHeight??I().imageStripHeight,or=q===`home`?(0,$.jsx)(Nt,{size:13}):q===`settings`?(0,$.jsx)(vt,{size:13}):q===`recycle`?(0,$.jsx)(Tn,{size:13}):q===`gallery`?(0,$.jsx)(jt,{size:13}):void 0,sr=N.open&&N.query.length>0,lr=(0,G.useDeferredValue)(N),ur=(0,G.useMemo)(()=>sr&&Wn.listing?Wn.listing.entries.filter(e=>Xe(e.isDirectory?Yr($n,e.fullPath,e.name):e.name,lr)).map(e=>e.fullPath):[],[sr,lr,Wn.listing,$n]);(0,G.useEffect)(()=>{ye(0)},[N.query,N.matchCase,N.regex,Wn.listing?.path]);let dr=ur.length===0?-1:Math.min(_e,ur.length-1),fr=(0,G.useCallback)(()=>{ge(e=>({...e,open:!1,query:``})),ye(0)},[]),pr=(0,G.useCallback)(()=>{ge(e=>({...e,open:!0})),Se(e=>e+1)},[]),mr=(0,G.useCallback)(()=>{ze(e=>({...e,open:!0})),Ue(e=>e+1)},[]),hr=(0,G.useCallback)(()=>{ze(le),Ge(0),Ye(0)},[]),vr=(0,G.useCallback)(e=>{Ge(t=>qe===0?0:(Math.min(t,qe-1)+e+qe)%qe)},[qe]),yr=(0,G.useCallback)(e=>{ge(t=>({...t,open:!0,query:t.open?t.query+e:e})),Se(e=>e+1)},[]),br=(0,G.useCallback)(e=>{ye(t=>ur.length===0?0:(Math.min(t,ur.length-1)+e+ur.length)%ur.length)},[ur.length]),X=(0,G.useRef)({tabs:t,activeId:o,activePane:It});X.current={tabs:t,activeId:o,activePane:It};let Er=(0,G.useRef)(z);Er.current=z;let Or=(0,G.useRef)(!1),kr=(0,G.useRef)([]),Ar=(0,G.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Nr=(0,G.useRef)(new Map),Lr=(0,G.useCallback)(e=>{let t=(Nr.current.get(e)??0)+1;return Nr.current.set(e,t),()=>Nr.current.get(e)===t},[]),zr=(0,G.useRef)(new Map),Vr=(0,G.useRef)(new Map),Hr=(0,G.useRef)(new Map),Ur=(0,G.useCallback)((e,t)=>{let n=Hr.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Wr=(0,G.useCallback)(e=>{let t=zr.current.get(e.path),n=Vr.current.get(e.path),r=Ur(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ur]),Gr=(0,G.useCallback)((e,t)=>{E.available&&t&&e===ey(X.current)&&E.send({type:`fs.focus`,payload:{path:t}})},[]),Kr=(0,G.useCallback)(async(e,t,n)=>{if(!(t&&js(t)))try{let r=(await L(t,Yn)).listing;if(!n()||!r)return;Ar(e,e=>e.loading?{listing:Wr({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Yn,Ar,Wr]),Q=(0,G.useCallback)(async(e,t,r=!1)=>{let i=Lr(e);fr(),Gr(e,t);let a=!r||!X.current.tabs.find(t=>t.id===e)?.listing,o=!r&&t!==void 0;Ar(e,e=>{if(!o)return{listing:r?e.listing:null,loading:!0,error:null,fresh:r&&e.fresh};let i=e.history[e.index],a=i!==void 0&&n(i,t);return{listing:null,loading:!0,error:null,fresh:!1,history:a?e.history:[...e.history.slice(0,e.index+1),t],index:a?e.index:e.index+1}});try{a&&Kr(e,t,i);let n=t&&js(t)?await Ps(t):await P(t,!0,Yn,Qe.current,t?sy(t):void 0,e);if(!i())return;Ar(e,e=>({listing:Wr(n),view:n.view??null,loading:!1,fresh:!1,history:o?e.history.map((t,r)=>r===e.index?n.path:t):e.history,index:e.index})),!r&&!js(n.path)&&He(n.path).then(()=>mt(e=>e+1))}catch(n){if(!i())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?$v(a):``,s=ay(o),c=iy(n);if(o&&pe(c)){let n=p(o),a=await $e(n,!!xe(n));if(a){me(n,a),i()&&Q(e,t,r);return}}Ar(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...r?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Lr,Yn,Ar,Gr,fr,Kr,Wr]),Xr=(0,G.useRef)(new Set),Zr=(0,G.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(!t||Qv(t)!==`files`||!r)return;let i=r.entries.length;if(i<=0||i>=(r.total??0)||Qr.current.has(e))return;let a=`${e}|${r.path}|${i}`;if(Xr.current.add(a))try{let t=await rt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1);Ar(e,e=>{let a=e.listing;return!a||!n(a.path,r.path)||a.entries.length!==i||a.view?.sort!==r.view?.sort?{}:{listing:{...a,entries:[...a.entries,...Ur(a.path,t.entries)],total:t.total}}})}catch{}finally{Xr.current.delete(a)}},[Ur,Ar]),Qr=(0,G.useRef)(new Set),$r=(0,G.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),r=t?.listing;if(t&&Qv(t)===`files`&&r&&!(r.entries.length>=(r.total??0))&&Qr.current.add(e))try{let t=[],i=r.entries.length,a=r.total??0;for(;i<a;){let e=await rt(r.path,i,r.view?.sort??`name`,r.view?.sortDescending??!1,void 0,Math.min(Jv,Math.max(a-i,1)));if(e.entries.length===0)break;t.push(Ur(r.path,e.entries)),i+=e.entries.length,a=e.total}if(t.length===0)return;Ar(e,e=>{let i=e.listing;return!i||!n(i.path,r.path)||i.entries.length!==r.entries.length?{}:{listing:{...i,entries:[...i.entries,...t.flat()],total:a}}})}catch{}finally{Qr.current.delete(e)}},[Ur,Ar]),[ei,ti]=(0,G.useState)(0),ni=(0,G.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0;await $r(e),(X.current.tabs.find(t=>t.id===e)?.listing?.entries.length??0)>t&&ti(e=>e+1)},[$r]),ii=Wn.id,ai=Qv(Wn),oi=Wn.listing?.entries.length??0,si=Wn.listing?.total??0;(0,G.useEffect)(()=>{N.open&&N.query.length!==0&&(ai!==`files`||oi>=si||$r(ii))},[N.open,N.query,ii,ai,oi,si,$r]),(0,G.useEffect)(()=>{if(qn.mode!==`grid`||ai!==`files`||oi>=si||si>Yv||js(Wn.listing?.path??``))return;let e=window.setTimeout(()=>void $r(ii),300);return()=>window.clearTimeout(e)},[qn.mode,ii,ai,oi,si,$r,Wn.listing?.path]);let ci=(0,G.useCallback)((e,t)=>{let n=$u(t);n&&(Qu(n)?(fr(),Lr(e),Ar(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Lr,Q,Ar,fr]),li=(0,G.useCallback)(async(e,t,n)=>{if(fr(),Qu(t)){Lr(e),Ar(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Lr(e);Gr(e,t),Ar(e,()=>({index:n,listing:null,loading:!0,error:null}));try{js(t)||Kr(e,t,r);let n=js(t)?await Ps(t):await P(t,!0,Yn,Qe.current,sy(t),e);if(!r())return;Ar(e,()=>({listing:Wr(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=iy(i);if(pe(a)){let i=p(t),a=await $e(i,!!xe(i));if(a){me(i,a),r()&&li(e,t,n);return}}Ar(e,()=>({listing:{path:t,parent:ay(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:iy(i)}))}},[Lr,Yn,Ar,Gr,fr,Kr,Wr]),ui=(0,G.useCallback)((e,t=!0)=>{let n=ry(e??Zu(`home`));return r(e=>[...e,n]),t&&c(n.id),e&&!Qu(e)&&Q(n.id,e),n.id},[Q]),di=(0,G.useCallback)(e=>{for(let t of X.current.tabs)Qv(t)===`files`&&n($v(t),e)&&Q(t.id,e,!0)},[Q]),fi=(0,G.useCallback)((e,t)=>{let r=v(t);for(let i of X.current.tabs)i.listing?.entries.some(t=>n(t.fullPath,e))&&Ar(i.id,i=>{let a=i.listing;if(!a)return{};let o=a.entries.map(i=>n(i.fullPath,e)?{...i,name:r,fullPath:t}:i);return{listing:{...a,entries:o,signature:a.signature+1}}})},[Ar]),pi=(0,G.useRef)([]);(0,G.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&y(t)&&e.add(i(p(t)))}let n=pi.current.filter(t=>!e.has(t));pi.current=[...e],n.length>0&&at(n)},[t]);let mi=(0,G.useCallback)((e,t=!1)=>{t?ui(Zu(e)):ci(X.current.activeId,Zu(e))},[ui,ci]),hi=(0,G.useCallback)(()=>{let e=pn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),_i=(0,G.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=t.find(t=>t.id===e),a=t.filter(t=>t.id!==e&&t.id!==i?.splitWith);if(i&&!i.hidden&&(yn.current.push(Zv(i)),yn.current.length>qv&&yn.current.shift(),bn([...yn.current])),a.length===0){let e=ry();r([e]),c(e.id);return}let o=t.findIndex(t=>t.id===e);r(a),n===e&&c(a[Math.min(o,a.length-1)].id)},[]),vi=(0,G.useCallback)(()=>{let e=yn.current.pop();if(!e)return;bn([...yn.current]);let t={...ry(e),fresh:!1};r(e=>[...e,t]),c(t.id),Qv(t)===`files`&&Q(t.id,$v(t))},[Q]),yi=(0,G.useCallback)(e=>{let t=yn.current,n=t[e];if(!n)return;t.splice(e,1),bn([...t]);let i={...ry(n),fresh:!1};r(e=>[...e,i]),c(i.id),Qv(i)===`files`&&Q(i.id,$v(i))},[Q]),xi=(0,G.useCallback)((e,t=!1)=>{t?ui(e):ci(ey(X.current),e??Zu(`home`))},[ci,ui]),Si=(0,G.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;c(r[i].id)},[]),Ci=(0,G.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||Qv(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Ar(t,()=>({splitWith:void 0})),U(`primary`);return}let a=$v(n),o={...ry(a),hidden:!0};r(e=>[...e,o]),Ar(t,()=>({splitWith:o.id})),Q(o.id,a),U(`primary`)},[Q,Ar]),wi=(0,G.useCallback)(e=>{Dt(e),ce(`yafm.preview.width`,e)},[]),Ti=(0,G.useCallback)((e,t,n)=>Ft(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Ei=(0,G.useCallback)((e,t)=>Ti(`gallery`,e,t),[Ti]),Di=(0,G.useCallback)((e,t)=>Ti(`recycle`,e,t),[Ti]),Oi=Vn?It===`secondary`?At??Ot:Ot??At:Ot,ki=Vn&&It===`secondary`?Jt.secondary:Jt.primary,Ai=q===`files`?Oi:Pt.kind===q?Pt.info:null,ji=q===`files`?ki>1?b(e,ki,`k_1_item_selected`,`count_items_selected`):void 0:Pt.kind===q?Pt.note:void 0,Mi=(0,G.useMemo)(()=>q===`files`&&K.listing?cy(e,K.listing):gn,[q,K.listing,e,gn]),Pi=q===`files`?K.listing?.git??null:null,Fi=(0,G.useRef)(null),Ii=e=>{e.preventDefault();let t=Fi.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);m(r),ce(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},Li=(e,t,n)=>{t&&zt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Ri=(0,G.useCallback)((e,t)=>{Yt(n=>n[e]===t?n:{...n,[e]:t})},[]),zi=(0,G.useCallback)(e=>Ri(`primary`,e),[Ri]),Bi=(0,G.useCallback)(e=>Ri(`secondary`,e),[Ri]),Vi=(e,t)=>{Jt[e]!==0&&Qt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Hi=async(e,t=!1)=>{let n=Rt;if(zt(null),!n)return;let r=e===null?await ir(n.directory,t):await cr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;fr(),en(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Ui=(0,G.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ey(X.current));t&&t.index>0&&li(t.id,t.history[t.index-1],t.index-1)},[li]),Wi=(0,G.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ey(X.current));t&&t.index<t.history.length-1&&li(t.id,t.history[t.index+1],t.index+1)},[li]),Gi=(0,G.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===ey(X.current));t&&Qv(t)===`files`&&t.listing?.parent&&xi(t.listing.parent)},[xi]),Ki=(0,G.useRef)(null),qi=(0,G.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Ji=(0,G.useCallback)(e=>{e.length!==0&&(An(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),In())},[In]),Yi=(0,G.useCallback)(async e=>{let t=await er(e);t.length!==0&&Ji(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Ji]),Xi=(0,G.useCallback)(e=>{let t=new Set(e);An(e=>e.filter(e=>!t.has(e.path)))},[]),Zi=(0,G.useCallback)(async e=>{let t=Er.current;if(!t)return;let n=await er(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>i(e.path))),a=n.filter(e=>!r.has(i(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(a.length===0)return;let o={...t,favorites:[...t.favorites??[],...a]};ot(o),await ct(o),_t(e=>e+1)},[]),Qi=(0,G.useCallback)(async e=>{let t=Er.current;if(!t)return;let n=new Set(e.map(i)),r=(t.favorites??[]).filter(e=>!n.has(i(e.path)));if(r.length===(t.favorites??[]).length)return;let a={...t,favorites:r};ot(a),await ct(a),_t(e=>e+1)},[]),$i=(0,G.useCallback)(()=>An([]),[]),ea=(0,G.useRef)(-1),ta=(0,G.useCallback)(e=>{Sn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),wn(e.move),e.entries.length>0&&In()},[In]),na=(0,G.useCallback)(async()=>{if(E.available)try{let e=await Y();ea.current=e.sequence,ta(e)}catch{}},[ta]),ra=(0,G.useCallback)(async e=>{e.length!==0&&await Jn(e,!1)&&await na()},[na]),ia=(0,G.useRef)(kn);ia.current=kn;let aa=(0,G.useRef)(Dn);aa.current=Dn;let oa=(0,G.useRef)(!1);(0,G.useEffect)(()=>{let e=z?.trayAutoShow??B().trayAutoShow,t=t=>{e&&Yo(t)&&(aa.current||(oa.current=!0),In())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{oa.current&&window.setTimeout(()=>{oa.current&&ia.current.length===0&&On(!1),oa.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[In,z?.trayAutoShow]),(0,G.useEffect)(()=>{let e=()=>Fn(e=>ty(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let sa=(0,G.useCallback)(async()=>{let e=ia.current;if(e.length>0){let t=await er(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));An(e=>e.filter(e=>n.has(e.path)))}await na()},[na]),ca=(0,G.useCallback)(()=>{sa(),H(e=>e+1),qi()},[sa,qi]),la=(0,G.useCallback)(e=>{let t=ty(e);Fn(t),Te(`yafm.tray.position`,t)},[]),ua=(0,G.useCallback)(()=>{oa.current=!1,Dn?On(!1):In()},[In,Dn]),da=(0,G.useCallback)(async(t,n,r)=>{let i=await Xn(t,n,r);i.cancelled||(i.ok?(r&&Xi(t),H(e=>e+1),qi(),na()):Ne(i.error??e(`the_files_could_not_be_transferred`)))},[qi,na,Xi]);(0,G.useEffect)(()=>{if(!E.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Sr(),t=n&&e.some(e=>{let t=vn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});vn.current=e,rn(e),t&&sn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),E.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let fa=(0,G.useCallback)(()=>{Cr().then(()=>Sr().then(e=>{vn.current=e,rn(e)},()=>void 0))},[]);(0,G.useEffect)(()=>{if(!E.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Y();if(!e||t.sequence===ea.current)return;ea.current=t.sequence,ta(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[ta]);let pa=(0,G.useCallback)(async e=>{let t=e?await gr():await _r();t.ok?(H(e=>e+1),qi()):t.error&&!t.error.startsWith(`Nothing to`)&&Ne(t.error)},[qi]),ha=(0,G.useRef)(Yn);(0,G.useEffect)(()=>{ha.current!==Yn&&(ha.current=Yn,qi())},[Yn,qi]);let ga=(0,G.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||Qv(r)!==`files`)return;let i=$v(r),a=Er.current?.defaultView??I(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||I().iconSize,gridSize:r.view?.gridSize||a.gridSize||I().gridSize,sort:r.view?.sort??I().sort,sortDescending:r.view?.sortDescending??I().sortDescending,...t};Ar(e,()=>({view:o})),Ki.current!==null&&window.clearTimeout(Ki.current),Ki.current=window.setTimeout(()=>{Ki.current=null,Je(i,o)},250)},[Ar]),_a=(0,G.useCallback)(e=>{ga(ey(X.current),e)},[ga]),va=(0,G.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),columns:e}};ot(n),ct(n)},[]),ya=(0,G.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),showImages:e}};ot(n),ct(n)},[]),ba=(0,G.useCallback)(e=>{let t=Er.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??I(),imageStripHeight:e}};ot(n),ct(n)},[]),xa=(0,G.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||Qv(i)!==`files`||!i.listing)return;let a=$v(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Ar(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Ie(a,t,n,r)},[Ar]),Sa=(0,G.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=ny(n,Er.current?.defaultView??I());ga(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,$v(n),!0)},[ga,Q]),Ca=(0,G.useCallback)((e,t)=>{r(n=>{let r=n.findIndex(t=>t.id===e),i=n.findIndex(e=>e.id===t);if(r<0||i<0||r===i)return n;let a=[...n],[o]=a.splice(r,1);return a.splice(i,0,o),a})},[]),wa=(0,G.useCallback)(()=>{he().then(C,()=>C([]))},[]),Ta=(0,G.useCallback)(e=>{let t=(e.openTabs??[]).map($u).filter(e=>e!==null);if(t.length===0)return!1;let n=t.map(e=>({...ry(e),fresh:!1})),i=Math.min(Math.max(e.activeTab??0,0),n.length-1);r(n),c(n[i].id);let a=n[i];return(Qv(a)===`files`?Q(a.id,$v(a),!0):Promise.resolve()).then(()=>{for(let e of n)e!==a&&Qv(e)===`files`&&Q(e.id,$v(e),!0)}),!0},[Q]),Ea=(0,G.useCallback)(e=>{let t=kr.current;if(kr.current=[],t.length===0)return;let n=t.filter(e=>!Gv.has(e));for(let e of t)n.includes(e)||Kv(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ci(r[0].id,n[0]),Kv(n[0]);for(let e of n.slice(1))ui(e),Kv(e);return}let i=n.map(e=>{let t=ui(e);return Kv(e),t}).at(-1);i&&setTimeout(()=>c(i),0)},[ui,ci]),Da=(0,G.useCallback)(()=>{Ke().then(e=>{ot(e),it(e.recentLimit);let t=jr(e.shortcuts);ht(t),Pr(Mr(t,`openInNewTab`)),_t(e=>e+1),Or.current||(Or.current=!0,Ea(e.restoreTabs&&Ta(e)))},()=>{it(10),Or.current=!0,Ea(!1)})},[Ea,Ta]),Oa=(0,G.useCallback)(()=>{je().then(tt,()=>tt([]))},[]),ka=(0,G.useCallback)(()=>{Ae().then(ee,()=>ee([]))},[]),Aa=t.filter(e=>!e.hidden),ja=Aa.map(Zv),Ma=ja.join(`
`),Na=Math.max(Aa.findIndex(e=>e.id===o),0);(0,G.useEffect)(()=>{if(!z?.restoreTabs)return;let e=setTimeout(()=>void Pe(ja,Na),700);return()=>clearTimeout(e)},[Ma,Na,z?.restoreTabs]),(0,G.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&Qv(n)===`files`&&Q(n.id,$v(n),!0),wa(),Da(),ka(),ie().then(O,()=>O(null))},[Q,wa,Da,ka]),(0,G.useEffect)(()=>{if(k().then(re,()=>re(null)),E.available)return E.on(e=>{let t=e;t.type===`update.checked`&&t.data&&re(t.data)})},[]),(0,G.useEffect)(()=>{if(E.available)return E.on(t=>{let n=t;switch(n.type){case`share.pair.request`:n.data?.requestId&&n.data.code&&d({requestId:n.data.requestId,deviceName:n.data.deviceName??``,code:n.data.code});break;case`share.pair.code`:n.data?.code&&Ne(e(`pairing_code_code`,{code:n.data.code}));break;case`share.pair.result`:n.data?.ok===!1&&Ne(n.data.error??e(`pairing_failed`))}})},[e]),(0,G.useEffect)(()=>{let e=setInterval(ka,3e4);return()=>clearInterval(e)},[ka]),(0,G.useEffect)(()=>{q===`home`&&(Oa(),ka())},[q,K.id,Oa,ka]),(0,G.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.archive.encrypted`||typeof t.data?.path!=`string`)return;let n=t.data.path;Ee(n).then(e=>{Object.keys(e).length!==0&&(uy(Hr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>{if(t.listing?.path!==n)return t;let r=!1,i=t.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...t,listing:{...t.listing,entries:i}}:t}):t))},()=>void 0)})},[]),(0,G.useEffect)(()=>{if(!E.available)return;let e=E.on(e=>{let t=e;if(t.type===`app.resume`){window.setTimeout(()=>E.send({type:`app.ready`}),200);return}if(t.type!==`app.navigate`||typeof t.data?.path!=`string`)return;let n=t.data.path,{tabs:r}=X.current,i=t.data.startup===!0;i&&Gv.has(n)?Kv(n):i&&!Or.current?kr.current.includes(n)||kr.current.push(n):(i&&r.length===1&&r[0].fresh?ci(r[0].id,n):Qu(n)?ci(ey(X.current),n):ui(n),i&&Kv(n))});return E.send({type:`app.ready`}),e},[ci,ui]),(0,G.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.measure`||typeof t.data?.path!=`string`)return;let n=t.data.path;ut(n).then(({sizes:e,counts:t})=>{Object.keys(e).length>0&&(ly(zr.current,n,e),r(t=>t.some(e=>e.listing?.path===n)?t.map(t=>t.listing?.path===n?{...t,listing:{...t.listing,folderSizes:{...t.listing.folderSizes,...e}}}:t):t)),Object.keys(t).length>0&&(ly(Vr.current,n,t),r(e=>e.some(e=>e.listing?.path===n)?e.map(e=>e.listing?.path===n?{...e,listing:{...e.listing,counts:{...e.listing.counts,...t}}}:e):e))},()=>void 0)})},[]),(0,G.useEffect)(()=>{let e=e=>{if(Br(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Ui();return}if(e.key===`BrowserForward`){e.preventDefault(),Wi();return}if(e.key===`Escape`&&N.open){e.preventDefault(),fr();return}let t=Ir(e);if(Z(V,`closeTab`,t)&&(e.preventDefault(),_i(ey(X.current))),Z(V,`newTab`,t)&&(e.preventDefault(),ui()),Z(V,`reopenTab`,t)&&(e.preventDefault(),vi()),Z(V,`goBack`,t)&&(e.preventDefault(),Ui()),Z(V,`goForward`,t)&&(e.preventDefault(),Wi()),Z(V,`goUp`,t)&&(e.preventDefault(),Gi()),Z(V,`find`,t)&&(e.preventDefault(),q===`files`?pr():mr()),Z(V,`location`,t)&&(e.preventDefault(),bt(e=>e+1)),Z(V,`home`,t)){e.preventDefault();let t=h.find(e=>e.kind===`home`)?.path;t&&xi(t)}Z(V,`iconsView`,t)&&(e.preventDefault(),q===`files`&&_a({mode:`grid`})),Z(V,`detailsView`,t)&&(e.preventDefault(),q===`files`&&_a({mode:`list`})),Z(V,`nextTab`,t)&&(e.preventDefault(),Si(1)),Z(V,`previousTab`,t)&&(e.preventDefault(),Si(-1)),Z(V,`hidden`,t)&&(e.preventDefault(),Be().then(()=>{H(e=>e+1),qi()})),Z(V,`undo`,t)&&(e.preventDefault(),pa(!0)),Z(V,`redo`,t)&&(e.preventDefault(),pa(!1)),Z(V,`statusCenter`,t)&&(e.preventDefault(),un(null),sn(e=>!e)),Z(V,`historyPanel`,t)&&(e.preventDefault(),sn(!1),un(e=>e===`history`?null:`history`)),Z(V,`sharePanel`,t)&&(e.preventDefault(),sn(!1),un(e=>e===`share`?null:`share`)),Z(V,`closedTabsPanel`,t)&&(e.preventDefault(),sn(!1),un(e=>e===`closedTabs`?null:`closedTabs`)),Z(V,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(sn(!1),un(e=>e===`view`?null:`view`))),Z(V,`fileTray`,t)&&(e.preventDefault(),ua()),Z(V,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&Tt(e=>!e)),Z(V,`overview`,t)&&(e.preventDefault(),un(null),sn(!1),mi(`home`)),Z(V,`recycleBin`,t)&&(e.preventDefault(),un(null),sn(!1),mi(`recycle`)),Z(V,`gallery`,t)&&(e.preventDefault(),un(null),sn(!1),mi(`gallery`)),Z(V,`settings`,t)&&(e.preventDefault(),un(null),sn(!1),mi(`settings`)),Z(V,`sidebar`,t)&&(e.preventDefault(),hi()),Z(V,`splitView`,t)?(e.preventDefault(),Ci()):Object.keys(V).some(e=>e!==`openInNewTab`&&Z(V,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),yr(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,q,N.open,_i,vi,ui,Ui,Wi,Gi,pr,mr,fr,yr,_a,Si,xi,h,qi,pa,Ci,mi,hi,ua]),(0,G.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Ui()):(e.button===4||e.button===9)&&(e.preventDefault(),Wi())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Ui,Wi]),(0,G.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type===`app.navigation`)switch(t.data?.direction){case`back`:Ui();break;case`forward`:Wi()}})},[Ui,Wi]);let Pa=(0,G.useMemo)(()=>{let e=new Set;for(let n of t){if(Qv(n)!==`files`)continue;let t=$v(n);if(t&&!js(t)){if(y(t)){let n=ay(p(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Fa=Pa.join(`\0`);(0,G.useEffect)(()=>{E.available&&E.send({type:`fs.watch`,payload:{paths:Pa,owner:`app`}})},[Fa,o]);let Ia=Qv(Wn)===`files`?$v(Wn):``;(0,G.useEffect)(()=>{E.available&&E.send({type:`fs.focus`,payload:{path:Ia||null}})},[Ia]),(0,G.useEffect)(()=>{if(E.available)return E.on(e=>{let t=e;if(t.type!==`fs.changed`||typeof t.data?.path!=`string`)return;let r=t.data.path,i=X.current.tabs.filter(e=>Qv(e)===`files`&&n($v(e),r)),a=X.current.tabs.filter(e=>{let t=$v(e);return Qv(e)===`files`&&t.length>0&&y(t)&&n(p(t),r)});if(i.length!==0||a.length!==0){fe(r);for(let e of a){let t=X.current.tabs.find(t=>t.id===e.id),i=t?$v(t):``;t&&Qv(t)===`files`&&!t.loading&&y(i)&&n(p(i),r)&&Q(e.id,i,!0)}i.length!==0&&P(r,!1,Yn).then(e=>{let t=t=>Wr({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}});for(let r of i){let i=X.current.tabs.find(e=>e.id===r.id);i&&Qv(i)===`files`&&n($v(i),e.path)&&(i.loading?window.setTimeout(()=>{let i=X.current.tabs.find(e=>e.id===r.id);i&&!i.loading&&Qv(i)===`files`&&n($v(i),e.path)&&Ar(r.id,()=>({listing:t(i.listing??void 0)}))},300):Ar(r.id,()=>({listing:t(i.listing??void 0)})))}},()=>void 0)}})},[Yn,Q,Ar,Wr]);let La=K.index>0,Ra=K.index<K.history.length-1,za=(e,t)=>{let r=ny(e,Gn),i=e.listing?.path??e.history[e.index]??``,a=y(i),o=a&&x(i);return(0,$.jsx)(nc,{platform:D?.platform,confirmDelete:z?.confirmDelete??B().confirmDelete,cutPaths:En,previewVideoAudio:z?.previewVideoAudio??B().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??B().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?kt:Mt,onActivate:()=>U(t?`primary`:`secondary`),enableShortcuts:(!Vn||(t?It===`primary`:It===`secondary`))&&(!a||o),error:e.error,find:e.id===Wn.id?{...N,currentPath:dr<0?null:ur[dr]}:void 0,selectMatchesToken:e.id===Wn.id?De:0,imageStripHeight:ar,listing:e.listing,loading:e.loading,onImageStripHeight:ba,readOnly:a&&!o||js(e.listing?.path??``),onOpen:(t,n)=>{n?ui(t):Q(e.id,t)},onOpenFile:(t,n)=>{js(t)?Is(t).catch(e=>void Ne(iy(e))):S(t)?z?.archiveHandler??B().archiveHandler?n?ui(t):Q(e.id,t):Me(t):y(t)?(async()=>{let e=await Ce(t,Qe.current,sy(t));if(!e.path&&pe(e.error)){let n=p(t),r=xe(n);r&&ve(n);let i=await $e(n,!!r);i&&(me(n,i),e=await Ce(t,Qe.current,i))}e.path?Me(e.path):e.error&&Ne(e.error)})():Me(t)},onRefresh:()=>{let t=e.listing?.path;t&&di(t)},onLoadMore:()=>void Zr(e.id),onLoadRest:()=>void $r(e.id),onEnsureComplete:()=>void ni(e.id),selectAllToken:e.id===Wn.id?ei:0,onRename:fi,onSelectionCountChange:t?zi:Bi,onSetTags:(t,n,r)=>xa(e.id,t,n,r),selectionMenuRequest:t?Zt.primary:Zt.secondary,onSort:t=>Sa(e.id,t),onPaste:ca,onClipboardChanged:()=>void na(),onTransfer:da,onAddToTray:e=>void Yi(e),onAddFavorite:e=>void Zi(e),onRemoveFavorite:e=>void Qi(e),favoritePaths:lt,onExtractArchive:(e,t)=>void Ja(e,t),onOpenAsArchive:e=>void qa(e),onAddToStartMenu:(e,t,n)=>void Ka(e,t,n),openOnSingleClick:z?.openOnSingleClick??B().openOnSingleClick,pendingRename:$t&&t===(It===`primary`)&&n($t.directory,e.listing?.path??``)?$t.path:null,pendingRenameToken:$t?.token??0,refreshToken:St,shortcuts:V,showCheckboxes:z?.showCheckboxes??B().showCheckboxes,showImages:rr,view:r})},Ba=N.open&&(0,$.jsx)(Sm,{current:dr,focusToken:be,matchCase:N.matchCase,mode:N.mode,onClose:fr,onMatchCase:()=>ge(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ge(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>br(1),onPrevious:()=>br(-1),onQuery:e=>ge(t=>({...t,query:e})),onRegex:()=>ge(e=>({...e,regex:!e.regex})),query:N.query,regex:N.regex,total:ur.length,onSelectMatches:ur.length>0?()=>ke(e=>e+1):void 0}),Va=q===`files`&&y(Rn),Ha=Va&&x(Rn),Wa=Va&&K.listing?.archiveEncrypted===!0,Ga=async(t,n,r=!1)=>{let i=p(t),a=await F(i,n,Qe.current,sy(i),r);if(!a.ok&&pe(a.error)){let e=xe(i);e&&ve(i);let t=await $e(i,!!e);t&&(me(i,t),a=await F(i,n,Qe.current,t,r))}a.ok?(di(n),Oe(),Q(K.id,n,!0)):Ne(`${e(`could_not_extract_the_archive`)}${a.error?`\n${a.error}`:``}`)},Ka=async(t,n,r)=>{let i=await Zn(t,n,r);i.ok?r&&!i.pinned&&Ne(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ne(i.error??e(`could_not_add_the_shortcut`))},qa=async t=>{await pt(t)?(a(t),Q(K.id,t)):Ne(e(`this_file_could_not_be_opened_as_an_archive`))},Ja=async(e,t)=>{let r=p(e),i=ay(r);if(!i)return;let a=t.endsWith(`-delete`),o=a?t.slice(0,-7):t;if(o===`choose`){let e=await ri(i);e&&await Ga(r,e);return}let s=o===`named`;if(o===`auto`){let e=n(r,Rn)?K.listing?.entries??[]:(await P(r,!1,!1,Qe.current,sy(r))).entries;s=!(e.length===1&&e[0].isDirectory)}let c=i.includes(`\\`)?`\\`:`/`,l=s?`${i.replace(/[\\/]+$/,``)}${c}${oy(r)}`:i;await Ga(r,l,a)},Ya=async e=>{Va&&await Ja(Rn,e)},Xa=async()=>{Va&&await Ja(Rn,`choose`)},Za=(0,$.jsxs)(gy,{children:[(0,$.jsx)(_y,{"data-shortcut":Rr(V.goBack),disabled:!La,onClick:e=>{K.index>0&&Fr(e)?ui(K.history[K.index-1]):Ui()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goForward),disabled:!Ra,onClick:e=>{K.index<K.history.length-1&&Fr(e)?ui(K.history[K.index+1]):Wi()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Xt,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goUp),disabled:q!==`files`||!zn,onClick:e=>{zn&&(Fr(e)?ui(zn):xi(zn))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(km,{focusToken:yt,icon:or,label:q===`files`?void 0:e(qu[q]),onContextMenu:q===`files`?(e,t,n)=>Gt({x:t,y:n,path:e}):void 0,onNavigate:xi,path:q===`files`?Rn:Ln}),q===`files`&&(!Va||Ha)&&(0,$.jsx)(_y,{onClick:e=>Li(e,Rn,()=>void Q(K.id,Rn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(cn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.find),onClick:()=>q===`files`?pr():mr(),title:e(`search`),type:`button`,children:(0,$.jsx)(tn,{})}),Jt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(_y,{onClick:e=>Vi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(xt,{})})]}),(0,$.jsx)(`span`,{ref:hn,style:{display:`contents`}}),Va&&(0,$.jsxs)(vy,{children:[(0,$.jsx)(Nv,{}),Wa&&(0,$.jsxs)(yy,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(dn,{size:12}),e(`encrypted`)]}),(0,$.jsx)(_y,{onClick:()=>void Xa(),onContextMenu:e=>{e.preventDefault(),Vt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(an,{})}),(0,$.jsx)(bi,{icon:(0,$.jsx)(Ct,{size:15}),onChange:e=>{let t=Number(e);Ze(t),Qe.current=t,Va&&Q(K.id,Rn,!0)},options:Xv.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Xv.find(e=>e.value===String(R))?.label??`auto`)}`,value:String(R)})]})]}),Qa=Re.open?{...Re,index:We}:null,$a=t=>{let n=Qu(t);return n?e(qu[n]):Yr($n,t,td(t)||e(`files`))};return(0,$.jsx)(qr,{value:$n,children:(0,$.jsxs)(fy,{$rounded:oe,children:[(0,$.jsx)(jd,{settings:z,theme:st}),(0,$.jsx)(q_,{activeId:K.id,closedTabs:W,onClose:_i,onNewTab:()=>ui(),onRestoreClosed:yi,onReorder:Ca,onTransferToTab:da,onSelect:c,onViewChange:_a,onColumns:va,onShowImages:ya,showImages:rr,tasks:nn,onClearTasks:fa,activityOpen:on,onActivityOpenChange:sn,panel:ln,onPanelChange:un,trayCount:kn.length+xn.length,trayVisible:Dn,onToggleTray:ua,split:Vn,canSplit:q===`files`,onToggleSplit:Ci,details:wt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>Tt(e=>!e),currentFolder:q===`files`&&!js(Rn)?Rn:``,shortcuts:V,view:qn,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Qv(n),i=$v(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?$v(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?Jr($n,i):void 0,archive:r===`files`&&y(i),split:!!a,title:r===`files`?Yr($n,i,v(i)||e(`files`)):e(qu[r]),partner:a?{title:Yr($n,o,v(o)||e(`files`)),place:Jr($n,o)}:void 0}})}),(0,$.jsxs)(py,{children:[(0,$.jsx)(Gm,{activeKind:q,asideRef:pn,currentPath:q===`files`?Ln:``,drives:w,historyVersion:ft,onNavigate:xi,onOpenView:mi,homePath:h.find(e=>e.kind===`home`)?.path??``,places:h,recent:et,recentLimit:nt,version:gt}),(0,$.jsxs)(my,{children:[(0,$.jsxs)(Ty,{children:[(0,$.jsxs)(Ey,{children:[q!==`files`&&Za,(0,$.jsx)(hy,{children:(0,$.jsxs)(G.Suspense,{fallback:null,children:[q!==`files`&&Re.open&&(0,$.jsx)(Sm,{current:We,focusToken:Ve,matchCase:Re.matchCase,mode:Re.mode,onClose:hr,onMatchCase:()=>ze(e=>({...e,matchCase:!e.matchCase})),onMode:()=>ze(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>vr(1),onPrevious:()=>vr(-1),onQuery:e=>ze(t=>({...t,query:e})),onRegex:()=>ze(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Re.query,regex:Re.regex,total:qe,onSelectMatches:q===`gallery`||q===`recycle`?()=>ke(e=>e+1):void 0}),q===`files`?Vn&&J?(0,$.jsxs)(xy,{ref:Fi,children:[(0,$.jsxs)(Sy,{style:{flex:f},children:[(0,$.jsxs)(by,{$active:It===`primary`,onPointerDown:()=>U(`primary`),children:[(0,$.jsx)(_y,{"data-shortcut":Rr(V.goBack),disabled:!La,onClick:e=>{let t=K.index-1;t<0||(Fr(e)?ui(K.history[t]):li(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goForward),disabled:!Ra,onClick:e=>{let t=K.index+1;t>=K.history.length||(Fr(e)?ui(K.history[t]):li(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Xt,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goUp),disabled:!zn,onClick:e=>{zn&&(Fr(e)?ui(zn):Q(K.id,zn))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(km,{focusToken:It===`primary`?yt:void 0,onContextMenu:(e,t,n)=>Gt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ui(e):void Q(K.id,e),path:Rn}),(0,$.jsx)(_y,{onClick:e=>Li(e,Rn,()=>void Q(K.id,Rn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(cn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.find),onClick:pr,title:e(`search`),type:`button`,children:(0,$.jsx)(tn,{})}),Jt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(_y,{onClick:e=>Vi(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(xt,{})})]})]}),za(K,!0),It===`primary`&&Ba]}),(0,$.jsx)(Cy,{onDoubleClick:()=>m(.5),onPointerDown:Ii,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Sy,{$enter:!0,style:{flex:1-f},children:[(0,$.jsxs)(by,{$active:It===`secondary`,onPointerDown:()=>U(`secondary`),children:[(0,$.jsx)(_y,{"data-shortcut":Rr(V.goBack),disabled:J.index<=0,onClick:e=>{let t=J.index-1;t<0||(Fr(e)?ui(J.history[t]):li(J.id,J.history[t],t))},onContextMenu:e=>{J.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:J,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goForward),disabled:J.index>=J.history.length-1,onClick:e=>{let t=J.index+1;t>=J.history.length||(Fr(e)?ui(J.history[t]):li(J.id,J.history[t],t))},onContextMenu:e=>{J.index>=J.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:J,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Xt,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.goUp),disabled:!Un,onClick:e=>{Un&&(Fr(e)?ui(Un):Q(J.id,Un))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(km,{focusToken:It===`secondary`?yt:void 0,onContextMenu:(e,t,n)=>Gt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?ui(e):void Q(J.id,e),path:Hn}),(0,$.jsx)(_y,{onClick:e=>Li(e,Hn,()=>void Q(J.id,Hn,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(cn,{})}),(0,$.jsx)(_y,{"data-shortcut":Rr(V.find),onClick:pr,title:e(`search`),type:`button`,children:(0,$.jsx)(tn,{})}),Jt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(_y,{onClick:e=>Vi(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(xt,{})})]})]}),za(J,!1),It===`secondary`&&Ba]})]}):(0,$.jsxs)($.Fragment,{children:[Za,(0,$.jsxs)(wy,{children:[za(K,!0),Ba]})]}):q===`home`?(0,$.jsx)(Bv,{platform:D?.platform,drives:w,find:Qa,historyVersion:ft,onSearchMatches:Ye,homePath:h.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:ka,onHistoryChanged:()=>mt(e=>e+1),onAddToTray:e=>void Yi(e),onAddFavorite:e=>void Zi(e),onRemoveFavorite:e=>void Qi(e),favoritePaths:lt,onExtractArchive:(e,t)=>void Ja(e,t),onOpenAsArchive:e=>void qa(e),onAddToStartMenu:(e,t,n)=>void Ka(e,t,n),settingsVersion:gt,theme:st,onOpen:xi,onLayoutChanged:Da,onPlacesChanged:C,onRecentCleared:Oa,places:h,recent:et,recentLimit:nt,visibilityVersion:St}):q===`settings`?(0,$.jsx)(Vv,{appInfo:D,find:Qa,focusSection:j,onSearchMatches:Ye,onSettingsChanged:Da}):q===`gallery`?(0,$.jsx)(Hv,{platform:D?.platform,toolbarSlot:mn,onStatusChange:_n,confirmDelete:z?.confirmDelete??B().confirmDelete,find:Qa,onSearchMatches:Ye,openOnSingleClick:z?.openOnSingleClick??B().openOnSingleClick,onAddToTray:e=>void Yi(e),onAddFavorite:e=>void Zi(e),onRemoveFavorite:e=>void Qi(e),favoritePaths:lt,onExtractArchive:(e,t)=>void Ja(e,t),onOpenAsArchive:e=>void qa(e),onAddToStartMenu:(e,t,n)=>void Ka(e,t,n),shortcuts:V,showCheckboxes:z?.showCheckboxes??B().showCheckboxes,selectMatchesToken:De,onPreviewChange:Ei,view:qn}):(0,$.jsx)(Uv,{find:Qa,toolbarSlot:mn,onStatusChange:_n,onOpenLocation:xi,onShowDetails:()=>Tt(!0),platform:D?.platform,selectMatchesToken:De,onPreviewChange:Di})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(ma,{emptyNote:e(`nothing_selected`),info:Ai,onWidth:wi,open:wt,selectionNote:ji,videoAudio:z?.previewVideoAudio??B().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??B().previewVideoAutoplay,width:Et})]}),(0,$.jsxs)(jy,{children:[(0,$.jsx)(`span`,{children:Mi}),D?(0,$.jsxs)(Dy,{children:[(0,$.jsx)(Pu,{}),Pi&&(0,$.jsx)(Kl,{git:Pi}),(0,$.jsxs)(`span`,{children:[`v`,D.version,` · `,D.platform]}),D.debug&&(0,$.jsx)(Ay,{children:`debug`}),A?.available&&(0,$.jsxs)(Oy,{onClick:e=>{M(`updates`),mi(`settings`,Fr(e))},title:e(`version_version_is_available`,{version:A.latest}),type:`button`,children:[(0,$.jsx)(ky,{}),e(`update_available`)]})]}):(0,$.jsxs)(Dy,{children:[Pi&&(0,$.jsx)(Kl,{git:Pi}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(ts,{clipboardItems:xn,clipboardMove:Cn,currentDirectory:q===`files`?Ln:``,items:kn,onAdd:e=>void Yi(e),onClear:$i,onClose:()=>On(!1),onCopyToClipboard:e=>void ra(e),onPosition:la,onRemove:Xi,onTransfer:da,position:Pn,visible:Dn}),Rt&&(0,$.jsx)(gi,{creationOnly:!0,directory:Rt.directory,menu:{x:Rt.x,y:Rt.y,paths:[],background:!0},onClose:()=>zt(null),onCreateFile:e=>void Hi(e),onCreateFolder:e=>void Hi(null,e),shortcuts:V}),Wt&&(0,$.jsx)(gi,{allowCompression:!0,directory:ay(Wt.path)??Wt.path,menu:{x:Wt.x,y:Wt.y,paths:[Wt.path]},onAddToTray:e=>void Yi(e),onAddFavorite:e=>void Zi(e),onRemoveFavorite:e=>void Qi(e),favoritePaths:lt,onExtractArchive:(e,t)=>void Ja(e,t),onOpenAsArchive:e=>void qa(e),onAddToStartMenu:(e,t,n)=>void Ka(e,t,n),onArchiveCreated:e=>{e&&di(ay(Wt.path)??Wt.path)},onClose:()=>Gt(null),onCompressTo:(e,t)=>qt({paths:e,name:t}),onCopy:(e,t)=>void Jn(e,t),onDelete:e=>void nr(e,!1).then(()=>di(ay(Wt.path)??Wt.path)),onOpen:(e,t)=>t?ui(e):void Q(K.id,e),onOpenFile:e=>void Me(e),onPaste:e=>void tr(e).then(t=>{t.ok&&di(e)}),onRefresh:()=>di(Wt.path),shortcuts:V,target:{path:Wt.path,isDirectory:!0}}),Kt&&(0,$.jsx)(Ni,{initialDirectory:ay(Wt?.path??Rn)??Rn,initialName:Kt.name,onCancel:()=>qt(null),onCompress:async e=>{let t=await xr(Kt.paths,e);return!t.ok&&t.error&&Ne(t.error),t.ok}}),Ht&&(0,$.jsx)(Fe,{items:[{label:$a(Ht.tab.history[Ht.tab.index]??``),icon:(0,$.jsx)(ed,{location:Ht.tab.history[Ht.tab.index]??``}),tooltip:Ht.tab.history[Ht.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Ht.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Ht.direction===`back`?e<Ht.tab.index:e>Ht.tab.index).sort((e,t)=>Ht.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:$a(e),icon:(0,$.jsx)(ed,{location:e}),tooltip:e,onSelect:()=>{let n=Ht.tab;Ut(null),li(n.id,e,t)}}))],onClose:()=>Ut(null),x:Ht.x,y:Ht.y}),Bt&&(0,$.jsx)(Fe,{items:[{label:e(`extract_here`),onSelect:()=>void Ya(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ya(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ya(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ya(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ya(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ya(`auto-delete`)}],onClose:()=>Vt(null),x:Bt.x,y:Bt.y}),jn&&(0,$.jsx)(Id,{action:jn.prompt.action,delaySeconds:jn.prompt.delaySeconds,hits:jn.prompt.hits,onCancel:()=>{jn.resolve(!1),Mn(null)},onConfirm:()=>{jn.resolve(!0),Mn(null)},permanent:jn.prompt.permanent},jn.id),(0,$.jsx)(ef,{}),(0,$.jsx)(fm,{}),(0,$.jsx)(dm,{}),se&&(0,$.jsx)(ff,{request:se}),ue&&(0,$.jsx)(Lp,{conflicts:ue.conflicts,move:ue.move,defaultAction:z?.conflictDefaultAction??B().conflictDefaultAction,remember:z?.conflictRememberChoice??B().conflictRememberChoice,onResolve:e=>{ue.resolve(e),de(null)}}),u&&(0,$.jsx)(Sv,{code:u.code,deviceName:u.deviceName,onAccept:()=>{Os(u.requestId,!0),d(null)},onReject:()=>{Os(u.requestId,!1),d(null)}}),(0,$.jsx)(pv,{}),(0,$.jsx)(te,{})]})})}var fy=A.div`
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
`,py=A.div`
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
`,my=A.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    margin-left: 56px;
`,hy=A.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${ze}
`,gy=A.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,_y=Mv,vy=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,yy=A.span`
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
`,by=A.div`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.07)`:`rgba(var(--bg-rgb), 0.58)`};
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: background 140ms ease;
`,xy=A.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Sy=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?tt:``}
`,Cy=A.div`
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
        ${Ue}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,wy=A.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ty=A.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ey=A.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Dy=A.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Oy=A.button`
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
`,ky=A.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Ay=A.span`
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
`,jy=A.footer`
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
`;async function My(){return E.available?await E.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=re()?`dark`:`light`;var Ny=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Ny),window.addEventListener(`pagehide`,st);var Py=document.getElementById(`root`),Fy=new URLSearchParams(window.location.search).get(`picker`),Iy=Fy===`folder`||Fy===`file`||Fy===`save`?(0,G.lazy)(()=>zv(()=>import(`./PickerWindow-RwSPTc_a.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([10,1,2,3,4,5,8,0,6]))):null,Ly=Iy===null?Promise.resolve(null):My().catch(()=>null);if(Py){let e=e=>{ft(),(0,Dn.createRoot)(Py).render((0,$.jsx)(G.StrictMode,{children:(0,$.jsx)(O,{children:Iy===null?(0,$.jsx)(dy,{}):(0,$.jsx)(G.Suspense,{fallback:null,children:(0,$.jsx)(Iy,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Fy===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Fy===`save`})})})}))};Promise.all([et().catch(()=>null),Ly]).then(([t,n])=>{t!==null&&(Er(t.shortcuts),l(t.timeFormat,t.timeFormatPattern)),e(n)})}export{$r as $,Ts as A,Ns as B,ed as C,Bs as D,qs as E,Us as F,Ka as G,Po as H,zs as I,Ua as J,Ra as K,Hs as L,Vs as M,Ds as N,Ls as O,Es as P,ri as Q,Gs as R,ld as S,nc as T,mo as U,Ko as V,io as W,gi as X,bi as Y,ii as Z,fd as _,In as _t,xv as a,jr as at,gd as b,K as bt,Gm as c,Ar as ct,dm as d,er as dt,Jr as et,Lp as f,cr as ft,Ad as g,Nn as gt,Id as h,kn as ht,vv as i,Lr as it,Rs as j,Ws as k,km as l,Fr as lt,ef as m,Mn as mt,Mv as n,Ir as nt,A_ as o,Or as ot,cf as p,ir as pt,Ga as q,Nv as r,Dr as rt,O_ as s,kr as st,zv as t,Q as tt,Sm as u,Jn as ut,dd as v,jn as vt,nd as w,_d as x,An as xt,pd as y,Pn as yt,ks as z};