const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-NEZ2tLSP.js","assets/panel-CBwC6A6q.js","assets/files-C-YTZMKl.js","assets/scrollbars-D-H5wWkW.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-BPDB-5Ar.js","assets/storage-rO_BvJNO.js","assets/share-B69MlHqz.js","assets/grouping-BUoF31dU.js","assets/operations-TIQOCFMq.js","assets/SettingsView-CpjzhF5k.js","assets/GalleryView-DvmgkroG.js","assets/RecycleView-DDVKhCYB.js","assets/HistoryView-CnFBe2nd.js","assets/PickerWindow-DzujZTtX.js","assets/dialog-BQ7qZRF_.js"])))=>i.map(i=>d[i]);
import{A as e,At as t,B as n,Bt as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,Gt as p,H as m,Ht as h,I as g,It as _,J as v,Jt as y,K as b,Kt as x,L as ee,Lt as S,M as C,Mt as w,N as te,Nt as T,O as ne,Ot as E,P as re,Pt as ie,Q as ae,R as oe,Rt as se,S as ce,T as D,Tt as le,U as O,Ut as ue,V as k,Vt as A,W as de,Wt as fe,X as pe,Z as me,_ as he,at as ge,bt as _e,c as ve,ct as ye,d as be,et as j,f as xe,g as Se,gt as M,h as Ce,ht as we,i as Te,it as Ee,j as De,jt as N,k as Oe,l as ke,m as Ae,n as je,nt as Me,ot as Ne,p as Pe,pt as Fe,q as P,qt as Ie,st as Le,t as F,tt as Re,ut as ze,v as Be,vt as Ve,w as He,wt as Ue,x as We,xt as Ge,y as I,yt as Ke,z as qe,zt as Je}from"./scrollbars-D-H5wWkW.js";import{$ as Ye,$t as Xe,A as Ze,At as Qe,B as $e,C as et,Ct as tt,Dt as nt,E as rt,Et as it,F as at,Gt as ot,H as L,J as R,Jt as st,M as ct,Mt as lt,Ot as ut,Q as dt,Qt as ft,R as pt,Rt as mt,S as ht,St as gt,T as _t,U as z,V as vt,W as B,Y as yt,Yt as bt,Z as xt,Zt as St,_ as Ct,_n as wt,_t as Tt,a as Et,an as V,at as Dt,bt as Ot,c as kt,ct as At,d as jt,dt as Mt,en as Nt,f as Pt,fn as Ft,ft as It,g as Lt,gt as Rt,h as zt,i as Bt,j as Vt,ln as H,lt as Ht,m as U,mn as Ut,mt as Wt,o as Gt,on as Kt,ot as qt,p as Jt,pn as W,q as Yt,r as Xt,rt as Zt,s as Qt,t as $t,tn as en,tt as tn,u as nn,un as rn,ut as an,vt as on,w as sn,wt as cn,xt as ln,zt as un}from"./panel-CBwC6A6q.js";import{$ as dn,A as fn,B as pn,E as mn,F as hn,K as gn,N as _n,P as vn,S as yn,U as bn,V as xn,W as Sn,Y as Cn,Z as wn,_ as Tn,at as En,c as Dn,ct as On,d as kn,dt as An,f as jn,h as Mn,i as Nn,it as Pn,k as Fn,l as In,lt as Ln,m as Rn,nt as zn,ot as Bn,p as Vn,pt as Hn,q as Un,rt as Wn,s as Gn,st as Kn,tt as qn,ut as Jn,v as Yn,w as Xn,x as Zn,y as Qn,z as $n}from"./files-C-YTZMKl.js";import{A as er,C as tr,D as nr,E as rr,F as ir,I as ar,M as or,N as sr,O as cr,P as G,S as lr,T as ur,_ as dr,a as fr,b as pr,c as mr,d as hr,f as gr,g as _r,h as vr,i as yr,j as K,k as br,l as xr,m as Sr,n as Cr,o as wr,p as q,r as Tr,s as Er,t as Dr,u as Or,v as kr,w as Ar,x as jr,y as Mr}from"./operations-TIQOCFMq.js";import{B as Nr,C as Pr,D as Fr,F as Ir,G as Lr,H as Rr,I as zr,K as Br,L as Vr,N as Hr,P as Ur,R as Wr,T as Gr,U as Kr,V as qr,Z as Jr,_ as Yr,d as Xr,m as Zr,o as Qr,q as $r,r as ei,s as ti,t as ni,u as ri,w as ii,y as ai,z as J}from"./share-B69MlHqz.js";import{a as oi,c as si,i as ci,l as li,n as ui,o as di,r as fi,s as pi,t as mi,u as hi}from"./storage-rO_BvJNO.js";import{c as gi,i as _i,l as vi,n as yi,r as bi,s as xi,t as Si}from"./grouping-BUoF31dU.js";import{i as Ci,n as wi,r as Ti,t as Ei}from"./dialog-BQ7qZRF_.js";var Y=wt(Ut(),1),Di=Ie();function X(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Oi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?X(le(e.name),le(t.name)):X(e.name,t.name);return i===0&&n!==`name`&&(i=X(e.name,t.name)),r?-i:i}function ki(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Oi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Ai(e,t){return[...e].sort((e,n)=>Oi(e,n,t.sort,t.sortDescending))}var ji=new Map,Mi=new Map,Z=new Set,Ni=new Set,Pi=new Map;async function Fi(e){if(H.available){if(Z.has(e))Ni.add(e);else{Z.add(e);try{let t=Mi.get(e)??0,n=await H.request(`app.ping.pending`,{type:e,since:t});Mi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...ji.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Z.delete(e),Ni.delete(e)&&Fi(e)}}}}function Ii(e,t){let n=ji.get(e);n||(n=new Set,ji.set(e,n));let r=e=>t(e);return n.add(r),!Pi.has(e)&&H.available&&Pi.set(e,H.on(t=>{t.type===e&&Fi(e)})),n.size===1&&Fi(e),()=>{n.delete(r),n.size>0||(ji.delete(e),Pi.get(e)?.(),Pi.delete(e))}}var Li={managed:0,private:0,workingSet:0,available:0};async function Ri(){return H.available?await H.request(`app.memory`):Li}async function zi(){return H.available?await H.request(`app.memory.trim`):Li}async function Bi(){return H.available?(await H.request(`app.memory.webview`)).ok===!0:!1}async function Vi(){H.available&&await H.request(`app.openCrashDumps`)}async function Hi(){return H.available?(await H.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Q={registered:!1,pathMatches:!1,registeredPath:null};async function Ui(){return H.available?await H.request(`app.scheme`):Q}async function Wi(e){return H.available?await H.request(`app.scheme.set`,{enabled:e}):Q}var Gi={supported:!1,mode:`none`,active:!1,error:null};async function Ki(){return H.available?await H.request(`app.startup`):Gi}async function qi(e){return H.available?await H.request(`app.startup.set`,{mode:e}):Gi}async function Ji(){return H.available?(await H.request(`app.tasks`)).tasks:[]}async function Yi(){H.available&&await H.request(`app.tasks.clear`)}async function Xi(e){return H.available?(await H.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Zi(e,t){return H.available?(await H.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function Qi(e,t=null){H.available&&e&&await H.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function $i(){return H.available?ea((await H.request(`fs.busy`)).entries??[]):{}}function ea(e){let t={};for(let n of e)t[_(n.path)]=n.kind;return t}function ta(e,t){let n=_(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=S(n);if(r===null)return null;n=_(r)}return null}var na=(0,Y.createContext)({places:{},useIcons:!1}),ra=na.Provider;function ia(){return(0,Y.useContext)(na)}function aa(e,t){return e.places[_(t)]}function oa(e,t,n){return aa(e,t)?.name||n}var sa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ca(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=le(e),o=r(sa[Vr(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var la=Date.now(),ua=new Set,da=null,fa=()=>{la=Date.now();for(let e of ua)e()};function pa(e){return ua.add(e),da===null&&(da=window.setInterval(fa,1e3)),()=>{ua.delete(e),ua.size===0&&da!==null&&(window.clearInterval(da),da=null)}}function ma(){return la}var $=Kt();function ha({value:e}){let n=(0,Y.useSyncExternalStore)(pa,ma);return(0,$.jsx)($.Fragment,{children:t(e,n)})}var ga=null,_a=null;function va(e){ga=e}function ya(e){return ga?ga(e):Promise.resolve()}function ba(e){_a=e}function xa(e,t=!1){return _a?_a(e,t):Promise.resolve(null)}async function Sa(e,t){if(!H.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await H.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:Ue(e)}}}async function Ca(e,t=0,n=50){if(!H.available)throw Error(`Git is unavailable in the browser preview.`);return await H.request(`git.log`,{path:e,skip:t,limit:n})}async function wa(e,t){if(!H.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await H.request(e,t)}catch(e){return{ok:!1,message:Ue(e)}}}async function Ta(e){return await wa(`git.fetch`,{path:e})}async function Ea(e){return await wa(`git.pull`,{path:e})}async function Da(e){return await wa(`git.push`,{path:e})}async function Oa(e,t,n){return await wa(`git.commit`,{path:e,message:t,paths:n})}var ka=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Aa=null,ja=0,Ma=new Set;function Na(){ja+=1;for(let e of Ma)e()}function Pa(e){return Ma.add(e),()=>Ma.delete(e)}function Fa(){return ja}function Ia(e){Aa=e,Na()}function La(){return(0,Y.useSyncExternalStore)(Pa,Fa,Fa),Aa}function Ra({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:ee,favoritePaths:S,onExtractArchive:C,onOpenAsArchive:te,onAddToStartMenu:T,allowCompression:ne=!1,platform:E,onCompressTo:re,onArchiveCreated:ie,gitEntries:ae,gitRepository:oe,onGitChanged:se,onGitCommit:ce}){let D=V(),le=La(),O=N(t),ue=new Set((0,Y.useSyncExternalStore)(Un,xn)?.contextMenuHidden??[]),k=E===`windows`,[A,de]=(0,Y.useState)({verbs:[],safe:!0,loading:!1}),[fe,pe]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[me,he]=(0,Y.useState)(null),ge=(0,Y.useRef)(0),_e=(0,Y.useRef)(0),ve=e?.paths.length===1,ye=e?.background?t?[t]:[]:e?.paths??[],be=e?.background?t||null:ve&&n?.isDirectory?n.path:null;if((0,Y.useEffect)(()=>{if(!e){de({verbs:[],safe:!0,loading:!1}),pe({recommended:[],other:[],loading:!1});return}let t=++ge.current;de({verbs:[],safe:!0,loading:k&&ye.length>0&&!O}),k&&ye.length>0&&!O&&q(ye).then(e=>{ge.current===t&&de({...e,loading:!1})},()=>{ge.current===t&&de({verbs:[],safe:!0,loading:!1})});let r=++_e.current;!O&&ve&&n&&k?(pe({recommended:[],other:[],loading:!0}),gr(n.path).then(e=>{_e.current===r&&pe({...e,loading:!1})},()=>{_e.current===r&&pe({recommended:[],other:[],loading:!1})})):pe({recommended:[],other:[],loading:!1})},[e,ve,n?.path,n?.isDirectory,ye.length,O]),(0,Y.useEffect)(()=>{if(!e||O||!be){he(null);return}let t=!0;return hr(be).then(e=>{t&&he(e)},()=>{t&&he(null)}),()=>{t=!1}},[e,be,O]),!e)return null;let j=[],xe=[],Se=()=>v||l?j:Hr(j,ue),M=new Set((S??[]).map(_)),Ce=e.background?t?[t]:[]:e.paths,we=Ce.length>0&&Ce.every(e=>M.has(_(e))),Te=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&w(e.path)).map(e=>e.path),Ee=()=>n?De(n.path,n.isDirectory):`Archive`,De=(e,t)=>{let n=Ge(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Oe=async(e,n=Ee())=>{let r=await Cr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):ya(r.error??D(`could_not_create_the_archive`)))},ke=e=>gi(e.join(`
`)),Ae=new Map(Object.entries(ae??{}).map(([e,t])=>[e.toLowerCase(),t])),je=e=>Ae.get(Ge(e).toLowerCase())??null,Me=async(e,t)=>{let n=await Sa(e,t);n.ok?se?.():ya(n.error??D(`git_index_change_failed`))},Ne=async e=>{let t=await e;t.ok?se?.():ya(t.message??D(`git_operation_failed`))},Pe=e=>{let n=[],r=[];for(let t of e){let e=je(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:D(`git_commit`),icon:(0,$.jsx)(R,{size:14}),onSelect:()=>ce?.(e)},{label:D(`git_fetch`),icon:(0,$.jsx)(R,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(Ta(t))},{label:D(`git_pull`),icon:(0,$.jsx)(R,{size:14}),onSelect:()=>void Ne(Ea(t))},{label:D(`git_push`),icon:(0,$.jsx)(R,{size:14}),onSelect:()=>void Ne(Da(t))}];return r.length>0&&i.push({label:D(`git_stage`),icon:(0,$.jsx)(R,{size:14}),separatorBefore:!0,onSelect:()=>void Me(r,!1)}),n.length>0&&i.push({label:D(`git_unstage`),icon:(0,$.jsx)(R,{size:14}),separatorBefore:r.length===0,onSelect:()=>void Me(n,!0)}),i},Fe=async()=>{if(!be||me===null)return;let e=await lr(be,!me);e.ok?(he(e.enabled),y?.()):ya(e.error??D(`could_not_change_the_case_sensitivity`))},P=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await yr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await yr(e,t,`${a}\\${Ba(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?y?.():ya(o.error??D(`could_not_create_the_link`))},Ie=async e=>{if(!n)return;let r=await Ir(t);r&&await P(e,n.path,r,Ge(n.path),e.endsWith(`-copy`))},Le=async e=>{let n=le?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=_(a)===_(t);await P(n,r.path,t,Ge(r.path),i&&!o)}},F=async e=>{let t=null;for(let n of e)t??=(await fr(n)).error;t?ya(t):y?.()},Re=async e=>{let n=e===`file`?await Ur():await Ir();if(!n)return;let r=await fr(n,t);r.ok?y?.():ya(r.error??D(`could_not_create_the_shortcut`))},ze=async()=>{let t=(await xr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ia({paths:t})},Be=()=>{let e=le?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:D(`cancel_selected_link`),icon:(0,$.jsx)(Vt,{size:14}),onSelect:()=>Ia(null)},...t?[{label:D(`hard_link`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void Le(`hard`)}]:[],{label:D(`symbolic_link`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!t,onSelect:()=>void Le(`symbolic-file`)},...n?[...k?[{label:D(`directory_junction`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>void Le(`junction`)}]:[],{label:D(`smart_copy`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void Le(`smart-copy`)},{label:D(`smart_mirror`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Le(`smart-mirror`)},{label:D(`multi_version_smart_copy`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Le(`multi-version-smart-copy`)},{label:D(`hardlink_copy`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void Le(`hard-copy`)},{label:D(`symbolic_link_copy`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Le(`symbolic-copy`)}]:[]]};if(e.background){if(h&&xe.push({label:D(`new_folder`),icon:(0,$.jsx)(on,{size:16}),shortcut:Lr(i.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:D(`folder`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>h(!1)}),!O&&k&&e.push({label:D(`case_sensitive_folder`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...ka.map((e,t)=>({label:`${D(e.label)} (${e.extension})`,icon:(0,$.jsx)(z,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),!O&&k&&e.push({label:D(`shortcut_to_a_file`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>void Re(`file`)},{label:D(`shortcut_to_a_folder`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>void Re(`folder`)}),j.push({id:`new`,label:D(`new`),icon:(0,$.jsx)(on,{size:14}),children:e,onSelect:()=>void 0})}if(O||j.push({id:`create_link`,label:D(`create_link`),icon:(0,$.jsx)(tt,{size:14}),disabled:!le,children:Be(),onSelect:()=>void 0}),v)return(0,$.jsx)(xi,{items:Se(),onClose:o,quick:xe,x:e.x,y:e.y});!O&&s&&j.push({id:`open_in_new_tab`,label:D(`open_in_new_tab`),icon:(0,$.jsx)(on,{size:14}),onSelect:()=>s(t,!0)}),j.push({id:`copy_as_path`,label:D(`copy_as_path`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void ke([t])}),b&&j.push({id:`add_to_file_tray`,label:D(`add_to_file_tray`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>b([t])}),!O&&(we?ee:x)&&j.push({id:`add_to_favorites`,label:D(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,$.jsx)(dt,{size:14}):(0,$.jsx)(xt,{size:14}),onSelect:()=>we?ee?.([t]):x?.([t])}),!O&&me!==null&&j.push({id:`case_sensitive_names`,label:D(`case_sensitive_names`),icon:(0,$.jsx)(ht,{size:14}),checked:me,onSelect:()=>void Fe()}),!O&&se&&oe&&j.push({id:`git`,label:D(`git`),icon:(0,$.jsx)(R,{size:14}),separatorBefore:!0,children:Pe([]),onSelect:()=>void 0}),!O&&ne&&(j.push({id:`open_in_terminal`,label:D(`open_in_terminal`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>void _r(t)}),j.push({id:`show_in_explorer`,label:D(k?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void Ar(t)})),m&&xe.push({label:D(`paste`),icon:(0,$.jsx)(It,{size:16}),disabled:!a,shortcut:Lr(i.paste),onSelect:()=>m(t)}),O||xe.push({label:D(`properties`),icon:(0,$.jsx)(Yt,{size:16}),shortcut:Lr(i.properties),onSelect:()=>void ur([t])})}else{if(l&&j.push({label:D(`choose`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&j.push({id:`open`,label:D(`open`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&j.push({id:`open_in_new_tab`,label:D(`open_in_new_tab`),icon:(0,$.jsx)(on,{size:14}),onSelect:()=>s(n.path,!0)}),m&&j.push({id:`paste_into_folder`,label:D(`paste_into_folder`),icon:(0,$.jsx)(It,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),O||j.push({id:`open_in_terminal`,label:D(`open_in_terminal`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>void _r(n.path)})),!O&&ve&&n&&!n.isDirectory&&te&&j.push({id:`open_as_archive`,label:D(`open_as_archive`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>te(n.path)}),!O&&se&&oe&&j.push({id:`git`,label:D(`git`),icon:(0,$.jsx)(R,{size:14}),separatorBefore:!0,children:Pe(e.paths),onSelect:()=>void 0}),!O&&Te.length>0&&C&&j.push({id:`extract_archive`,label:D(`extract_archive`),icon:(0,$.jsx)(U,{size:14}),separatorBefore:!0,children:[{label:D(`extract_here`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>C(Te,`here`)},{label:D(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>C(Te,`named`)},{label:D(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>C(Te,`auto`)},{label:D(`extract_here_and_delete`),icon:(0,$.jsx)(U,{size:14}),separatorBefore:!0,onSelect:()=>C(Te,`here-delete`)},{label:D(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>C(Te,`named-delete`)},{label:D(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>C(Te,`auto-delete`)},{label:D(`extract_to`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>C(Te,`choose`)}],onSelect:()=>void 0}),E===`windows`&&!O&&ve&&n&&T&&j.push({id:`add_to_start_menu`,label:D(`add_to_start_menu`),icon:(0,$.jsx)(it,{size:14}),separatorBefore:!0,children:[{label:D(`add_to_user_start_menu`),icon:(0,$.jsx)(it,{size:14}),onSelect:()=>T(n.path,`user`,!1)},{label:D(`pin_to_user_start_menu`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>T(n.path,`user`,!0)},{label:D(`add_to_global_start_menu`),icon:(0,$.jsx)(yt,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`machine`,!1)},{label:D(`pin_to_global_start_menu`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>T(n.path,`machine`,!0)}],onSelect:()=>void 0}),!O&&k&&ve&&n){let e=[];if(fe.loading)e.push({label:D(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of fe.recommended)e.push({label:t.name,group:D(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)($e,{size:14}),onSelect:()=>void kr(n.path,t.path).then(e=>{e||dr(n.path)})});for(let t of fe.other)e.push({label:t.name,group:D(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)($e,{size:14}),onSelect:()=>void kr(n.path,t.path).then(e=>{e||dr(n.path)})})}e.push({label:D(`choose_another_app`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void dr(n.path)}),j.push({id:`open_with_2`,label:D(`open_with_2`),icon:(0,$.jsx)($e,{size:14}),children:e,onSelect:()=>void dr(n.path)})}if(!O&&E===`windows`&&e.paths.length>0&&j.push({id:`share`,label:D(`share`),icon:(0,$.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>void tr(e.paths).then(e=>{e.ok||ya(e.error??D(`could_not_open_the_share_sheet`))})}),O||j.push({id:`compress`,label:D(`compress`),icon:(0,$.jsx)(U,{size:14}),separatorBefore:!0,children:[{label:D(`compress_to_zip`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>void Oe(e.paths)},{label:D(`compress_to`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>re?.(e.paths,Ee())}],onSelect:()=>void 0}),!O&&(e?.paths.length??0)>0){let e=[{label:D(`select_link_source`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>void ze()},...le?[{label:D(`cancel_selected_link`),icon:(0,$.jsx)(Vt,{size:14}),onSelect:()=>Ia(null)}]:[],...ve&&n?n.isDirectory?[{label:D(`symbolic_link`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`symbolic-folder`)},...k?[{label:D(`directory_junction`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>void Ie(`junction`)}]:[],{label:D(`smart_copy`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`smart-copy`)},{label:D(`smart_mirror`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Ie(`smart-mirror`)},{label:D(`multi_version_smart_copy`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Ie(`multi-version-smart-copy`)},{label:D(`hardlink_copy`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`hard-copy`)},{label:D(`symbolic_link_copy`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void Ie(`symbolic-copy`)}]:[{label:D(`symbolic_link`),icon:(0,$.jsx)(z,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`symbolic-file`)},{label:D(`hard_link`),icon:(0,$.jsx)(z,{size:14}),onSelect:()=>void Ie(`hard`)}]:[]];j.push({id:`create_link`,label:D(`create_link`),icon:(0,$.jsx)(tt,{size:14}),children:e,onSelect:()=>void 0})}!O&&k&&e.paths.length>0&&j.push({id:`create_shortcut`,label:D(`create_shortcut`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>void F(e.paths)}),!O&&n?.isDirectory&&me!==null&&j.push({id:`case_sensitive_names`,label:D(`case_sensitive_names`),icon:(0,$.jsx)(ht,{size:14}),checked:me,onSelect:()=>void Fe()}),j.push({id:`copy_as_path`,label:D(`copy_as_path`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void ke(e.paths)}),b&&j.push({id:`add_to_file_tray`,label:D(`add_to_file_tray`),icon:(0,$.jsx)(Ht,{size:14}),onSelect:()=>b(e.paths)}),!O&&(we?ee:x)&&j.push({id:`add_to_favorites`,label:D(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,$.jsx)(dt,{size:14}):(0,$.jsx)(xt,{size:14}),onSelect:()=>we?ee?.(Ce):x?.(Ce)}),O||j.push({id:`show_in_explorer`,label:D(k?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(B,{size:14}),separatorBefore:!0,onSelect:()=>void Ar(Ce[0])}),p&&xe.push({label:D(`cut`),icon:(0,$.jsx)(ct,{size:16}),shortcut:Lr(i.cut),onSelect:()=>p(e.paths,!0)},{label:D(`copy`),icon:(0,$.jsx)(Ze,{size:16}),shortcut:Lr(i.copy),onSelect:()=>p(e.paths,!1)}),ve&&n&&d&&xe.push({label:D(`rename`),icon:(0,$.jsx)(Wt,{size:16}),shortcut:Lr(i.rename),onSelect:()=>d(n.path)}),f&&xe.push({label:D(`delete`),icon:(0,$.jsx)(lt,{size:16}),danger:!0,shortcut:Lr(i.delete),onSelect:()=>f(e.paths)}),O||xe.push({label:D(`properties`),icon:(0,$.jsx)(Yt,{size:16}),shortcut:Lr(i.properties),onSelect:()=>void ur(e.paths)})}if(A.loading)j.push({id:`more_actions`,label:D(`more_actions`),icon:(0,$.jsx)($e,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(A.verbs.length>0){let e={items:[],children:new Map};for(let t of A.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(za,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Or(ye,A.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(za,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];j.push({id:`more_actions`,label:D(A.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(xi,{items:Se(),onClose:o,quick:xe,x:e.x,y:e.y})}function za({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Lt,{size:14});case`document`:return(0,$.jsx)(at,{size:14});case`cut`:return(0,$.jsx)(ct,{size:14});case`copy`:return(0,$.jsx)(Ze,{size:14});case`paste`:return(0,$.jsx)(It,{size:14});case`trash`:return(0,$.jsx)(lt,{size:14});case`pencil`:return(0,$.jsx)(Wt,{size:14});case`gear`:return(0,$.jsx)(Yt,{size:14});case`star`:return(0,$.jsx)(it,{size:14});case`pin`:return(0,$.jsx)(Rt,{size:14});case`executable`:return(0,$.jsx)($e,{size:14});case`share`:return(0,$.jsx)(tt,{size:14});case`arrow`:return(0,$.jsx)(Lt,{size:14});default:return(0,$.jsx)(Jt,{size:14})}}function Ba(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Va=y();function Ha({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Ua=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],Wa=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ga=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Ka=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],qa=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Ja({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=V(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(`zip`),[f,p]=(0,Y.useState)(`5`),[h,g]=(0,Y.useState)(`default`),[_,v]=(0,Y.useState)(`none`),[y,b]=(0,Y.useState)(``),[x,ee]=(0,Y.useState)(`0`),[S,C]=(0,Y.useState)(!1);Ha({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let w=Ua.find(e=>e.value===u)??Ua[0],te=u===`zip`||u===`zipx`,T=_!==`none`,ne=te||u===`7z`,E=u===`zip`||u===`7z`,re=async()=>{if(S||!c.trim()||!o||T&&y.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:te?h:null,encryption:ne?_:`none`,password:T?y:void 0,splitSize:E?Number(x):0});n(),await e};return(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(Ya,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(Xa,{children:i(`compress_to`)}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`archive_name`)}),(0,$.jsx)($a,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&re()}}),(0,$.jsx)(eo,{children:w.extension})]}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`format`)}),(0,$.jsx)(m,{onChange:e=>d(e),options:Ua.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`method`)}),(0,$.jsx)(m,{disabled:!te,onChange:g,options:Wa.map(e=>({...e,label:i(e.label)})),value:te?h:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`encryption`)}),(0,$.jsx)(m,{disabled:!ne,onChange:e=>{v(e),e===`none`&&b(``)},options:Ga.map(e=>({...e,label:i(e.label)})),value:ne?_:`none`,width:236,zIndex:3700})]}),T&&(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`password`)}),(0,$.jsx)($a,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`split_volumes`)}),(0,$.jsx)(m,{disabled:!E,onChange:ee,options:Ka.map(e=>({...e,label:i(e.label)})),value:E?x:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(Za,{children:[(0,$.jsx)(Qa,{children:i(`compression_level`)}),(0,$.jsx)(m,{disabled:!w.level,onChange:p,options:qa.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(Za,{$stack:!0,children:[(0,$.jsx)(Qa,{children:i(`destination`)}),(0,$.jsxs)(to,{children:[(0,$.jsx)(no,{title:o,children:o}),(0,$.jsx)(io,{disabled:S,onClick:()=>void Ir(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(ro,{children:[(0,$.jsx)(io,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(ao,{disabled:S||!c.trim()||T&&y.length===0,onClick:()=>void re(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var Ya=W(wi)`
    width: min(490px, 100%);
    padding: 18px;
`,Xa=W(Ci)`
    margin: 0 0 18px;
`,Za=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,Qa=W.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,$a=W(b)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,eo=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,to=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,no=W.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ro=W(Ei)`
    margin-top: 20px;
`,io=W(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ao=W(ae)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function oo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=V(),c=(0,Y.useRef)(null);if(Ha({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?pe:Re;return(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(so,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ci,{children:t}),(0,$.jsx)(co,{children:n}),(0,$.jsxs)(Ei,{children:[(0,$.jsx)(Re,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var so=W(wi)`
    width: min(420px, 100%);
`,co=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function lo({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=V(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);Ha({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(uo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(fo,{as:`h3`,children:e}),(0,$.jsx)(po,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(mo,{children:r.map(e=>(0,$.jsx)(ho,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(go,{children:[(0,$.jsx)(me,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(_o,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var uo=W(wi)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,fo=W(Ci)`
    margin-bottom: 14px;
    font-size: 13px;
`,po=W(de)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,mo=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,ho=W.button`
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
`,go=W(Ei)`
    margin-top: 18px;
`,_o=W(ae)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function vo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=V(),o=(0,Y.useRef)(null);return Ha({onCancel:r,initialFocus:o}),(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(bo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ci,{children:a(`the_program_is_running`)}),(0,$.jsx)(xo,{children:t}),(0,$.jsx)(So,{children:e.map(e=>(0,$.jsx)(yo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Ei,{children:[(0,$.jsx)(Re,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(pe,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function yo({program:e,title:t}){let n=Wn(e.path,!1,!0);return(0,$.jsxs)(Co,{title:e.path,children:[(0,$.jsx)(wo,{children:n?(0,$.jsx)(To,{alt:``,src:n}):(0,$.jsx)(Eo,{})}),(0,$.jsxs)(Do,{children:[(0,$.jsx)(Oo,{children:e.name}),(0,$.jsx)(ko,{children:t})]})]})}var bo=W(wi)`
    width: min(520px, 100%);
`,xo=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,So=W.div`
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
`,Co=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,wo=W.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,To=W.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Eo=W.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Do=W.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Oo=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ko=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Ao=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),jo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Mo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),No=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Po=new Set([...Mo,...No]),Fo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Io({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=V(),[l,u]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(0),[_,y]=(0,Y.useState)(0),[b,x]=(0,Y.useState)(null),[ee,S]=(0,Y.useState)(!1),[C,w]=(0,Y.useState)(!1),te=(0,Y.useRef)(null),T=(0,Y.useRef)(null),ne=(0,Y.useRef)(null),E=(0,Y.useRef)(null),[re,ie]=(0,Y.useState)(()=>{let e=ci(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ae=r?e?.path??null:null,oe=zn(ae),se=e?Lo(e.name):``,ce=!!e&&!e.isDirectory&&Ao.has(se),D=!!e&&!e.isDirectory&&jo.has(se),le=!!e&&!e.isDirectory&&Po.has(se),O=!!e&&!e.isDirectory&&Fo.has(se),ue=!!e&&!e.isDirectory&&se===`pdf`,k=Kn(ce?oe:null,512,e?.modified??0),A=le&&Mo.has(se),de=Kn(le&&!A?oe:null,1024,e?.modified??0),fe=En(A?oe:null,e?.modified??0,se),pe=En(ce||D?oe:null,e?.modified??0,se),me=Bn(ue?oe:null,e?.modified??0),he=Wn(!ce&&!D&&!le&&!O&&!ue?oe:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),y(0),w(!1)},[ae]),(0,Y.useEffect)(()=>{if(!oe||!O){x(null),S(!1);return}let e=!0;return S(!0),x(null),yn(oe).then(t=>{e&&(x(t),S(!1))},()=>{e&&(x({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[oe,O]),!e&&!s)return null;let ge=e=>{ne.current={x:e.clientX,width:T.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},_e=e=>{let t=ne.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ve=e=>{ne.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ye=e=>{E.current={y:e.clientY,height:re},e.currentTarget.setPointerCapture(e.pointerId)},be=e=>{let t=E.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ie(n),di(`yafm.preview.media.height`,n)},j=e=>{E.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(zo,{$open:r,children:[r&&(0,$.jsx)(Bo,{onPointerDown:ge,onPointerMove:_e,onPointerUp:ve,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Vo,{$open:r,ref:T,style:{width:r?t:0},children:(0,$.jsxs)(Ho,{children:[(0,$.jsx)(B,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let xe=()=>{let e=te.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(zo,{$open:r,children:[r&&(0,$.jsx)(Bo,{onPointerDown:ge,onPointerMove:_e,onPointerUp:ve,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Vo,{$open:r,ref:T,style:{width:r?t:0},children:[(0,$.jsx)(Uo,{style:{height:re},children:ce&&pe&&!l?(0,$.jsxs)(Ko,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:xe,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:k??void 0,preload:`metadata`,ref:te,src:pe}),(0,$.jsx)(qo,{$visible:!d,onClick:xe,title:c(`play`),type:`button`,children:(0,$.jsx)(Tt,{size:28})}),(0,$.jsxs)(Jo,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Yo,{children:[(0,$.jsx)(`span`,{children:Ro(_)}),(0,$.jsx)(`span`,{children:Ro(h)})]}),(0,$.jsx)(P,{$fill:v(_,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=te.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(_,h||0)})]})]}):D&&pe?(0,$.jsx)(`audio`,{controls:!0,src:pe}):le&&(fe??de)?(0,$.jsx)(Wo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:fe??de})}):ue&&me&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:me}):ue?(0,$.jsx)(z,{size:64}):O?(0,$.jsx)(Xo,{children:ee||!b?(0,$.jsx)(Qo,{children:c(`loading`)}):b.error?(0,$.jsx)(Qo,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Zo,{children:b.text}),b.truncated&&(0,$.jsx)(Qo,{children:c(`showing_the_first_256_kb`)})]})}):ce&&k?(0,$.jsx)(`img`,{alt:``,src:k}):he?(0,$.jsx)(`img`,{alt:``,src:he}):e.isDirectory?(0,$.jsx)(B,{size:64}):(0,$.jsx)(z,{size:64})}),(0,$.jsx)(Go,{onDoubleClick:()=>{ie(210),di(`yafm.preview.media.height`,210)},onPointerDown:ye,onPointerMove:be,onPointerUp:j,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)($o,{children:[(0,$.jsx)(es,{title:e.path,children:e.name}),o&&(0,$.jsx)(ts,{children:o}),(0,$.jsx)(ns,{children:e.fields.map(e=>(0,$.jsxs)(rs,{children:[(0,$.jsx)(is,{children:e.label}),(0,$.jsx)(as,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ha,{value:e.time})})]},e.label))})]})]})]})}function Lo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ro(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var zo=W.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Bo=W.div`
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
`,Vo=W.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Bt}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ho=W.div`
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
`,Uo=W.div`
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
`,Wo=W.div`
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
`,Go=W.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ko=W.div`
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
`,qo=W.button`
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
`,Jo=W.div`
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
`,Yo=W.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Xo=W.div`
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
`,Zo=W.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Qo=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,$o=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,es=W.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,ts=W.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ns=W.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,rs=W.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,is=W.span`
    color: var(--text-muted);
`,as=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function os({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Pn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&ii[e.icon]?(0,$.jsx)($.Fragment,{children:ii[e.icon](t)}):(0,$.jsx)(B,{size:t})}var ss=`yafm.colors.saved`,cs=`yafm.colors.history`,ls=24,us=16,ds=0,fs=new Set;function ps(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ms(e,t){let n=fi(e),r=new Set,i=[];for(let e of n??[]){let n=ps(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function hs(){return ms(ss,ls)}function gs(){return ms(cs,us)}function _s(){ds+=1;for(let e of fs)e()}function vs(e){let t=ps(e);if(!t)return;let n=[t,...gs().filter(e=>e!==t)].slice(0,us);oi(cs,n),_s()}function ys(e){let t=ps(e);if(!t)return;let n=[t,...hs().filter(e=>e!==t)].slice(0,ls);oi(ss,n),_s()}function bs(e){let t=ps(e);t&&(oi(ss,hs().filter(e=>e!==t)),_s())}function xs(e){return fs.add(e),()=>{fs.delete(e)}}function Ss(){let e=(0,Y.useSyncExternalStore)(xs,()=>ds);return(0,Y.useMemo)(()=>({saved:hs(),history:gs()}),[e])}function Cs(e){let t=ps(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ws({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Ts({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Es({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ds({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=V(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=Cs(e)??{r:0,g:0,b:0},[_,y]=(0,Y.useState)(()=>Ts(g)),[b,x]=(0,Y.useState)(e),{saved:ee,history:S}=Ss(),C=ws(Es(_)),w=Es(_),[te,T]=(0,Y.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),ne=(0,Y.useRef)(C);ne.current=C;let E=(0,Y.useCallback)(()=>{p(!1),d.current&&=(vs(ne.current),!1)},[]),re=e=>{y(e);let n=ws(Es(e));x(n),d.current=!0,t(n)},ie=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||re(Ts({...w,[e]:n}))},ae=e=>T(t=>({...t,[e]:String(Math.round(w[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=Cs(e);t&&(y(Ts(t)),x(e))},[e,f]),(0,Y.useEffect)(()=>{T({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let oe=()=>{if(n)return;if(f){E();return}let t=Cs(e);t&&(y(Ts(t)),x(e)),p(!0)},se=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));re({..._,s:n,v:r})},ce=e=>{let n=Cs(e);n&&(y(Ts(n)),x(e),ne.current=e,d.current=!1,t(e),vs(e),p(!1))},D=ps(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Os,{$variant:a,"aria-label":i??r,disabled:n,onClick:oe,ref:s,title:r,type:`button`,children:(0,$.jsx)(ks,{$color:D})}),f&&m&&(0,Va.createPortal)((0,$.jsxs)(As,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(js,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,se(e)},onPointerMove:e=>{u.current&&se(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Ms,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:D}})}),(0,$.jsx)(Ns,{$fill:v(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>re({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(Ps,{children:[(0,$.jsx)(Fs,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>x(C),onChange:e=>{let n=e.target.value;x(n);let r=ps(n),i=r?Cs(r):null;i&&(y(Ts(i)),d.current=!0,t(r))},spellCheck:!1,value:b}),(0,$.jsx)(Bs,{onClick:()=>ys(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(on,{size:11})})]}),(0,$.jsx)(Is,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Ls,{children:[(0,$.jsx)(Rs,{children:e.toUpperCase()}),(0,$.jsx)(zs,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ae(e),onChange:t=>ie(e,t.target.value),value:te[e]})]},e))}),ee.length>0&&(0,$.jsxs)(Vs,{children:[(0,$.jsx)(Hs,{children:o(`saved_colors`)}),(0,$.jsx)(Us,{children:ee.map(e=>(0,$.jsxs)(Ws,{children:[(0,$.jsx)(Gs,{$color:e,onClick:()=>ce(e),title:e,type:`button`}),(0,$.jsx)(Ks,{onClick:t=>{t.stopPropagation(),bs(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(Vt,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Vs,{children:[(0,$.jsx)(Hs,{children:o(`color_history`)}),(0,$.jsx)(Us,{children:S.map(e=>(0,$.jsx)(Gs,{$color:e,onClick:()=>ce(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Os=W.button`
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
`,ks=W.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,As=W.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Xt}
    ${nn}
`,js=W.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ms=W.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Ns=W(P)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Ps=W.div`
    display: flex;
    gap: 5px;
`,Fs=W(b)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Is=W.div`
    display: flex;
    gap: 5px;
`,Ls=W.label`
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
`,Rs=W.span`
    color: var(--text-muted);
    font-size: 9px;
`,zs=W.input`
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
`,Bs=W.button`    display: grid;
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
`,Vs=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Hs=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Us=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Ws=W.div`
    position: relative;
`,Gs=W.button`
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
`,Ks=W.button`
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

    ${Ws}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,qs=`#64748b`;function Js(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ys({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=V(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);ze(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Va.createPortal)((0,$.jsxs)(Xs,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Zs,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Qs,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:11})})]}),(0,$.jsxs)($s,{children:[p.length===0&&(0,$.jsx)(nc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(ec,{children:[(0,$.jsx)(Ds,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(tc,{$color:t,$ink:Js(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(et,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(rc,{children:[(0,$.jsx)(Ds,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(ic,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(ac,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Xs=W.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${nn}
`,Zs=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Qs=W.button`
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
`,$s=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,ec=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,tc=W.button`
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
`,nc=W.span`
    font-size: 11px;
    color: var(--text-muted);
`,rc=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,ic=W(b)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,ac=W.button`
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
`;function oc({path:e,name:t,isDirectory:n,size:r=18}){let i=Wn(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(B,{size:r}):(0,$.jsx)(zr,{name:Vr(t),size:r})}var sc=`application/x-yafm-paths`,cc=[sc,`text/uri-list`];function lc(e){return e?.types.some(e=>cc.includes(e.toLowerCase()))??!1}function uc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(sc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(fc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var dc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function fc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return dc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function pc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function mc(e,t,n=!0){e.dataTransfer.setData(sc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(pc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function hc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=V(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),x=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=x.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&lc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=uc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let ee=new Set([...e,...t].map(e=>e.path)),S=ee.size>0&&[...ee].every(e=>m.has(e)),C=ee.size,w=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=()=>{h(S?new Set:ee)},T=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},ne=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},E=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},re=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ie=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},ae=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},oe=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(Ec,{$checked:n,draggable:!0,onClick:()=>w(e.path),onDragStart:r=>{mc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Dc,{$checked:n,onClick:t=>{t.stopPropagation(),w(e.path)},type:`button`,children:n&&(0,$.jsx)(et,{size:8})}),(0,$.jsx)(oc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Oc,{children:[(0,$.jsx)(kc,{children:e.name}),(0,$.jsx)(Ac,{children:se(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ce=e=>{lc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(gc,{$dragging:g,"data-tray":`true`,ref:x,style:{left:i.x,top:i.y},onDragEnter:ce,onDragOver:ce,onDrop:e=>{let{paths:t}=uc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(_c,{onPointerDown:T,onPointerMove:ne,onPointerUp:E,children:[(0,$.jsxs)(vc,{children:[(0,$.jsx)(Ht,{size:12}),p(`tray`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:C})]}),(0,$.jsxs)(yc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(bc,{onClick:te,title:p(S?`select_none`:`select_all`),type:`button`,children:p(S?`none`:`all`)}),(0,$.jsx)(bc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(xc,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]})]}),(0,$.jsxs)(Sc,{children:[(0,$.jsxs)(wc,{children:[p(`in_this_app`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Cc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>oe(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(wc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(Me,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Tc,{children:p(`cut`)})]}),t.map(e=>oe(e,n))]})]}),(0,$.jsxs)(jc,{children:[(0,$.jsx)(Mc,{$plain:!0,disabled:y.length===0,onClick:ie,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(Mc,{disabled:m.size===0||!a,onClick:ae,type:`button`,children:p(`move_here`)}),(0,$.jsx)(Mc,{$danger:!0,disabled:y.length===0,onClick:re,type:`button`,children:p(`remove`)})]})]})}var gc=W.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Xt}
    ${nn}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,_c=W.div`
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
`,vc=W.span`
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
`,yc=W.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,bc=W.button`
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
`,xc=W.button`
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
`,Sc=W.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Cc=W.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,wc=W.div`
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
`,Tc=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Ec=W.div`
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
`,Dc=W.button`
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
`,Oc=W.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,kc=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ac=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jc=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Mc=W.button`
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
`,Nc=200,Pc=3e3,Fc=new Set,Ic={},Lc=`yafm.columnWidths`,Rc=64,zc=720,Bc=160;function Vc({listing:t,loading:r,error:i,find:a=si,view:s,showImages:c,imageStripHeight:u=190,onImageStripHeight:d,onSort:f,onSetTags:p,onOpen:m,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=qr(),enableShortcuts:x=!0,refreshToken:ee=0,onRefresh:S,onRename:w,onClipboardChanged:T,cutPaths:re=Fc,onTransfer:ie,onAddToTray:ae,platform:oe,onAddFavorite:se,onRemoveFavorite:D,favoritePaths:le,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:de,onPaste:fe,confirmDelete:pe=!1,previewVideoAudio:me=!1,previewVideoAutoplay:ge=!1,showDetails:_e=!0,onPreviewInfo:ve,onActivate:ye,groupOf:be,onGridScroll:j,gridFooter:xe,allowBackgroundMenu:Se=!0,readOnly:M=!1,onSelectionChange:Ce,onSelectionCountChange:we,selectionMenuRequest:Te,selectionMenuId:Ee,singleSelect:N=!1,pendingRename:Oe=null,pendingRenameToken:ke=0,selectMatchesToken:Ae=0,selectRequest:je=null,onLoadMore:Me,onLoadRest:Ne,onEnsureComplete:Pe,busyPaths:Fe=Ic}){let P=V(),Ie=ia(),Le=(0,Y.useRef)(null),F=(0,Y.useRef)(null),Re=(0,Y.useRef)(null),ze=(0,Y.useRef)(0),Ve=(0,Y.useRef)(null),He=(0,Y.useRef)(null),Ue=(0,Y.useRef)(0),Ke=(0,Y.useRef)(null),[qe,Ye]=(0,Y.useState)({top:0,height:640}),Xe=(0,Y.useRef)(null),Ze=(0,Y.useRef)(!1),Qe=(0,Y.useRef)(!1),$e=(0,Y.useRef)(null),tt=(0,Y.useRef)(null),[nt,rt]=(0,Y.useState)(null),it=I(u,d),[at,ot]=(0,Y.useState)(Nc),[L,R]=(0,Y.useState)(()=>new Set),[st,ct]=(0,Y.useState)(()=>fi(Lc)??{}),lt=(0,Y.useRef)(L),ut=(0,Y.useRef)([]);lt.current=L,(0,Y.useEffect)(()=>Ce?.([...L]),[L,Ce]),(0,Y.useEffect)(()=>we?.(L.size),[L,we]),(0,Y.useEffect)(()=>{let e=Te;if(!e||e.token===pt.current)return;pt.current=e.token;let t=[...lt.current].filter(e=>!ta(Fe,e));t.length!==0&&(ft({x:e.x,y:e.y,paths:t,background:!1}),mr().then(Dt,()=>Dt(!1)))},[Fe,Te]);let[dt,ft]=(0,Y.useState)(null),pt=(0,Y.useRef)(0),[mt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[z,vt]=(0,Y.useState)(null),[B,yt]=(0,Y.useState)(null),bt=(0,Y.useRef)(B);bt.current=B;let xt=(0,Y.useRef)(0),St=(0,Y.useRef)(ye);St.current=ye;let[Ct,wt]=(0,Y.useState)(()=>{let e=ci(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,Y.useCallback)(e=>{wt(e),di(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,Y.useState)(!1),Ot=(0,Y.useCallback)((e,t)=>{let n=[...lt.current];n.length!==0&&(ft({x:e,y:t,paths:n,background:!1}),mr().then(Dt,()=>Dt(!1)))},[]);(0,Y.useEffect)(()=>{if(Ee)return _i(Ee,L.size>0?Ot:null),()=>_i(Ee,null)},[Ee,L,Ot]),(0,Y.useEffect)(()=>{R(new Set),yt(null),ft(null),Xe.current=null},[t?.path]),(0,Y.useEffect)(()=>{R(new Set),yt(null),Xe.current=null},[ee]);let kt=a.query.length>0,At=(0,Y.useMemo)(()=>Be.filter(e=>s.columns?.includes(e.id)),[s.columns]),jt=s.columns?.includes(`linkTarget`)??!1,Mt=(0,Y.useCallback)(e=>Math.min(zc,Math.max(Rc,st[e.id]??e.width)),[st]),Nt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,Y.useRef)(null),Ft=(0,Y.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??Bc),Lt=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},zt=e=>ct(t=>{let n={...t};return delete n[e],oi(Lc,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Pt.current;if(!t)return;let n=e.clientX-t.startX;ct(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Bc),i=Math.min(Math.min(zc,t.left.start+r),Math.max(Rc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(zc,Math.max(Rc,t.left.start+n)),a=Math.min(Math.min(zc,r-Rc),Math.max(Math.max(Rc,r-zc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Pt.current&&(Pt.current=null,ct(e=>(oi(Lc,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>ct(()=>(oi(Lc,{}),{}));return window.addEventListener(he,e),()=>window.removeEventListener(he,e)},[]);let Bt=(0,Y.useMemo)(()=>({query:a?.query??``,matchCase:a?.matchCase??!1,regex:a?.regex??!1}),[a?.query,a?.matchCase,a?.regex]),Vt=a?.mode??`dim`,H=(0,Y.useDeferredValue)(Bt),Ht=(0,Y.useRef)(null),U=(0,Y.useMemo)(()=>{if(!t)return[];let e=t.git?new Map(Object.entries(t.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=t.repositories?new Set(t.repositories):null,r=[t.path,t.signature,t.ordered??!1,t.tags,t.git,t.repositories,s.sort===`size`||s.sort===`items`?t.folderSizes:null,s.sort===`size`||s.sort===`items`?t.counts:null,kt,H,Vt,Ie,s.sort,s.sortDescending,P,re],i=r=>{let i=r.isDirectory?aa(Ie,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:kt?hi(a,H):null,tags:t.tags[r.name]??[],git:e?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:re.has(r.fullPath)}},a=Ht.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&o&&a.entries.length<=t.entries.length&&(a.entries.length===0||a.entries[0]===t.entries[0]&&a.entries[a.entries.length-1]===t.entries[a.entries.length-1]),l=t.ordered&&(s.sort===`modified`||s.sort===`created`),u=Jc(s,t,P),d;if(c&&a!==null){let e=[];for(let n=a.entries.length;n<t.entries.length;n++){let r=i(t.entries[n]);kt&&Vt!==`dim`&&r.ranges===null||e.push(r)}d=l?e.length===0?a.rows:[...a.rows,...e]:e.length>4e3?Yc([...a.rows,...e],s,t,P):Xc(a.rows,e,u)}else{let e=t.entries.map(i).filter(e=>!kt||Vt===`dim`||e.ranges!==null);d=l?e:Yc(e,s,t,P)}return Ht.current={shape:r,entries:t.entries,rows:d},d},[t?.entries,t?.tags,t?.path,t?.signature,t?.ordered,t?.git,s.sort===`size`||s.sort===`items`?t?.folderSizes:null,s.sort===`size`||s.sort===`items`?t?.counts:null,kt,H,Vt,Ie,s.sort,s.sortDescending,P,re]);ut.current=U,(0,Y.useEffect)(()=>{Ae!==0&&R(new Set(ut.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ae]);let Ut=Math.max(40,s.iconSize+20),Wt=(Me!==void 0||Ne!==void 0)&&!kt?Math.max(U.length,t?.total??0):U.length,Gt=Math.min(Math.max(0,Math.floor(qe.top/Ut)-4),Wt),Kt=Math.min(Wt,Gt+Math.ceil(qe.height/Ut)+10),qt=Math.min(Kt,U.length),Jt=(0,Y.useMemo)(()=>U.slice(Math.min(Gt,U.length),qt),[U,Gt,qt]),W=Math.max(0,Kt-Math.max(Gt,U.length));(0,Y.useEffect)(()=>{U.length===0||Wt<=U.length||(Gt>=U.length?Ne?Ne():Me?.():Kt>=U.length&&Me?.())},[Me,Ne,U.length,Wt,Gt,Kt]),(0,Y.useEffect)(()=>{let e=He.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ye({top:0,height:e.clientHeight});let t=()=>Ye(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,Y.useEffect)(()=>{Ye(e=>({...e,top:0})),He.current&&He.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,Y.useEffect)(()=>{if(a.currentPath){if(s.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===a.currentPath),t=He.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Le.current?.scrollIntoView({block:`nearest`})}},[a.currentPath,s.mode,U,Ut]);let[Yt,Xt]=(0,Y.useState)({section:0,line:0}),[Zt,Qt]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),$t=(0,Y.useRef)(null),en=s.mode===`grid`,tn=(0,Y.useMemo)(()=>{if(!en)return[];if(!be)return bi(U,Si,e=>e.entry);let e=[];for(let t of U){let n=be(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,en,be]);(0,Y.useLayoutEffect)(()=>{let e=$e.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;Qt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,nn]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=$e.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>nn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let rn=(0,Y.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,a=0;return{items:tn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===tn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[tn,Zt,s.gridSize]),an=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=rn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[rn,Yt]),on=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=$e.current,t=$t.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=cl(rn,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[rn.columns,rn.tile,rn.header,rn.gap,rn.margin]),(0,Y.useLayoutEffect)(()=>{let e=on.current,t=$e.current,n=$t.current;if(on.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Yt]);let sn=(0,Y.useRef)(0),cn=(0,Y.useCallback)(e=>{sn.current===0&&(sn.current=requestAnimationFrame(()=>{sn.current=0;let t=$t.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=an;if(r<a-2||r+i*1.5>a+o){let e=cl(rn,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Me?.()}))},[rn,an,Me]);(0,Y.useEffect)(()=>()=>{Ue.current!==0&&cancelAnimationFrame(Ue.current),sn.current!==0&&cancelAnimationFrame(sn.current)},[]);let ln=(0,Y.useCallback)(e=>{for(let t=0;t<rn.items.length;t++){let n=rn.items[t].section.items.findIndex(t=>A(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/rn.columns),i=rn.items[t].start+(r>0?rn.header+r*(rn.tile+rn.gap):0);return on.current={top:i},Xt({section:t,line:r}),!0}return!1},[rn]),un=(0,Y.useCallback)(e=>{let t=e.filter(e=>U.some(t=>A(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=U.findIndex(e=>A(e.entry.fullPath,n));return R(new Set(t)),Xe.current=n,s.mode===`list`&&He.current&&r>=0?He.current.scrollTo({top:Math.max(0,r*Ut-He.current.clientHeight/2),behavior:`instant`}):ln(n),!0},[U,Ut,s.mode,ln]);(0,Y.useEffect)(()=>{let e=F.current;e&&e.length!==0&&un(e)&&(F.current=null)},[un]);let dn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{je&&A(je.directory,t?.path??``)&&je.token!==dn.current&&un(je.paths)&&(dn.current=je.token)},[je,t?.path,un]),(0,Y.useEffect)(()=>{on.current=null,Xt({section:0,line:0}),$e.current&&$e.current.scrollTo({top:0,behavior:`instant`})},[t?.path]),(0,Y.useEffect)(()=>{Yt.section<tn.length||(on.current=null,Xt({section:0,line:0}),$e.current&&$e.current.scrollTo({top:0,behavior:`instant`}))},[tn.length,Yt.section]),(0,Y.useEffect)(()=>{a.currentPath&&s.mode===`grid`&&ln(a.currentPath)},[a.currentPath,ln,s.mode]);let fn=(0,Y.useMemo)(()=>c?U.filter(e=>!e.entry.isDirectory&&vi(e.entry.name)):[],[U,c]),pn=fn.length,mn=(0,Y.useMemo)(()=>fn.map(e=>e.entry.fullPath),[fn]),hn=(0,Y.useMemo)(()=>fn.slice(0,at),[fn,at]),gn=(0,Y.useMemo)(()=>c?bi(hn,yi,e=>e.entry):[],[hn,c]),_n=(0,Y.useMemo)(()=>gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[gn]),vn=mn.filter(e=>L.has(e)).length,yn=mn.length>0&&vn===mn.length,bn=vn>0&&!yn;(0,Y.useEffect)(()=>{ot(Nc),Re.current=null,window.clearTimeout(ze.current)},[t?.path]),(0,Y.useEffect)(()=>{c&&s.mode===`list`||(Ze.current=!1)},[c,s.mode]);let xn=(0,Y.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Sn=(0,Y.useMemo)(()=>en?tn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):xn,[xn,en,tn]),Cn=U.length>0&&L.size>=U.length,wn=L.size>0&&!Cn,Tn=!Pe||kt||(t?.entries.length??0)>=(t?.total??0),En=e=>{if(N)return;if(!Tn){Re.current=e,Pe?.(),window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{Re.current&&(Re.current=null,R(new Set(ut.current.map(e=>e.entry.fullPath))))},Pc);return}let t=e===`rows`?xn:mn;window.clearTimeout(ze.current),Re.current=null,R(new Set(t)),Xe.current=t[0]??null};(0,Y.useEffect)(()=>{let e=Re.current;if(!e||!Tn)return;window.clearTimeout(ze.current),Re.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):mn;R(new Set(t)),Xe.current=t[0]??null},[mn,U,Tn]);let Dn=()=>{N||(Cn?Pn():En(`rows`))},On=(0,Y.useCallback)((e,t)=>{N||e.length===0||(R(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Xe.current=e[0]??null))},[N]),kn=t?.path??``,An=(0,Y.useCallback)((e,t)=>{if(N){Xe.current=t,R(new Set([t]));return}let n=e.ctrlKey||e.metaKey;R(r=>{if(e.shiftKey&&Xe.current!==null){let e=xn.indexOf(Xe.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Xe.current=t,e}return Xe.current=t,new Set([t])})},[xn,N]),jn=(0,Y.useCallback)((e,t)=>{Qe.current=!1,An(e,t)},[An]),Mn=(0,Y.useCallback)((e,t)=>{Qe.current=!0,An(e,t)},[An]),Nn=(0,Y.useCallback)(e=>{N?(Xe.current=e,R(new Set([e]))):(Xe.current=e,R(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[N]),Pn=(0,Y.useCallback)(()=>{Xe.current=null,Qe.current=!1,Re.current=null,window.clearTimeout(ze.current),R(new Set)},[]);(0,Y.useEffect)(()=>{if(ke===0||!Oe||xt.current===ke||!t?.entries.some(e=>e.fullPath===Oe))return;xt.current=ke,Xe.current=Oe,R(new Set([Oe])),yt({path:Oe,value:Ge(Oe)});let e=U.findIndex(e=>e.entry.fullPath===Oe),n=He.current;if(!(e<0||!n)){if(s.mode===`list`){let t=e*Ut;n.scrollTop=Math.max(0,t-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Oe)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,t,Oe,ke,Ut,U,s.mode]),(0,Y.useEffect)(()=>{if(!B)return;let e=U.findIndex(e=>e.entry.fullPath===B.path),t=He.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(B.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,B,Ut,U,s.mode]);let Fn=(0,Y.useCallback)(()=>ft(null),[]),In=(0,Y.useCallback)((e,t)=>{ta(Fe,e.fullPath)||(e.isDirectory?m(e.fullPath,Jr(t)):h?.(e.fullPath,Jr(t)))},[Fe,m,h]),Ln=(0,Y.useCallback)((e,t,n)=>{ta(Fe,e.fullPath)||rt({entry:e,x:t,y:n})},[Fe]),Rn=(0,Y.useRef)(null),zn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=L.has(n)?[...L]:[n];r.some(e=>ta(Fe,e))?e.preventDefault():mc(e,r)},[Fe,L]),Bn=(0,Y.useCallback)(e=>{if(!lc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Rn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Vn=(0,Y.useCallback)(e=>{if(M)return;let{paths:t,move:n}=uc(e),r=Rn.current??kn;Rn.current=null,t.length!==0&&ie&&(e.preventDefault(),ie(t,r,!e.ctrlKey&&n))},[kn,ie,M]),Hn=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),M||ta(Fe,t??kn)||!t&&!Se||t&&ta(Fe,t))return;let n=lt.current;t&&!n.has(t)&&R(new Set([t])),t&&(Xe.current=t);let r=t?n.has(t)?[...n]:[t]:[];ft({x:e.clientX,y:e.clientY,paths:r,background:!t}),mr().then(Dt,()=>Dt(!1))},[Se,Fe,kn]),Un=(0,Y.useCallback)(()=>S?.(),[S]),Wn=(e,t)=>{Xe.current=e,R(new Set([e])),t&&yt({path:e,value:Ge(e)}),Un()},Gn=mt&&(0,$.jsx)(Ja,{initialDirectory:kn,initialName:mt.name,onCancel:()=>ht(null),onCompress:async e=>{let t=await Cr(mt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(ya(t.error??P(`could_not_create_the_archive`)),!1):(Wn(t.path,!1),!0)}}),Kn=gt&&(0,$.jsx)(lo,{confirmLabel:P(`git_commit`),initial:``,onCancel:()=>_t(null),onConfirm:e=>{let t=gt;_t(null),Oa(kn,e,t).then(e=>{e.ok?Un():ya(e.message??P(`git_operation_failed`))})},title:P(`git_commit_message`)}),qn=async(e,t=!1)=>{let n=e.filter(e=>!ta(Fe,e));if(n.length===0)return;let r=t;if(e.some(ue)){let t=[];for(let n of e)if(!ue(n))t.push(n);else{if(ut.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ya(P(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await ei(n))}catch(e){ya(e instanceof Error?e.message:P(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Tr(n,r)&&(Dt(!0),T?.())},Jn=async e=>{if(!e||ta(Fe,e))return;let t=await Mr(e);t.cancelled||(t.ok?(F.current=t.created,Un(),fe?.()):ya(P(`nothing_on_the_clipboard_could_be_pasted_here`)))},Yn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await vr(kn,t):await Sr(kn,e);!n.ok||n.path===null?ya(n.error??P(`could_not_create_the_item`)):(Xe.current=n.path,R(new Set([n.path])),yt({path:n.path,value:Ge(n.path)}),Un())},Xn=e=>{ta(Fe,e.fullPath)||(R(new Set([e.fullPath])),Xe.current=e.fullPath,yt({path:e.fullPath,value:e.name}))},Zn=(0,Y.useCallback)(e=>yt(t=>t&&{...t,value:e}),[]),Qn=(0,Y.useCallback)(()=>yt(null),[]),$n=(0,Y.useCallback)(async()=>{let e=bt.current;if(yt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ut.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ta(Fe,e.path))return;let r=await jr(e.path,t);r.ok?(Pn(),r.path&&w?.(e.path,r.path),Un(),window.setTimeout(()=>Un(),250)):ya(r.error??P(`could_not_rename_the_entry`))},[Fe,Pn,w,Un,P]),er=async(e,t=!1)=>{let n=e.filter(e=>!ta(Fe,e));if(n.length===0||(t||pe)&&!await tr(n,t))return;let r=t,i=await wr(n,r);if(!i.ok&&i.needsPermanent){if(!await tr(n,!0))return;r=!0,i=await wr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await wr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)Pn(),Un();else{if(i.cancelled){Un();return}ya(i.error??P(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},tr=(0,Y.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),rr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,Y.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),ar=(0,Y.useCallback)(()=>Qe.current&&tt.current!==null,[]),or=(0,Y.useCallback)(()=>ar()?_n:Sn,[ar,_n,Sn]),sr=(0,Y.useCallback)(e=>{let t=ar(),n=t?tt.current:s.mode===`grid`?$e.current:He.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=Xe.current&&r.includes(Xe.current)?Xe.current:L.size===1?[...L][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Uc(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(R(new Set([u])),Xe.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,L,ar,s.mode]);(0,Y.useEffect)(()=>{if(!x||dt)return;let e=e=>{if(Kr(e.target))return;St.current?.();let t=Nr(e),n=[...L],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),sr(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];R(new Set([r])),Xe.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&qn(n)}),!M&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&nr(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&R(new Set(e.created)),Un())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&qn(n,!0)}),!M&&J(b,`paste`,t)&&i(()=>void Jn(kn)),!M&&J(b,`delete`,t)&&i(()=>{n.length>0&&er(n)}),!M&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&er(n,!0)}),J(b,`selectAll`,t)&&i(()=>{En(Ze.current&&c&&mn.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{R(new Set(xn.filter(e=>!L.has(e)))),Xe.current=xn[0]??null}),!M&&J(b,`rename`,t)&&r&&i(()=>void Xn(r)),J(b,`open`,t)&&r&&!ta(Fe,r.fullPath)&&i(()=>{r.isDirectory?m(r.fullPath):h?.(r.fullPath)}),!M&&J(b,`newFolder`,t)&&i(()=>void Yn(null)),!M&&J(b,`terminal`,t)&&i(()=>void _r(kn)),!M&&J(b,`properties`,t)&&i(()=>void ur(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,Fe,qn,Yn,kn,x,dt,m,h,or,Jn,mn,M,er,Xn,U,L,b,c,sr]);let cr=z?.running?(0,$.jsx)(vo,{confirmLabel:z.permanent?P(`delete`):P(`move`),message:z.blocked?P(`programs_are_using_target_close_them_and_try_again`,{programs:ul(z.programs),target:z.paths.length===1?P(`this_item`):P(`count_items`,{count:z.paths.length})}):P(`programs_are_using_target_continue`,{programs:ul(z.programs),target:z.paths.length===1?P(`this_item`):P(`count_items`,{count:z.paths.length})}),onCancel:()=>ir(!1),onConfirm:z.blocked?void 0:()=>ir(!0),programs:z.programs??[]}):z?(0,$.jsx)(oo,{confirmLabel:z.permanent?P(`delete`):P(`move`),danger:z.permanent,message:z.permanent?P(`permanently_delete_target_this_cannot_be_undone`,{target:z.paths.length===1?P(`this_item`):P(`count_items`,{count:z.paths.length})}):P(`move_target_to_the_recycle_bin`,{target:z.paths.length===1?P(`this_item`):P(`count_items`,{count:z.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:z.permanent?P(`delete_permanently`):P(`move_to_the_recycle_bin`)}):null,G=(0,Y.useMemo)(()=>{if(!t||L.size===0)return null;let e=xn.find(e=>L.has(e));return e?U.find(t=>t.entry.fullPath===e)?.entry??null:null},[xn,t,U,L]),lr=(0,Y.useMemo)(()=>{if(!t)return null;let e=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=t.entries.length;return{name:Ge(t.path)||t.path,path:t.path,isDirectory:!0,size:e,modified:0,fields:[{label:P(`type`),value:P(`folder`)},{label:P(`location`),value:t.parent??`—`},{label:P(`path`),value:t.path},{label:P(`size`),value:l(e)},{label:P(`items`),value:Je(P,n,`k_1_item`,`count_items`)},{label:P(`modified`),value:`—`},{label:P(`created`),value:`—`},{label:P(`attributes`),value:`—`}]}},[t,P]),dr=(0,Y.useMemo)(()=>{if(!G||!t)return null;let e=G.isDirectory?t.folderSizes[G.name]:void 0,n=t.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:P(`type`),value:ca(G.name,G.isDirectory,G.linkTarget,P)},...G.isDirectory&&t.repositories?.includes(G.name)?[{label:P(`git`),value:P(`git_repository`)}]:[],...G.isEncrypted?[{label:P(`encryption`),value:P(`password_required`)}]:[],{label:P(`extension`),value:G.isDirectory?`—`:i},{label:P(`location`),value:t.path},{label:P(`full_path`),value:G.fullPath},{label:P(`size`),value:G.isDirectory?e===void 0?`—`:l(e):l(G.size)},...G.isDirectory?[{label:P(`items`),value:`${t.counts[G.name]??`—`}`}]:[],{label:P(`modified`),value:E(G.modified),time:G.modified},{label:P(`created`),value:E(G.created),time:G.created},{label:P(`link_status`),value:G.linkTarget==null?G.linkCount>1?P(`hard_link`):`—`:G.linkValid?`ok`:P(`broken`)},...G.linkTarget?[{label:P(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:P(`links`),value:String(G.linkCount)}]:[],{label:P(`attributes`),value:[G.isHidden?P(`hidden`):``,G.isSystem?P(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:P(`tags`),value:n.join(`, `)}]:[]]}},[t,G,P]),fr=dt?.paths.length===1?dt.paths[0]:null,pr=fr?U.find(e=>e.entry.fullPath===fr)?.entry:void 0,hr=pr?{path:pr.fullPath,isDirectory:pr.isDirectory}:null,gr=(0,Y.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(dt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[dt,U]),yr=dr??lr,K=(0,Y.useRef)(ve);K.current=ve,(0,Y.useEffect)(()=>{K.current?.(yr)},[ve,yr]);let br=_e&&yr&&(0,$.jsx)(Io,{info:yr,onWidth:Tt,selectionNote:L.size>1?Je(P,L.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:me,videoAutoplay:ge,width:Ct});return i&&!t?(0,$.jsx)(iu,{children:(0,$.jsx)(ou,{children:i})}):!t&&!r?(0,$.jsx)(iu,{children:(0,$.jsx)(au,{children:P(`nothing_selected`)})}):s.mode===`grid`?(0,$.jsxs)(Dl,{onPointerDown:ye,children:[(0,$.jsxs)(Ol,{children:[(0,$.jsxs)(ce,{ref:$e,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;j?.(t),cn(t)},children:[v&&U.length>0&&(0,$.jsxs)(o,{children:[(0,$.jsx)(ne,{$checked:!N&&Cn,$partial:!N&&wn,"aria-label":P(Cn?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),Dn()},title:P(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(et,{size:10}):wn?(0,$.jsx)(We,{}):null}),(0,$.jsx)(`span`,{children:P(Cn?`select_none`:`select_all`)})]}),r&&!t?(0,$.jsx)(n,{$size:s.gridSize,children:(0,$.jsx)(hl,{size:s.gridSize})}):(0,$.jsxs)(`div`,{ref:$t,children:[(0,$.jsx)(Ml,{"aria-hidden":`true`,style:{height:an.top}}),(0,$.jsx)(_l,{busyPaths:Fe,counts:t?.counts,currentPath:kt?a.currentPath:null,groups:an.parts,gridSize:s.gridSize,innerRef:Le,onContextMenu:Hn,onOpen:m,onOpenFile:h,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onToggle:Nn,onTogglePaths:N?void 0:On,openOnSingleClick:y,renaming:B,searching:kt,selected:L,showCheckboxes:v,showTarget:jt}),(0,$.jsx)(Ml,{"aria-hidden":`true`,style:{height:Math.max(0,an.total-an.top-an.height)}})]}),!r&&t&&U.length===0&&(0,$.jsx)(ru,{children:(0,$.jsx)(au,{children:i??(kt&&a.mode===`hide`?P(`no_entries_match_the_search`):P(`this_folder_is_empty`))})}),xe]}),dt&&(0,$.jsx)(Ra,{canPaste:Et,directory:kn,platform:oe,allowCompression:!0,menu:dt,onAddToTray:ae,onAddFavorite:se,onRemoveFavorite:D,favoritePaths:le,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:de,onArchiveCreated:Wn,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Un,onGitCommit:_t,onClose:Fn,onCompressTo:(e,t)=>ht({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:m,onOpenFile:h,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:b,target:hr,targets:gr}),Gn,Kn,cr]}),br]}):(0,$.jsxs)(Dl,{onPointerDown:ye,children:[(0,$.jsxs)(Ol,{children:[(0,$.jsxs)(kl,{"data-scrollbar":`none`,onScroll:e=>{He.current&&He.current.scrollLeft!==e.currentTarget.scrollLeft&&(He.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ve,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(Sl,{ref:Ft,children:[v&&(0,$.jsx)(ne,{$checked:!N&&Cn,$partial:!N&&wn,"aria-label":P(Cn?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),Dn()},title:P(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(et,{size:10}):wn?(0,$.jsx)(We,{}):null}),(0,$.jsxs)(Al,{onClick:()=>f(`name`),type:`button`,children:[P(`name`),Hc(s,`name`)]}),(0,$.jsx)(wl,{"aria-label":P(`resize_column`),onDoubleClick:()=>At[0]&&zt(At[0].id),onPointerDown:Lt,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(Cl,{children:[(0,$.jsxs)(Al,{onClick:()=>f(e.id),type:`button`,children:[P(e.label),Hc(s,e.id)]}),t<At.length-1&&(0,$.jsx)(wl,{"aria-label":P(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(jl,{onClick:e=>{e.target===e.currentTarget&&Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;Ve.current&&Ve.current.scrollLeft!==t.scrollLeft&&(Ve.current.scrollLeft=t.scrollLeft),Ke.current=t,Ue.current===0&&(Ue.current=requestAnimationFrame(()=>{Ue.current=0;let e=Ke.current;e&&Ye(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:He,children:[r&&!t?(0,$.jsx)(pl,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[Gt>0&&(0,$.jsx)(`div`,{style:{height:Gt*Ut}}),Jt.map(e=>{let n=e.entry.fullPath;return(0,$.jsx)(yl,{busy:ta(Fe,n),current:kt&&n===a.currentPath,dim:kt&&e.ranges===null,height:Ut,iconSize:s.iconSize,innerRef:Le,folderSizes:t.folderSizes,counts:t.counts,tagColors:t.tagColors,onContextMenu:Hn,onOpen:In,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onTagEdit:Ln,onToggle:Nn,openOnSingleClick:y,renaming:B?.path===n?{value:B.value}:null,row:e,selected:L.has(n),showCheckboxes:v,showTarget:jt,template:Nt,visible:At},n)}),W>0&&Array.from({length:W},(e,t)=>(0,$.jsx)(ml,{height:Ut},`pending-${t}`)),Kt<Wt&&(0,$.jsx)(`div`,{style:{height:(Wt-Kt)*Ut}})]}),!r&&t&&U.length===0&&(0,$.jsx)(iu,{children:(0,$.jsx)(au,{children:i??(kt&&a.mode===`hide`?P(`no_entries_match_the_search`):P(`this_folder_is_empty`))})})]}),c&&fn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(e,{onDoubleClick:it.reset,onPointerDown:it.onPointerDown,onPointerMove:it.onPointerMove,onPointerUp:it.onPointerUp,title:P(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(De,{onPointerEnter:()=>{Ze.current=!0},onPointerLeave:()=>{Ze.current=!1},style:{height:it.height},children:[(0,$.jsxs)(te,{children:[v&&!N&&mn.length>0&&(0,$.jsx)(ne,{$checked:yn,$partial:bn,"aria-label":P(yn?`select_none`:`select_all`),disabled:N,onClick:e=>{e.stopPropagation(),yn?(Re.current=null,On(mn,!1)):En(`previews`)},title:P(yn?`select_none`:`select_all`),type:`button`,children:yn?(0,$.jsx)(et,{size:10}):bn?(0,$.jsx)(We,{}):null}),P(`preview`),(0,$.jsx)(C,{children:pn>at?`${hn.length} / ${pn}`:pn})]}),(0,$.jsx)(ce,{ref:tt,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||ot(e=>e<pn?Math.min(pn,e+Nc):e)},children:(0,$.jsx)(_l,{busyPaths:Fe,counts:t?.counts,currentPath:kt?a.currentPath:null,groups:gn,gridSize:s.gridSize,onContextMenu:Hn,onOpen:m,onOpenFile:h,onSelect:Mn,onToggle:Nn,onTogglePaths:N?void 0:On,openOnSingleClick:y,searching:kt,selected:L,showCheckboxes:v,showTarget:jt})})]})]}),nt&&t&&(0,$.jsx)(Ys,{allTags:t.allTags,colors:t.tagColors,onChange:(e,t)=>p?.(nt.entry.name,e,t),onClose:()=>rt(null),tags:t.tags[nt.entry.name]??[],x:nt.x,y:nt.y}),dt&&(0,$.jsx)(Ra,{canPaste:Et,directory:kn,platform:oe,allowCompression:!0,menu:dt,onAddToTray:ae,onAddFavorite:se,onRemoveFavorite:D,favoritePaths:le,onExtractArchive:O,onOpenAsArchive:k,onAddToStartMenu:de,onArchiveCreated:Wn,gitEntries:t?.git?.entries,gitRepository:!!t?.git,onGitChanged:Un,onGitCommit:_t,onClose:Fn,onCompressTo:(e,t)=>ht({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:m,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:b,target:hr,targets:gr}),Gn,Kn,cr]}),br]})}function Hc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Uc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var Wc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Gc(e,t,n,r){switch(t.sort){case`type`:return ca(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Kc(e,t){return e(t===`move`?`moving`:`deleting`)}function qc(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Jc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Gc(r.entry,e,t,n),o=Gc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:Wc.compare(String(a),String(o));return e.sortDescending?-s:s}}function Yc(e,t,n,r){let i=new Map(e.map(e=>[e,Gc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:Wc.compare(String(r),String(a));return t.sortDescending?-o:o})}function Xc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function Zc(e,t,n,r,i){switch(e){case`type`:return ca(t.name,t.isDirectory,t.linkTarget,i);case`size`:return dl(t,n);case`modified`:return E(t.modified);case`created`:return E(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function Qc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function $c(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Qc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function el(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function tl(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function nl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Qc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${tl(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${tl(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function rl(e,t){return`${e(`git_changes_inside`)}\n${nl(e,t)}`}function il({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(nu,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var al=new WeakMap,ol=new Map;function sl(e){let t=ol.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=al.get(n.target);al.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),ol.set(e,t)),t}function cl(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function ll(e,t,n){let r=sl(n);return al.set(e,t),r.observe(e),()=>{al.delete(e),r.unobserve(e)}}function ul(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function dl(e,t){if(!e.isDirectory)return l(e.size);let n=t[e.name];return n===void 0?`—`:l(n)}function fl({entry:e,size:t=18}){let n=V(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ll(e,()=>a(!0),`250px`)}},[i]);let o=Wn(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=Pn(s);return(0,$.jsxs)(bl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(zr,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(B,{size:t}):(0,$.jsx)(zr,{name:Vr(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(xl,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Dt,{size:Math.max(8,Math.round(t*.52))})})]})}function pl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Nl,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Ll,{children:[(0,$.jsx)(Fl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Fl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Fl,{style:{width:t%2==0?44:92}},t))]},r))})}function ml({height:e}){return(0,$.jsxs)(Pl,{style:{height:e},children:[(0,$.jsx)(Fl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Fl,{style:{width:`34%`}})]})}function hl({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(re,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(ee,{children:(0,$.jsx)(Fl,{style:{height:e,width:e}})}),(0,$.jsx)(u,{children:(0,$.jsx)(Fl,{style:{height:9,width:`${t}%`}})})]},n))})}var gl=(0,Y.memo)(function({row:e,busy:t,current:n,dim:r,iconSize:i,itemCount:a,showTarget:o,innerRef:s,selected:c,showCheckboxes:u,openOnSingleClick:d,renaming:f,onRenameChange:p,onRenameCommit:m,onRenameCancel:h,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onOpenFile:x}){let S=V(),C=ia(),w=!e.entry.isDirectory&&vi(e.entry.name),te=(0,Y.useRef)(null),[T,ne]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!w||T)return;let e=te.current;if(e){if(!(`IntersectionObserver`in window))ne(!0);else return ll(e,()=>ne(!0),`400px`)}},[w,T]);let E=Kn(w&&T?e.entry.fullPath:null,192,e.entry.modified),[ie,ae]=(0,Y.useState)(!1),se=w&&E!==null&&!ie,ce=e.entry.fullPath,D=n=>{t||(e.entry.isDirectory?b(ce,Jr(n)):x?.(ce,Jr(n)))};return(0,$.jsxs)(re,{$busy:t!==null,$current:n,$dim:r,$image:se,$selected:c,onClick:e=>{_(e,ce),d&&D(e)},onContextMenu:e=>y(e,ce),onDoubleClick:e=>{d||D(e)},ref:e=>{te.current=e,n&&s&&(s.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ce,draggable:!f&&!t,children:[u&&(0,$.jsx)(Tl,{$checked:c,onClick:e=>{e.stopPropagation(),v(ce)},onDoubleClick:e=>e.stopPropagation(),title:S(c?`deselect`:`select`),type:`button`,children:c&&(0,$.jsx)(et,{size:10})}),(0,$.jsxs)(ee,{children:[se?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ae(!0),src:E}):(0,$.jsx)(g,{children:e.place&&C.useIcons?(0,$.jsx)(os,{place:e.place,size:i}):(0,$.jsx)(fl,{entry:e.entry,size:i})}),e.git&&(0,$.jsx)(Wl,{code:e.git,mark:!0,title:e.entry.isDirectory?rl(S,e.git):nl(S,e.git)}),e.repository&&(0,$.jsx)(Bl,{title:S(`git_repository`),children:(0,$.jsx)(R,{size:9})})]}),(0,$.jsxs)(El,{children:[f?(0,$.jsx)(vl,{onCancel:()=>h?.(),onChange:e=>p?.(e),onCommit:()=>m?.(),value:f.value}):(0,$.jsx)(qe,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(il,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Ee,{tone:`amber`,title:S(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Dt,{size:9}),S(`encrypted`)]}),t&&(0,$.jsxs)(Ee,{gap:4,tone:`danger`,title:qc(S,t),children:[(0,$.jsx)(zl,{}),Kc(S,t)]}),e.cut&&(0,$.jsxs)(Jl,{tone:`accent`,title:S(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(ct,{size:9}),S(`cut`)]}),(0,$.jsx)(oe,{children:e.entry.isDirectory?a===void 0?ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S):S(`type_count_items`,{type:ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),count:a}):S(`type_size`,{type:ca(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),size:l(e.entry.size)})}),o&&e.entry.linkTarget&&(0,$.jsxs)(Xl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Zt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function _l({busyPaths:e,groups:t,gridSize:r,counts:a,showTarget:o,searching:s,currentPath:l,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:p,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:ee,onRenameCancel:S}){let C=V();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let w=t.items.map(e=>e.entry.fullPath),te=w.filter(e=>d.has(e)).length,T=w.length>0&&te===w.length,E=te>0&&!T,re=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(c,{children:[t.headerShown!==!1&&(0,$.jsxs)(He,{children:[f&&_&&!re&&w.length>0&&(0,$.jsx)(ne,{$checked:T,$partial:E,"aria-label":C(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(w,!T)},title:C(T?`select_none`:`select_all`),type:`button`,children:T?(0,$.jsx)(et,{size:10}):E?(0,$.jsx)(We,{}):null}),C(t.label),(0,$.jsx)(i,{children:t.total??t.items.length}),(0,$.jsx)(D,{})]}),(0,$.jsx)(n,{$size:r,children:t.items.map(t=>(0,$.jsx)(gl,{busy:ta(e,t.entry.fullPath),current:s&&t.entry.fullPath===l,dim:s&&t.ranges===null,iconSize:k(r),innerRef:u,itemCount:a?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:p,onRenameCancel:S,onRenameChange:x,onRenameCommit:ee,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:d.has(t.entry.fullPath),showCheckboxes:f,showTarget:o},t.entry.fullPath))})]},t.id)})})}function vl({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(Yl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var yl=(0,Y.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:ee,onRenameCommit:S,onRenameCancel:C}){let w=V(),te=ia(),T=e.entry.fullPath;return(0,$.jsxs)(Il,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,T),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,T),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":T,draggable:!g&&!t,children:[(0,$.jsxs)(Ll,{children:[a&&(0,$.jsx)(Oe,{$checked:i,onClick:e=>{e.stopPropagation(),v(T)},onDoubleClick:e=>e.stopPropagation(),title:w(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(et,{size:10})}),e.place&&te.useIcons?(0,$.jsx)(bl,{children:(0,$.jsx)(os,{place:e.place,size:c})}):(0,$.jsx)(fl,{entry:e.entry,size:c}),g?(0,$.jsx)(vl,{onCancel:C,onChange:ee,onCommit:S,value:g.value}):(0,$.jsx)(Rl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(il,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Ee,{tone:`amber`,title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Dt,{size:9}),w(`encrypted`)]}),t&&(0,$.jsxs)(Ee,{gap:4,tone:`danger`,title:qc(w,t),children:[(0,$.jsx)(zl,{}),Kc(w,t)]}),e.git&&(0,$.jsx)(Wl,{code:e.git,title:e.entry.isDirectory?rl(w,e.git):nl(w,e.git)}),e.repository&&(0,$.jsxs)(Ee,{tone:`violet`,title:w(`git_repository`),children:[(0,$.jsx)(R,{size:9}),w(`git`)]}),e.cut&&(0,$.jsxs)(Jl,{tone:`accent`,title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(ct,{size:9}),w(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(Xl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Zt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(Zl,{children:t.id===`tags`?(0,$.jsx)(Ql,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)($l,{$color:t,$ink:Js(t),children:e},e)}):(0,$.jsx)(eu,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(tu,{children:w(`broken`)}):t.id===`modified`?(0,$.jsx)(ha,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ha,{value:e.entry.created}):Zc(t.id,e.entry,f,p,w)},t.id))]})}),bl=W.span`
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
`,xl=W.span`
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
`,Sl=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Cl=W.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,wl=W.span`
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
`,Tl=W(Oe)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,El=W(u)`
    user-select: none;
`,Dl=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ol=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,kl=W.div`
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
`,Al=W.button`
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
`,jl=W.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Ml=W.div`
    flex: none;
`,Nl=W.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Pl=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Fl=W.span`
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
`,Il=W.div`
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
`,Ll=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Rl=W.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function zl(){return(0,$.jsx)(Ne,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Bl=W.span`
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
`;function Vl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Hl(e){return`color-mix(in srgb, ${Vl(e)} 62%, var(--text-primary))`}function Ul(e,t){return`color-mix(in srgb, ${Vl(e)} ${t}%, transparent)`}function Wl({code:e,title:t,mark:n=!1}){let r=n?ql:Kl;return(0,$.jsx)(Gl,{$mark:n,title:t,children:$c(e).map(t=>(0,$.jsx)(r,{$tone:el(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Gl=W.span`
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
`,Kl=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ul(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ul(e,12)};
    color: ${({$tone:e})=>Hl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,ql=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ul(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ul(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Hl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Jl=W(Ee)`
    opacity: 0.85;
`,Yl=W.input`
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
`,Xl=W.span`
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
`,Zl=W.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ql=W.button`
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
`,$l=W.span`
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
`,eu=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,tu=W.span`
    color: #fca5a5;
`,nu=W.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,ru=W.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,iu=W.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,au=W.p`
    font-size: 13px;
    color: var(--text-muted);
`,ou=W.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,su=50,cu=160;function lu({git:e}){let t=V(),n=(0,Y.useRef)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(0),a=(0,Y.useRef)(!1),[o,s]=(0,Y.useState)(!1),[c,l]=(0,Y.useState)(null),[u,d]=(0,Y.useState)([]),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(!1),[g,_]=(0,Y.useState)(null),v=uu(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Ca(e,n,su);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},ee=(0,Y.useCallback)(()=>s(!1),[]),S=(0,Y.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);ze(n,ee,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{s(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&S()},[o,u.length,f,m,S]);let C=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(_u,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?ee():x(),ref:n,title:[y,C,e.changed>0?Je(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(R,{size:11}),(0,$.jsx)(vu,{children:y}),v===`synced`&&(0,$.jsx)(bu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(et,{size:9})}),v===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(bu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(bu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,$.jsx)(yu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(xu,{children:e.changed})]}),o&&c&&(0,Va.createPortal)((0,$.jsxs)(Su,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Cu,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(R,{size:12}),t(`git`)]}),(0,$.jsx)(xe,{"aria-label":t(`close`),onClick:ee,title:t(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),(0,$.jsx)(wu,{title:e.root,children:e.root}),(0,$.jsxs)(Tu,{children:[(0,$.jsxs)(Eu,{title:y,children:[(0,$.jsx)(R,{size:10}),y]}),e.upstream&&(0,$.jsxs)(Du,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Ou,{$state:v,children:[v===`synced`&&(0,$.jsx)(et,{size:9}),C]})]}),e.changed>0&&(0,$.jsxs)(ku,{children:[(0,$.jsx)(Au,{}),Je(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(ju,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(Mu,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(Nu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-cu&&S()},ref:r,children:[u.length===0&&!g&&(0,$.jsx)(Uu,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(fu,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(Ku,{children:t(`git_loading_commits`)}),g&&(0,$.jsxs)(Wu,{children:[(0,$.jsx)(`span`,{children:g}),(0,$.jsx)(Gu,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function uu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function du(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function fu({commit:e}){let t=du(e),n=t.slice(0,2);return(0,$.jsxs)(Pu,{children:[(0,$.jsxs)(Fu,{children:[(0,$.jsx)(Iu,{title:e.hash,children:e.short}),(0,$.jsx)(Lu,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Ru,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(zu,{children:`·`}),(0,$.jsx)(ha,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Bu,{children:[n.map(e=>(0,$.jsx)(Vu,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Hu,{children:[`+`,t.length-n.length]})]})]})]})}function pu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function mu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var hu=`#58c982`,gu=`#e7b341`,_u=W.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?mu(hu,50):mu(gu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?mu(hu,10):mu(gu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>pu(e===`synced`?hu:gu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?mu(hu,70):mu(gu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,vu=W.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yu=W.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${pu(gu)};
`,bu=W.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>pu(e===`synced`?hu:gu)};
`,xu=W.span`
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
`,Su=W(Ae)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Cu=W(Pe)`
    gap: 10px;
    padding: 10px 12px;
`,wu=W.div`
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
`,Tu=W.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Eu=W.span`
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
`,Du=W.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ou=W.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?mu(hu,50):mu(gu,55)};
    background: ${({$state:e})=>e===`synced`?mu(hu,10):mu(gu,12)};
    color: ${({$state:e})=>pu(e===`synced`?hu:gu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,ku=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Au=W.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,ju=W.div`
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
`,Mu=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Nu=W(be)`
    flex: 1;
    padding: 0 6px;
`,Pu=W.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Fu=W.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Iu=W.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Lu=W.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ru=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,zu=W.span`
    opacity: 0.6;
`,Bu=W.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Vu=W.span`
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
`,Hu=W.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Uu=W.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Wu=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Gu=W.button`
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
`,Ku=W.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,qu=1500,Ju=40;function Yu(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Xu(){let e=V(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>kn().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,qu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return ze(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(ed,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(td,{$busy:f.length>0,children:(0,$.jsx)(nt,{size:11})}),(0,$.jsx)(nd,{children:h>9?`9+`:h})]}),i&&o&&(0,Va.createPortal)((0,$.jsxs)(rd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(nt,{size:12}),e(`background_tasks`),(0,$.jsx)(Me,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(xe,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),(0,$.jsxs)(be,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(Zu,{busy:!0,glyph:(0,$.jsx)(cd,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(Zu,{glyph:(0,$.jsx)(B,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(Zu,{glyph:(0,$.jsx)(B,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(Zu,{glyph:(0,$.jsx)(nt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(Zu,{glyph:(0,$.jsx)(_t,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(pd,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Zu({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(id,{children:[(0,$.jsxs)(ad,{children:[(0,$.jsxs)(od,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(sd,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,Ju).map(e=>(0,$.jsx)(Qu,{busy:i,path:e},e)),t.length>Ju&&(0,$.jsxs)(fd,{children:[`+`,t.length-Ju]})]})}function Qu({path:e,busy:t=!1}){let{name:n,parent:r}=Yu(e);return(0,$.jsxs)(ld,{$busy:t,title:e,children:[(0,$.jsx)(ud,{children:n}),r&&(0,$.jsx)(dd,{children:r})]})}var $u=rn`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,ed=W.button`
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
`,td=W.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,nd=W.span`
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
`,rd=W(Ae)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,id=W.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${$t}
`,ad=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,od=W(ge)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,sd=W(Me)`
    margin-left: auto;
`,cd=W.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${$u} 1.35s ease-in-out infinite;
`,ld=W.div`
    display: flex;
    align-items: baseline;
    gap: 7px;
    min-width: 0;
    padding: 4px 6px;
    /* The border is drawn at every state, so a hover never nudges the row's height. */
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    color: ${({$busy:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font-size: 12px;
    transition: background 120ms ease, border-color 120ms ease, color 120ms ease;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,ud=W.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dd=W.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,fd=W.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,pd=W.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,md={},hd=!1,gd=new Set;function _d(e){md=e;for(let e of gd)e()}async function vd(){let e=await Qr(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};_d(t)}function yd(){hd||(hd=!0,vd().catch(()=>void 0),H.on(e=>{e.type===`share.peers`&&vd().catch(()=>void 0)}))}function bd(e){return yd(),gd.add(e),()=>{gd.delete(e)}}var xd=()=>md;function Sd(){return(0,Y.useSyncExternalStore)(bd,xd)}var Cd={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},wd=`yafm://`,Td={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Ed(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Dd(e){return`${wd}${e===`home`?`overview`:e}`}function Od(e){return Ed(e)?Td[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function kd(e){let t=e.trim();if(t.length===0)return null;if(!Ed(t))return t;let n=Td[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Dd(n):null}function Ad({location:e,size:t=13}){switch(Od(e)){case`home`:return(0,$.jsx)(Ye,{size:t});case`settings`:return(0,$.jsx)(Yt,{size:t});case`recycle`:return(0,$.jsx)(lt,{size:t});case`gallery`:return(0,$.jsx)(B,{size:t});default:return N(e)?(0,$.jsx)(U,{size:t}):(0,$.jsx)(B,{size:t})}}function jd(e){return Ge(e)}function Md(){let e=V(),t=Sd();return n=>{let r=Od(n);return r?e(Cd[r]):x(n,t)??jd(n)}}function Nd({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):T(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=En(i),o=n?.startsWith(`builtin:`)?ve(n,t):r??a,s=r===null?i===null?n!==null&&ke(n):ie(i):ie(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??hn().backgroundBlur,l=e?.backgroundSaturation??hn().backgroundSaturation,u=e?.backgroundBrightness??hn().backgroundBrightness;return(0,$.jsx)(Te,{blur:c,brightness:u,saturation:l,url:o,video:s})}function Pd({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Ha({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Rd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ci,{children:o(`protected_folder`)}),(0,$.jsx)(zd,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(Bd,{children:t.map(e=>(0,$.jsxs)(Vd,{children:[(0,$.jsx)(Hd,{children:e.path}),(0,$.jsx)(Ud,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Wd,{children:Fd(o,u,r??!1)}),(0,$.jsx)(Gd,{children:Id(o,u)}),(0,$.jsx)(Kd,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Ei,{children:[(0,$.jsx)(Re,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(qd,{disabled:c>0,onClick:a,type:`button`,children:c>0?Ld(o,u,c):Ld(o,u,0)})]})]})}),document.body)}function Fd(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Id(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Ld(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Rd=W(wi)`
    width: min(560px, 100%);
`,zd=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Bd=W.div`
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
`,Vd=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Hd=W.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Ud=W.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Wd=W.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Gd=W.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Kd=W.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,qd=W(pe)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Jd(){let e=V(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(va(e=>new Promise(t=>{r.current=t,n(e)})),()=>va(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Ha({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Yd,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ci,{children:e(`notice`)}),(0,$.jsx)(Xd,{children:t}),(0,$.jsx)(Ei,{children:(0,$.jsx)(Re,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Yd=W(wi)`
    width: min(440px, 100%);
`,Xd=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Zd({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=V(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Va.createPortal)((0,$.jsxs)(Qd,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(ii).map(n=>(0,$.jsx)($d,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:ii[n](16)},n)),(0,$.jsx)($d,{onClick:async()=>{let e=await Ur(M);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(on,{size:13})}),r&&(0,$.jsx)($d,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(Vt,{size:12})})]}),document.body)]})}var Qd=W.div`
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
    ${Qt}
    transform-origin: top left;
`,$d=W.button`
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
`,ef=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function tf({request:e}){let t=V(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,Y.useState)(`general`),[s,c]=(0,Y.useState)(e.items[0]),[u,d]=(0,Y.useState)(s.name),[f,p]=(0,Y.useState)(pf(s,`ReadOnly`)),[m,h]=(0,Y.useState)(pf(s,`Hidden`)),[g,_]=(0,Y.useState)(pf(s,`Archive`)),[v,y]=(0,Y.useState)(s.unixModeValue??0),[b,x]=(0,Y.useState)(!1),[ee,S]=(0,Y.useState)(null),[C,w]=(0,Y.useState)(null),[te,T]=(0,Y.useState)(!1),ne=(0,Y.useRef)(!1),[E,re]=(0,Y.useState)(null),[ie,ae]=(0,Y.useState)(0),[oe,se]=(0,Y.useState)(``),[ce,D]=(0,Y.useState)([]),[le,O]=(0,Y.useState)({}),[ue,k]=(0,Y.useState)(!1),[A,de]=(0,Y.useState)(!1),[fe,pe]=(0,Y.useState)(!1),me=(0,Y.useRef)(!1),he=r&&!s.error,ge=r&&!s.directory&&!s.error,_e=he&&u.trim()!==s.name,ve=he&&i&&(f!==pf(s,`ReadOnly`)||m!==pf(s,`Hidden`)||!s.directory&&g!==pf(s,`Archive`)),ye=he&&!i&&v!==(s.unixModeValue??0),be=he&&!i&&(ye||ue&&s.directory),j=E!==null&&!cf(ce,E.tags),xe=E!==null&&ie!==E.rating,Se=E!==null&&oe!==(E.comment??``),M=E!==null&&!lf(le,E.colors),Ce=j||xe||Se||M,we=_e||ve||be||Ce,Te=e=>{c(e),d(e.name),p(pf(e,`ReadOnly`)),h(pf(e,`Hidden`)),_(pf(e,`Archive`)),y(e.unixModeValue??0)},Ee=async()=>{if(!we||b)return!0;x(!0),S(null);try{let e=s.path;if(_e){let n=await jr(e,u.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ve||be){let n=await er({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!s.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&s.directory?ue:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await ir({path:e,tags:j?ce:void 0,rating:xe?ie:void 0,comment:Se?oe:void 0,colors:M?le:void 0}))return S(t(`could_not_change_the_properties`)),!1;re({tags:[...ce],rating:ie,comment:oe.length>0?oe:null,editable:!0,allTags:(E?.allTags??[]).map(e=>({...e,color:le[e.name]??e.color})),colors:{...le}})}if(_e&&!ve&&!ye){let t=await G(e);t&&Te(t)}return!0}finally{x(!1)}},De=()=>K(),N=async()=>{await Ee()&&De()};(0,Y.useEffect)(()=>{a===`hashes`&&!ne.current&&ge&&(ne.current=!0,T(!0),sr(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>T(!1)))},[a,ge,s.path]),(0,Y.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,or(s.path).then(e=>{e&&(re(e),ae(e.rating),se(e.comment??``),D(e.tags),O(e.colors))},()=>void 0))},[a,r,s.path]);let Oe=async()=>{let e=await G(s.path);e&&Te(e)},ke=async e=>{if(pe(!1),!he)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=Ge(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await gn(n,r,i)?(c(e=>({...e,iconSource:i})),dn()):S(t(`could_not_change_the_properties`))};return Ha({onCancel:K,initialFocus:n}),(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&De()},children:(0,$.jsxs)(hf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(gf,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vf,{disabled:!he,onClick:()=>pe(e=>!e),title:he?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(ff,{info:s})}),fe&&(0,$.jsx)(Zd,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void ke(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(yf,{children:[(0,$.jsx)(xf,{"aria-label":t(`name`),disabled:!he,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&N()},spellCheck:!1,value:u}),(0,$.jsx)(Sf,{children:ca(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vf,{children:(0,$.jsx)(B,{size:30})}),(0,$.jsxs)(yf,{children:[(0,$.jsx)(bf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Sf,{children:t(`selection`)})]})]})}),(0,$.jsx)(Cf,{}),r&&(0,$.jsxs)(wf,{role:`tablist`,children:[(0,$.jsx)(Tf,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(Tf,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),ge&&(0,$.jsx)(Tf,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(Tf,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(Ef,{children:[r?s.error?(0,$.jsx)(_p,{children:s.error}):a===`general`?(0,$.jsx)(nf,{info:s,readOnly:f,hidden:m,archive:g,windows:i,editable:he,onRefresh:()=>void Oe(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,$.jsx)(rf,{info:s,editable:he&&E!==null,allTags:E?.allTags??[],tags:ce,colors:le,rating:ie,comment:oe,onTags:D,onColors:O,onRating:ae,onComment:se}):a===`hashes`?(0,$.jsx)(af,{hashes:C,hashing:te}):(0,$.jsx)(of,{info:s,mode:v,recursive:ue,advanced:A,onAdvanced:de,onRecursive:k,onChange:y}):(0,$.jsx)(pp,{children:e.items.map(e=>(0,$.jsxs)(mp,{children:[(0,$.jsx)(hp,{title:e.path,children:e.name}),(0,$.jsx)(gp,{children:e.error?e.error:e.directory?t(`folder`):l(e.size)})]},e.path))}),ee&&(0,$.jsx)(_p,{children:ee})]}),(0,$.jsx)(Cf,{}),(0,$.jsxs)(vp,{children:[i&&(0,$.jsx)(bp,{onClick:()=>void rr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(yp,{}),(0,$.jsx)(xp,{disabled:b,onClick:()=>void N(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(xp,{disabled:b,onClick:De,type:`button`,children:t(`cancel`)}),(0,$.jsx)(xp,{disabled:b||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function nf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:u}){let d=V(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(Of,{children:[(0,$.jsxs)(kf,{children:[(0,$.jsx)(Af,{children:d(`general`)}),(0,$.jsx)(jf,{onClick:o,title:d(`refresh`),type:`button`,children:(0,$.jsx)(Ot,{size:12})})]}),(0,$.jsxs)(Df,{children:[(0,$.jsx)(uf,{label:d(`type`),value:ca(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(uf,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(uf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:l(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(uf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(uf,{label:d(`size_on_disk`),value:l(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(uf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(uf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(uf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(uf,{label:d(`attributes`),value:(0,$.jsxs)(np,{children:[(0,$.jsx)(df,{checked:t,disabled:!a,label:d(`read_only`),onChange:s}),(0,$.jsx)(df,{checked:n,disabled:!a,label:d(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)(df,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(uf,{label:d(`attributes`),value:e.attributes.map(e=>mf(d,e)).join(`, `)||`—`}),(0,$.jsx)(uf,{label:d(`created`),value:(0,$.jsx)(sf,{value:e.created})}),(0,$.jsx)(uf,{label:d(`modified`),value:(0,$.jsx)(sf,{value:e.modified})}),(0,$.jsx)(uf,{label:d(`accessed`),value:(0,$.jsx)(sf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(Nf,{children:[(0,$.jsxs)(Pf,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[l(e.volumeFree),` / `,l(e.volumeTotal)]})]}),(0,$.jsx)(Le,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:h(m),track:`var(--bg-input)`}),(0,$.jsxs)(Ff,{children:[Math.round((1-m)*100),`%`]})]})]})}function rf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=V(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(Of,{children:[(0,$.jsx)(kf,{children:(0,$.jsx)(Af,{children:d(`details`)})}),(0,$.jsxs)(Df,{children:[(0,$.jsx)(uf,{label:d(`type`),value:ca(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(uf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(uf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(uf,{label:d(`permissions`),value:(0,$.jsx)(ip,{children:e.unixMode})})]}),(0,$.jsxs)(If,{children:[(0,$.jsx)(Lf,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(zf,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Bf,{children:[(0,$.jsx)(Ds,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(Vf,{$color:n,$ink:Js(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(et,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(Rf,{children:[(0,$.jsx)(Ds,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Hf,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(Uf,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(on,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(If,{children:[(0,$.jsx)(Lf,{children:d(`rating`)}),(0,$.jsx)(Wf,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Gf,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(it,{size:16})},e))})]}),(0,$.jsxs)(If,{children:[(0,$.jsx)(Lf,{children:d(`comment`)}),(0,$.jsx)(Kf,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function af({hashes:e,hashing:t}){let n=V(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(ap,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(_p,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Df,{children:a.map(e=>(0,$.jsx)(uf,{label:e.name,value:(0,$.jsxs)(op,{children:[(0,$.jsx)(sp,{children:e.value}),(0,$.jsx)(cp,{onClick:()=>void gi(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(Ze,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(lp,{children:[(0,$.jsx)(up,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(dp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(fp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function of({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=V(),c=(0,Y.useMemo)(()=>ef.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>ef.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=ef.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(Of,{children:[(0,$.jsx)(kf,{children:(0,$.jsx)(Af,{children:s(`permissions`)})}),(0,$.jsxs)(Df,{children:[(0,$.jsx)(uf,{label:s(`permissions`),value:(0,$.jsx)(ip,{children:c})}),e.owner&&(0,$.jsx)(uf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(uf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(If,{children:[(0,$.jsx)(Lf,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(qf,{children:[(0,$.jsx)(Jf,{children:s(e)}),(0,$.jsx)(Yf,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(If,{children:[(0,$.jsxs)(Xf,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Zf,{children:[(0,$.jsx)($f,{}),(0,$.jsx)($f,{children:s(`read`)}),(0,$.jsx)($f,{children:s(`write`)}),(0,$.jsx)($f,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Qf,{children:[(0,$.jsx)($f,{children:s(e)}),ef.filter(t=>t.group===e).map(e=>(0,$.jsx)($f,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(If,{children:(0,$.jsx)(df,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function sf({value:e}){let n=(0,Y.useSyncExternalStore)(pa,ma),r=E(e),i=t(e,n);return(0,$.jsxs)(`span`,{children:[r,i!==r&&(0,$.jsxs)(Mf,{children:[` · `,i]})]})}function cf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function lf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function uf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ep,{children:e}),(0,$.jsx)(tp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function df({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(rp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function ff({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Pn(n),i=Wn(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(zr,{name:t.slice(5),size:30}):r?(0,$.jsx)(_f,{alt:``,src:r}):i?(0,$.jsx)(_f,{alt:``,src:i}):e.directory?(0,$.jsx)(B,{size:30}):(0,$.jsx)(z,{size:30})}function pf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function mf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var hf=W(wi)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,gf=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,_f=W.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,vf=W.button`    display: grid;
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
`,yf=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,bf=W.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xf=W(b)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Sf=W.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cf=W.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,wf=W.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Tf=W.button`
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
`,Ef=W.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Df=W.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Of=W.div`
    display: flex;
    flex-direction: column;
`,kf=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Af=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,jf=W.button`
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
`,Mf=W.span`
    color: var(--text-muted);
`,Nf=W.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Pf=W.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Ff=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,If=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Lf=W.div`
    color: var(--text-muted);
    font-size: 11px;
`,Rf=W.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,zf=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Bf=W.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Vf=W.button`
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
`,Hf=W(b)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Uf=W(j)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Wf=W.div`
    display: flex;
    gap: 2px;
`,Gf=W.button`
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
`,Kf=W.textarea`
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
`,qf=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Jf=W.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Yf=W.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Xf=W.button`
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
`,Zf=W.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Qf=W.div`
    display: contents;
`,$f=W.div`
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
`,ep=W.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,tp=W.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,np=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,rp=W.label`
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
`,ip=W.span`
    font-family: var(--font-mono);
`,ap=W.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,op=W.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,sp=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,cp=W.button`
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
`,lp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,up=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,dp=W(b)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,fp=W.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,pp=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,mp=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,hp=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gp=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,_p=W.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,vp=W(Ei)`
    align-items: center;
    padding: 10px 14px;
`,yp=W.div`
    flex: 1;
`,bp=W.button`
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
`,xp=W(Re)`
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
`,Sp=`yafm.conflicts.last`;function Cp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function wp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=V(),c=(r?Cp(fi(Sp)):null)??Cp(n),[u,d]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),f=(0,Y.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Ha({onCancel:()=>i(null),initialFocus:f}),(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(Ep,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Dp,{children:[(0,$.jsx)(Op,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(kp,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Fp,{children:[(0,$.jsx)(Ip,{children:s(`apply_to_all`)}),(0,$.jsx)(Gp,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Gp,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(Gp,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(Ap,{children:e.map(e=>{let t=u[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(jp,{children:[(0,$.jsxs)(Mp,{children:[(0,$.jsxs)(Np,{title:e.source,children:[(0,$.jsx)(Tp,{directory:e.directory,path:e.source}),(0,$.jsx)(Lp,{children:e.name})]}),(0,$.jsx)(Pp,{children:`→`}),(0,$.jsxs)(Np,{title:e.destination,children:[(0,$.jsx)(Tp,{directory:e.directory,path:e.destination}),(0,$.jsx)(Lp,{children:e.name})]}),e.samePath?(0,$.jsx)(zp,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(Rp,{$older:!1,$newer:!1}):(0,$.jsx)(Rp,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Bp,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(Vp,{children:s(`source`)}),(0,$.jsx)(Vp,{children:s(`destination`)}),(0,$.jsxs)(Hp,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(Up,{$new:a,children:E(e.sourceModified)}),(0,$.jsx)(Up,{$new:i,children:e.targetModified>0?E(e.targetModified):`—`}),(0,$.jsxs)(Hp,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(Up,{$new:o,children:E(e.sourceCreated)}),(0,$.jsx)(Up,{$new:c,children:e.targetCreated>0?E(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Hp,{children:s(`size`)}),(0,$.jsx)(Up,{$new:e.sourceSize>e.targetSize,children:l(e.sourceSize)}),(0,$.jsx)(Up,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?l(e.targetSize):`—`})]})]}),(0,$.jsxs)(Wp,{children:[(0,$.jsx)(Gp,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(Gp,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(Gp,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Kp,{children:[(0,$.jsx)(qp,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Jp,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(zp,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Xp,{}),(0,$.jsx)(Zp,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Qp,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];oi(Sp,e)}i(n)},ref:f,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Tp({path:e,directory:t}){let n=Wn(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(B,{size:22}):(0,$.jsx)(z,{size:22})}var Ep=W(wi)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Dp=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Op=W.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,kp=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Ap=W.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,jp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Mp=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Np=W.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Pp=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Fp=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Ip=W.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Lp=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rp=W.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,zp=W.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Bp=W.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Vp=W.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Hp=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Up=W.span`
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
`,Wp=W.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Gp=W.button`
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
`,Kp=W.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,qp=W(b)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Jp=W(j)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Yp=W(Ei)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Xp=W.div`
    flex: 1;
`,Zp=W(Re)`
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
`,Qp=W(Zp)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function $p(){let e=V(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Ii(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&H.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(oo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function em(){let e=V(),[t,n]=(0,Y.useState)(null),[r,i]=(0,Y.useState)(``),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(ba((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>ba(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(Ha({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(tm,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Ci,{children:e(`archive_password`)}),(0,$.jsx)(nm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(rm,{title:t.archive,children:t.archive}),(0,$.jsx)(im,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(am,{children:[(0,$.jsx)(Re,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(ae,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var tm=W(wi)`
    width: min(430px, 100%);
`,nm=W.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,rm=W.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,im=W(de)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,am=W(Ei)`
    margin-top: 16px;
`;function om({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=V(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(sm,{children:[(0,$.jsx)(ln,{}),(0,$.jsx)(cm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(lm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(um,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(et,{size:12})}),(0,$.jsx)(um,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(sn,{size:12})}),(0,$.jsx)(um,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(sn,{size:12})})]}),(0,$.jsx)(dm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(dm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(fm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(L,{size:12}):(0,$.jsx)(vt,{size:12})}),(0,$.jsx)(um,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(Vt,{size:12})})]})}var sm=W.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Xt}
    color: var(--text-muted);
    ${jt}
`,cm=W.input`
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
`,lm=W.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,um=W.button`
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
`,dm=W.button`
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
`,fm=W(dm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function pm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=V(),s=ia(),[c,l]=(0,Y.useState)(!1),[u,d]=(0,Y.useState)(``),[f,p]=(0,Y.useState)([]),[m,h]=(0,Y.useState)(0),[g,_]=(0,Y.useState)(null),[v,y]=(0,Y.useState)(null),b=Sd(),x=(0,Y.useRef)(null),ee=(0,Y.useRef)(null),S=(0,Y.useRef)(0),C=fe(e),w=C?b[`${C.deviceId}/${C.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==S.current&&(S.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&x.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let te=()=>{d(e.replace(/\\/g,`/`)),l(!0)},T=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){p([]);return}let e=_m(u);if(!e){p([]);return}let t=!1,n=window.setTimeout(()=>{jn(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));p(i),h(0)},()=>{t||p([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let ne=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=ee.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(Cm,{onPointerDown:e=>e.stopPropagation(),ref:ee,children:[(0,$.jsxs)(Dm,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?ne(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):T(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,$.jsx)(O,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(Vt,{size:12})}),(0,$.jsx)(O,{$apply:!0,onClick:T,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(et,{size:14})})]}),f.length>0&&g&&(0,Va.createPortal)((0,$.jsx)(wm,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,$.jsxs)(Tm,{$active:t===m,onClick:t=>ne(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,$.jsx)(oc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(Em,{children:e.name})]},e.path))}),document.body)]});let E=t?[{label:t,path:e,icon:n}]:mm(e,w)??gm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vm,{onClick:te,title:o(`click_to_type_a_path`),children:E.map((t,n)=>(0,$.jsxs)(ym,{$last:n===E.length-1,children:[n>0&&(0,$.jsx)(xm,{children:(0,$.jsx)(sn,{size:9})}),(0,$.jsxs)(Sm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(bm,{children:(0,$.jsx)(os,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(bm,{children:t.icon}),t.label]})]},t.path))}),v&&(0,$.jsx)(xi,{items:[{label:o(`open`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(on,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(Ze,{size:14}),separatorBefore:!0,onSelect:()=>void gi(v.path)},...Ed(v.path)?[{label:o(`open_with`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void dr(v.path)},{label:o(`properties`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>void ur([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function mm(e,t){let n=fe(e);if(!n)return null;let r=p(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(gt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function hm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function gm(e,t){let n=hm(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>A(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function _m(e){if(Ed(e)||ue(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var vm=W.div`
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
`,ym=W.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,bm=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,xm=W.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Sm=W.button`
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
`,Cm=W.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,wm=W.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Xt}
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
`,Tm=W.button`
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
`,Em=W.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dm=W(f)`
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
`;function Om({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:o,homePath:s=``,version:c=0,historyVersion:u=0,hiddenViews:d=[],hiddenPanels:f=[],asideRef:p,onNavigate:m,onOpenView:g}){let[_,v]=(0,Y.useState)([]),y=V(),[b,x]=(0,Y.useState)(null),ee=ia();(0,Y.useEffect)(()=>{pn().then(e=>{x(e),v(Gr(e,s).filter(e=>e.pinned))},()=>{x(null),v([])})},[c,s]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=_.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return H.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>H.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[_,s]);let S=o===`files`;return(0,$.jsxs)(Im,{ref:p,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Lm,{children:[!d.includes(`home`)&&(0,$.jsxs)(Hm,{$active:o===`home`,"data-sidebar-active":o===`home`?`true`:void 0,onClick:e=>g(`home`,Jr(e)),title:y(`overview`),type:`button`,children:[(0,$.jsx)(At,{}),(0,$.jsx)(Wm,{children:y(`overview`)})]}),!d.includes(`recycle`)&&(0,$.jsxs)(Hm,{$active:o===`recycle`,"data-sidebar-active":o===`recycle`?`true`:void 0,onClick:e=>g(`recycle`,Jr(e)),title:y(`recycle_bin`),type:`button`,children:[(0,$.jsx)(lt,{}),(0,$.jsx)(Wm,{children:y(`recycle_bin`)})]}),!d.includes(`gallery`)&&(0,$.jsxs)(Hm,{$active:o===`gallery`,"data-sidebar-active":o===`gallery`?`true`:void 0,onClick:e=>g(`gallery`,Jr(e)),title:y(`gallery`),type:`button`,children:[(0,$.jsx)(tn,{}),(0,$.jsx)(Wm,{children:y(`gallery`)})]}),!d.includes(`history`)&&(0,$.jsxs)(Hm,{$active:o===`history`,"data-sidebar-active":o===`history`?`true`:void 0,onClick:e=>g(`history`,Jr(e)),title:y(`history`),type:`button`,children:[(0,$.jsx)(_t,{}),(0,$.jsx)(Wm,{children:y(`history`)})]})]}),_.filter(e=>!f.includes(e.kind)).map(o=>(0,$.jsxs)(zm,{children:[(0,$.jsxs)(Hm,{as:`div`,$active:!1,children:[(0,$.jsx)(Um,{children:(0,$.jsx)(Pr,{panel:o,size:16})}),(0,$.jsx)(Wm,{children:y(o.title)})]}),(0,$.jsx)(Bm,{children:(0,$.jsxs)(Vm,{"data-scrollbar":`none`,children:[o.kind===`quick`&&Fr(o,e,b).map(e=>(0,$.jsxs)(Hm,{$active:S&&A(i,e.path),"data-sidebar-active":S&&A(i,e.path)?`true`:void 0,onClick:t=>m(e.path,Jr(t)),title:e.path,type:`button`,children:[(0,$.jsx)(os,{place:e}),(0,$.jsx)(Wm,{children:e.name})]},e.path)),o.kind===`recent`&&n.slice(0,r).map(e=>{let t=aa(ee,e.path);return(0,$.jsxs)(Hm,{$active:S&&A(i,e.path),onClick:t=>e.isDirectory?m(e.path,Jr(t)):void Zn(e.path),title:e.path,type:`button`,children:[t&&ee.useIcons?(0,$.jsx)(os,{place:t}):(0,$.jsx)(oc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Wm,{children:t?.name||e.name})]},e.path)}),o.kind===`frequent`&&(0,$.jsx)(jm,{historyVersion:u,onNavigate:m}),o.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(Hm,{$active:S&&A(i,e.name),onClick:t=>m(e.name,Jr(t)),title:e.name,type:`button`,children:[(0,$.jsx)(pt,{}),(0,$.jsxs)(Wm,{children:[a(e),(0,$.jsxs)(Gm,{children:[l(e.freeSpace),` free`]}),(0,$.jsx)(Km,{duration:130,ratio:t,tone:h(t)})]})]},e.name)}),o.kind===`favorites`&&(0,$.jsx)(Nm,{favorites:b?.favorites??[],onNavigate:m}),o.kind===`share`&&(0,$.jsx)(Mm,{onNavigate:m}),o.kind===`folder`&&(0,$.jsx)(Pm,{onNavigate:m,path:o.path||s})]})})]},o.id)),!d.includes(`settings`)&&(0,$.jsx)(Rm,{children:(0,$.jsxs)(Hm,{$active:o===`settings`,"data-sidebar-active":o===`settings`?`true`:void 0,onClick:e=>g(`settings`,Jr(e)),title:y(`settings`),type:`button`,children:[(0,$.jsx)(Yt,{}),(0,$.jsx)(Wm,{children:y(`settings`)})]})})]})}var km=10,Am=40;function jm({historyVersion:e=0,onNavigate:t}){let n=V(),[r,i]=(0,Y.useState)(null),a=ia();return(0,Y.useEffect)(()=>{Mn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=aa(a,e.path);return(0,$.jsxs)(Hm,{$active:!1,onClick:n=>t(e.path,Jr(n)),title:Je(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(os,{place:r}):(0,$.jsx)(oc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Wm,{children:r?.name||e.name})]},e.path)})}function Mm({onNavigate:e}){let t=V(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{Qr().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>H.on(e=>{e.type===`share.peers`&&Qr().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(Hm,{as:`div`,$active:!1,children:(0,$.jsx)(Wm,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(Hm,{$active:!1,onClick:r=>e(p(t.id,n.id),Jr(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(gt,{size:16}),(0,$.jsxs)(Wm,{children:[n.name,(0,$.jsx)(Gm,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Nm({favorites:e,onNavigate:t}){let n=V(),r=ia();return e.length===0?(0,$.jsx)(Hm,{as:`div`,$active:!1,children:(0,$.jsx)(Wm,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=aa(r,e.path);return(0,$.jsxs)(Hm,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Jr(n)):void Zn(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(os,{place:n}):(0,$.jsx)(oc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Wm,{children:n?.name||e.name})]},e.path)})})}function Pm({path:e,onNavigate:t}){let[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(r(null),jn(e,!1).then(r,()=>r(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&H.available)return Ii(`fs.changed`,t=>{typeof t?.path==`string`&&A(t.path,e)&&jn(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,km),o=i.filter(e=>!e.isDirectory).slice(0,Am);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(Fm,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(Fm,{entry:e,onNavigate:t},e.fullPath))]})}function Fm({entry:e,onNavigate:t}){let n=ia(),r=aa(n,e.fullPath);return(0,$.jsxs)(Hm,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Jr(n)):void Zn(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(os,{place:r}):(0,$.jsx)(oc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Wm,{children:r?.name||e.name})]})}var Im=W.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Gm},
    &:not(:hover):not(:focus-within) ${()=>Km} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Lm=W.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Rm=W(Lm)`
    margin-top: auto;
`,zm=W.div`
    display: flex;
    flex-direction: column;
`,Bm=W.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Im}:hover ${zm}:hover > &,
    ${Im}:focus-within ${zm}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Vm=W.div`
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
`,Hm=W.button`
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
`,Um=W.span`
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
`,Wm=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gm=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Km=W(Le)`
    margin-top: 1px;
`;function qm({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=V(),o=Md(),s=(0,Y.useRef)(null),c=r;return ze(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Jm,{ref:s,children:[(0,$.jsx)(Se,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(rt,{size:15})}),n&&(0,$.jsxs)(Ae,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(rt,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(xe,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),e.length===0?(0,$.jsx)($m,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(be,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Od(n);return(0,$.jsxs)(Ym,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Ad,{location:n}),(0,$.jsxs)(Xm,{children:[(0,$.jsx)(Zm,{children:o(n)}),(0,$.jsx)(Qm,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Jm=W.div`
    position: relative;
    display: flex;
`,Ym=W.button`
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
`,Xm=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Zm=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qm=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,$m=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function eh({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=V(),l=(0,Y.useRef)(null),u=s;return ze(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(nh,{ref:l,children:[(0,$.jsx)(Se,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(ut,{size:15})}),o&&(0,$.jsxs)(Ae,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(ut,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(xe,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),(0,$.jsxs)(be,{children:[(0,$.jsx)(rh,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(ih,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(ah,{children:(0,$.jsx)(th,{tab:e})}),(0,$.jsxs)(oh,{children:[(0,$.jsxs)(sh,{children:[e.pinned&&(0,$.jsx)(ch,{children:(0,$.jsx)(Rt,{size:9})}),e.title]}),(0,$.jsxs)(uh,{children:[n&&(0,$.jsxs)(dh,{children:[(0,$.jsx)(fh,{$color:n.color}),n.name]}),(0,$.jsx)(lh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(rh,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(mh,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(ih,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(ah,{children:(0,$.jsx)(ph,{$color:e.color})}),(0,$.jsxs)(oh,{children:[(0,$.jsx)(sh,{children:e.name}),(0,$.jsx)(lh,{children:Je(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(hh,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(_t,{size:14}),c(`history`)]})]})]})}function th({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ye,{size:13});case`settings`:return(0,$.jsx)(Yt,{size:13});case`recycle`:return(0,$.jsx)(lt,{size:13});case`gallery`:return(0,$.jsx)(tn,{size:13});case`history`:return(0,$.jsx)(_t,{size:13});default:return e.archive?(0,$.jsx)(U,{size:13}):(0,$.jsx)(B,{size:13})}}var nh=W.div`
    position: relative;
    display: flex;
`,rh=W.span`
    padding: 9px 12px 5px;
    ${ye}
    font-size: 9px;
`,ih=W.button`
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
`,ah=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,oh=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,sh=W.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ch=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,lh=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uh=W.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,dh=W.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,fh=W.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,ph=W.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,mh=W.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,hh=W.button`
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
`,gh=W.span`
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
`;function _h({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=V(),s=(0,Y.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return ze(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(yh,{ref:s,children:[(0,$.jsxs)(bh,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?Je(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(nt,{size:13}),l>0&&(0,$.jsx)(gh,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(Ae,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(xh,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(nt,{size:12}),o(`status_center`)]}),(0,$.jsxs)(Sh,{children:[(0,$.jsx)(Ch,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(xe,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]})]}),e.length===0?(0,$.jsx)(wh,{children:o(`no_operations_yet`)}):(0,$.jsx)(be,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(vh,{onCancel:n,task:e},e.id))})]})]})}function vh({task:e,onCancel:t}){let n=V(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(Th,{children:[(0,$.jsxs)(Eh,{children:[(0,$.jsx)(Dh,{$state:e.state,children:e.state===`done`?(0,$.jsx)(et,{size:10}):e.state===`failed`?(0,$.jsx)(Vt,{size:10}):(0,$.jsx)(Ne,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(Oh,{title:e.label,children:e.label}),s&&(0,$.jsx)(kh,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(kh,{children:[l(e.bytesDone),` / `,l(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(kh,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(Ah,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(Vt,{size:9})})]}),o&&(0,$.jsx)(jh,{children:(0,$.jsx)(Mh,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(Nh,{children:e.error})]})}var yh=W.div`
    position: relative;
    display: flex;
`,bh=W(Se)`
    position: relative;
`,xh=W(Pe)`
    gap: 10px;
`,Sh=W.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Ch=W.button`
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
`,wh=W.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Th=W.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Gt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Eh=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Dh=W.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,Oh=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kh=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Ah=W.button`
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
`,jh=W.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Mh=W.div`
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
`,Nh=W.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Ph(){if(!H.available)return[];try{return(await vn.readBlock(`/history`)).rows.map(e=>{let t=Ih(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await H.request(`fs.history.list`)).entries}}async function Fh(e){return H.available?(await H.request(`fs.history.undoTo`,{id:e})).ok:!1}function Ih(e){return typeof e==`string`?e:``}function Lh({open:e,onOpenChange:t,shortcut:n=``}){let r=V(),[i,a]=(0,Y.useState)([]),[o,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=t,d=()=>void Ph().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;d();let t=window.setInterval(d,1e3);return()=>window.clearInterval(t)},[e]),ze(l,()=>u(!1),{enabled:e});let f=async e=>{c(!0);try{await Fh(e),d()}finally{c(!1)}};return(0,$.jsxs)(Bh,{ref:l,children:[(0,$.jsx)(Se,{$active:e,"data-shortcut":n||void 0,onClick:()=>u(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(_t,{size:14})}),e&&(0,$.jsxs)(Ae,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(_t,{size:12}),r(`history`)]}),(0,$.jsx)(xe,{onClick:()=>u(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),i.length===0?(0,$.jsx)(Jh,{children:r(`no_operations_yet`)}):(0,$.jsx)(be,{children:i.map(e=>(0,$.jsxs)(Vh,{children:[(0,$.jsxs)(Hh,{children:[(0,$.jsxs)(Uh,{children:[(0,$.jsx)(zh,{label:e.label}),Rh(r,e.label)]}),(0,$.jsx)(Wh,{children:s(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(Gh,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(Kh,{children:(0,$.jsx)(qh,{disabled:!e.applied||!e.restorable||o,onClick:()=>void f(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Rh(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function zh({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(lt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(Ze,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(Wt,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(U,{size:13}):e.startsWith(`new`)?(0,$.jsx)(on,{size:13}):(0,$.jsx)(Lt,{size:13})}var Bh=W.div`
    position: relative;
    display: flex;
`,Vh=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Hh=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Uh=W.span`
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
`,Wh=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Gh=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kh=W.div`
    display: flex;
    justify-content: flex-end;
`,qh=W(j)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,Jh=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Yh=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Yh||{}),Xh=[0,1],Zh=[1,0],Qh=[2,3],$h=[3,2],eg={L:Xh,M:Zh,Q:Qh,H:$h},tg=/^\d*$/,ng=/^[A-Z0-9 $%*+./:-]*$/,rg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,ig=1,ag=40,og=3,sg=3,cg=40,lg=10,ug=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],dg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],fg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<ig||e>ag)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Yh.Timing),this.setFunctionModule(e,6,e%2==0,Yh.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,mg(r,e));this.setFunctionModule(8,7,mg(r,6)),this.setFunctionModule(8,8,mg(r,7)),this.setFunctionModule(7,8,mg(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,mg(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,mg(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,mg(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=mg(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Yh.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Yh.Alignment)}setFunctionModule(e,t,n,r=Yh.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==kg(t,n))throw RangeError(`Invalid argument`);let r=dg[n[0]][t],i=ug[n[0]][t],a=Math.floor(Og(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Ag(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=jg(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Og(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=mg(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=og:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*cg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*cg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=og:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*cg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*cg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=sg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*lg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function pg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function mg(e,t){return!!(e>>>t&1)}var hg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},gg=[1,10,12,14],_g=[2,9,11,13],vg=[4,8,16,16];function yg(e,t){return e[Math.floor((t+7)/17)+1]}function bg(e){let t=[];for(let n of e)pg(n,8,t);return new hg(vg,e.length,t)}function xg(e){if(!wg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);pg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new hg(gg,e.length,t)}function Sg(e){if(!Tg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=rg.indexOf(e.charAt(n))*45;r+=rg.indexOf(e.charAt(n+1)),pg(r,11,t)}return n<e.length&&pg(rg.indexOf(e.charAt(n)),6,t),new hg(_g,e.length,t)}function Cg(e){return e===``?[]:wg(e)?[xg(e)]:Tg(e)?[Sg(e)]:[bg(Dg(e))]}function wg(e){return tg.test(e)}function Tg(e){return ng.test(e)}function Eg(e,t){let n=0;for(let r of e){let e=yg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Dg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Og(e){if(e<ig||e>ag)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function kg(e,t){return Math.floor(Og(e)/8)-ug[t[0]][e]*dg[t[0]][e]}function Ag(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Mg(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Mg(n,2)}return t}function jg(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Mg(t,e))}return n}function Mg(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function Ng(e,t,n=1,r=40,i=-1,a=!0){if(!(ig<=n&&n<=r&&r<=ag)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=kg(o,t)*8,i=Eg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Zh,Qh,$h])a&&s<=kg(o,e)*8&&(t=e);let c=[];for(let t of e){pg(t.mode[0],4,c),pg(t.numChars,yg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=kg(o,t)*8;pg(0,Math.min(4,l-c.length),c),pg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)pg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new fg(o,t,u,i)}function Pg(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Cg(e):Array.isArray(e)?[bg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=Ng(c,eg[n],i,a,o,r),u=Fg({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Fg(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Yh.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Ig(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Lg(e,t={}){let n=Pg(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Ig(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Ig(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Rg({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=V(),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void ti().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),ze(l,()=>u(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void ti().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>A(t.path,e))??!1;return(0,$.jsxs)(zg,{ref:l,children:[(0,$.jsxs)(Bg,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(gt,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(gh,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(Ae,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Ce,{children:[(0,$.jsx)(tt,{size:12}),i(`share`)]}),(0,$.jsx)(xe,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),(0,$.jsxs)(be,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(Vg,{children:[(0,$.jsx)(Jt,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(Kg,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(qg,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(Jg,{children:[(0,$.jsxs)(Yg,{children:[(0,$.jsx)(Xg,{title:e.path,children:e.name}),(0,$.jsx)(Qg,{disabled:s,onClick:()=>void d(()=>Zr(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(Vt,{size:10})})]}),(0,$.jsx)(Zg,{title:e.path,children:e.path}),(0,$.jsxs)($g,{children:[(0,$.jsxs)(e_,{$active:e.mode===`client`,onClick:()=>void d(()=>ai(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(Jt,{size:11}),i(`app`)]}),(0,$.jsxs)(e_,{$active:e.mode===`web`,onClick:()=>void d(()=>ai(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(yt,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(t_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>ni(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(on,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(n_,{children:[(0,$.jsxs)(r_,{children:[(0,$.jsx)(yt,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(Ug,{children:[(0,$.jsx)(Wg,{children:a.urls.map(e=>(0,$.jsx)(i_,{onClick:()=>void ot(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(Hg,{value:a.preferredUrl})]}),(0,$.jsx)(Kg,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var zg=W.div`
    position: relative;
    display: flex;
`,Bg=W(Se)`
    position: relative;
`,Vg=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${$t}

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
`;function Hg({value:e}){let t=V(),n=(0,Y.useMemo)(()=>Lg(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(Gg,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Ug=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Wg=W.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,Gg=W.div`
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
`,Kg=W.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,qg=W.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Jg=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${$t}
`,Yg=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,Xg=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zg=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qg=W.button`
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
`,$g=W.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,e_=W.button`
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
`,t_=W.button`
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
`,n_=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,r_=W.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,i_=W.button`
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
`,a_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),o_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),s_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),c_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),l_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),u_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function d_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:ee,details:S,canDetails:C,onToggleDetails:w,shortcuts:te,currentFolder:T,groups:ne=[],selectedTabs:E,onToggleGroup:re,onTabContextMenu:ie,onGroupContextMenu:ae,onTabSelect:oe,onReorderGroup:se,onReorderToEnd:ce,onReorderGroupToEnd:D,savedGroups:le=[],onRestoreSavedGroup:O,onOpenHistory:ue}){let k=V(),A=ft(),de=Nt(),[fe,pe]=(0,Y.useState)({left:!1,right:!1}),[me,he]=(0,Y.useState)(null),[ge,_e]=(0,Y.useState)(null),[ve,ye]=(0,Y.useState)(null),[be,j]=(0,Y.useState)(null),[xe,Se]=(0,Y.useState)(`before`),[M,Ce]=(0,Y.useState)(null),[we,Te]=(0,Y.useState)(null),Ee=(0,Y.useRef)(null),De=(0,Y.useRef)(null),N=(0,Y.useRef)(null),Oe=e.find(e=>e.id===t)?.kind,ke=Oe===`files`||Oe===`recycle`||Oe===`gallery`,Ae=(0,Y.useCallback)(()=>{let e=De.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;pe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{Ae();let e=De.current;if(!e)return;let t=new ResizeObserver(Ae);return t.observe(e),()=>t.disconnect()},[Ae,e.length]),(0,Y.useEffect)(()=>()=>{Ee.current&&window.clearTimeout(Ee.current.timer)},[]),(0,Y.useEffect)(()=>{N.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Me=e=>De.current?.scrollBy({left:e,behavior:`smooth`}),Ne=()=>{Ee.current&&window.clearTimeout(Ee.current.timer),Ee.current=null,j(null)},Pe=(0,Y.useRef)(void 0),Fe=()=>{window.clearTimeout(Pe.current),Pe.current=void 0,ye(null)},P=()=>{M||(window.clearTimeout(Pe.current),Pe.current=window.setTimeout(()=>ye(null),160))},Ie=()=>{window.clearTimeout(Pe.current),Pe.current=void 0},Le=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(Pe.current),[]),(0,Y.useEffect)(()=>{ve&&!ne.find(e=>e.id===ve.id)?.collapsed&&ye(null)},[ne,ve]);let F=e=>e.groupId?ne.find(t=>t.id===e.groupId):void 0,Re=[],ze=new Map;for(let n of e){let e=F(n);if(!e){Re.push({kind:`tab`,tab:n});continue}let r=ze.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},ze.set(e.id,r),Re.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Be=e=>(0,$.jsxs)(O_,{$active:e.id===t,$dragging:me===e.id,$dropTarget:be===e.id,$dropAfter:xe===`after`,$pinned:!!e.pinned,$selected:E?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!lc(t.dataTransfer)||!f_(e)||(t.preventDefault(),Ee.current?.id===e.id))return;Ne(),j(e.id);let n=window.setTimeout(()=>{i(e.id),Ee.current=null},500);Ee.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ee.current?.id===e.id||be===e.id)&&Ne()},onDragEnd:()=>{he(null),Ne()},onDragOver:t=>{if(ge||me){if(e.id!==me&&e.groupId!==ge){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||xe!==r)&&(j(e.id),Se(r))}t.preventDefault()}else lc(t.dataTransfer)&&f_(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>he(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(ge)se?.(ge,e.id,r),_e(null);else if(me)s(me,e.id,r,e.groupId??null);else if(f_(e)&&lc(t.dataTransfer)){let{paths:n,move:r}=uc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}he(null),Ne()},onClick:t=>{oe?oe(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ie?.(e.id,t.clientX,t.clientY)},ref:e.id===t?N:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(p_,{tab:e}),!e.pinned&&(0,$.jsx)(k_,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(A_,{children:`|`}),(0,$.jsx)(m_,{place:e.partner.place}),(0,$.jsx)(k_,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(j_,{"data-shortcut":Lr(te.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:k(`close_tab`),children:(0,$.jsx)(s_,{})})]},e.id),Ve={onDragOver:e=>{(me||ge)&&e.preventDefault()},onDrop:e=>{(me||ge)&&(e.preventDefault(),ge?(D?.(ge),_e(null)):me&&(ce?.(me),he(null),Ne()))}};return(0,$.jsxs)(h_,{children:[(0,$.jsx)(g_,{children:(0,$.jsx)(Jt,{size:19})}),(0,$.jsxs)(__,{children:[fe.left&&(0,$.jsx)(D_,{onClick:()=>Me(-180),title:k(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(a_,{})}),(0,$.jsx)(v_,{"data-scrollbar":`none`,onScroll:Ae,onWheel:e=>{let t=De.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:De,children:Re.map(t=>t.kind===`group`?(0,$.jsxs)(y_,{$color:t.group.color,children:[(0,$.jsxs)(b_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Fe(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Fe(),ae?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>_e(null),onDragOver:e=>{(ge&&ge!==t.group.id||me)&&e.preventDefault()},onDragStart:e=>{_e(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(ge){if(ge===t.group.id)return;n.preventDefault(),o&&se?.(ge,o.id,a),_e(null)}else me&&!r.some(e=>e.id===me)&&(n.preventDefault(),o&&s(me,o.id,a,t.group.id),he(null))},onPointerEnter:e=>Le(t.group,e.currentTarget),onPointerLeave:P,title:t.group.collapsed?k(`expand_group`):k(`collapse_group`),type:`button`,children:[(0,$.jsx)(x_,{style:{background:t.group.color}}),(0,$.jsx)(S_,{children:t.group.name}),(0,$.jsx)(C_,{children:t.group.count}),(0,$.jsx)(w_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(o_,{})})]}),t.tabs.map(Be)]},`group-${t.group.id}`):Be(t.tab))}),fe.right&&(0,$.jsx)(D_,{onClick:()=>Me(180),title:k(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(o_,{})}),(0,$.jsx)(N_,{"data-shortcut":Lr(te.newTab),onClick:o,title:k(`new_tab`),type:`button`,children:(0,$.jsx)(on,{size:13})}),(0,$.jsx)(M_,{...Ve})]}),ve&&(()=>{let t=ne.find(e=>e.id===ve.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Va.createPortal)((0,$.jsx)(T_,{onPointerEnter:Ie,onPointerLeave:P,style:{left:ve.left,top:ve.top},children:n.map(e=>(0,$.jsxs)(E_,{$drop:we?.id===e.id?we.after?`after`:`before`:null,$dragging:M===e.id,draggable:!0,onClick:()=>{Fe(),i(e.id)},onDragEnd:()=>{Ce(null),Te(null)},onDragOver:t=>{if(!M||M===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(we?.id!==e.id||we.after!==r)&&Te({id:e.id,after:r}),Ie()},onDragStart:t=>{Ce(e.id),t.dataTransfer.effectAllowed=`move`,Ie()},onDrop:n=>{if(!M||M===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(M,e.id,n.clientY>r.top+r.height/2,t.id),Ce(null),Te(null),Ie()},type:`button`,children:[(0,$.jsx)(p_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(P_,{...de,...Ve}),(0,$.jsxs)(F_,{children:[(0,$.jsx)(L_,{$active:b,"data-shortcut":Lr(te.splitView),disabled:!x,onClick:ee,title:k(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(cn,{size:15})}),(0,$.jsx)(L_,{$active:S,"data-shortcut":Lr(te.detailsPanel),disabled:!C,onClick:w,title:k(S?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Mt,{size:15})}),(0,$.jsxs)(I_,{$active:v,"data-shortcut":Lr(te.fileTray),onClick:y,title:k(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Ht,{size:14}),_>0&&(0,$.jsx)(gh,{children:_>9?`9+`:_})]}),(0,$.jsx)(eh,{tabs:e,groups:ne,savedGroups:le,onSelect:e=>i(e),onRestoreGroup:e=>O?.(e),onOpenHistory:e=>ue?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(qm,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Lr(te.closedTabsPanel)}),(0,$.jsx)(Lh,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Lr(te.historyPanel)}),(0,$.jsx)(Rg,{currentFolder:T,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Lr(te.sharePanel)}),(0,$.jsx)(_h,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Lr(te.statusCenter)}),(0,$.jsx)(je,{...l,disabled:!ke,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Lr(te.viewMenu)}),(0,$.jsx)(R_,{onClick:A.minimize,title:k(`minimize`),type:`button`,children:(0,$.jsx)(c_,{})}),(0,$.jsx)(R_,{onClick:A.toggleMaximize,title:A.maximized?k(`restore`):k(`maximize`),type:`button`,children:A.maximized?(0,$.jsx)(u_,{}):(0,$.jsx)(l_,{})}),(0,$.jsx)(z_,{onClick:A.close,title:k(`close`),type:`button`,children:(0,$.jsx)(s_,{})})]})]})}function f_(e){return e.kind===`files`&&(!N(e.path)||d(e.path))}function p_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ye,{size:13});case`settings`:return(0,$.jsx)(Yt,{size:13});case`recycle`:return(0,$.jsx)(lt,{size:13});default:return e.archive?(0,$.jsx)(U,{size:13}):(0,$.jsx)(m_,{place:e.place})}}function m_({place:e}){return e?(0,$.jsx)(os,{place:e,size:13}):(0,$.jsx)(B,{size:13})}var h_=W.header`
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
`,g_=W.span`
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
`,__=W.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,v_=W.div`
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
`,y_=W.div`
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
`,b_=W.button`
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
`,x_=W.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,S_=W.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,C_=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,w_=W.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,T_=W.div`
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
    ${Qt}
`,E_=W.button`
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
`,D_=W.button`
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
`,O_=W.button`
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
`,k_=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,A_=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,j_=W.span`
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
`,M_=W.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,N_=W.button`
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
`,P_=W.div`
    flex: 1;
    min-width: 28px;
`,F_=W.div`
    display: flex;
    flex-shrink: 0;
`,I_=W.button`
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
`,L_=W.button`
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
`,R_=W.button`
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
`,z_=W(R_)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function B_(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Va.createPortal)((0,$.jsx)(V_,{tooltip:e}),document.body):null}function V_({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(H_,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(U_,{children:e.text}),e.shortcut&&(0,$.jsx)(W_,{children:e.shortcut})]})}var H_=W.div`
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
    ${Gt}
`,U_=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,W_=W.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,G_=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function K_(e){return`"${e.replaceAll(`"`,``)}"`}function q_(e){let t=document.documentElement.style;for(let n of G_){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${K_(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function J_(){return H.available?(await H.request(`app.fonts`)).fonts??[]:[]}var Y_=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],X_=`yafm.recycle.columns`,Z_=`yafm.recycle.preview`,Q_=`yafm.recycle.mode`,$_=`yafm.recycle.gridSize`,ev=`yafm.recycle.iconSize`;function tv(){let e=fi(X_),t=Y_.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function nv(e){oi(X_,e)}function rv(){return fi(Z_)??!0}function iv(e){oi(Z_,e)}function av(){return fi(Q_)===`grid`?`grid`:`list`}function ov(e){oi(Q_,e)}function sv(){return ci($_,148)}function cv(e){di($_,e)}function lv(){return ci(ev,18)}function uv(e){di(ev,e)}function dv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=V(),a=(0,Y.useRef)(null);return Ha({onCancel:r,onConfirm:n,initialFocus:a}),(0,Va.createPortal)((0,$.jsx)(Ti,{$zIndex:4500,children:(0,$.jsxs)(fv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(pv,{children:[(0,$.jsx)(gt,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(mv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(hv,{children:t}),(0,$.jsx)(gv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(_v,{children:[(0,$.jsx)(me,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(vv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var fv=W(wi)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,pv=W(Ci)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,mv=W.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,hv=W.div`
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
`,gv=W.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,_v=W(Ei)`
    margin-top: 4px;
`,vv=W(ae)`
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
`,yv=new Map;function bv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function xv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Sv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=bv(e,t);if(r.length===0)return;let i=yv.get(n);i||(i=new Map,yv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Cv(e){yv.delete(e)}function wv(e,t){let n=yv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=xv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Tv=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Ev(e){return e?e instanceof HTMLInputElement?!Tv.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Dv(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Ev(t))return t;return null}function Ov(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function kv(e){e.focus(),document.execCommand(`delete`)}function Av(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function jv(){let e=V(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Dv(e.target)??Dv(document.activeElement),r=t?Ov(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(ct,{size:14}),disabled:!t.cuttable,onSelect:()=>{gi(t.text),r&&kv(r)}},{label:e(`copy`),icon:(0,$.jsx)(Ze,{size:14}),disabled:!i,onSelect:()=>void gi(t.text)},{label:e(`paste`),icon:(0,$.jsx)(It,{size:14}),onSelect:()=>void Hi().then(e=>{r&&e&&Av(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>void gi(t.text)}];return(0,$.jsx)(xi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Mv=W.button`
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
`,Nv=W.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Pv=`modulepreload`,Fv=function(e){return`/`+e},Iv={},Lv=function(e){return e.pathname.endsWith(`.css`)},Rv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},zv=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Fv(t,n);let r=s(t),i=Lv(r);return Rv(Iv,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Pv,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Bv=(0,Y.lazy)(()=>zv(()=>import(`./OverviewView-NEZ2tLSP.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),Vv=(0,Y.lazy)(()=>zv(()=>import(`./SettingsView-CpjzhF5k.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),Hv=(0,Y.lazy)(()=>zv(()=>import(`./GalleryView-DvmgkroG.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),Uv=(0,Y.lazy)(()=>zv(()=>import(`./RecycleView-DDVKhCYB.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),Wv=(0,Y.lazy)(()=>zv(()=>import(`./HistoryView-CnFBe2nd.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),Gv=0,Kv=new Set;function qv(e){Kv.add(e),H.send({type:`app.navigate.done`,payload:{path:e}})}var Jv=20,Yv=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Xv=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Zv(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var Qv=4e3,$v=2e4,ey=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ty(e){return e.history[e.index]??Dd(`home`)}function ny(e){return Od(ty(e))??`files`}function ry(e){let t=ty(e);return Od(t)?``:e.listing?.path||t}function iy(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||ny(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function ay(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function oy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Nn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Nn().gridSize,sort:e.view?.sort??Nn().sort,sortDescending:e.view?.sortDescending??Nn().sortDescending,columns:t.columns??Nn().columns??[]}}function sy(e=Dd(`home`)){return Gv+=1,{id:`tab-${Gv}`,listing:null,loading:!Od(e),error:null,history:[e],index:0,fresh:!0,view:null}}function cy(e){let t=Ge(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function ly(e){return N(e)?Ln(e):void 0}function uy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return Je(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:l(n)})}function dy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function fy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function py(){let e=V(),[t,n]=(0,Y.useState)(()=>[sy()]),[i,a]=(0,Y.useState)(()=>t[0].id),[o,s]=(0,Y.useState)(()=>new Set([t[0].id])),c=(0,Y.useRef)(t[0].id),[l,u]=(0,Y.useState)([]),[f,p]=(0,Y.useState)([]),[h,g]=(0,Y.useState)(null),[v,y]=(0,Y.useState)(null),[b,ee]=(0,Y.useState)(null),[C,te]=(0,Y.useState)(()=>{let e=ci(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[T,ne]=(0,Y.useState)([]),[E,re]=(0,Y.useState)([]),[ie,ae]=(0,Y.useState)(null),[oe,se]=(0,Y.useState)(null),[ce,D]=(0,Y.useState)(null),le=Xe(),O=ar(),[k,de]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(br(e=>de(e)),()=>br(null)),[]),(0,Y.useEffect)(()=>{if(!k)return;let t=null,n=!0;return Zi(k.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:Qi(e)},()=>void 0),()=>{n=!1,Qi(t)}},[k]);let[fe,pe]=(0,Y.useState)(pi),[me,he]=(0,Y.useState)(0),[ge,ve]=(0,Y.useState)(0),[ye,be]=(0,Y.useState)(0),[j,xe]=(0,Y.useState)(null),Se=(0,Y.useRef)(0),[M,Ce]=(0,Y.useState)(pi),[Te,Ee]=(0,Y.useState)(0),[De,Oe]=(0,Y.useState)(0),[ke,Ae]=(0,Y.useState)(0),[je,Me]=(0,Y.useState)(0),Ne=(0,Y.useRef)(je);Ne.current=je;let[Pe,P]=(0,Y.useState)([]),[Ie,Le]=(0,Y.useState)(10),[F,Re]=(0,Y.useState)(null),ze=bt(we(F?.themeMode)),Be=(0,Y.useMemo)(()=>(F?.favorites??[]).map(e=>_(e.path)),[F?.favorites]),[He,We]=(0,Y.useState)(0),[I,qe]=(0,Y.useState)(()=>qr()),[Ye,Qe]=(0,Y.useState)(0),[$e,et]=(0,Y.useState)(0),[tt,nt]=(0,Y.useState)(0),[rt,it]=(0,Y.useState)(!0),[at,ot]=(0,Y.useState)(()=>{let e=ci(`yafm.preview.width`,320);return e>=220?e:320}),[L,R]=(0,Y.useState)(null),[st,ct]=(0,Y.useState)(null),[ut,dt]=(0,Y.useState)({kind:null,info:null}),[ft,pt]=(0,Y.useState)(`primary`),[ht,gt]=(0,Y.useState)(null),[z,vt]=(0,Y.useState)(null),[B,xt]=(0,Y.useState)(null),[wt,Tt]=(0,Y.useState)(null),[Et,Ot]=(0,Y.useState)(null),[kt,jt]=(0,Y.useState)({primary:0,secondary:0}),[Mt,Nt]=(0,Y.useState)({primary:null,secondary:null}),[Pt,Ft]=(0,Y.useState)(null),[It,Bt]=(0,Y.useState)([]),[Ut,Gt]=(0,Y.useState)({}),[Kt,Jt]=(0,Y.useState)(!1),[W,Xt]=(0,Y.useState)(null),Zt=(0,Y.useRef)(null),[Qt,$t]=(0,Y.useState)(null),[en,nn]=(0,Y.useState)(null),rn=(0,Y.useRef)([]),cn=(0,Y.useRef)([]),[gn,vn]=(0,Y.useState)([]),[yn,xn]=(0,Y.useState)([]),[En,kn]=(0,Y.useState)(!1),[Mn,Pn]=(0,Y.useState)(tv),[zn,Bn]=(0,Y.useState)(rv),[Un,Wn]=(0,Y.useState)(av),[Kn,$n]=(0,Y.useState)(sv),[er,tr]=(0,Y.useState)(lv),rr=(0,Y.useCallback)(e=>{Pn(e),nv(e)},[]),ir=(0,Y.useCallback)(e=>{Bn(e),iv(e)},[]),or=(0,Y.useCallback)(e=>{e.mode&&(Wn(e.mode),ov(e.mode)),e.gridSize!==void 0&&($n(e.gridSize),cv(e.gridSize)),e.iconSize!==void 0&&(tr(e.iconSize),uv(e.iconSize))},[]),sr=(0,Y.useMemo)(()=>En?new Set(yn.map(e=>e.path)):new Set,[yn,En]),[G,lr]=(0,Y.useState)(!1),[ur,dr]=(0,Y.useState)([]),[fr,mr]=(0,Y.useState)(null),hr=(0,Y.useRef)(0),[gr,_r]=(0,Y.useState)(()=>{let e=fi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?ay({x:e.x,y:e.y}):ay({x:Math.max(20,window.innerWidth-340),y:110})}),yr=(0,Y.useCallback)(()=>{_r(e=>ay(e)),lr(!0)},[]),K=t.find(e=>e.id===i)??t[0],q=ny(K),Or=ty(K),kr=ry(K),Ar=q===`files`?K.listing?.parent??S(kr):null,jr=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Pr=q===`files`&&jr!==void 0,Fr=jr?ry(jr):``,zr=jr?jr.listing?.parent??S(Fr):null,Vr=Pr&&jr&&ft===`secondary`?jr:K,Hr=F?.defaultView??Nn(),Ur=oy(Vr,Hr);(0,Y.useEffect)(()=>{Fe(F?.accentColor,F?.secondaryColor,ze)},[F?.accentColor,F?.secondaryColor,ze]),(0,Y.useEffect)(()=>{q_(F?.fonts)},[F?.fonts]),(0,Y.useEffect)(()=>{Ke(F?.timeFormat,F?.timeFormatPattern),Ve(F?.relativeTime,F?.relativeTimeWindowMinutes)},[F?.timeFormat,F?.timeFormatPattern,F?.relativeTime,F?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!F?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[F?.backgroundSource]),(0,Y.useEffect)(()=>(Hn(e=>new Promise(t=>{mr({id:++hr.current,prompt:e,resolve:t})})),()=>Hn(null)),[]),(0,Y.useEffect)(()=>{pt(`primary`)},[i]),(0,Y.useEffect)(()=>{Ce(pi),Oe(0),Ae(0)},[q]),(0,Y.useEffect)(()=>{Oe(0)},[M.query,M.matchCase,M.regex]),(0,Y.useEffect)(()=>{Oe(e=>ke===0?0:Math.min(e,ke-1))},[ke]);let Wr=Ur.columns.includes(`linkCount`),Zr=(0,Y.useMemo)(()=>{let e={},t=Gr(F),n={};for(let[e,t]of Object.entries(F?.placeNames??{}))n[_(e)]=t;for(let t of T)e[_(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=_(t),i=T.find(e=>_(e.path)===r);e[r]={name:n[r]??i?.name??(Ge(t)||t),path:t,kind:`folder`,icon:i?.icon??F?.placeIcons?.[t]??null}}return e},[T,F]),Qr=Sd(),ei=(0,Y.useMemo)(()=>({places:Zr,useIcons:F?.systemIcons===!1}),[Zr,F?.systemIcons]),ti=F?.defaultView?.showImages??Nn().showImages,ni=F?.defaultView?.imageStripHeight??Nn().imageStripHeight,ii=q===`home`?(0,$.jsx)(At,{size:13}):q===`settings`?(0,$.jsx)(Yt,{size:13}):q===`recycle`?(0,$.jsx)(lt,{size:13}):q===`gallery`?(0,$.jsx)(tn,{size:13}):q===`history`?(0,$.jsx)(_t,{size:13}):void 0,ai=fe.open&&fe.query.length>0,si=(0,Y.useDeferredValue)(fe),ui=(0,Y.useMemo)(()=>ai&&Vr.listing?Vr.listing.entries.filter(e=>li(e.isDirectory?oa(ei,e.fullPath,e.name):e.name,si)).map(e=>e.fullPath):[],[ai,si,Vr.listing,ei]);(0,Y.useEffect)(()=>{he(0)},[fe.query,fe.matchCase,fe.regex,Vr.listing?.path]);let mi=ui.length===0?-1:Math.min(me,ui.length-1);(0,Y.useEffect)(()=>{s(e=>e.has(i)?e:new Set([i]))},[i]);let hi=(0,Y.useRef)(null),gi=(0,Y.useRef)(Vr.id);gi.current=Vr.id;let _i=Vr.id,vi=ty(Vr);(0,Y.useEffect)(()=>{let e=hi.current;if(!e)return;let t=t=>Sv(e,t.target,gi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let yi=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=yi.current;yi.current={id:_i,location:vi},e&&e.id===_i&&e.location!==vi&&Cv(_i)},[_i,vi]),(0,Y.useEffect)(()=>{let e=hi.current;if(e)return wv(e,_i)},[_i,vi]);let bi=(0,Y.useCallback)(()=>{pe(e=>({...e,open:!1,query:``})),he(0)},[]),Si=(0,Y.useCallback)(()=>{pe(e=>({...e,open:!0})),ve(e=>e+1)},[]),Ci=(0,Y.useCallback)(()=>{Ce(e=>({...e,open:!0})),Ee(e=>e+1)},[]),wi=(0,Y.useCallback)(()=>{Ce(pi),Oe(0),Ae(0)},[]),Ti=(0,Y.useCallback)(e=>{Oe(t=>ke===0?0:(Math.min(t,ke-1)+e+ke)%ke)},[ke]),Ei=(0,Y.useCallback)(e=>{pe(t=>({...t,open:!0,query:t.open?t.query+e:e})),ve(e=>e+1)},[]),Di=(0,Y.useCallback)(e=>{he(t=>ui.length===0?0:(Math.min(t,ui.length-1)+e+ui.length)%ui.length)},[ui.length]),X=(0,Y.useRef)({tabs:t,activeId:i,activePane:ft});X.current={tabs:t,activeId:i,activePane:ft};let Oi=(0,Y.useRef)(F);Oi.current=F;let ji=(0,Y.useRef)(!1),Mi=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Ni=(0,Y.useRef)(new Map),Pi=(0,Y.useCallback)(e=>{let t=(Ni.current.get(e)??0)+1;return Ni.current.set(e,t),()=>Ni.current.get(e)===t},[]),Fi=(0,Y.useRef)(new Map),Li=(0,Y.useRef)(new Map),Ri=(0,Y.useRef)(new Map),zi=(0,Y.useCallback)((e,t)=>{let n=Ri.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Bi=(0,Y.useCallback)(e=>{let t=Fi.current.get(e.path),n=Li.current.get(e.path),r=zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[zi]),Vi=(0,Y.useCallback)((e,t)=>{H.available&&t&&e===iy(X.current)&&H.send({type:`fs.focus`,payload:{path:t}})},[]),Hi=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&ue(t)))try{let r=(await Vn(t,Wr)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Bi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Wr,Z,Bi]),Q=(0,Y.useCallback)(async(e,t,n=!1)=>{let r=Pi(e);bi(),Vi(e,t);let i=!n||!X.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Z(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&A(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&Hi(e,t,r);let o=t&&ue(t)?await ri(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await jn(t,!0,Wr,Ne.current,t?ly(t):void 0,e,n);if(!r())return;if(o.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Bi(o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!ue(o.path)&&Xn(o.path).then(()=>We(e=>e+1))}catch(i){if(!r())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?ry(a):``,s=S(o),c=Ue(i);if(o&&Jn(c)){let i=_e(o),a=await xa(i,!!Ln(i));if(a){An(i,a),r()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Pi,Wr,Z,Vi,bi,Hi,Bi]),Ui=(0,Y.useRef)(new Set),Wi=(0,Y.useRef)(new Set),Gi=(0,Y.useCallback)((e,t,n)=>Wi.current.has(e)?Ai(t,n):t,[]),Ki=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||ny(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||qi.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(Ui.current.add(i))try{let i=await Tn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,a=>{let o=a.listing;if(!o||!A(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...zi(o.path,i.entries)],c=i.total,l=Gi(e,s,oy(t,Hr));return c>0&&l.length>=c&&Wi.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{Ui.current.delete(i)}},[zi,Z,Gi,Hr]),qi=(0,Y.useRef)(new Set),ta=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&ny(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&qi.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await Tn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(Qv,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(zi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Z(e,r=>{let a=r.listing;return!a||!A(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Wi.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{qi.current.delete(e)}},[zi,Z]),na=(0,Y.useCallback)(async e=>{await ta(e)},[ta]),ia=Vr.id,sa=ny(Vr),ca=Vr.listing?.entries.length??0,la=Vr.listing?.total??0;(0,Y.useEffect)(()=>{fe.open&&fe.query.length!==0&&(sa!==`files`||ca>=la||ta(ia))},[fe.open,fe.query,ia,sa,ca,la,ta]),(0,Y.useEffect)(()=>{if(Ur.mode!==`grid`||sa!==`files`||ca>=la||la>$v||ue(Vr.listing?.path??``))return;let e=window.setTimeout(()=>void ta(ia),300);return()=>window.clearTimeout(e)},[Ur.mode,ia,sa,ca,la,ta,Vr.listing?.path]);let ua=(0,Y.useCallback)((e,t)=>{let n=kd(t);n&&(Od(n)?(bi(),Pi(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Pi,Q,Z,bi]),da=(0,Y.useCallback)(async(e,t,n)=>{if(bi(),Od(t)){Pi(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Pi(e);Vi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{ue(t)||Hi(e,t,r);let n=ue(t)?await ri(t):await jn(t,!0,Wr,Ne.current,ly(t),e);if(!r())return;Z(e,()=>({listing:Bi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=Ue(i);if(Jn(a)){let i=_e(t),a=await xa(i,!!Ln(i));if(a){An(i,a),r()&&da(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:S(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:Ue(i)}))}},[Pi,Wr,Z,Vi,bi,Hi,Bi]),fa=(0,Y.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=X.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...sy(e??Dd(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Od(e)&&Q(c.id,e),c.id},[Q]),pa=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)ny(t)===`files`&&A(ry(t),e)&&Q(t.id,e,!0)},[Q]),ma=(0,Y.useCallback)((e,t)=>{let n=Ge(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>A(t.fullPath,e))&&Z(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>A(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Z]),ha=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&N(t)&&e.add(_(_e(t)))}let n=ha.current.filter(t=>!e.has(t));ha.current=[...e],n.length>0&&mn(n)},[t]);let ga=(0,Y.useCallback)((e,t=!1)=>{t?fa(Dd(e)):ua(X.current.activeId,Dd(e))},[fa,ua]),_a=(0,Y.useCallback)(()=>{let e=Zt.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),va=(0,Y.useCallback)(e=>{let{tabs:t,activeId:r}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,cn.current.push(ty(e)),cn.current.length>Jv&&cn.current.shift());s&&vn([...cn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=sy();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),ba=(0,Y.useCallback)(e=>va([e]),[va]),Sa=(0,Y.useCallback)(()=>{let e=cn.current.pop();if(!e)return;vn([...cn.current]);let t={...sy(e),fresh:!1};n(e=>[...e,t]),a(t.id),ny(t)===`files`&&Q(t.id,ry(t))},[Q]),Ca=(0,Y.useCallback)(e=>{let t=cn.current,r=t[e];if(!r)return;t.splice(e,1),vn([...t]);let i={...sy(r),fresh:!1};n(e=>[...e,i]),a(i.id),ny(i)===`files`&&Q(i.id,ry(i))},[Q]),wa=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let r={...sy(ty(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),ny(r)===`files`&&Q(r.id,ry(r),!0)},[Q]),Ta=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}s(new Set([e])),c.current=e,a(e)}},Ea=(0,Y.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Da=(t,n)=>{let r={id:Zv(),name:t.trim()||e(`group`),color:n??Yv[l.length%Yv.length],collapsed:!1};return u(e=>[...e,r]),r},Oa=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ka=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Aa=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,color:t}:n)),ja=e=>{u(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ma=e=>{u(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Na=e=>{let t=X.current.tabs.filter(t=>t.group===e);u(t=>t.filter(t=>t.id!==e)),t.length>0&&va(t.map(e=>e.id))},Pa=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:Zv(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...sy(ty(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));u(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)ny(e)===`files`&&Q(e.id,ry(e),!0)},Fa=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(p(e=>[...e,{name:t.name,color:t.color,tabs:n.map(ty)}]),u(t=>t.filter(t=>t.id!==e)),va(n.map(e=>e.id)))},Ia=e=>{let t=f[e];if(!t)return;let r={id:Zv(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...sy(e),fresh:!1,group:r.id}));if(i.length!==0){u(e=>[...e,r]),n(e=>[...e,...i]),p(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(ny(e)!==`files`)continue;let t=ry(e);Q(e.id,t,!0),Od(t)||Xn(t).then(()=>We(e=>e+1))}}},La=(e,t)=>{if(!f[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(ty);r.length!==0&&(p(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),va(t))},za=e=>{let t={...sy(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),u(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},Ba=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Va=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Ha=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Ua=(e,t)=>{let n=v;y(null),n&&(n.kind===`rename-group`?ka(n.group,e):Oa(n.tabs,Da(e,t).id))},Wa=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>o.has(e.id)).map(e=>e.id),s=a.includes(n)&&a.length>1?a:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),d=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,$.jsx)(on,{size:14}),onSelect:()=>y({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,$.jsx)(gy,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Oa(s,e.id)}))];d.length>0&&p.push({label:e(`remove_from_group`),icon:(0,$.jsx)(Vt,{size:14}),separatorBefore:!0,onSelect:()=>Oa(s,null)}),f.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(_y,{$color:t.color}),onSelect:()=>La(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>wa(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>Ea(s,!u)}),m.push({label:e(`group`),icon:(0,$.jsx)(Ht,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,$.jsx)(Vt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)ba(e)}}),m},Ga=(e,t,n)=>{o.has(e)||(s(new Set([e])),c.current=e),g({x:t,y:n,tab:e})},Ka=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(on,{size:14}),onSelect:()=>za(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>Pa(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(U,{size:14}),onSelect:()=>Fa(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(Wt,{size:14}),separatorBefore:!0,onSelect:()=>y({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(sn,{size:12}),onSelect:()=>ja(n.id)},{label:e(`color`),icon:(0,$.jsx)(an,{size:16}),children:Yv.map((t,r)=>({label:e(Xv[r]),icon:(0,$.jsx)(gy,{style:{background:t}}),checked:n.color===t,onSelect:()=>Aa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(Vt,{size:14}),separatorBefore:!0,onSelect:()=>Ma(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(lt,{size:14}),danger:!0,onSelect:()=>Na(n.id)}]:[]},qa=(0,Y.useCallback)((e,t=!1)=>{t?fa(e):ua(iy(X.current),e??Dd(`home`))},[ua,fa]),Ya=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),Xa=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,r=e.find(e=>e.id===t);if(!r||ny(r)!==`files`)return;let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){n(e=>e.filter(e=>e.id!==i.id)),Z(t,()=>({splitWith:void 0})),pt(`primary`);return}let a=ry(r),o={...sy(a),hidden:!0};n(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),pt(`primary`)},[Q,Z]),Za=(0,Y.useCallback)(e=>{ot(e),di(`yafm.preview.width`,e)},[]),Qa=(0,Y.useCallback)((e,t,n)=>dt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),$a=(0,Y.useCallback)((e,t)=>Qa(`gallery`,e,t),[Qa]),eo=(0,Y.useCallback)((e,t)=>Qa(`recycle`,e,t),[Qa]),to=(0,Y.useCallback)(e=>nn({tabId:i,kind:q,text:e}),[i,q]),no=Pr?ft===`secondary`?st??L:L??st:L,ro=Pr&&ft===`secondary`?kt.secondary:kt.primary,io=q===`files`?no:ut.kind===q?ut.info:null,ao=q===`files`?ro>1?Je(e,ro,`k_1_item_selected`,`count_items_selected`):void 0:ut.kind===q?ut.note:void 0,oo=(0,Y.useMemo)(()=>q===`files`&&K.listing?uy(e,K.listing):en?.tabId===i&&en.kind===q?en.text:``,[q,K.listing,i,e,en]),so=q===`files`?K.listing?.git??null:null,co=(0,Y.useRef)(null),uo=e=>{e.preventDefault();let t=co.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);te(r),di(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},fo=(e,t,n)=>{t&&gt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},po=(0,Y.useCallback)((e,t)=>{jt(n=>n[e]===t?n:{...n,[e]:t})},[]),mo=(0,Y.useCallback)(e=>po(`primary`,e),[po]),ho=(0,Y.useCallback)(e=>po(`secondary`,e),[po]);(0,Y.useEffect)(()=>{q!==`files`&&jt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let go=(e,t)=>{kt[e]!==0&&Nt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},_o=async(e,t=!1)=>{let n=ht;if(gt(null),!n)return;let r=e===null?await vr(n.directory,t):await Sr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;bi(),Ft(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},vo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===iy(X.current));t&&t.index>0&&da(t.id,t.history[t.index-1],t.index-1)},[da]),yo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===iy(X.current));t&&t.index<t.history.length-1&&da(t.id,t.history[t.index+1],t.index+1)},[da]),bo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===iy(X.current));t&&ny(t)===`files`&&t.listing?.parent&&qa(t.listing.parent)},[qa]),xo=(0,Y.useRef)(null),So=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Co=(0,Y.useCallback)(e=>{e.length!==0&&(dr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),yr())},[yr]),wo=(0,Y.useCallback)(async e=>{let t=await xr(e);t.length!==0&&Co(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Co]),To=(0,Y.useCallback)(e=>{let t=new Set(e);dr(e=>e.filter(e=>!t.has(e.path)))},[]),Eo=(0,Y.useCallback)(async e=>{let t=Oi.current;if(!t)return;let n=await xr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>_(e.path))),i=n.filter(e=>!r.has(_(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Re(a),await Sn(a),Qe(e=>e+1)},[]),Do=(0,Y.useCallback)(async e=>{let t=Oi.current;if(!t)return;let n=new Set(e.map(_)),r=(t.favorites??[]).filter(e=>!n.has(_(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Re(i),await Sn(i),Qe(e=>e+1)},[]),Oo=(0,Y.useCallback)(()=>dr([]),[]),ko=(0,Y.useRef)(-1),Ao=(0,Y.useCallback)(e=>{xn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),kn(e.move),e.entries.length>0&&yr()},[yr]),jo=(0,Y.useCallback)(async()=>{if(H.available)try{let e=await Er();ko.current=e.sequence,Ao(e)}catch{}},[Ao]),Mo=(0,Y.useCallback)(async e=>{e.length!==0&&await Tr(e,!1)&&await jo()},[jo]),No=(0,Y.useRef)(ur);No.current=ur;let Po=(0,Y.useRef)(G);Po.current=G;let Fo=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=F?.trayAutoShow??hn().trayAutoShow,t=t=>{e&&lc(t)&&(Po.current||(Fo.current=!0),yr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Fo.current&&window.setTimeout(()=>{Fo.current&&No.current.length===0&&lr(!1),Fo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[yr,F?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>_r(e=>ay(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Lo=(0,Y.useCallback)(async()=>{let e=No.current;if(e.length>0){let t=await xr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));dr(e=>e.filter(e=>n.has(e.path)))}await jo()},[jo]),Ro=(0,Y.useCallback)(()=>{Lo(),nt(e=>e+1),So()},[Lo,So]),zo=(0,Y.useCallback)(e=>{let t=ay(e);_r(t),oi(`yafm.tray.position`,t)},[]),Bo=(0,Y.useCallback)(()=>{Fo.current=!1,G?lr(!1):yr()},[yr,G]),Vo=(0,Y.useCallback)(async(t,n,r)=>{let i=await nr(t,n,r);if(i.cancelled)return;if(!i.ok){ya(i.error??e(`the_files_could_not_be_transferred`));return}r&&To(t),nt(e=>e+1),So(),jo();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===iy({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&A(ry(c),n)&&(Se.current+=1,xe({directory:n,paths:i.created,token:Se.current}))},[So,jo,To]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Ji(),t=n&&e.some(e=>{let t=rn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});rn.current=e,Bt(e),t&&Jt(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),H.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Ho=(0,Y.useCallback)(()=>{Yi().then(()=>Ji().then(e=>{rn.current=e,Bt(e)},()=>void 0))},[]),Uo=(0,Y.useCallback)(e=>{Xi(e)},[]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{$i().then(Gt,()=>void 0)};return e(),Ii(`fs.busy.changed`,t=>{t?.entries?Gt(ea(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Er();if(!e||t.sequence===ko.current)return;ko.current=t.sequence,Ao(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Ao]);let Wo=(0,Y.useCallback)(async e=>{let t=e?await cr():await pr();t.ok?(nt(e=>e+1),So()):t.error&&!t.error.startsWith(`Nothing to`)&&ya(t.error)},[So]),Go=(0,Y.useRef)(Wr);(0,Y.useEffect)(()=>{Go.current!==Wr&&(Go.current=Wr,So())},[Wr,So]);let Ko=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||ny(r)!==`files`)return;let i=ry(r),a=Oi.current?.defaultView??Nn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Nn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Nn().gridSize,sort:r.view?.sort??Nn().sort,sortDescending:r.view?.sortDescending??Nn().sortDescending,...t};Z(e,()=>({view:o})),xo.current!==null&&window.clearTimeout(xo.current),xo.current=window.setTimeout(()=>{xo.current=null,Fn(i,o)},250)},[Z]),qo=(0,Y.useCallback)(e=>{Ko(iy(X.current),e)},[Ko]),Jo=(0,Y.useCallback)(e=>{let t=Oi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Nn(),columns:e}};Re(n),Sn(n)},[]),Yo=(0,Y.useCallback)(e=>{let t=Oi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Nn(),showImages:e}};Re(n),Sn(n)},[]),Xo=(0,Y.useCallback)(e=>{let t=Oi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Nn(),imageStripHeight:e}};Re(n),Sn(n)},[]),Zo=(0,Y.useCallback)(e=>{let t=Oi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Nn(),gridSize:e.gridSize}};Re(n),Sn(n)},[]),Qo=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||ny(i)!==`files`||!i.listing)return;let a=ry(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),fn(a,t,n,r)},[Z]),$o=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=oy(n,Oi.current?.defaultView??Nn());Ko(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,ry(n),!0)},[Ko,Q]),es=(0,Y.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),ts=(0,Y.useCallback)(()=>{Yn().then(ne,()=>ne([]))},[]),ns=(0,Y.useCallback)(e=>{p(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(kd).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...sy(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),u(l);let d=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),f=s[d].group;if(f&&l.some(e=>e.id===f&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(d=e)}a(s[d].id);let m=s[d];return(ny(m)===`files`?Q(m.id,ry(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&ny(e)===`files`&&Q(e.id,ry(e),!0)}),!0},[Q]),rs=(0,Y.useCallback)(e=>{let t=Mi.current;if(Mi.current=[],t.length===0)return;let n=t.filter(e=>!Kv.has(e));for(let e of t)n.includes(e)||qv(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ua(r[0].id,n[0]),qv(n[0]);for(let e of n.slice(1))fa(e,!0,!1),qv(e);return}let i=n.map(e=>{let t=fa(e,!0,!1);return qv(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[fa,ua]),is=(0,Y.useCallback)(()=>{pn().then(e=>{Re(e),Le(e.recentLimit);let t=Br(e.shortcuts);qe(t),$r(Rr(t,`openInNewTab`)),Qe(e=>e+1),ji.current||(ji.current=!0,rs(ns(e)))},()=>{Le(10),ji.current=!0,rs(!1)})},[rs,ns]),as=(0,Y.useCallback)(()=>{Qn().then(P,()=>P([]))},[]),os=(0,Y.useCallback)(()=>{Rn().then(re,()=>re([]))},[]),ss=t.filter(e=>!e.hidden),cs=ss.map(ty),ls=Math.max(ss.findIndex(e=>e.id===i),0),us=ss.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),ds=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:ss.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),fs=JSON.stringify([cs,ls,us,ds,f]);(0,Y.useEffect)(()=>{if(!F)return;let e=(F.pinnedTabs?.length??0)>0||(F.tabGroups?.length??0)>0||(F.savedTabGroups?.length??0)>0;if(!F.restoreTabs&&!e&&us.length===0&&ds.length===0&&f.length===0)return;let t=setTimeout(()=>void bn(cs,ls,us,ds,f),700);return()=>clearTimeout(t)},[fs,F?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&ny(n)===`files`&&Q(n.id,ry(n),!0),ts(),is(),os(),mt().then(ae,()=>ae(null))},[Q,ts,is,os]),(0,Y.useEffect)(()=>{if(un().then(se,()=>se(null)),H.available)return Ii(`update.checked`,()=>{un().then(se,()=>se(null))})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let t=Ii(`share.pair.request`,e=>{e.requestId&&e.code&&ee({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Ii(`share.pair.code`,t=>{t.code&&ya(e(`pairing_code_code`,{code:t.code}))}),r=Ii(`share.pair.result`,t=>{t.ok===!1&&ya(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(os,3e4);return()=>clearInterval(e)},[os]),(0,Y.useEffect)(()=>{q===`home`&&(as(),os())},[q,K.id,as,os]),(0,Y.useEffect)(()=>{if(H.available)return Ii(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Cn(t).then(e=>{Object.keys(e).length!==0&&(fy(Ri.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=H.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>H.send({type:`app.ready`}),200)});return H.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(H.available)return Ii(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&Kv.has(t)?qv(t):r&&!ji.current?Mi.current.includes(t)||Mi.current.push(t):(r&&n.length===1&&n[0].fresh?ua(n[0].id,t):Od(t)?ua(iy(X.current),t):fa(t,!0,!1),r&&qv(t))})},[ua,fa]),(0,Y.useEffect)(()=>{if(H.available)return Ii(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;wn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(dy(Fi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(dy(Li.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(Kr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),vo();return}if(e.key===`BrowserForward`){e.preventDefault(),yo();return}if(e.key===`Escape`&&fe.open){e.preventDefault(),bi();return}let t=Nr(e);if(J(I,`closeTab`,t)&&(e.preventDefault(),ba(iy(X.current))),J(I,`newTab`,t)&&(e.preventDefault(),fa()),J(I,`reopenTab`,t)&&(e.preventDefault(),Sa()),J(I,`goBack`,t)&&(e.preventDefault(),vo()),J(I,`goForward`,t)&&(e.preventDefault(),yo()),J(I,`goUp`,t)&&(e.preventDefault(),bo()),J(I,`find`,t)&&(e.preventDefault(),q===`files`?Si():Ci()),J(I,`location`,t)&&(e.preventDefault(),et(e=>e+1)),J(I,`home`,t)){e.preventDefault();let t=T.find(e=>e.kind===`home`)?.path;t&&qa(t)}J(I,`iconsView`,t)&&(e.preventDefault(),q===`files`&&qo({mode:`grid`})),J(I,`detailsView`,t)&&(e.preventDefault(),q===`files`&&qo({mode:`list`})),J(I,`nextTab`,t)&&(e.preventDefault(),Ya(1)),J(I,`previousTab`,t)&&(e.preventDefault(),Ya(-1)),J(I,`hidden`,t)&&(e.preventDefault(),_n().then(()=>{nt(e=>e+1),So()})),J(I,`undo`,t)&&(e.preventDefault(),Wo(!0)),J(I,`redo`,t)&&(e.preventDefault(),Wo(!1)),J(I,`statusCenter`,t)&&(e.preventDefault(),Xt(null),Jt(e=>!e)),J(I,`historyPanel`,t)&&(e.preventDefault(),Jt(!1),Xt(e=>e===`history`?null:`history`)),J(I,`sharePanel`,t)&&(e.preventDefault(),Jt(!1),Xt(e=>e===`share`?null:`share`)),J(I,`closedTabsPanel`,t)&&(e.preventDefault(),Jt(!1),Xt(e=>e===`closedTabs`?null:`closedTabs`)),J(I,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(Jt(!1),Xt(e=>e===`view`?null:`view`))),J(I,`fileTray`,t)&&(e.preventDefault(),Bo()),J(I,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&it(e=>!e)),J(I,`overview`,t)&&(e.preventDefault(),Xt(null),Jt(!1),ga(`home`)),J(I,`recycleBin`,t)&&(e.preventDefault(),Xt(null),Jt(!1),ga(`recycle`)),J(I,`gallery`,t)&&(e.preventDefault(),Xt(null),Jt(!1),ga(`gallery`)),J(I,`settings`,t)&&(e.preventDefault(),Xt(null),Jt(!1),ga(`settings`)),J(I,`sidebar`,t)&&(e.preventDefault(),_a()),J(I,`splitView`,t)?(e.preventDefault(),Xa()):Object.keys(I).some(e=>e!==`openInNewTab`&&J(I,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Ei(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[I,q,fe.open,ba,Sa,fa,vo,yo,bo,Si,Ci,bi,Ei,qo,Ya,qa,T,So,Wo,Xa,ga,_a,Bo]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),vo()):(e.button===4||e.button===9)&&(e.preventDefault(),yo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[vo,yo]),(0,Y.useEffect)(()=>{if(H.available)return Ii(`app.navigation`,e=>{switch(e?.direction){case`back`:vo();break;case`forward`:yo()}})},[vo,yo]);let ps=(0,Y.useMemo)(()=>{let e=new Set;for(let n of t){if(ny(n)!==`files`)continue;let t=ry(n);if(t&&!ue(t)){if(N(t)){let n=S(_e(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),ms=ps.join(`\0`);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>H.send({type:`fs.watch`,payload:{paths:ps,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ms,i]);let hs=ny(Vr)===`files`?ry(Vr):``;(0,Y.useEffect)(()=>{H.available&&H.send({type:`fs.focus`,payload:{path:hs||null}})},[hs]);let gs=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||ny(n)!==`files`||n.loading)return;let r=ry(n);r&&Q(n.id,r,!0)},[Q]),_s=(0,Y.useRef)(new Map),vs=(0,Y.useRef)(i);(0,Y.useEffect)(()=>{if(vs.current===i)return;vs.current=i;let e=Date.now();e-(_s.current.get(i)??0)<1e3||(_s.current.set(i,e),gs())},[i,gs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{document.visibilityState===`visible`&&gs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[gs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(ny(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=ry(r);t&&ue(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let ys=(0,Y.useCallback)((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(ny(r)!==`files`||!i||!A(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>A(t.fullPath,e.path)))){n=!1;continue}let a=oy(r,Hr);Z(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>A(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(ki(i,l,a),0,l),(n.total??0)>i.length&&Wi.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Z,Hr]);(0,Y.useEffect)(()=>{if(H.available)return Ii(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&ys(t,e.entries))return;let n=X.current.tabs.filter(e=>ny(e)===`files`&&A(ry(e),t)),r=X.current.tabs.filter(e=>{let n=ry(e);return ny(e)===`files`&&n.length>0&&N(n)&&A(_e(n),t)});if(n.length!==0||r.length!==0){qn(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?ry(n):``;n&&ny(n)===`files`&&!n.loading&&N(r)&&A(_e(r),t)&&Q(e.id,r,!0)}n.length!==0&&jn(t,!0,Wr,0,void 0,void 0,!0).then(e=>{let t=t=>Bi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=X.current.tabs.find(e=>e.id===n);a&&ny(a)===`files`&&A(ry(a),e.path)&&(a.loading?i>1&&r(n,i-1):Z(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=X.current.tabs.find(e=>e.id===i.id);n&&ny(n)===`files`&&A(ry(n),e.path)&&(n.loading?r(i.id,10):Z(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[Wr,Q,Z,ys,Bi]);let bs=K.index>0,xs=K.index<K.history.length-1,Ss=(e,t)=>{let n=oy(e,Hr),r=e.listing?.path??e.history[e.index]??``,i=N(r),a=i&&d(r);return(0,$.jsx)(Vc,{platform:ie?.platform,busyPaths:Ut,confirmDelete:F?.confirmDelete??hn().confirmDelete,cutPaths:sr,previewVideoAudio:F?.previewVideoAudio??hn().previewVideoAudio,previewVideoAutoplay:F?.previewVideoAutoplay??hn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?R:ct,onActivate:()=>pt(t?`primary`:`secondary`),enableShortcuts:!Pr||(t?ft===`primary`:ft===`secondary`),error:e.error,find:e.id===Vr.id?{...fe,currentPath:mi<0?null:ui[mi]}:void 0,selectMatchesToken:e.id===Vr.id?ye:0,selectRequest:e.id===Vr.id?j:null,imageStripHeight:ni,listing:e.listing,loading:e.loading,onImageStripHeight:Xo,readOnly:i&&!a||ue(e.listing?.path??``),onOpen:(t,n)=>{n?fa(t):Q(e.id,t)},onOpenFile:(t,n)=>{ue(t)?Xr(t).catch(e=>void ya(Ue(e))):w(t)?F?.archiveHandler??hn().archiveHandler?n?fa(t):Q(e.id,t):Zn(t):N(t)?(async()=>{let e=await Dn(t,Ne.current,ly(t));if(!e.path&&Jn(e.error)){let n=_e(t),r=Ln(n);r&&On(n);let i=await xa(n,!!r);i&&(An(n,i),e=await Dn(t,Ne.current,i))}e.path?Zn(e.path):e.error&&ya(e.error)})():Zn(t)},onRefresh:()=>{let t=e.listing?.path;t&&pa(t)},onLoadMore:()=>void Ki(e.id),onLoadRest:()=>void ta(e.id),onEnsureComplete:()=>void na(e.id),onRename:ma,onSelectionCountChange:t?mo:ho,onSetTags:(t,n,r)=>Qo(e.id,t,n,r),selectionMenuRequest:t?Mt.primary:Mt.secondary,onSort:t=>$o(e.id,t),onPaste:Ro,onClipboardChanged:()=>void jo(),onTransfer:Vo,onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Be,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),openOnSingleClick:F?.openOnSingleClick??hn().openOnSingleClick,pendingRename:Pt&&t===(ft===`primary`)&&A(Pt.directory,e.listing?.path??``)?Pt.path:null,pendingRenameToken:Pt?.token??0,refreshToken:tt,shortcuts:I,showCheckboxes:F?.showCheckboxes??hn().showCheckboxes,showImages:ti,view:n})},Cs=fe.open&&(0,$.jsx)(om,{current:mi,focusToken:ge,matchCase:fe.matchCase,mode:fe.mode,onClose:bi,onMatchCase:()=>pe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>pe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Di(1),onPrevious:()=>Di(-1),onQuery:e=>pe(t=>({...t,query:e})),onRegex:()=>pe(e=>({...e,regex:!e.regex})),query:fe.query,regex:fe.regex,total:ui.length,onSelectMatches:ui.length>0?()=>be(e=>e+1):void 0}),ws=q===`files`&&N(kr),Ts=ws&&d(kr),Es=ws&&K.listing?.archiveEncrypted===!0,Ds=async(e,t,n=!1)=>{let r=_e(e),i=await Gn(r,t,Ne.current,ly(r),n);if(!i.ok&&Jn(i.error)){let e=Ln(r);e&&On(r);let a=await xa(r,!!e);a&&(An(r,a),i=await Gn(r,t,Ne.current,a,n))}return i.cancelled||i.ok?null:i.error??``},Os=async(e,t)=>{let n=S(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=A(e,kr)?K.listing?.entries??[]:(await jn(e,!1,!1,Ne.current,ly(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${cy(e)}`:n},ks=async(t,n)=>{let r=n.endsWith(`-delete`),i=r?n.slice(0,-7):n,a=t.map(_e),o=[];if(i===`choose`){let e=S(a[0]),t=e?await Ir(e):null;if(!t)return;for(let e of a)o.push({archive:e,target:t})}else for(let e of a){let t=await Os(e,i);t&&o.push({archive:e,target:t})}let s=[];for(let{archive:e,target:t}of o){let n=await Ds(e,t,r);n!==null&&s.push(n.length>0&&o.length>1?`${Ge(e)}: ${n}`:n)}dn();for(let e of new Set([...o.map(e=>e.target),kr]))pa(e);if(s.length>0){ya(`${e(`could_not_extract_the_archive`)}\n${s.join(`
`)}`);return}let c=r&&N(kr)?o.find(e=>A(_e(kr),e.archive)):void 0;if(c){let e=S(c.archive)??kr;Z(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},As=async(e,t)=>{await ks([e],t)},js=async(t,n,r)=>{let i=await Dr(t,n,r);i.ok?r&&!i.pinned&&ya(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ya(i.error??e(`could_not_add_the_shortcut`))},Ms=async t=>{await In(t)?(r(t),Q(K.id,t)):ya(e(`this_file_could_not_be_opened_as_an_archive`))},Ns=async e=>{ws&&await As(kr,e)},Ps=async()=>{ws&&await As(kr,`choose`)},Fs=e=>{let t=Number(e);Me(t),Ne.current=t,ws&&Q(K.id,kr,!0)},Is=q===`home`&&!!F?.overviewBanner,Ls=(0,$.jsxs)(by,{children:[(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goBack),disabled:!bs,onClick:e=>{K.index>0&&Jr(e)?fa(K.history[K.index-1]):vo()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(zt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goForward),disabled:!xs,onClick:e=>{K.index<K.history.length-1&&Jr(e)?fa(K.history[K.index+1]):yo()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goUp),disabled:q!==`files`||!Ar,onClick:e=>{Ar&&(Jr(e)?fa(Ar):qa(Ar))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Ct,{})}),(0,$.jsx)(pm,{focusToken:$e,icon:ii,label:q===`files`?void 0:e(Cd[q]),onContextMenu:q===`files`?(e,t,n)=>Tt({x:t,y:n,path:e}):void 0,onNavigate:qa,path:q===`files`?kr:Or}),q===`files`&&(!ws||Ts)&&(0,$.jsx)(Sy,{onClick:e=>fo(e,kr,()=>void Q(K.id,kr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(on,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.find),onClick:()=>q===`files`?Si():Ci(),title:e(`search`),type:`button`,children:(0,$.jsx)(ln,{})}),q===`files`&&kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(Sy,{onClick:e=>go(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(qt,{})})]}),(0,$.jsx)(`span`,{ref:$t,style:{display:`contents`}}),ws&&(0,$.jsxs)(Cy,{children:[(0,$.jsx)(Nv,{}),Es&&(0,$.jsxs)(wy,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Dt,{size:12}),e(`encrypted`)]}),(0,$.jsx)(Sy,{onClick:()=>void Ps(),onContextMenu:e=>{e.preventDefault(),vt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(U,{})}),(0,$.jsx)(m,{icon:(0,$.jsx)(yt,{size:15}),onChange:Fs,options:ey.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(ey.find(e=>e.value===String(je))?.label??`auto`)}`,value:String(je)})]})]}),Rs=M.open?{...M,index:De}:null,zs=t=>{let n=Od(t);return n?e(Cd[n]):x(t,Qr)??oa(ei,t,jd(t)||e(`files`))},Bs=(0,Y.useMemo)(()=>({columns:Mn,gridSize:Kn,iconSize:er,mode:Un,sort:`name`,sortDescending:!1}),[Mn,Kn,er,Un]),Vs=(0,Y.useMemo)(()=>({...Ur,columns:[],mode:`grid`}),[Ur]),Hs=(0,Y.useMemo)(()=>q===`recycle`?{columnList:Y_,columns:Mn,defaults:Nn(),global:!1,onChange:or,onColumns:rr,onShowImages:ir,resetSizes:{iconSize:18},resetWidths:!1,showImages:zn,view:Bs}:q===`gallery`?{columnsPanel:!1,defaults:Nn(),listIconSize:!1,modeSwitch:!1,onChange:Zo,view:Vs}:{defaults:Nn(),onChange:qo,onColumns:Jo,onShowImages:Yo,showImages:ti,view:Ur},[q,Mn,zn,Bs,rr,ir,or,Vs,Zo,Ur,qo,Jo,ti,Yo]);return(0,$.jsx)(ra,{value:ei,children:(0,$.jsxs)(my,{$rounded:le,children:[(0,$.jsx)(Nd,{settings:F,theme:ze}),(0,$.jsx)(d_,{activeId:K.id,closedTabs:gn,groups:l.map(e=>({...e,count:ss.filter(t=>t.group===e.id).length})),selectedTabs:o,onClose:ba,onGroupContextMenu:(e,t,n)=>g({x:t,y:n,group:e}),onNewTab:()=>fa(),onReorder:es,onReorderGroup:Ba,onReorderGroupToEnd:Ha,onReorderToEnd:Va,savedGroups:f.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Ia,onOpenHistory:e=>ga(`history`,e),onRestoreClosed:Ca,onTabContextMenu:Ga,onTabSelect:Ta,onToggleGroup:ja,onTransferToTab:Vo,onSelect:a,viewMenu:Hs,tasks:It,onClearTasks:Ho,onCancelTask:Uo,activityOpen:Kt,onActivityOpenChange:Jt,panel:W,onPanelChange:Xt,trayCount:ur.length+yn.length,trayVisible:G,onToggleTray:Bo,split:Pr,canSplit:q===`files`,onToggleSplit:Xa,details:rt,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>it(e=>!e),currentFolder:q===`files`&&!ue(kr)?kr:``,shortcuts:I,tabs:t.filter(e=>!e.hidden).map(n=>{let r=ny(n),i=ry(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?ry(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?aa(ei,i):void 0,archive:r===`files`&&N(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?x(i,Qr)??oa(ei,i,Ge(i)||e(`files`)):e(Cd[r]),partner:a?{title:x(o,Qr)??oa(ei,o,Ge(o)||e(`files`)),place:aa(ei,o)}:void 0}})}),(0,$.jsxs)(hy,{children:[(0,$.jsx)(Om,{activeKind:q,asideRef:Zt,currentPath:q===`files`?Or:``,drives:E,historyVersion:He,onNavigate:qa,onOpenView:ga,homePath:T.find(e=>e.kind===`home`)?.path??``,places:T,recent:Pe,recentLimit:Ie,version:Ye}),(0,$.jsxs)(vy,{ref:hi,children:[(0,$.jsxs)(Ay,{children:[(0,$.jsxs)(jy,{children:[q!==`files`&&(Is?(0,$.jsx)(xy,{children:Ls}):Ls),(0,$.jsx)(yy,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[q!==`files`&&M.open&&(0,$.jsx)(om,{current:De,focusToken:Te,matchCase:M.matchCase,mode:M.mode,onClose:wi,onMatchCase:()=>Ce(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ce(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ti(1),onPrevious:()=>Ti(-1),onQuery:e=>Ce(t=>({...t,query:e})),onRegex:()=>Ce(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:M.query,regex:M.regex,total:ke,onSelectMatches:q===`gallery`||q===`recycle`?()=>be(e=>e+1):void 0}),q===`files`?Pr&&jr?(0,$.jsxs)(Ey,{ref:co,children:[(0,$.jsxs)(Dy,{style:{flex:C},children:[(0,$.jsxs)(Ty,{$active:ft===`primary`,onPointerDown:()=>pt(`primary`),children:[(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goBack),disabled:!bs,onClick:e=>{let t=K.index-1;t<0||(Jr(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(zt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goForward),disabled:!xs,onClick:e=>{let t=K.index+1;t>=K.history.length||(Jr(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goUp),disabled:!Ar,onClick:e=>{Ar&&(Jr(e)?fa(Ar):Q(K.id,Ar))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Ct,{})}),(0,$.jsx)(pm,{focusToken:ft===`primary`?$e:void 0,onContextMenu:(e,t,n)=>Tt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(K.id,e),path:kr}),(0,$.jsx)(Sy,{onClick:e=>fo(e,kr,()=>void Q(K.id,kr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(on,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(ln,{})}),kt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(Sy,{onClick:e=>go(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(qt,{})})]})]}),Ss(K,!0),ft===`primary`&&Cs]}),(0,$.jsx)(Oy,{onDoubleClick:()=>te(.5),onPointerDown:uo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Dy,{$enter:!0,style:{flex:1-C},children:[(0,$.jsxs)(Ty,{$active:ft===`secondary`,onPointerDown:()=>pt(`secondary`),children:[(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goBack),disabled:jr.index<=0,onClick:e=>{let t=jr.index-1;t<0||(Jr(e)?fa(jr.history[t]):da(jr.id,jr.history[t],t))},onContextMenu:e=>{jr.index<=0||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:jr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(zt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goForward),disabled:jr.index>=jr.history.length-1,onClick:e=>{let t=jr.index+1;t>=jr.history.length||(Jr(e)?fa(jr.history[t]):da(jr.id,jr.history[t],t))},onContextMenu:e=>{jr.index>=jr.history.length-1||(e.preventDefault(),xt({x:e.clientX,y:e.clientY,tab:jr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Lt,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.goUp),disabled:!zr,onClick:e=>{zr&&(Jr(e)?fa(zr):Q(jr.id,zr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(Ct,{})}),(0,$.jsx)(pm,{focusToken:ft===`secondary`?$e:void 0,onContextMenu:(e,t,n)=>Tt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(jr.id,e),path:Fr}),(0,$.jsx)(Sy,{onClick:e=>fo(e,Fr,()=>void Q(jr.id,Fr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(on,{})}),(0,$.jsx)(Sy,{"data-shortcut":Lr(I.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(ln,{})}),kt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Nv,{}),(0,$.jsx)(Sy,{onClick:e=>go(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(qt,{})})]})]}),Ss(jr,!1),ft===`secondary`&&Cs]})]}):(0,$.jsxs)($.Fragment,{children:[Ls,(0,$.jsxs)(ky,{children:[Ss(K,!0),Cs]})]}):q===`home`?(0,$.jsx)(Bv,{platform:ie?.platform,drives:E,find:Rs,historyVersion:He,onSearchMatches:Ae,homePath:T.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:os,onHistoryChanged:()=>We(e=>e+1),onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Be,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),settingsVersion:Ye,theme:ze,onOpen:qa,onLayoutChanged:is,onPlacesChanged:ne,onRecentCleared:as,places:T,recent:Pe,recentLimit:Ie,visibilityVersion:tt}):q===`settings`?(0,$.jsx)(Vv,{appInfo:ie,find:Rs,focusSection:ce,onSearchMatches:Ae,onSettingsChanged:is}):q===`gallery`?(0,$.jsx)(Hv,{platform:ie?.platform,toolbarSlot:Qt,onStatusChange:to,confirmDelete:F?.confirmDelete??hn().confirmDelete,find:Rs,onSearchMatches:Ae,openOnSingleClick:F?.openOnSingleClick??hn().openOnSingleClick,onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Be,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),shortcuts:I,showCheckboxes:F?.showCheckboxes??hn().showCheckboxes,selectMatchesToken:ye,onPreviewChange:$a,view:Ur}):q===`history`?(0,$.jsx)(Wv,{onOpen:(e,t)=>t?fa(e):qa(e),onStatusChange:to,toolbarSlot:Qt}):(0,$.jsx)(Uv,{find:Rs,toolbarSlot:Qt,columns:Mn,gridSize:Kn,iconSize:er,imageStripHeight:ni,mode:Un,onImageStripHeight:Xo,onStatusChange:to,onOpenLocation:qa,onShowDetails:()=>it(!0),platform:ie?.platform,selectMatchesToken:ye,showPreview:zn,onPreviewChange:eo})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(Io,{emptyNote:e(`nothing_selected`),info:io,onWidth:Za,open:rt,selectionNote:ao,videoAudio:F?.previewVideoAudio??hn().previewVideoAudio,videoAutoplay:F?.previewVideoAutoplay??hn().previewVideoAutoplay,width:at})]}),(0,$.jsxs)(Iy,{children:[(0,$.jsx)(`span`,{children:oo}),ie?(0,$.jsxs)(My,{children:[(0,$.jsx)(Xu,{}),so&&(0,$.jsx)(lu,{git:so}),(0,$.jsxs)(`span`,{children:[`v`,ie.version,` · `,ie.platform]}),ie.debug&&(0,$.jsx)(Fy,{children:`debug`}),oe?.available&&(0,$.jsxs)(Ny,{onClick:e=>{D(`updates`),ga(`settings`,Jr(e))},title:e(`version_version_is_available`,{version:oe.latest}),type:`button`,children:[(0,$.jsx)(Py,{}),e(`update_available`)]})]}):(0,$.jsxs)(My,{children:[so&&(0,$.jsx)(lu,{git:so}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(hc,{clipboardItems:yn,clipboardMove:En,currentDirectory:q===`files`?Or:``,items:ur,onAdd:e=>void wo(e),onClear:Oo,onClose:()=>lr(!1),onCopyToClipboard:e=>void Mo(e),onPosition:zo,onRemove:To,onTransfer:Vo,position:gr,visible:G}),ht&&(0,$.jsx)(Ra,{creationOnly:!0,directory:ht.directory,menu:{x:ht.x,y:ht.y,paths:[],background:!0},onClose:()=>gt(null),onCreateFile:e=>void _o(e),onCreateFolder:e=>void _o(null,e),shortcuts:I}),wt&&(0,$.jsx)(Ra,{allowCompression:!0,directory:S(wt.path)??wt.path,menu:{x:wt.x,y:wt.y,paths:[wt.path]},onAddToTray:e=>void wo(e),onAddFavorite:e=>void Eo(e),onRemoveFavorite:e=>void Do(e),favoritePaths:Be,onExtractArchive:(e,t)=>void ks(e,t),onOpenAsArchive:e=>void Ms(e),onAddToStartMenu:(e,t,n)=>void js(e,t,n),onArchiveCreated:e=>{e&&pa(S(wt.path)??wt.path)},onClose:()=>Tt(null),onCompressTo:(e,t)=>Ot({paths:e,name:t}),onCopy:(e,t)=>void Tr(e,t),onDelete:e=>void wr(e,!1).then(()=>pa(S(wt.path)??wt.path)),onOpen:(e,t)=>t?fa(e):void Q(K.id,e),onOpenFile:e=>void Zn(e),onPaste:e=>void Mr(e).then(t=>{t.ok&&pa(e)}),onRefresh:()=>pa(wt.path),shortcuts:I,target:{path:wt.path,isDirectory:!0}}),Et&&(0,$.jsx)(Ja,{initialDirectory:S(wt?.path??kr)??kr,initialName:Et.name,onCancel:()=>Ot(null),onCompress:async e=>{let t=await Cr(Et.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&ya(t.error),t.ok)}}),B&&(0,$.jsx)(xi,{items:[{label:zs(B.tab.history[B.tab.index]??``),icon:(0,$.jsx)(Ad,{location:B.tab.history[B.tab.index]??``}),tooltip:B.tab.history[B.tab.index]??``,disabled:!0,onSelect:()=>void 0},...B.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>B.direction===`back`?e<B.tab.index:e>B.tab.index).sort((e,t)=>B.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:zs(e),icon:(0,$.jsx)(Ad,{location:e}),tooltip:e,onSelect:()=>{let n=B.tab;xt(null),da(n.id,e,t)}}))],onClose:()=>xt(null),x:B.x,y:B.y}),h&&`tab`in h&&(0,$.jsx)(xi,{items:Wa(h.tab),onClose:()=>g(null),x:h.x,y:h.y}),h&&`group`in h&&(0,$.jsx)(xi,{items:Ka(h.group),onClose:()=>g(null),x:h.x,y:h.y}),v&&(0,$.jsx)(lo,{colors:v.kind===`new-group`?Yv.map((t,n)=>({value:t,label:e(Xv[n])})):void 0,confirmLabel:e(`ok`),initial:v.kind===`rename-group`?v.value:e(`group`),initialColor:v.kind===`new-group`?Yv[l.length%Yv.length]:void 0,onCancel:()=>y(null),onConfirm:Ua,title:v.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(jv,{}),z&&(0,$.jsx)(xi,{items:[{label:e(`extract_here`),onSelect:()=>void Ns(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ns(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ns(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ns(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ns(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ns(`auto-delete`)}],onClose:()=>vt(null),x:z.x,y:z.y}),fr&&(0,$.jsx)(Pd,{action:fr.prompt.action,delaySeconds:fr.prompt.delaySeconds,hits:fr.prompt.hits,onCancel:()=>{fr.resolve(!1),mr(null)},onConfirm:()=>{fr.resolve(!0),mr(null)},permanent:fr.prompt.permanent},fr.id),(0,$.jsx)(Jd,{}),(0,$.jsx)(em,{}),(0,$.jsx)($p,{}),O&&(0,$.jsx)(tf,{request:O}),k&&(0,$.jsx)(wp,{conflicts:k.conflicts,move:k.move,defaultAction:F?.conflictDefaultAction??hn().conflictDefaultAction,remember:F?.conflictRememberChoice??hn().conflictRememberChoice,onResolve:e=>{k.resolve(e),de(null)}}),b&&(0,$.jsx)(dv,{code:b.code,deviceName:b.deviceName,onAccept:()=>{Yr(b.requestId,!0),ee(null)},onReject:()=>{Yr(b.requestId,!1),ee(null)}}),(0,$.jsx)(B_,{}),(0,$.jsx)(St,{})]})})}var my=W.div`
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
`,hy=W.div`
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
`,gy=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,_y=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,vy=W.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,yy=W.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${kt}
`,by=W.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Et}
`,xy=W.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Sy=Mv,Cy=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,wy=W.span`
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
`,Ty=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Et}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Ft`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Ey=W.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Dy=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Gt:``}
`,Oy=W.div`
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
        ${Pt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,ky=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ay=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,jy=W.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,My=W.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Ny=W.button`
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
`,Py=W.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Fy=W.span`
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
`,Iy=W.footer`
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
`;async function Ly(){return H.available?await H.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=st()?`dark`:`light`;var Ry=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Ry),F(),window.addEventListener(`pagehide`,mi);var zy=document.getElementById(`root`),By=new URLSearchParams(window.location.search).get(`picker`),Vy=By===`folder`||By===`file`||By===`save`?(0,Y.lazy)(()=>zv(()=>import(`./PickerWindow-DzujZTtX.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,Hy=Vy===null?Promise.resolve(null):Ly().catch(()=>null);if(zy){let e=e=>{ui(),(0,Di.createRoot)(zy).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)(en,{children:Vy===null?(0,$.jsx)(py,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(Vy,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:By===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:By===`save`})})})}))};Promise.all([$n().catch(()=>null),Hy]).then(([t,n])=>{t!==null&&(Wr(t.shortcuts),Ke(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Ri as A,oo as C,aa as D,ca as E,Wi as F,qi as I,zi as L,Ki as M,Vi as N,ia as O,Bi as P,Ii as R,os as S,ya as T,Vc as _,J_ as a,Ds as b,om as c,Zd as d,Jd as f,Od as g,Md as h,G_ as i,Ui as j,Q as k,$p as l,Ad as m,Mv as n,Om as o,Pd as p,Nv as r,pm as s,zv as t,wp as u,oc as v,Ra as w,vs as x,qs as y};