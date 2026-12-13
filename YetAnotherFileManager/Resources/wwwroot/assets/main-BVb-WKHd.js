const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-iGoZcCZ4.js","assets/panel-CBwC6A6q.js","assets/files-Mkosgoqt.js","assets/scrollbars-jeUqtlMG.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-BPDB-5Ar.js","assets/storage-rO_BvJNO.js","assets/share-2foSersx.js","assets/grouping-BoHKFE3o.js","assets/operations-CUxlLGSQ.js","assets/SettingsView-zYRDKX51.js","assets/GalleryView-BuXtuwQw.js","assets/RecycleView-CcG4J9sd.js","assets/HistoryView-D_49Jhge.js","assets/PickerWindow-CXEsHqL7.js","assets/dialog-BkyNY2eY.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,I as p,It as m,J as h,L as g,Lt as _,M as v,Mt as y,N as b,Nt as x,O as S,Ot as C,P as ee,Pt as w,Q as T,R as E,Rt as D,S as O,St as te,T as ne,Tt as re,U as k,V as ie,W as ae,Y as A,Z as oe,_ as j,_t as se,a as M,at as ce,b as le,bt as ue,c as N,ct as P,d as de,dt as fe,et as pe,f as me,ft as he,g as ge,gt as F,h as _e,ht as ve,i as ye,j as be,jt as xe,k as Se,kt as Ce,l as I,m as we,n as Te,nt as Ee,o as De,pt as Oe,q as ke,s as Ae,st as je,t as Me,u as Ne,ut as L,v as R,vt as Pe,w as Fe,wt as Ie,x as Le,y as Re,yt as z,z as ze,zt as Be}from"./scrollbars-jeUqtlMG.js";import{$ as Ve,$t as He,A as Ue,At as We,B as Ge,C as B,Ct as Ke,Dt as qe,E as Je,Et as Ye,F as Xe,Gt as Ze,H as Qe,J as $e,Jt as et,M as tt,Mt as nt,Ot as rt,Q as it,Qt as at,R as ot,Rt as st,S as ct,St as lt,T as ut,U as dt,V as ft,W as pt,Y as mt,Yt as ht,Z as gt,Zt as _t,_ as vt,_n as yt,_t as bt,a as xt,an as V,at as St,bt as Ct,c as wt,ct as Tt,d as Et,dt as Dt,en as Ot,f as kt,fn as At,ft as jt,g as Mt,gt as Nt,h as Pt,i as Ft,j as It,ln as H,lt as Lt,m as Rt,mn as zt,mt as Bt,o as Vt,on as Ht,ot as U,p as Ut,pn as W,q as Wt,r as Gt,rt as Kt,s as qt,t as Jt,tn as Yt,tt as Xt,u as Zt,un as Qt,ut as $t,vt as en,w as tn,wt as nn,xt as rn,zt as an}from"./panel-CBwC6A6q.js";import{$ as on,A as sn,B as cn,E as ln,F as un,K as dn,N as fn,P as pn,S as mn,U as hn,V as gn,W as _n,Y as vn,Z as yn,_ as bn,at as xn,c as Sn,ct as Cn,d as wn,dt as Tn,f as En,h as Dn,i as On,it as kn,k as An,l as jn,lt as Mn,m as Nn,nt as Pn,ot as Fn,p as In,pt as Ln,q as Rn,rt as zn,s as Bn,st as Vn,tt as Hn,ut as Un,v as Wn,w as Gn,x as Kn,y as qn,z as Jn}from"./files-Mkosgoqt.js";import{A as Yn,C as Xn,D as Zn,E as Qn,F as $n,I as er,M as tr,N as nr,O as rr,P as ir,S as ar,T as or,_ as sr,a as cr,b as lr,c as ur,d as G,f as dr,g as fr,h as pr,i as mr,j as hr,k as gr,l as _r,m as vr,n as yr,o as br,p as xr,r as Sr,s as Cr,t as wr,u as Tr,v as Er,w as Dr,x as K,y as Or}from"./operations-CUxlLGSQ.js";import{B as kr,C as q,D as Ar,F as jr,G as Mr,H as Nr,I as Pr,K as Fr,L as Ir,N as Lr,P as Rr,R as zr,T as Br,U as Vr,V as Hr,Z as Ur,_ as Wr,d as Gr,m as Kr,o as qr,q as Jr,r as Yr,s as Xr,t as Zr,u as Qr,w as $r,y as ei,z as J}from"./share-2foSersx.js";import{a as ti,c as ni,i as ri,l as ii,n as ai,o as oi,r as si,s as ci,t as li,u as ui}from"./storage-rO_BvJNO.js";import{c as di,i as fi,l as pi,n as mi,r as hi,s as gi,t as _i}from"./grouping-BoHKFE3o.js";import{i as vi,n as yi,r as bi,t as xi}from"./dialog-BkyNY2eY.js";var Y=yt(zt(),1),Si=D();function Ci(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function wi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Ci(se(e.name),se(t.name)):Ci(e.name,t.name);return i===0&&n!==`name`&&(i=Ci(e.name,t.name)),r?-i:i}function Ti(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;wi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Ei(e,t){return[...e].sort((e,n)=>wi(e,n,t.sort,t.sortDescending))}var Di=new Map,Oi=new Map,ki=new Set,X=new Set,Ai=new Map;async function ji(e){if(H.available){if(ki.has(e))X.add(e);else{ki.add(e);try{let t=Oi.get(e)??0,n=await H.request(`app.ping.pending`,{type:e,since:t});Oi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Di.get(e)??[]])try{t(n)}catch{}}}catch{}finally{ki.delete(e),X.delete(e)&&ji(e)}}}}function Mi(e,t){let n=Di.get(e);n||(n=new Set,Di.set(e,n));let r=e=>t(e);return n.add(r),!Ai.has(e)&&H.available&&Ai.set(e,H.on(t=>{t.type===e&&ji(e)})),n.size===1&&ji(e),()=>{n.delete(r),n.size>0||(Di.delete(e),Ai.get(e)?.(),Ai.delete(e))}}var Ni={managed:0,private:0,workingSet:0,available:0};async function Z(){return H.available?await H.request(`app.memory`):Ni}async function Pi(){return H.available?await H.request(`app.memory.trim`):Ni}async function Fi(){return H.available?(await H.request(`app.memory.webview`)).ok===!0:!1}async function Ii(){H.available&&await H.request(`app.openCrashDumps`)}async function Li(){return H.available?(await H.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Ri={registered:!1,pathMatches:!1,registeredPath:null};async function zi(){return H.available?await H.request(`app.scheme`):Ri}async function Bi(e){return H.available?await H.request(`app.scheme.set`,{enabled:e}):Ri}var Vi={supported:!1,mode:`none`,active:!1,error:null};async function Hi(){return H.available?await H.request(`app.startup`):Vi}async function Q(e){return H.available?await H.request(`app.startup.set`,{mode:e}):Vi}async function Ui(){return H.available?(await H.request(`app.tasks`)).tasks:[]}async function Wi(){H.available&&await H.request(`app.tasks.clear`)}async function Gi(e){return H.available?(await H.request(`app.tasks.cancel`,{id:e})).ok:!1}async function Ki(e,t){return H.available?(await H.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function qi(e,t=null){H.available&&e&&await H.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function Ji(){return H.available?Yi((await H.request(`fs.busy`)).entries??[]):{}}function Yi(e){let t={};for(let n of e)t[s(n.path)]=n.kind;return t}function Xi(e,t){let n=s(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=C(n);if(r===null)return null;n=s(r)}return null}var Zi=(0,Y.createContext)({places:{},useIcons:!1}),Qi=Zi.Provider;function $i(){return(0,Y.useContext)(Zi)}function ea(e,t){return e.places[s(t)]}function ta(e,t,n){return ea(e,t)?.name||n}var na={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function ra(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=se(e),o=r(na[Ir(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var ia=Date.now(),aa=new Set,oa=null,sa=()=>{ia=Date.now();for(let e of aa)e()};function ca(e){return aa.add(e),oa===null&&(oa=window.setInterval(sa,1e3)),()=>{aa.delete(e),aa.size===0&&oa!==null&&(window.clearInterval(oa),oa=null)}}function la(){return ia}var $=Ht();function ua({value:e}){let t=(0,Y.useSyncExternalStore)(ca,la);return(0,$.jsx)($.Fragment,{children:te(e,t)})}var da=null,fa=null;function pa(e){da=e}function ma(e){return da?da(e):Promise.resolve()}function ha(e){fa=e}function ga(e,t=!1){return fa?fa(e,t):Promise.resolve(null)}async function _a(e,t){if(!H.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await H.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:F(e)}}}async function va(e,t=0,n=50){if(!H.available)throw Error(`Git is unavailable in the browser preview.`);return await H.request(`git.log`,{path:e,skip:t,limit:n})}async function ya(e,t){if(!H.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await H.request(e,t)}catch(e){return{ok:!1,message:F(e)}}}async function ba(e){return await ya(`git.fetch`,{path:e})}async function xa(e){return await ya(`git.pull`,{path:e})}async function Sa(e){return await ya(`git.push`,{path:e})}async function Ca(e,t,n){return await ya(`git.commit`,{path:e,message:t,paths:n})}var wa=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ta=null,Ea=0,Da=new Set;function Oa(){Ea+=1;for(let e of Da)e()}function ka(e){return Da.add(e),()=>Da.delete(e)}function Aa(){return Ea}function ja(e){Ta=e,Oa()}function Ma(){return(0,Y.useSyncExternalStore)(ka,Aa,Aa),Ta}function Na({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:o=!1,onClose:c,onOpen:l,onOpenFile:u,onSelectEntry:d,onOpenExternally:f,onRename:p,onDelete:m,onCopy:h,onPaste:g,onCreateFolder:_,onCreateFile:v,creationOnly:y=!1,onRefresh:b,onAddToTray:x,onAddFavorite:S,onRemoveFavorite:C,favoritePaths:ee,onExtractArchive:w,onOpenAsArchive:T,onAddToStartMenu:E,allowCompression:D=!1,platform:O,onCompressTo:te,onArchiveCreated:ne,gitEntries:re,gitRepository:k,onGitChanged:ie,onGitCommit:ae}){let A=V(),oe=Ma(),j=a(t),se=new Set((0,Y.useSyncExternalStore)(Rn,gn)?.contextMenuHidden??[]),M=O===`windows`,[ce,le]=(0,Y.useState)({verbs:[],safe:!0,loading:!1}),[ue,N]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[P,de]=(0,Y.useState)(null),fe=(0,Y.useRef)(0),pe=(0,Y.useRef)(0),me=e?.paths.length===1,he=e?.background?t?[t]:[]:e?.paths??[],ge=e?.background?t||null:me&&n?.isDirectory?n.path:null;if((0,Y.useEffect)(()=>{if(!e){le({verbs:[],safe:!0,loading:!1}),N({recommended:[],other:[],loading:!1});return}let t=++fe.current;le({verbs:[],safe:!0,loading:M&&he.length>0&&!j}),M&&he.length>0&&!j&&xr(he).then(e=>{fe.current===t&&le({...e,loading:!1})},()=>{fe.current===t&&le({verbs:[],safe:!0,loading:!1})});let r=++pe.current;!j&&me&&n&&M?(N({recommended:[],other:[],loading:!0}),dr(n.path).then(e=>{pe.current===r&&N({...e,loading:!1})},()=>{pe.current===r&&N({recommended:[],other:[],loading:!1})})):N({recommended:[],other:[],loading:!1})},[e,me,n?.path,n?.isDirectory,he.length,j]),(0,Y.useEffect)(()=>{if(!e||j||!ge){de(null);return}let t=!0;return G(ge).then(e=>{t&&de(e)},()=>{t&&de(null)}),()=>{t=!1}},[e,ge,j]),!e)return null;let F=[],_e=[],ve=()=>y||d?F:Lr(F,se),ye=new Set((ee??[]).map(s)),be=e.background?t?[t]:[]:e.paths,xe=be.length>0&&be.every(e=>ye.has(s(e))),Se=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&Ie(e.path)).map(e=>e.path),Ce=()=>n?I(n.path,n.isDirectory):`Archive`,I=(e,t)=>{let n=Oe(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},we=async(e,n=Ce())=>{let r=await yr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):ma(r.error??A(`could_not_create_the_archive`)))},Te=e=>di(e.join(`
`)),Ee=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),De=e=>Ee.get(Oe(e).toLowerCase())??null,ke=async(e,t)=>{let n=await _a(e,t);n.ok?ie?.():ma(n.error??A(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?ie?.():ma(t.message??A(`git_operation_failed`))},je=e=>{let n=[],r=[];for(let t of e){let e=De(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:A(`git_commit`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>ae?.(e)},{label:A(`git_fetch`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(ba(t))},{label:A(`git_pull`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Ae(xa(t))},{label:A(`git_push`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>void Ae(Sa(t))}];return r.length>0&&i.push({label:A(`git_stage`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void ke(r,!1)}),n.length>0&&i.push({label:A(`git_unstage`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ke(n,!0)}),i},Me=async()=>{if(!ge||P===null)return;let e=await ar(ge,!P);e.ok?(de(e.enabled),b?.()):ma(e.error??A(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await mr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await mr(e,t,`${a}\\${Fa(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?b?.():ma(o.error??A(`could_not_create_the_link`))},L=async e=>{if(!n)return;let r=await jr(t);r&&await Ne(e,n.path,r,Oe(n.path),e.endsWith(`-copy`))},R=async e=>{let n=oe?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=s(a)===s(t);await Ne(n,r.path,t,Oe(r.path),i&&!o)}},Pe=async e=>{let t=null;for(let n of e)t??=(await cr(n)).error;t?ma(t):b?.()},Fe=async e=>{let n=e===`file`?await Rr():await jr();if(!n)return;let r=await cr(n,t);r.ok?b?.():ma(r.error??A(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await _r(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&ja({paths:t})},Re=()=>{let e=oe?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:A(`cancel_selected_link`),icon:(0,$.jsx)(It,{size:14}),onSelect:()=>ja(null)},...t?[{label:A(`hard_link`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard`)}]:[],{label:A(`symbolic_link`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!t,onSelect:()=>void R(`symbolic-file`)},...n?[...M?[{label:A(`directory_junction`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void R(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,$.jsx)(Ue,{size:14}),separatorBefore:!0,onSelect:()=>void R(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void R(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void R(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,$.jsx)(Ue,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void R(`symbolic-copy`)}]:[]]};if(e.background){if(_&&_e.push({label:A(`new_folder`),icon:(0,$.jsx)(en,{size:16}),shortcut:Mr(i.newFolder),onSelect:_}),v||_){let e=[];_&&(e.push({label:A(`folder`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>_(!1)}),!j&&M&&e.push({label:A(`case_sensitive_folder`),icon:(0,$.jsx)(ct,{size:14}),onSelect:()=>_(!0)})),v&&e.push(...wa.map((e,t)=>({label:`${A(e.label)} (${e.extension})`,icon:(0,$.jsx)(dt,{size:14}),separatorBefore:t===0,onSelect:()=>v(e.extension)}))),!j&&M&&e.push({label:A(`shortcut_to_a_file`),icon:(0,$.jsx)(Ke,{size:14}),separatorBefore:!0,onSelect:()=>void Fe(`file`)},{label:A(`shortcut_to_a_folder`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Fe(`folder`)}),F.push({id:`new`,label:A(`new`),icon:(0,$.jsx)(en,{size:14}),children:e,onSelect:()=>void 0})}if(j||F.push({id:`create_link`,label:A(`create_link`),icon:(0,$.jsx)(Ke,{size:14}),disabled:!oe,children:Re(),onSelect:()=>void 0}),y)return(0,$.jsx)(gi,{items:ve(),onClose:c,quick:_e,x:e.x,y:e.y});!j&&l&&F.push({id:`open_in_new_tab`,label:A(`open_in_new_tab`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>l(t,!0)}),F.push({id:`copy_as_path`,label:A(`copy_as_path`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void Te([t])}),x&&F.push({id:`add_to_file_tray`,label:A(`add_to_file_tray`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>x([t])}),!j&&(xe?C:S)&&F.push({id:`add_to_favorites`,label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,$.jsx)(it,{size:14}):(0,$.jsx)(gt,{size:14}),onSelect:()=>xe?C?.([t]):S?.([t])}),!j&&P!==null&&F.push({id:`case_sensitive_names`,label:A(`case_sensitive_names`),icon:(0,$.jsx)(ct,{size:14}),checked:P,onSelect:()=>void Me()}),!j&&ie&&k&&F.push({id:`git`,label:A(`git`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!j&&D&&(F.push({id:`open_in_terminal`,label:A(`open_in_terminal`),icon:(0,$.jsx)(We,{size:14}),onSelect:()=>void fr(t)}),F.push({id:`show_in_explorer`,label:A(M?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Dr(t)})),g&&_e.push({label:A(`paste`),icon:(0,$.jsx)(jt,{size:16}),disabled:!o,shortcut:Mr(i.paste),onSelect:()=>g(t)}),j||_e.push({label:A(`properties`),icon:(0,$.jsx)(Wt,{size:16}),shortcut:Mr(i.properties),onSelect:()=>void or([t])})}else{if(d&&F.push({label:A(`choose`),icon:(0,$.jsx)(B,{size:14}),onSelect:()=>{d(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),l&&F.push({id:`open`,label:A(`open`),icon:(0,$.jsx)(Mt,{size:14}),onSelect:()=>{n?.isDirectory?l(n.path):n&&(f??u)?.(n.path)}}),n?.isDirectory&&(l&&F.push({id:`open_in_new_tab`,label:A(`open_in_new_tab`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>l(n.path,!0)}),g&&F.push({id:`paste_into_folder`,label:A(`paste_into_folder`),icon:(0,$.jsx)(jt,{size:14}),disabled:!o,onSelect:()=>g(n.path)}),j||F.push({id:`open_in_terminal`,label:A(`open_in_terminal`),icon:(0,$.jsx)(We,{size:14}),onSelect:()=>void fr(n.path)})),!j&&me&&n&&!n.isDirectory&&T&&F.push({id:`open_as_archive`,label:A(`open_as_archive`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>T(n.path)}),!j&&ie&&k&&F.push({id:`git`,label:A(`git`),icon:(0,$.jsx)($e,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!j&&Se.length>0&&w&&F.push({id:`extract_archive`,label:A(`extract_archive`),icon:(0,$.jsx)(Rt,{size:14}),separatorBefore:!0,children:[{label:A(`extract_here`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>w(Se,`here`)},{label:A(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>w(Se,`named`)},{label:A(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>w(Se,`auto`)},{label:A(`extract_here_and_delete`),icon:(0,$.jsx)(Rt,{size:14}),separatorBefore:!0,onSelect:()=>w(Se,`here-delete`)},{label:A(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>w(Se,`named-delete`)},{label:A(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>w(Se,`auto-delete`)},{label:A(`extract_to`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>w(Se,`choose`)}],onSelect:()=>void 0}),O===`windows`&&!j&&me&&n&&E&&F.push({id:`add_to_start_menu`,label:A(`add_to_start_menu`),icon:(0,$.jsx)(Ye,{size:14}),separatorBefore:!0,children:[{label:A(`add_to_user_start_menu`),icon:(0,$.jsx)(Ye,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:A(`pin_to_user_start_menu`),icon:(0,$.jsx)(Nt,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:A(`add_to_global_start_menu`),icon:(0,$.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:A(`pin_to_global_start_menu`),icon:(0,$.jsx)(Nt,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!j&&M&&me&&n){let e=[];if(ue.loading)e.push({label:A(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:A(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Ge,{size:14}),onSelect:()=>void Er(n.path,t.path).then(e=>{e||sr(n.path)})});for(let t of ue.other)e.push({label:t.name,group:A(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(Ge,{size:14}),onSelect:()=>void Er(n.path,t.path).then(e=>{e||sr(n.path)})})}e.push({label:A(`choose_another_app`),icon:(0,$.jsx)(Ge,{size:14}),separatorBefore:!0,onSelect:()=>void sr(n.path)}),F.push({id:`open_with_2`,label:A(`open_with_2`),icon:(0,$.jsx)(Ge,{size:14}),children:e,onSelect:()=>void sr(n.path)})}if(!j&&O===`windows`&&e.paths.length>0&&F.push({id:`share`,label:A(`share`),icon:(0,$.jsx)(Ke,{size:14}),separatorBefore:!0,onSelect:()=>void Xn(e.paths).then(e=>{e.ok||ma(e.error??A(`could_not_open_the_share_sheet`))})}),j||F.push({id:`compress`,label:A(`compress`),icon:(0,$.jsx)(Rt,{size:14}),separatorBefore:!0,children:[{label:A(`compress_to_zip`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>void we(e.paths)},{label:A(`compress_to`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>te?.(e.paths,Ce())}],onSelect:()=>void 0}),!j&&(e?.paths.length??0)>0){let e=[{label:A(`select_link_source`),icon:(0,$.jsx)(Ke,{size:14}),onSelect:()=>void Le()},...oe?[{label:A(`cancel_selected_link`),icon:(0,$.jsx)(It,{size:14}),onSelect:()=>ja(null)}]:[],...me&&n?n.isDirectory?[{label:A(`symbolic_link`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-folder`)},...M?[{label:A(`directory_junction`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:A(`smart_copy`),icon:(0,$.jsx)(Ue,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:A(`smart_mirror`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:A(`multi_version_smart_copy`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:A(`hardlink_copy`),icon:(0,$.jsx)(Ue,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:A(`symbolic_link_copy`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[{label:A(`symbolic_link`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-file`)},{label:A(`hard_link`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void L(`hard`)}]:[]];F.push({id:`create_link`,label:A(`create_link`),icon:(0,$.jsx)(Ke,{size:14}),children:e,onSelect:()=>void 0})}!j&&M&&e.paths.length>0&&F.push({id:`create_shortcut`,label:A(`create_shortcut`),icon:(0,$.jsx)(Ke,{size:14}),onSelect:()=>void Pe(e.paths)}),!j&&n?.isDirectory&&P!==null&&F.push({id:`case_sensitive_names`,label:A(`case_sensitive_names`),icon:(0,$.jsx)(ct,{size:14}),checked:P,onSelect:()=>void Me()}),F.push({id:`copy_as_path`,label:A(`copy_as_path`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void Te(e.paths)}),x&&F.push({id:`add_to_file_tray`,label:A(`add_to_file_tray`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>x(e.paths)}),!j&&(xe?C:S)&&F.push({id:`add_to_favorites`,label:A(xe?`remove_from_favorites`:`add_to_favorites`),icon:xe?(0,$.jsx)(it,{size:14}):(0,$.jsx)(gt,{size:14}),onSelect:()=>xe?C?.(be):S?.(be)}),j||F.push({id:`show_in_explorer`,label:A(M?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Dr(be[0])}),h&&_e.push({label:A(`cut`),icon:(0,$.jsx)(tt,{size:16}),shortcut:Mr(i.cut),onSelect:()=>h(e.paths,!0)},{label:A(`copy`),icon:(0,$.jsx)(Ue,{size:16}),shortcut:Mr(i.copy),onSelect:()=>h(e.paths,!1)}),me&&n&&p&&_e.push({label:A(`rename`),icon:(0,$.jsx)(Bt,{size:16}),shortcut:Mr(i.rename),onSelect:()=>p(n.path)}),m&&_e.push({label:A(`delete`),icon:(0,$.jsx)(nt,{size:16}),danger:!0,shortcut:Mr(i.delete),onSelect:()=>m(e.paths)}),j||_e.push({label:A(`properties`),icon:(0,$.jsx)(Wt,{size:16}),shortcut:Mr(i.properties),onSelect:()=>void or(e.paths)})}if(ce.loading)F.push({id:`more_actions`,label:A(`more_actions`),icon:(0,$.jsx)(Ge,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(ce.verbs.length>0){let e={items:[],children:new Map};for(let t of ce.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Pa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Tr(he,ce.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Pa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))];F.push({id:`more_actions`,label:A(ce.safe?`more_actions`:`more_actions_extensions`),icon:(0,$.jsx)(Ge,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(gi,{items:ve(),onClose:c,quick:_e,x:e.x,y:e.y})}function Pa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Mt,{size:14});case`document`:return(0,$.jsx)(Xe,{size:14});case`cut`:return(0,$.jsx)(tt,{size:14});case`copy`:return(0,$.jsx)(Ue,{size:14});case`paste`:return(0,$.jsx)(jt,{size:14});case`trash`:return(0,$.jsx)(nt,{size:14});case`pencil`:return(0,$.jsx)(Bt,{size:14});case`gear`:return(0,$.jsx)(Wt,{size:14});case`star`:return(0,$.jsx)(Ye,{size:14});case`pin`:return(0,$.jsx)(Nt,{size:14});case`executable`:return(0,$.jsx)(Ge,{size:14});case`share`:return(0,$.jsx)(Ke,{size:14});case`arrow`:return(0,$.jsx)(Mt,{size:14});default:return(0,$.jsx)(Ut,{size:14})}}function Fa(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Ia=Be();function La({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Ra=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],za=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],Ba=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],Va=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],Ha=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function Ua({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=V(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[d,f]=(0,Y.useState)(`zip`),[p,m]=(0,Y.useState)(`5`),[h,g]=(0,Y.useState)(`default`),[_,v]=(0,Y.useState)(`none`),[y,b]=(0,Y.useState)(``),[x,S]=(0,Y.useState)(`0`),[C,ee]=(0,Y.useState)(!1);La({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let w=Ra.find(e=>e.value===d)??Ra[0],T=d===`zip`||d===`zipx`,E=_!==`none`,D=T||d===`7z`,O=d===`zip`||d===`7z`,te=async()=>{if(C||!c.trim()||!o||E&&y.length===0)return;ee(!0);let e=r({directory:o,name:c.trim(),format:d,level:w.level?Number(p):0,method:T?h:null,encryption:D?_:`none`,password:E?y:void 0,splitSize:O?Number(x):0});n(),await e};return(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,$.jsxs)(Wa,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(Ga,{children:i(`compress_to`)}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`archive_name`)}),(0,$.jsx)(Ja,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,$.jsx)(Ya,{children:w.extension})]}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`format`)}),(0,$.jsx)(u,{onChange:e=>f(e),options:Ra.map(e=>({value:e.value,label:i(e.label)})),value:d,width:236,zIndex:3700})]}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`method`)}),(0,$.jsx)(u,{disabled:!T,onChange:g,options:za.map(e=>({...e,label:i(e.label)})),value:T?h:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`encryption`)}),(0,$.jsx)(u,{disabled:!D,onChange:e=>{v(e),e===`none`&&b(``)},options:Ba.map(e=>({...e,label:i(e.label)})),value:D?_:`none`,width:236,zIndex:3700})]}),E&&(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`password`)}),(0,$.jsx)(Ja,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`split_volumes`)}),(0,$.jsx)(u,{disabled:!O,onChange:S,options:Va.map(e=>({...e,label:i(e.label)})),value:O?x:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(Ka,{children:[(0,$.jsx)(qa,{children:i(`compression_level`)}),(0,$.jsx)(u,{disabled:!w.level,onChange:m,options:Ha.map(e=>({...e,label:i(e.label)})),value:w.level?p:d===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(Ka,{$stack:!0,children:[(0,$.jsx)(qa,{children:i(`destination`)}),(0,$.jsxs)(Xa,{children:[(0,$.jsx)(Za,{title:o,children:o}),(0,$.jsx)($a,{disabled:C,onClick:()=>void jr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(Qa,{children:[(0,$.jsx)($a,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(eo,{disabled:C||!c.trim()||E&&y.length===0,onClick:()=>void te(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var Wa=W(yi)`
    width: min(490px, 100%);
    padding: 18px;
`,Ga=W(vi)`
    margin: 0 0 18px;
`,Ka=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,qa=W.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Ja=W(ze)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Ya=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,Xa=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,Za=W.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qa=W(xi)`
    margin-top: 20px;
`,$a=W(h)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,eo=W(f)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function to({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=V(),c=(0,Y.useRef)(null);if(La({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?k:h;return(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(no,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(vi,{children:t}),(0,$.jsx)(ro,{children:n}),(0,$.jsxs)(xi,{children:[(0,$.jsx)(h,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var no=W(yi)`
    width: min(420px, 100%);
`,ro=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function io({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=V(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);La({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(ao,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(oo,{as:`h3`,children:e}),(0,$.jsx)(so,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(co,{children:r.map(e=>(0,$.jsx)(lo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(ae,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(fo,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var ao=W(yi)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,oo=W(vi)`
    margin-bottom: 14px;
    font-size: 13px;
`,so=W(g)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,co=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,lo=W.button`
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
`,uo=W(xi)`
    margin-top: 18px;
`,fo=W(f)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function po({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=V(),o=(0,Y.useRef)(null);return La({onCancel:r,initialFocus:o}),(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(ho,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(vi,{children:a(`the_program_is_running`)}),(0,$.jsx)(go,{children:t}),(0,$.jsx)(_o,{children:e.map(e=>(0,$.jsx)(mo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(xi,{children:[(0,$.jsx)(h,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(k,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function mo({program:e,title:t}){let n=zn(e.path,!1,!0);return(0,$.jsxs)(vo,{title:e.path,children:[(0,$.jsx)(yo,{children:n?(0,$.jsx)(bo,{alt:``,src:n}):(0,$.jsx)(xo,{})}),(0,$.jsxs)(So,{children:[(0,$.jsx)(Co,{children:e.name}),(0,$.jsx)(wo,{children:t})]})]})}var ho=W(yi)`
    width: min(520px, 100%);
`,go=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,_o=W.div`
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
`,vo=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,yo=W.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,bo=W.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,xo=W.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,So=W.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Co=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wo=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,To=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Eo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Do=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Oo=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ko=new Set([...Do,...Oo]),Ao=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function jo({info:e,width:t,onWidth:n,open:i=!0,videoAudio:a,videoAutoplay:o,selectionNote:s,emptyNote:c}){let l=V(),[u,d]=(0,Y.useState)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(!1),[g,_]=(0,Y.useState)(0),[v,y]=(0,Y.useState)(0),[b,x]=(0,Y.useState)(null),[S,C]=(0,Y.useState)(!1),[ee,w]=(0,Y.useState)(!1),T=(0,Y.useRef)(null),E=(0,Y.useRef)(null),D=(0,Y.useRef)(null),O=(0,Y.useRef)(null),[te,ne]=(0,Y.useState)(()=>{let e=ri(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),re=i?e?.path??null:null,k=Pn(re),ae=e?Mo(e.name):``,A=!!e&&!e.isDirectory&&To.has(ae),oe=!!e&&!e.isDirectory&&Eo.has(ae),j=!!e&&!e.isDirectory&&ko.has(ae),se=!!e&&!e.isDirectory&&Ao.has(ae),M=!!e&&!e.isDirectory&&ae===`pdf`,ce=Vn(A?k:null,512,e?.modified??0),le=j&&Do.has(ae),ue=Vn(j&&!le?k:null,1024,e?.modified??0),N=xn(le?k:null,e?.modified??0,ae),P=xn(A||oe?k:null,e?.modified??0,ae),de=Fn(M?k:null,e?.modified??0),fe=zn(!A&&!oe&&!j&&!se&&!M?k:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{d(!1),p(!1),h(!1),_(0),y(0),w(!1)},[re]),(0,Y.useEffect)(()=>{if(!k||!se){x(null),C(!1);return}let e=!0;return C(!0),x(null),mn(k).then(t=>{e&&(x(t),C(!1))},()=>{e&&(x({text:null,truncated:!1,error:l(`could_not_read_this_file`)}),C(!1))}),()=>{e=!1}},[k,se]),!e&&!c)return null;let pe=e=>{D.current={x:e.clientX,width:E.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},me=e=>{let t=D.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},he=e=>{D.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},ge=e=>{O.current={y:e.clientY,height:te},e.currentTarget.setPointerCapture(e.pointerId)},F=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ne(n),oi(`yafm.preview.media.height`,n)},_e=e=>{O.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Po,{$open:i,children:[i&&(0,$.jsx)(Fo,{onPointerDown:pe,onPointerMove:me,onPointerUp:he,onDoubleClick:()=>n(320),title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Io,{$open:i,ref:E,style:{width:i?t:0},children:(0,$.jsxs)(Lo,{children:[(0,$.jsx)(pt,{size:56}),(0,$.jsx)(`span`,{children:c})]})})]});let ve=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Po,{$open:i,children:[i&&(0,$.jsx)(Fo,{onPointerDown:pe,onPointerMove:me,onPointerUp:he,onDoubleClick:()=>n(320),title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Io,{$open:i,ref:E,style:{width:i?t:0},children:[(0,$.jsx)(Ro,{style:{height:te},children:A&&P&&!u?(0,$.jsxs)(Vo,{onPointerEnter:()=>h(!0),onPointerLeave:()=>h(!1),children:[(0,$.jsx)(`video`,{autoPlay:o,controls:!1,muted:!a,onClick:ve,onDurationChange:e=>_(e.currentTarget.duration||0),onError:()=>d(!0),onLoadedMetadata:e=>{_(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>p(!1),onPlay:()=>p(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:ce??void 0,preload:`metadata`,ref:T,src:P}),(0,$.jsx)(Ho,{$visible:!f,onClick:ve,title:l(`play`),type:`button`,children:(0,$.jsx)(bt,{size:28})}),(0,$.jsxs)(Uo,{$visible:m,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Wo,{children:[(0,$.jsx)(`span`,{children:No(v)}),(0,$.jsx)(`span`,{children:No(g)})]}),(0,$.jsx)(r,{$fill:ie(v,0,g||0),"aria-label":l(`seek`),max:g||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(v,g||0)})]})]}):oe&&P?(0,$.jsx)(`audio`,{controls:!0,src:P}):j&&(N??ue)?(0,$.jsx)(zo,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:N??ue})}):M&&de&&!ee?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:de}):M?(0,$.jsx)(dt,{size:64}):se?(0,$.jsx)(Go,{children:S||!b?(0,$.jsx)(qo,{children:l(`loading`)}):b.error?(0,$.jsx)(qo,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ko,{children:b.text}),b.truncated&&(0,$.jsx)(qo,{children:l(`showing_the_first_256_kb`)})]})}):A&&ce?(0,$.jsx)(`img`,{alt:``,src:ce}):fe?(0,$.jsx)(`img`,{alt:``,src:fe}):e.isDirectory?(0,$.jsx)(pt,{size:64}):(0,$.jsx)(dt,{size:64})}),(0,$.jsx)(Bo,{onDoubleClick:()=>{ne(210),oi(`yafm.preview.media.height`,210)},onPointerDown:ge,onPointerMove:F,onPointerUp:_e,title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Jo,{children:[(0,$.jsx)(Yo,{title:e.path,children:e.name}),s&&(0,$.jsx)(Xo,{children:s}),(0,$.jsx)(Zo,{children:e.fields.map(e=>(0,$.jsxs)(Qo,{children:[(0,$.jsx)($o,{children:e.label}),(0,$.jsx)(es,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(ua,{value:e.time})})]},e.label))})]})]})]})}function Mo(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function No(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Po=W.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Fo=W.div`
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
`,Io=W.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Ft}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Lo=W.div`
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
`,Ro=W.div`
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
`,zo=W.div`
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
`,Bo=W.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Vo=W.div`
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
`,Ho=W.button`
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
`,Uo=W.div`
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
`,Wo=W.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Go=W.div`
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
`,Ko=W.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,qo=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Jo=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Yo=W.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Xo=W.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Zo=W.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Qo=W.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,$o=W.span`
    color: var(--text-muted);
`,es=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function ts({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=kn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&$r[e.icon]?(0,$.jsx)($.Fragment,{children:$r[e.icon](t)}):(0,$.jsx)(pt,{size:t})}var ns=`yafm.colors.saved`,rs=`yafm.colors.history`,is=24,as=16,os=0,ss=new Set;function cs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function ls(e,t){let n=si(e),r=new Set,i=[];for(let e of n??[]){let n=cs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function us(){return ls(ns,is)}function ds(){return ls(rs,as)}function fs(){os+=1;for(let e of ss)e()}function ps(e){let t=cs(e);if(!t)return;let n=[t,...ds().filter(e=>e!==t)].slice(0,as);ti(rs,n),fs()}function ms(e){let t=cs(e);if(!t)return;let n=[t,...us().filter(e=>e!==t)].slice(0,is);ti(ns,n),fs()}function hs(e){let t=cs(e);t&&(ti(ns,us().filter(e=>e!==t)),fs())}function gs(e){return ss.add(e),()=>{ss.delete(e)}}function _s(){let e=(0,Y.useSyncExternalStore)(gs,()=>os);return(0,Y.useMemo)(()=>({saved:us(),history:ds()}),[e])}function vs(e){let t=cs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function ys({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function bs({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function xs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Ss({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=V(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=vs(e)??{r:0,g:0,b:0},[_,v]=(0,Y.useState)(()=>bs(g)),[y,b]=(0,Y.useState)(e),{saved:x,history:S}=_s(),C=ys(xs(_)),ee=xs(_),[w,T]=(0,Y.useState)(()=>({r:String(Math.round(ee.r)),g:String(Math.round(ee.g)),b:String(Math.round(ee.b))})),E=(0,Y.useRef)(C);E.current=C;let D=(0,Y.useCallback)(()=>{p(!1),d.current&&=(ps(E.current),!1)},[]),O=e=>{v(e);let n=ys(xs(e));b(n),d.current=!0,t(n)},te=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||O(bs({...ee,[e]:n}))},ne=e=>T(t=>({...t,[e]:String(Math.round(ee[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=vs(e);t&&(v(bs(t)),b(e))},[e,f]),(0,Y.useEffect)(()=>{T({r:String(Math.round(ee.r)),g:String(Math.round(ee.g)),b:String(Math.round(ee.b))})},[C]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let re=()=>{if(n)return;if(f){D();return}let t=vs(e);t&&(v(bs(t)),b(e)),p(!0)},k=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));O({..._,s:n,v:r})},ae=e=>{let n=vs(e);n&&(v(bs(n)),b(e),E.current=e,d.current=!1,t(e),ps(e),p(!1))},A=cs(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Cs,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,$.jsx)(ws,{$color:A})}),f&&m&&(0,Ia.createPortal)((0,$.jsxs)(Ts,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(Es,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,k(e)},onPointerMove:e=>{u.current&&k(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Ds,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,$.jsx)(Os,{$fill:ie(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>O({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(ks,{children:[(0,$.jsx)(As,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=cs(n),i=r?vs(r):null;i&&(v(bs(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Fs,{onClick:()=>ms(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(en,{size:11})})]}),(0,$.jsx)(js,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Ms,{children:[(0,$.jsx)(Ns,{children:e.toUpperCase()}),(0,$.jsx)(Ps,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:w[e]})]},e))}),x.length>0&&(0,$.jsxs)(Is,{children:[(0,$.jsx)(Ls,{children:o(`saved_colors`)}),(0,$.jsx)(Rs,{children:x.map(e=>(0,$.jsxs)(zs,{children:[(0,$.jsx)(Bs,{$color:e,onClick:()=>ae(e),title:e,type:`button`}),(0,$.jsx)(Vs,{onClick:t=>{t.stopPropagation(),hs(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(It,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(Is,{children:[(0,$.jsx)(Ls,{children:o(`color_history`)}),(0,$.jsx)(Rs,{children:S.map(e=>(0,$.jsx)(Bs,{$color:e,onClick:()=>ae(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Cs=W.button`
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
`,ws=W.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,Ts=W.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Gt}
    ${Zt}
`,Es=W.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Ds=W.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Os=W(r)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,ks=W.div`
    display: flex;
    gap: 5px;
`,As=W(ze)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,js=W.div`
    display: flex;
    gap: 5px;
`,Ms=W.label`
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
`,Ns=W.span`
    color: var(--text-muted);
    font-size: 9px;
`,Ps=W.input`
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
`,Fs=W.button`    display: grid;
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
`,Is=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Ls=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Rs=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,zs=W.div`
    position: relative;
`,Bs=W.button`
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
`,Vs=W.button`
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

    ${zs}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Hs=`#64748b`;function Us(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Ws({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=V(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);Ee(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Ia.createPortal)((0,$.jsxs)(Gs,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(Ks,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(qs,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(It,{size:11})})]}),(0,$.jsxs)(Js,{children:[p.length===0&&(0,$.jsx)(Zs,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(Ys,{children:[(0,$.jsx)(Ss,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Xs,{$color:t,$ink:Us(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(B,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(Qs,{children:[(0,$.jsx)(Ss,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)($s,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(ec,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Gs=W.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Zt}
`,Ks=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,qs=W.button`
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
`,Js=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Ys=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Xs=W.button`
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
`,Zs=W.span`
    font-size: 11px;
    color: var(--text-muted);
`,Qs=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,$s=W(ze)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,ec=W.button`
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
`;function tc({path:e,name:t,isDirectory:n,size:r=18}){let i=zn(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(pt,{size:r}):(0,$.jsx)(Pr,{name:Ir(t),size:r})}var nc=`application/x-yafm-paths`,rc=[nc,`text/uri-list`];function ic(e){return e?.types.some(e=>rc.includes(e.toLowerCase()))??!1}function ac(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(nc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(sc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var oc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function sc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return oc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function cc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function lc(e,t,n=!0){e.dataTransfer.setData(nc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(cc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function uc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=V(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),x=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=x.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&ic(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=ac(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let S=new Set([...e,...t].map(e=>e.path)),C=S.size>0&&[...S].every(e=>m.has(e)),ee=S.size,w=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},T=()=>{h(C?new Set:S)},E=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},D=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},O=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},te=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ne=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},re=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},k=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(xc,{$checked:n,draggable:!0,onClick:()=>w(e.path),onDragStart:r=>{lc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Sc,{$checked:n,onClick:t=>{t.stopPropagation(),w(e.path)},type:`button`,children:n&&(0,$.jsx)(B,{size:8})}),(0,$.jsx)(tc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Cc,{children:[(0,$.jsx)(wc,{children:e.name}),(0,$.jsx)(Tc,{children:Ce(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},ie=e=>{ic(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(dc,{$dragging:g,"data-tray":`true`,ref:x,style:{left:i.x,top:i.y},onDragEnter:ie,onDragOver:ie,onDrop:e=>{let{paths:t}=ac(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(fc,{onPointerDown:E,onPointerMove:D,onPointerUp:O,children:[(0,$.jsxs)(pc,{children:[(0,$.jsx)(Lt,{size:12}),p(`tray`),(0,$.jsx)(A,{filled:!0,padding:`0 5px`,tone:`count`,children:ee})]}),(0,$.jsxs)(mc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(hc,{onClick:T,title:p(C?`select_none`:`select_all`),type:`button`,children:p(C?`none`:`all`)}),(0,$.jsx)(hc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(gc,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(It,{size:10})})]})]}),(0,$.jsxs)(_c,{children:[(0,$.jsxs)(yc,{children:[p(`in_this_app`),(0,$.jsx)(A,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(vc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>k(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(yc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(A,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(bc,{children:p(`cut`)})]}),t.map(e=>k(e,n))]})]}),(0,$.jsxs)(Ec,{children:[(0,$.jsx)(Dc,{$plain:!0,disabled:y.length===0,onClick:ne,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(Dc,{disabled:m.size===0||!a,onClick:re,type:`button`,children:p(`move_here`)}),(0,$.jsx)(Dc,{$danger:!0,disabled:y.length===0,onClick:te,type:`button`,children:p(`remove`)})]})]})}var dc=W.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Gt}
    ${Zt}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,fc=W.div`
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
`,pc=W.span`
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
`,mc=W.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,hc=W.button`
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
`,gc=W.button`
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
`,_c=W.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,vc=W.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,yc=W.div`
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
`,bc=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,xc=W.div`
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
`,Sc=W.button`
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
`,Cc=W.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,wc=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tc=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ec=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Dc=W.button`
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
`,Oc=200,kc=3e3,Ac=new Set,jc={},Mc=`yafm.columnWidths`,Nc=64,Pc=720,Fc=160;function Ic({listing:e,loading:t,error:r,find:a=ni,view:o,showImages:s,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:g,showCheckboxes:_=!0,openOnSingleClick:v=!1,shortcuts:x=Hr(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:ee,onRename:T,onClipboardChanged:E,cutPaths:D=Ac,onTransfer:O,onAddToTray:te,platform:re,onAddFavorite:k,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:A,onOpenAsArchive:oe,onAddToStartMenu:j,onPaste:se,confirmDelete:M=!1,previewVideoAudio:ce=!1,previewVideoAutoplay:N=!1,showDetails:P=!0,onPreviewInfo:fe,onActivate:pe,groupOf:he,onGridScroll:ge,gridFooter:F,allowBackgroundMenu:ve=!0,readOnly:ye=!1,onSelectionChange:be,onSelectionCountChange:xe,selectionMenuRequest:Se,selectionMenuId:Ce,singleSelect:I=!1,pendingRename:Te=null,pendingRenameToken:Ee=0,selectMatchesToken:De=0,selectRequest:ke=null,onLoadMore:Ae,onLoadRest:je,onEnsureComplete:Me,busyPaths:L=jc}){let R=V(),Ie=$i(),Re=(0,Y.useRef)(null),z=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),Be=(0,Y.useRef)(0),Ve=(0,Y.useRef)(null),He=(0,Y.useRef)(null),Ue=(0,Y.useRef)(0),We=(0,Y.useRef)(null),[Ge,Ke]=(0,Y.useState)({top:0,height:640}),qe=(0,Y.useRef)(null),Je=(0,Y.useRef)(!1),Ye=(0,Y.useRef)(!1),Xe=(0,Y.useRef)(null),Ze=(0,Y.useRef)(null),[Qe,$e]=(0,Y.useState)(null),et=me(l,u),[tt,nt]=(0,Y.useState)(Oc),[rt,it]=(0,Y.useState)(()=>new Set),[at,ot]=(0,Y.useState)(()=>si(Mc)??{}),st=(0,Y.useRef)(rt),ct=(0,Y.useRef)([]);st.current=rt,(0,Y.useEffect)(()=>be?.([...rt]),[rt,be]),(0,Y.useEffect)(()=>xe?.(rt.size),[rt,xe]),(0,Y.useEffect)(()=>{let e=Se;if(!e||e.token===dt.current)return;dt.current=e.token;let t=[...st.current].filter(e=>!Xi(L,e));t.length!==0&&(ut({x:e.x,y:e.y,paths:t,background:!1}),ur().then(Dt,()=>Dt(!1)))},[L,Se]);let[lt,ut]=(0,Y.useState)(null),dt=(0,Y.useRef)(0),[ft,pt]=(0,Y.useState)(null),[mt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[vt,yt]=(0,Y.useState)(null),bt=(0,Y.useRef)(vt);bt.current=vt;let xt=(0,Y.useRef)(0),St=(0,Y.useRef)(pe);St.current=pe;let[Ct,wt]=(0,Y.useState)(()=>{let e=ri(`yafm.preview.width`,320);return e>=220?e:320}),Tt=(0,Y.useCallback)(e=>{wt(e),oi(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,Y.useState)(!1),Ot=(0,Y.useCallback)((e,t)=>{let n=[...st.current];n.length!==0&&(ut({x:e,y:t,paths:n,background:!1}),ur().then(Dt,()=>Dt(!1)))},[]);(0,Y.useEffect)(()=>{if(Ce)return fi(Ce,rt.size>0?Ot:null),()=>fi(Ce,null)},[Ce,rt,Ot]),(0,Y.useEffect)(()=>{it(new Set),yt(null),ut(null),qe.current=null},[e?.path]),(0,Y.useEffect)(()=>{it(new Set),yt(null),qe.current=null},[C]);let kt=a.query.length>0,At=(0,Y.useMemo)(()=>de.filter(e=>o.columns?.includes(e.id)),[o.columns]),jt=o.columns?.includes(`linkTarget`)??!1,Mt=(0,Y.useCallback)(e=>Math.min(Pc,Math.max(Nc,at[e.id]??e.width)),[at]),Nt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,Y.useRef)(null),Ft=(0,Y.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??Fc),H=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Lt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},Rt=e=>ot(t=>{let n={...t};return delete n[e],ti(Mc,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Pt.current;if(!t)return;let n=e.clientX-t.startX;ot(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Fc),i=Math.min(Math.min(Pc,t.left.start+r),Math.max(Nc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Pc,Math.max(Nc,t.left.start+n)),a=Math.min(Math.min(Pc,r-Nc),Math.max(Math.max(Nc,r-Pc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Pt.current&&(Pt.current=null,ot(e=>(ti(Mc,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>ot(()=>(ti(Mc,{}),{}));return window.addEventListener(Ne,e),()=>window.removeEventListener(Ne,e)},[]);let zt=(0,Y.useMemo)(()=>({query:a?.query??``,matchCase:a?.matchCase??!1,regex:a?.regex??!1}),[a?.query,a?.matchCase,a?.regex]),Bt=a?.mode??`dim`,Vt=(0,Y.useDeferredValue)(zt),Ht=(0,Y.useRef)(null),U=(0,Y.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,o.sort===`size`||o.sort===`items`?e.folderSizes:null,o.sort===`size`||o.sort===`items`?e.counts:null,kt,Vt,Bt,Ie,o.sort,o.sortDescending,R,D],i=r=>{let i=r.isDirectory?ea(Ie,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:kt?ui(a,Vt):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:D.has(r.fullPath)}},a=Ht.current,s=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&s&&a.entries.length<=e.entries.length&&(a.entries.length===0||a.entries[0]===e.entries[0]&&a.entries[a.entries.length-1]===e.entries[a.entries.length-1]),l=e.ordered&&(o.sort===`modified`||o.sort===`created`),u=Uc(o,e,R),d;if(c&&a!==null){let t=[];for(let n=a.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);kt&&Bt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?a.rows:[...a.rows,...t]:t.length>4e3?Wc([...a.rows,...t],o,e,R):Gc(a.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!kt||Bt===`dim`||e.ranges!==null);d=l?t:Wc(t,o,e,R)}return Ht.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,o.sort===`size`||o.sort===`items`?e?.folderSizes:null,o.sort===`size`||o.sort===`items`?e?.counts:null,kt,Vt,Bt,Ie,o.sort,o.sortDescending,R,D]);ct.current=U,(0,Y.useEffect)(()=>{De!==0&&it(new Set(ct.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[De]);let Ut=Math.max(40,o.iconSize+20),W=(Ae!==void 0||je!==void 0)&&!kt?Math.max(U.length,e?.total??0):U.length,Wt=Math.min(Math.max(0,Math.floor(Ge.top/Ut)-4),W),Gt=Math.min(W,Wt+Math.ceil(Ge.height/Ut)+10),Kt=Math.min(Gt,U.length),qt=(0,Y.useMemo)(()=>U.slice(Math.min(Wt,U.length),Kt),[U,Wt,Kt]),Jt=Math.max(0,Gt-Math.max(Wt,U.length));(0,Y.useEffect)(()=>{U.length===0||W<=U.length||(Wt>=U.length?je?je():Ae?.():Gt>=U.length&&Ae?.())},[Ae,je,U.length,W,Wt,Gt]),(0,Y.useEffect)(()=>{let e=He.current;if(!e||o.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ke({top:0,height:e.clientHeight});let t=()=>Ke(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[o.mode]),(0,Y.useEffect)(()=>{Ke(e=>({...e,top:0})),He.current&&He.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{if(a.currentPath){if(o.mode===`list`){let e=U.findIndex(e=>e.entry.fullPath===a.currentPath),t=He.current;if(e<0||!t)return;let n=e*Ut;(n<t.scrollTop||n+Ut>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Re.current?.scrollIntoView({block:`nearest`})}},[a.currentPath,o.mode,U,Ut]);let[Yt,Xt]=(0,Y.useState)({section:0,line:0}),[Zt,Qt]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),$t=(0,Y.useRef)(null),en=o.mode===`grid`,tn=(0,Y.useMemo)(()=>{if(!en)return[];if(!he)return hi(U,_i,e=>e.entry);let e=[];for(let t of U){let n=he(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[U,en,he]);(0,Y.useLayoutEffect)(()=>{let e=Xe.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Zt.margin;Qt(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,nn]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=Xe.current;if(!e||o.mode!==`grid`)return;let t=new ResizeObserver(()=>nn(e=>e+1));return t.observe(e),()=>t.disconnect()},[o.mode]);let rn=(0,Y.useMemo)(()=>{let e=o.gridSize,t=Math.max(1,Zt.columns),{header:n,gap:r,margin:i}=Zt,a=0;return{items:tn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===tn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[tn,Zt,o.gridSize]),an=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=rn;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Yt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Yt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[rn,Yt]),on=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=Xe.current,t=$t.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=rl(rn,Math.max(0,r-e.clientHeight/2));Xt(e=>e.section===i.section&&e.line===i.line?e:i)},[rn.columns,rn.tile,rn.header,rn.gap,rn.margin]),(0,Y.useLayoutEffect)(()=>{let e=on.current,t=Xe.current,n=$t.current;if(on.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Yt]);let sn=(0,Y.useRef)(0),cn=(0,Y.useCallback)(e=>{sn.current===0&&(sn.current=requestAnimationFrame(()=>{sn.current=0;let t=$t.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=an;if(r<a-2||r+i*1.5>a+o){let e=rl(rn,Math.max(0,r-i));Xt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ae?.()}))},[rn,an,Ae]);(0,Y.useEffect)(()=>()=>{Ue.current!==0&&cancelAnimationFrame(Ue.current),sn.current!==0&&cancelAnimationFrame(sn.current)},[]);let ln=(0,Y.useCallback)(e=>{for(let t=0;t<rn.items.length;t++){let n=rn.items[t].section.items.findIndex(t=>y(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/rn.columns),i=rn.items[t].start+(r>0?rn.header+r*(rn.tile+rn.gap):0);return on.current={top:i},Xt({section:t,line:r}),!0}return!1},[rn]),un=(0,Y.useCallback)(e=>{let t=e.filter(e=>U.some(t=>y(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=U.findIndex(e=>y(e.entry.fullPath,n));return it(new Set(t)),qe.current=n,o.mode===`list`&&He.current&&r>=0?He.current.scrollTo({top:Math.max(0,r*Ut-He.current.clientHeight/2),behavior:`instant`}):ln(n),!0},[U,Ut,o.mode,ln]);(0,Y.useEffect)(()=>{let e=z.current;e&&e.length!==0&&un(e)&&(z.current=null)},[un]);let dn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{ke&&y(ke.directory,e?.path??``)&&ke.token!==dn.current&&un(ke.paths)&&(dn.current=ke.token)},[ke,e?.path,un]),(0,Y.useEffect)(()=>{on.current=null,Xt({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{Yt.section<tn.length||(on.current=null,Xt({section:0,line:0}),Xe.current&&Xe.current.scrollTo({top:0,behavior:`instant`}))},[tn.length,Yt.section]),(0,Y.useEffect)(()=>{a.currentPath&&o.mode===`grid`&&ln(a.currentPath)},[a.currentPath,ln,o.mode]);let fn=(0,Y.useMemo)(()=>s?U.filter(e=>!e.entry.isDirectory&&pi(e.entry.name)):[],[U,s]),pn=fn.length,mn=(0,Y.useMemo)(()=>fn.map(e=>e.entry.fullPath),[fn]),hn=(0,Y.useMemo)(()=>fn.slice(0,tt),[fn,tt]),gn=(0,Y.useMemo)(()=>s?hi(hn,mi,e=>e.entry):[],[hn,s]),_n=(0,Y.useMemo)(()=>gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[gn]),vn=mn.filter(e=>rt.has(e)).length,yn=mn.length>0&&vn===mn.length,bn=vn>0&&!yn;(0,Y.useEffect)(()=>{nt(Oc),ze.current=null,window.clearTimeout(Be.current)},[e?.path]),(0,Y.useEffect)(()=>{s&&o.mode===`list`||(Je.current=!1)},[s,o.mode]);let xn=(0,Y.useMemo)(()=>U.map(e=>e.entry.fullPath),[U]),Sn=(0,Y.useMemo)(()=>en?tn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):xn,[xn,en,tn]),Cn=U.length>0&&rt.size>=U.length,wn=rt.size>0&&!Cn,Tn=!Me||kt||(e?.entries.length??0)>=(e?.total??0),En=e=>{if(I)return;if(!Tn){ze.current=e,Me?.(),window.clearTimeout(Be.current),Be.current=window.setTimeout(()=>{ze.current&&(ze.current=null,it(new Set(ct.current.map(e=>e.entry.fullPath))))},kc);return}let t=e===`rows`?xn:mn;window.clearTimeout(Be.current),ze.current=null,it(new Set(t)),qe.current=t[0]??null};(0,Y.useEffect)(()=>{let e=ze.current;if(!e||!Tn)return;window.clearTimeout(Be.current),ze.current=null;let t=e===`rows`?U.map(e=>e.entry.fullPath):mn;it(new Set(t)),qe.current=t[0]??null},[mn,U,Tn]);let Dn=()=>{I||(Cn?Pn():En(`rows`))},On=(0,Y.useCallback)((e,t)=>{I||e.length===0||(it(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(qe.current=e[0]??null))},[I]),kn=e?.path??``,An=(0,Y.useCallback)((e,t)=>{if(I){qe.current=t,it(new Set([t]));return}let n=e.ctrlKey||e.metaKey;it(r=>{if(e.shiftKey&&qe.current!==null){let e=xn.indexOf(qe.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),qe.current=t,e}return qe.current=t,new Set([t])})},[xn,I]),jn=(0,Y.useCallback)((e,t)=>{Ye.current=!1,An(e,t)},[An]),Mn=(0,Y.useCallback)((e,t)=>{Ye.current=!0,An(e,t)},[An]),Nn=(0,Y.useCallback)(e=>{I?(qe.current=e,it(new Set([e]))):(qe.current=e,it(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[I]),Pn=(0,Y.useCallback)(()=>{qe.current=null,Ye.current=!1,ze.current=null,window.clearTimeout(Be.current),it(new Set)},[]);(0,Y.useEffect)(()=>{if(Ee===0||!Te||xt.current===Ee||!e?.entries.some(e=>e.fullPath===Te))return;xt.current=Ee,qe.current=Te,it(new Set([Te])),yt({path:Te,value:Oe(Te)});let t=U.findIndex(e=>e.entry.fullPath===Te),n=He.current;if(!(t<0||!n)){if(o.mode===`list`){let e=t*Ut;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Te)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,e,Te,Ee,Ut,U,o.mode]),(0,Y.useEffect)(()=>{if(!vt)return;let e=U.findIndex(e=>e.entry.fullPath===vt.path),t=He.current;if(!(e<0||!t)){if(o.mode===`list`){let n=e*Ut;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(vt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,vt,Ut,U,o.mode]);let Fn=(0,Y.useCallback)(()=>ut(null),[]),In=(0,Y.useCallback)((e,t)=>{Xi(L,e.fullPath)||(e.isDirectory?p(e.fullPath,Ur(t)):m?.(e.fullPath,Ur(t)))},[L,p,m]),Ln=(0,Y.useCallback)((e,t,n)=>{Xi(L,e.fullPath)||$e({entry:e,x:t,y:n})},[L]),Rn=(0,Y.useRef)(null),zn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=rt.has(n)?[...rt]:[n];r.some(e=>Xi(L,e))?e.preventDefault():lc(e,r)},[L,rt]),Bn=(0,Y.useCallback)(e=>{if(!ic(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Rn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Vn=(0,Y.useCallback)(e=>{if(ye)return;let{paths:t,move:n}=ac(e),r=Rn.current??kn;Rn.current=null,t.length!==0&&O&&(e.preventDefault(),O(t,r,!e.ctrlKey&&n))},[kn,O,ye]),Hn=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ye||Xi(L,t??kn)||!t&&!ve||t&&Xi(L,t))return;let n=st.current;t&&!n.has(t)&&it(new Set([t])),t&&(qe.current=t);let r=t?n.has(t)?[...n]:[t]:[];ut({x:e.clientX,y:e.clientY,paths:r,background:!t}),ur().then(Dt,()=>Dt(!1))},[ve,L,kn]),Un=(0,Y.useCallback)(()=>ee?.(),[ee]),Wn=(e,t)=>{qe.current=e,it(new Set([e])),t&&yt({path:e,value:Oe(e)}),Un()},Gn=ft&&(0,$.jsx)(Ua,{initialDirectory:kn,initialName:ft.name,onCancel:()=>pt(null),onCompress:async e=>{let t=await yr(ft.paths,e);return t.cancelled?!0:!t.ok||!t.path?(ma(t.error??R(`could_not_create_the_archive`)),!1):(Wn(t.path,!1),!0)}}),Kn=mt&&(0,$.jsx)(io,{confirmLabel:R(`git_commit`),initial:``,onCancel:()=>ht(null),onConfirm:e=>{let t=mt;ht(null),Ca(kn,e,t).then(e=>{e.ok?Un():ma(e.message??R(`git_operation_failed`))})},title:R(`git_commit_message`)}),qn=async(e,t=!1)=>{let n=e.filter(e=>!Xi(L,e));if(n.length===0)return;let r=t;if(e.some(w)){let t=[];for(let n of e)if(!w(n))t.push(n);else{if(ct.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){ma(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await Yr(n))}catch(e){ma(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Sr(n,r)&&(Dt(!0),E?.())},Jn=async e=>{if(!e||Xi(L,e))return;let t=await Or(e);t.cancelled||(t.ok?(z.current=t.created,Un(),se?.()):ma(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},Yn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await pr(kn,t):await vr(kn,e);!n.ok||n.path===null?ma(n.error??R(`could_not_create_the_item`)):(qe.current=n.path,it(new Set([n.path])),yt({path:n.path,value:Oe(n.path)}),Un())},Xn=e=>{Xi(L,e.fullPath)||(it(new Set([e.fullPath])),qe.current=e.fullPath,yt({path:e.fullPath,value:e.name}))},Qn=(0,Y.useCallback)(e=>yt(t=>t&&{...t,value:e}),[]),$n=(0,Y.useCallback)(()=>yt(null),[]),er=(0,Y.useCallback)(async()=>{let e=bt.current;if(yt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ct.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||Xi(L,e.path))return;let r=await K(e.path,t);r.ok?(Pn(),r.path&&T?.(e.path,r.path),Un(),window.setTimeout(()=>Un(),250)):ma(r.error??R(`could_not_rename_the_entry`))},[L,Pn,T,Un,R]),tr=async(e,t=!1)=>{let n=e.filter(e=>!Xi(L,e));if(n.length===0||(t||M)&&!await nr(n,t))return;let r=t,i=await br(n,r);if(!i.ok&&i.needsPermanent){if(!await nr(n,!0))return;r=!0,i=await br(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await br(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)Pn(),Un();else{if(i.cancelled){Un();return}ma(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,Y.useCallback)((e,t)=>new Promise(n=>_t({paths:e,permanent:t,resolve:n})),[]),rr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>_t({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,Y.useCallback)(e=>{_t(t=>(t?.resolve(e),null))},[]),ar=(0,Y.useCallback)(()=>Ye.current&&Ze.current!==null,[]),sr=(0,Y.useCallback)(()=>ar()?_n:Sn,[ar,_n,Sn]),cr=(0,Y.useCallback)(e=>{let t=ar(),n=t?Ze.current:o.mode===`grid`?Xe.current:He.current;if(!n||!t&&o.mode===`list`&&(e===`left`||e===`right`))return;let r=sr();if(r.length===0)return;let i=qe.current&&r.includes(qe.current)?qe.current:rt.size===1?[...rt][0]:null,a=[...n.querySelectorAll(`[data-path]`)],s=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Rc(a,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(it(new Set([u])),qe.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[sr,rt,ar,o.mode]);(0,Y.useEffect)(()=>{if(!S||lt)return;let e=e=>{if(Vr(e.target))return;St.current?.();let t=kr(e),n=[...rt],r=n.length===1?U.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),cr(t.slice(5));else if(t===`home`||t===`end`){let n=sr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];it(new Set([r])),qe.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(x,`copy`,t)&&i(()=>{n.length>0&&qn(n)}),!ye&&J(x,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&Zn(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&it(new Set(e.created)),Un())})}),J(x,`cut`,t)&&i(()=>{n.length>0&&qn(n,!0)}),!ye&&J(x,`paste`,t)&&i(()=>void Jn(kn)),!ye&&J(x,`delete`,t)&&i(()=>{n.length>0&&tr(n)}),!ye&&J(x,`deletePermanently`,t)&&i(()=>{n.length>0&&tr(n,!0)}),J(x,`selectAll`,t)&&i(()=>{En(Je.current&&s&&mn.length>0?`previews`:`rows`)}),J(x,`invertSelection`,t)&&i(()=>{it(new Set(xn.filter(e=>!rt.has(e)))),qe.current=xn[0]??null}),!ye&&J(x,`rename`,t)&&r&&i(()=>void Xn(r)),J(x,`open`,t)&&r&&!Xi(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!ye&&J(x,`newFolder`,t)&&i(()=>void Yn(null)),!ye&&J(x,`terminal`,t)&&i(()=>void fr(kn)),!ye&&J(x,`properties`,t)&&i(()=>void or(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,L,qn,Yn,kn,S,lt,p,m,sr,Jn,mn,ye,tr,Xn,U,rt,x,s,cr]);let lr=gt?.running?(0,$.jsx)(po,{confirmLabel:gt.permanent?R(`delete`):R(`move`),message:gt.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:al(gt.programs),target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}):R(`programs_are_using_target_continue`,{programs:al(gt.programs),target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}),onCancel:()=>ir(!1),onConfirm:gt.blocked?void 0:()=>ir(!0),programs:gt.programs??[]}):gt?(0,$.jsx)(to,{confirmLabel:gt.permanent?R(`delete`):R(`move`),danger:gt.permanent,message:gt.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:gt.paths.length===1?R(`this_item`):R(`count_items`,{count:gt.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:gt.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,G=(0,Y.useMemo)(()=>{if(!e||rt.size===0)return null;let t=xn.find(e=>rt.has(e));return t?U.find(e=>e.entry.fullPath===t)?.entry??null:null},[xn,e,U,rt]),dr=(0,Y.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),r=e.entries.length;return{name:Oe(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:e.parent??`—`},{label:R(`path`),value:e.path},{label:R(`size`),value:Pe(t)},{label:R(`items`),value:n(R,r,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[e,R]),mr=(0,Y.useMemo)(()=>{if(!G||!e)return null;let t=G.isDirectory?e.folderSizes[G.name]:void 0,n=e.tags[G.name]??[],r=G.name.lastIndexOf(`.`),i=r>0&&r<G.name.length-1?G.name.slice(r+1).toUpperCase():`—`;return{name:G.name,path:G.fullPath,isDirectory:G.isDirectory,size:G.size,modified:G.modified,created:G.created,fields:[{label:R(`type`),value:ra(G.name,G.isDirectory,G.linkTarget,R)},...G.isDirectory&&e.repositories?.includes(G.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...G.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:G.isDirectory?`—`:i},{label:R(`location`),value:e.path},{label:R(`full_path`),value:G.fullPath},{label:R(`size`),value:G.isDirectory?t===void 0?`—`:Pe(t):Pe(G.size)},...G.isDirectory?[{label:R(`items`),value:`${e.counts[G.name]??`—`}`}]:[],{label:R(`modified`),value:ue(G.modified),time:G.modified},{label:R(`created`),value:ue(G.created),time:G.created},{label:R(`link_status`),value:G.linkTarget==null?G.linkCount>1?R(`hard_link`):`—`:G.linkValid?`ok`:R(`broken`)},...G.linkTarget?[{label:R(`target`),value:G.linkTarget}]:[],...G.linkCount>1?[{label:R(`links`),value:String(G.linkCount)}]:[],{label:R(`attributes`),value:[G.isHidden?R(`hidden`):``,G.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:R(`tags`),value:n.join(`, `)}]:[]]}},[e,G,R]),hr=lt?.paths.length===1?lt.paths[0]:null,gr=hr?U.find(e=>e.entry.fullPath===hr)?.entry:void 0,_r=gr?{path:gr.fullPath,isDirectory:gr.isDirectory}:null,xr=(0,Y.useMemo)(()=>{let e=new Map(U.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(lt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[lt,U]),Cr=mr??dr,wr=(0,Y.useRef)(fe);wr.current=fe,(0,Y.useEffect)(()=>{wr.current?.(Cr)},[fe,Cr]);let Tr=P&&Cr&&(0,$.jsx)(jo,{info:Cr,onWidth:Tt,selectionNote:rt.size>1?n(R,rt.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ce,videoAutoplay:N,width:Ct});return r&&!e?(0,$.jsx)($l,{children:(0,$.jsx)(tu,{children:r})}):!e&&!t?(0,$.jsx)($l,{children:(0,$.jsx)(eu,{children:R(`nothing_selected`)})}):o.mode===`grid`?(0,$.jsxs)(Sl,{onPointerDown:pe,children:[(0,$.jsxs)(Cl,{children:[(0,$.jsxs)(_e,{ref:Xe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;ge?.(t),cn(t)},children:[_&&U.length>0&&(0,$.jsxs)(le,{children:[(0,$.jsx)(Le,{$checked:!I&&Cn,$partial:!I&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(B,{size:10}):wn?(0,$.jsx)(we,{}):null}),(0,$.jsx)(`span`,{children:R(Cn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(b,{$size:o.gridSize,children:(0,$.jsx)(ul,{size:o.gridSize})}):(0,$.jsxs)(`div`,{ref:$t,children:[(0,$.jsx)(Dl,{"aria-hidden":`true`,style:{height:an.top}}),(0,$.jsx)(fl,{busyPaths:L,counts:e?.counts,currentPath:kt?a.currentPath:null,groups:an.parts,gridSize:o.gridSize,innerRef:Re,onContextMenu:Hn,onOpen:p,onOpenFile:m,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:jn,onToggle:Nn,onTogglePaths:I?void 0:On,openOnSingleClick:v,renaming:vt,searching:kt,selected:rt,showCheckboxes:_,showTarget:jt}),(0,$.jsx)(Dl,{"aria-hidden":`true`,style:{height:Math.max(0,an.total-an.top-an.height)}})]}),!t&&e&&U.length===0&&(0,$.jsx)(Ql,{children:(0,$.jsx)(eu,{children:r??(kt&&a.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})}),F]}),lt&&(0,$.jsx)(Na,{canPaste:Et,directory:kn,platform:re,allowCompression:!0,menu:lt,onAddToTray:te,onAddFavorite:k,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:A,onOpenAsArchive:oe,onAddToStartMenu:j,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:tr,onOpen:p,onOpenFile:m,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:x,target:_r,targets:xr}),Gn,Kn,lr]}),Tr]}):(0,$.jsxs)(Sl,{onPointerDown:pe,children:[(0,$.jsxs)(Cl,{children:[(0,$.jsxs)(wl,{"data-scrollbar":`none`,onScroll:e=>{He.current&&He.current.scrollLeft!==e.currentTarget.scrollLeft&&(He.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ve,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(_l,{ref:Ft,children:[_&&(0,$.jsx)(Le,{$checked:!I&&Cn,$partial:!I&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(B,{size:10}):wn?(0,$.jsx)(we,{}):null}),(0,$.jsxs)(Tl,{onClick:()=>d(`name`),type:`button`,children:[R(`name`),Lc(o,`name`)]}),(0,$.jsx)(yl,{"aria-label":R(`resize_column`),onDoubleClick:()=>At[0]&&Rt(At[0].id),onPointerDown:H,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(vl,{children:[(0,$.jsxs)(Tl,{onClick:()=>d(e.id),type:`button`,children:[R(e.label),Lc(o,e.id)]}),t<At.length-1&&(0,$.jsx)(yl,{"aria-label":R(`resize_column`),onDoubleClick:()=>Rt(e.id),onPointerDown:e=>Lt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(El,{onClick:e=>{e.target===e.currentTarget&&Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;Ve.current&&Ve.current.scrollLeft!==t.scrollLeft&&(Ve.current.scrollLeft=t.scrollLeft),We.current=t,Ue.current===0&&(Ue.current=requestAnimationFrame(()=>{Ue.current=0;let e=We.current;e&&Ke(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:He,children:[t&&!e?(0,$.jsx)(cl,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[Wt>0&&(0,$.jsx)(`div`,{style:{height:Wt*Ut}}),qt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(ml,{busy:Xi(L,n),current:kt&&n===a.currentPath,dim:kt&&t.ranges===null,height:Ut,iconSize:o.iconSize,innerRef:Re,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Hn,onOpen:In,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:jn,onTagEdit:Ln,onToggle:Nn,openOnSingleClick:v,renaming:vt?.path===n?{value:vt.value}:null,row:t,selected:rt.has(n),showCheckboxes:_,showTarget:jt,template:Nt,visible:At},n)}),Jt>0&&Array.from({length:Jt},(e,t)=>(0,$.jsx)(ll,{height:Ut},`pending-${t}`)),Gt<W&&(0,$.jsx)(`div`,{style:{height:(W-Gt)*Ut}})]}),!t&&e&&U.length===0&&(0,$.jsx)($l,{children:(0,$.jsx)(eu,{children:r??(kt&&a.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`))})})]}),s&&fn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(i,{onDoubleClick:et.reset,onPointerDown:et.onPointerDown,onPointerMove:et.onPointerMove,onPointerUp:et.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Fe,{onPointerEnter:()=>{Je.current=!0},onPointerLeave:()=>{Je.current=!1},style:{height:et.height},children:[(0,$.jsxs)(c,{children:[_&&!I&&mn.length>0&&(0,$.jsx)(Le,{$checked:yn,$partial:bn,"aria-label":R(yn?`select_none`:`select_all`),disabled:I,onClick:e=>{e.stopPropagation(),yn?(ze.current=null,On(mn,!1)):En(`previews`)},title:R(yn?`select_none`:`select_all`),type:`button`,children:yn?(0,$.jsx)(B,{size:10}):bn?(0,$.jsx)(we,{}):null}),R(`preview`),(0,$.jsx)(ne,{children:pn>tt?`${hn.length} / ${pn}`:pn})]}),(0,$.jsx)(_e,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||nt(e=>e<pn?Math.min(pn,e+Oc):e)},children:(0,$.jsx)(fl,{busyPaths:L,counts:e?.counts,currentPath:kt?a.currentPath:null,groups:gn,gridSize:o.gridSize,onContextMenu:Hn,onOpen:p,onOpenFile:m,onSelect:Mn,onToggle:Nn,onTogglePaths:I?void 0:On,openOnSingleClick:v,searching:kt,selected:rt,showCheckboxes:_,showTarget:jt})})]})]}),Qe&&e&&(0,$.jsx)(Ws,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(Qe.entry.name,e,t),onClose:()=>$e(null),tags:e.tags[Qe.entry.name]??[],x:Qe.x,y:Qe.y}),lt&&(0,$.jsx)(Na,{canPaste:Et,directory:kn,platform:re,allowCompression:!0,menu:lt,onAddToTray:te,onAddFavorite:k,onRemoveFavorite:ie,favoritePaths:ae,onExtractArchive:A,onOpenAsArchive:oe,onAddToStartMenu:j,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:ht,onClose:Fn,onCompressTo:(e,t)=>pt({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:tr,onOpen:p,onOpenExternally:g,onOpenFile:m,onSelectEntry:h,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=U.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:x,target:_r,targets:xr}),Gn,Kn,lr]}),Tr]})}function Lc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Rc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var zc=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Bc(e,t,n,r){switch(t.sort){case`type`:return ra(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function Vc(e,t){return e(t===`move`?`moving`:`deleting`)}function Hc(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Uc(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=Bc(r.entry,e,t,n),o=Bc(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:zc.compare(String(a),String(o));return e.sortDescending?-s:s}}function Wc(e,t,n,r){let i=new Map(e.map(e=>[e,Bc(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:zc.compare(String(r),String(a));return t.sortDescending?-o:o})}function Gc(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function Kc(e,t,n,r,i){switch(e){case`type`:return ra(t.name,t.isDirectory,t.linkTarget,i);case`size`:return ol(t,n);case`modified`:return ue(t.modified);case`created`:return ue(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function qc(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Jc(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(qc(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Yc(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Xc(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Zc(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(qc(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Xc(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Xc(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Qc(e,t){return`${e(`git_changes_inside`)}\n${Zc(e,t)}`}function $c({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(Zl,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var el=new WeakMap,tl=new Map;function nl(e){let t=tl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=el.get(n.target);el.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),tl.set(e,t)),t}function rl(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function il(e,t,n){let r=nl(n);return el.set(e,t),r.observe(e),()=>{el.delete(e),r.unobserve(e)}}function al(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ol(e,t){if(!e.isDirectory)return Pe(e.size);let n=t[e.name];return n===void 0?`—`:Pe(n)}function sl({entry:e,size:t=18}){let n=V(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return il(e,()=>a(!0),`250px`)}},[i]);let o=zn(i?e.fullPath:null,e.isDirectory,t>32),s=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,c=kn(s);return(0,$.jsxs)(hl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Pr,{name:e.iconSource.slice(5),size:t}):c?(0,$.jsx)(`img`,{alt:``,height:t,src:c,width:t}):o?(0,$.jsx)(`img`,{alt:``,height:t,src:o,width:t}):e.isDirectory?(0,$.jsx)(pt,{size:t}):(0,$.jsx)(Pr,{name:Ir(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(gl,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(St,{size:Math.max(8,Math.round(t*.52))})})]})}function cl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Ol,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Ml,{children:[(0,$.jsx)(Al,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Al,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Al,{style:{width:t%2==0?44:92}},t))]},r))})}function ll({height:e}){return(0,$.jsxs)(kl,{style:{height:e},children:[(0,$.jsx)(Al,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Al,{style:{width:`34%`}})]})}function ul({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((n,r)=>(0,$.jsxs)(o,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(t,{children:(0,$.jsx)(Al,{style:{height:e,width:e}})}),(0,$.jsx)(S,{children:(0,$.jsx)(Al,{style:{height:9,width:`${n}%`}})})]},r))})}var dl=(0,Y.memo)(function({row:e,busy:n,current:r,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onRenameChange:m,onRenameCommit:h,onRenameCancel:g,onSelect:_,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=V(),ee=$i(),w=!e.entry.isDirectory&&pi(e.entry.name),T=(0,Y.useRef)(null),[E,D]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!w||E)return;let e=T.current;if(e){if(!(`IntersectionObserver`in window))D(!0);else return il(e,()=>D(!0),`400px`)}},[w,E]);let O=Vn(w&&E?e.entry.fullPath:null,192,e.entry.modified),[te,ne]=(0,Y.useState)(!1),re=w&&O!==null&&!te,k=e.entry.fullPath,ie=t=>{n||(e.entry.isDirectory?x(k,Ur(t)):S?.(k,Ur(t)))};return(0,$.jsxs)(o,{$busy:n!==null,$current:r,$dim:i,$image:re,$selected:u,onClick:e=>{_(e,k),f&&ie(e)},onContextMenu:e=>b(e,k),onDoubleClick:e=>{f||ie(e)},ref:e=>{T.current=e,r&&l&&(l.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":k,draggable:!p&&!n,children:[d&&(0,$.jsx)(bl,{$checked:u,onClick:e=>{e.stopPropagation(),y(k)},onDoubleClick:e=>e.stopPropagation(),title:C(u?`deselect`:`select`),type:`button`,children:u&&(0,$.jsx)(B,{size:10})}),(0,$.jsxs)(t,{children:[re?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:O}):(0,$.jsx)(Se,{children:e.place&&ee.useIcons?(0,$.jsx)(ts,{place:e.place,size:a}):(0,$.jsx)(sl,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(zl,{code:e.git,mark:!0,title:e.entry.isDirectory?Qc(C,e.git):Zc(C,e.git)}),e.repository&&(0,$.jsx)(Fl,{title:C(`git_repository`),children:(0,$.jsx)($e,{size:9})})]}),(0,$.jsxs)(xl,{children:[p?(0,$.jsx)(pl,{onCancel:()=>g?.(),onChange:e=>m?.(e),onCommit:()=>h?.(),value:p.value}):(0,$.jsx)(v,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)($c,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(oe,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(St,{size:9}),C(`encrypted`)]}),n&&(0,$.jsxs)(oe,{gap:4,tone:`danger`,title:Hc(C,n),children:[(0,$.jsx)(Pl,{}),Vc(C,n)]}),e.cut&&(0,$.jsxs)(Ul,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(tt,{size:9}),C(`cut`)]}),(0,$.jsx)(be,{children:e.entry.isDirectory?s===void 0?ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:s}):C(`type_size`,{type:ra(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:Pe(e.entry.size)})}),c&&e.entry.linkTarget&&(0,$.jsxs)(Gl,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Kt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function fl({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:s,selected:c,showCheckboxes:l,openOnSingleClick:u,renaming:d,onSelect:f,onToggle:p,onTogglePaths:m,onContextMenu:h,onOpen:g,onOpenFile:_,onRenameChange:v,onRenameCommit:y,onRenameCancel:x}){let S=V();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let C=t.items.map(e=>e.entry.fullPath),w=C.filter(e=>c.has(e)).length,T=C.length>0&&w===C.length,E=w>0&&!T,D=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(Re,{children:[t.headerShown!==!1&&(0,$.jsxs)(j,{children:[l&&m&&!D&&C.length>0&&(0,$.jsx)(Le,{$checked:T,$partial:E,"aria-label":S(T?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),m(C,!T)},title:S(T?`select_none`:`select_all`),type:`button`,children:T?(0,$.jsx)(B,{size:10}):E?(0,$.jsx)(we,{}):null}),S(t.label),(0,$.jsx)(ge,{children:t.total??t.items.length}),(0,$.jsx)(R,{})]}),(0,$.jsx)(b,{$size:n,children:t.items.map(t=>(0,$.jsx)(dl,{busy:Xi(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:ee(n),innerRef:s,itemCount:r?.[t.entry.name],onContextMenu:h,onOpen:g,onOpenFile:_,onSelect:f,onToggle:p,openOnSingleClick:u,onRenameCancel:x,onRenameChange:v,onRenameCommit:y,renaming:d?.path===t.entry.fullPath?d:null,row:t,selected:c.has(t.entry.fullPath),showCheckboxes:l,showTarget:i},t.entry.fullPath))})]},t.id)})})}function pl({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(Wl,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var ml=(0,Y.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:ee}){let w=V(),T=$i(),E=e.entry.fullPath;return(0,$.jsxs)(jl,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,E),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,E),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!g&&!t,children:[(0,$.jsxs)(Ml,{children:[a&&(0,$.jsx)(O,{$checked:i,onClick:e=>{e.stopPropagation(),v(E)},onDoubleClick:e=>e.stopPropagation(),title:w(i?`deselect`:`select`),type:`button`,children:i&&(0,$.jsx)(B,{size:10})}),e.place&&T.useIcons?(0,$.jsx)(hl,{children:(0,$.jsx)(ts,{place:e.place,size:c})}):(0,$.jsx)(sl,{entry:e.entry,size:c}),g?(0,$.jsx)(pl,{onCancel:ee,onChange:S,onCommit:C,value:g.value}):(0,$.jsx)(Nl,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)($c,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(oe,{tone:`amber`,title:w(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(St,{size:9}),w(`encrypted`)]}),t&&(0,$.jsxs)(oe,{gap:4,tone:`danger`,title:Hc(w,t),children:[(0,$.jsx)(Pl,{}),Vc(w,t)]}),e.git&&(0,$.jsx)(zl,{code:e.git,title:e.entry.isDirectory?Qc(w,e.git):Zc(w,e.git)}),e.repository&&(0,$.jsxs)(oe,{tone:`violet`,title:w(`git_repository`),children:[(0,$.jsx)($e,{size:9}),w(`git`)]}),e.cut&&(0,$.jsxs)(Ul,{tone:`accent`,title:w(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(tt,{size:9}),w(`cut`)]}),o&&e.entry.linkTarget&&(0,$.jsxs)(Gl,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(Kt,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,$.jsx)(Kl,{children:t.id===`tags`?(0,$.jsx)(ql,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:w(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,$.jsx)(Jl,{$color:t,$ink:Us(t),children:e},e)}):(0,$.jsx)(Yl,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(Xl,{children:w(`broken`)}):t.id===`modified`?(0,$.jsx)(ua,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(ua,{value:e.entry.created}):Kc(t.id,e.entry,f,p,w)},t.id))]})}),hl=W.span`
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
`,gl=W.span`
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
`,_l=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,vl=W.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,yl=W.span`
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
`,bl=W(O)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,xl=W(S)`
    user-select: none;
`,Sl=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Cl=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,wl=W.div`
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
`,Tl=W.button`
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
`,El=W.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Dl=W.div`
    flex: none;
`,Ol=W.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,kl=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Al=W.span`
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
`,jl=W.div`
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
`,Ml=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Nl=W.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Pl(){return(0,$.jsx)(T,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Fl=W.span`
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
`;function Il(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Ll(e){return`color-mix(in srgb, ${Il(e)} 62%, var(--text-primary))`}function Rl(e,t){return`color-mix(in srgb, ${Il(e)} ${t}%, transparent)`}function zl({code:e,title:t,mark:n=!1}){let r=n?Hl:Vl;return(0,$.jsx)(Bl,{$mark:n,title:t,children:Jc(e).map(t=>(0,$.jsx)(r,{$tone:Yc(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Bl=W.span`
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
`,Vl=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Rl(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Rl(e,12)};
    color: ${({$tone:e})=>Ll(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Hl=W.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Rl(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Rl(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Ll(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Ul=W(oe)`
    opacity: 0.85;
`,Wl=W.input`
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
`,Gl=W.span`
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
`,Kl=W.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,ql=W.button`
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
`,Jl=W.span`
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
`,Yl=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,Xl=W.span`
    color: #fca5a5;
`,Zl=W.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Ql=W.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,$l=W.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,eu=W.p`
    font-size: 13px;
    color: var(--text-muted);
`,tu=W.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,nu=50,ru=160;function iu({git:e}){let t=V(),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null),a=(0,Y.useRef)(0),o=(0,Y.useRef)(!1),[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(null),[d,f]=(0,Y.useState)([]),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(!1),[_,v]=(0,Y.useState)(null),y=au(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&o.current)return;o.current=!0;let i=++a.current;g(!0),v(null);try{let t=await va(e,n,nu);if(i!==a.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){i===a.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{i===a.current&&(o.current=!1,g(!1))}},[t]),S=()=>{let t=r.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),c(!0),f([]),m(!1),o.current=!1,x(e.root,0,!0))},C=(0,Y.useCallback)(()=>c(!1),[]),ee=(0,Y.useCallback)(()=>{p&&!o.current&&x(e.root,d.length,!1)},[d.length,e.root,p,x]);Ee(r,C,{enabled:s,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{c(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=i.current;s&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&ee()},[s,d.length,p,h,ee]);let w=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(fu,{$open:s,$state:y,"aria-expanded":s,"data-git-chip":!0,onClick:()=>s?C():S(),ref:r,title:[b,w,e.changed>0?n(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)($e,{size:11}),(0,$.jsx)(pu,{children:b}),y===`synced`&&(0,$.jsx)(hu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(B,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(hu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(hu,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(mu,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(gu,{children:e.changed})]}),s&&l&&(0,Ia.createPortal)((0,$.jsxs)(_u,{$bottom:l.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:l.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(vu,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)($e,{size:12}),t(`git`)]}),(0,$.jsx)(M,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),(0,$.jsx)(yu,{title:e.root,children:e.root}),(0,$.jsxs)(bu,{children:[(0,$.jsxs)(xu,{title:b,children:[(0,$.jsx)($e,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Su,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Cu,{$state:y,children:[y===`synced`&&(0,$.jsx)(B,{size:9}),w]})]}),e.changed>0&&(0,$.jsxs)(wu,{children:[(0,$.jsx)(Tu,{}),n(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Eu,{children:[t(`commits`),d.length>0&&(0,$.jsxs)(Du,{children:[d.length,p?`+`:``]})]}),(0,$.jsxs)(Ou,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-ru&&ee()},ref:i,children:[d.length===0&&!_&&(0,$.jsx)(Ru,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,$.jsx)(su,{commit:e},e.hash)),h&&d.length>0&&(0,$.jsx)(Vu,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)(zu,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(Bu,{onClick:()=>void x(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function au(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ou(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function su({commit:e}){let t=ou(e),n=t.slice(0,2);return(0,$.jsxs)(ku,{children:[(0,$.jsxs)(Au,{children:[(0,$.jsx)(ju,{title:e.hash,children:e.short}),(0,$.jsx)(Mu,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(Nu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Pu,{children:`·`}),(0,$.jsx)(ua,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Fu,{children:[n.map(e=>(0,$.jsx)(Iu,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Lu,{children:[`+`,t.length-n.length]})]})]})]})}function cu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function lu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var uu=`#58c982`,du=`#e7b341`,fu=W.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?lu(uu,50):lu(du,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?lu(uu,10):lu(du,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>cu(e===`synced`?uu:du)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?lu(uu,70):lu(du,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,pu=W.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mu=W.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${cu(du)};
`,hu=W.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>cu(e===`synced`?uu:du)};
`,gu=W.span`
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
`,_u=W(Ae)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,vu=W(De)`
    gap: 10px;
    padding: 10px 12px;
`,yu=W.div`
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
`,bu=W.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,xu=W.span`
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
`,Su=W.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cu=W.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?lu(uu,50):lu(du,55)};
    background: ${({$state:e})=>e===`synced`?lu(uu,10):lu(du,12)};
    color: ${({$state:e})=>cu(e===`synced`?uu:du)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,wu=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Tu=W.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Eu=W.div`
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
`,Du=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Ou=W(ye)`
    flex: 1;
    padding: 0 6px;
`,ku=W.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Au=W.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,ju=W.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Mu=W.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nu=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Pu=W.span`
    opacity: 0.6;
`,Fu=W.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Iu=W.span`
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
`,Lu=W.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Ru=W.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,zu=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Bu=W.button`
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
`,Vu=W.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Hu=1500,Uu=40;function Wu(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Gu(){let e=V(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>wn().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,Hu);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return Ee(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Yu,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(Xu,{$busy:f.length>0,children:(0,$.jsx)(qe,{size:11})}),(0,$.jsx)(Zu,{children:h>9?`9+`:h})]}),i&&o&&(0,Ia.createPortal)((0,$.jsxs)(Qu,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)($u,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(qe,{size:12}),e(`background_tasks`)]}),(0,$.jsx)(ed,{children:h}),(0,$.jsx)(M,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),(0,$.jsxs)(ye,{$gap:`8px`,$padding:`10px`,children:[(0,$.jsx)(Ku,{busy:!0,glyph:(0,$.jsx)(ad,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(Ku,{glyph:(0,$.jsx)(pt,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(Ku,{glyph:(0,$.jsx)(pt,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(Ku,{glyph:(0,$.jsx)(qe,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(Ku,{glyph:(0,$.jsx)(ut,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(ud,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Ku({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(td,{$tone:r,children:[(0,$.jsxs)(nd,{$tone:r,children:[(0,$.jsx)(rd,{$tone:r,children:n}),e,(0,$.jsx)(id,{$tone:r,children:t.length})]}),t.slice(0,Uu).map(e=>(0,$.jsx)(qu,{busy:i,path:e},e)),t.length>Uu&&(0,$.jsxs)(ld,{children:[`+`,t.length-Uu]})]})}function qu({path:e,busy:t=!1}){let{name:n,parent:r}=Wu(e);return(0,$.jsxs)(od,{$busy:t,title:e,children:[(0,$.jsx)(sd,{children:n}),r&&(0,$.jsx)(cd,{children:r})]})}var Ju=Qt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Yu=W.button`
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
`,Xu=W.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Zu=W.span`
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
`,Qu=W(Ae)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,$u=W(De)`
    gap: 9px;
    padding: 10px 12px;
    background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.10), rgba(var(--accent-rgb), 0.04));
`,ed=W.span`
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
`,td=W.section`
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
`,nd=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px 5px;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-tertiary)`};
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,rd=W.span`
    display: grid;
    place-items: center;
    color: ${({$tone:e})=>e===`active`?`var(--accent-primary)`:`var(--text-muted)`};

    svg {
        flex-shrink: 0;
    }
`,id=W.span`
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
`,ad=W.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Ju} 1.35s ease-in-out infinite;
`,od=W.div`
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
`,sd=W.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cd=W.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ld=W.span`
    padding: 3px 5px;
    color: var(--text-tertiary);
    font-family: var(--font-mono);
    font-size: 9.5px;
`,ud=W.p`
    padding: 14px 6px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,dd={},fd=!1,pd=new Set;function md(e){dd=e;for(let e of pd)e()}async function hd(){let e=await qr(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};md(t)}function gd(){fd||(fd=!0,hd().catch(()=>void 0),H.on(e=>{e.type===`share.peers`&&hd().catch(()=>void 0)}))}function _d(e){return gd(),pd.add(e),()=>{pd.delete(e)}}var vd=()=>dd;function yd(){return(0,Y.useSyncExternalStore)(_d,vd)}var bd={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},xd=`yafm://`,Sd={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Cd(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function wd(e){return`${xd}${e===`home`?`overview`:e}`}function Td(e){return Cd(e)?Sd[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Ed(e){let t=e.trim();if(t.length===0)return null;if(!Cd(t))return t;let n=Sd[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?wd(n):null}function Dd({location:e,size:t=13}){switch(Td(e)){case`home`:return(0,$.jsx)(Ve,{size:t});case`settings`:return(0,$.jsx)(Wt,{size:t});case`recycle`:return(0,$.jsx)(nt,{size:t});case`gallery`:return(0,$.jsx)(pt,{size:t});default:return a(e)?(0,$.jsx)(Rt,{size:t}):(0,$.jsx)(pt,{size:t})}}function Od(e){return Oe(e)}function kd(){let e=V(),t=yd();return n=>{let r=Td(n);return r?e(bd[r]):_(n,t)??Od(n)}}var Ad=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBwUBAQEBAQEAAAAAAAAAAAAAAAEAAgMEEAEBAQEBAAAAAAAAAAAAAAAAERIBAhEBAQEBAQAAAAAAAAAAAAAAABEBEgL/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDxxAmHhQpIJITECETAAiMajJRgw0UFLBNBhZpRNDQikijSDCKzgxpBiFZzqjSDCKygxpBiVZRRrFCqygRrFEayyEaxQqsYEbQsLVZQI2hYDWcUaQsTWaRGgQEqFRNAAoEqFAgkgUkkSChc2QFCoAEYMLNCDDc4MLNKMPDZI3SQY05w0LNZw3PJ4bnlM1nk2WmTZLNZQctsjlM1lkctcjlDpllZbZHKFYZHLbKiVY5WW2VkqschlvAiNYZCOiFyl0wyEb5DLTWawhY6Ml75TVYd4WN8liarCBG0L3garKBGkCJus4DSFiawiMoCQDRBoqGAEhNBjLFLBhoaJndJDQ8NzyWaSG55PzybnlM7pIaNMmymKzybnlrzybJZ3WfPJueWnPIxMVnk0aQYhus4aNIomaTI5PBiFJFDxRKkijSKIVnFGkUKrOKNIojWWQy2gRGschltAiNY5LlvAharn75LHRCxNZrn7wuXRC98lrPTm7wsdHfJe+U3mufvAjbvkIm6wgRtC94m6ygNIEDVZwIeBAaaGh4fnGHGs4bLTJueUzus8n55ac8mymN1nzyfnk/OGhZ3Sc8mjSGgZ3WcNzh4MLFLBhkgEGIUAFVUhCWqpGRaFKh0SjUoZEo1IyLVUTIKqkICkggQyRZwI1CIse8LG3eBFWqwyXvl0QsLVc/fJO+XT3yTvlN5rn75LHR3hcpuueFjfvkvfKarDvCxvCwN5rXJ8tOeTZc3nrPnk3PLTnDQs0mTQ0NEzSwYaCmSwySCSKUZEqpUNVSUvelRpQrPQaMXLWhWWg0oY10tMdBoxRvpaYaWlDy30tMNLSi5b6GsNDpRct6qw0PPQXLejWGjaQjajWOjaSjREo0A4BRBCBDJFnAjQIqc1lC5bQIms1z98ly6IWKt5rn75Ll0d4XIrWa2gw0FlwpYIiQCSqgEAoUwmoUnel70qH0Gmfel71qGNNF0z0XRh5a6L30y0Xvow8ttF0y0XTUMbaDTHS0oeWug0y0FMPLbS0x0qoY20tMNLSgjfRtOfQ6EUb6HTDS0ouXRo3PTm0bnoQcunRuenNo2hBy6NG059G0II6NGrn0aiCN6NY6NpkRoiU1CgqAIIFhwCJ3gRoCaooKqYwIUtLWooelpKHemGG70tJ3pa1DGmid6TvSUwxp30XTOlrUajTvovekpe9Mah6FZ0KYYehSUKTD0KShTDGlLSVBQ9VZ1VGNKqzqqUaUayqqUa0ayqoUbaNphRoXLfno2nPRoZjp0bnpzaNpDl089G05tG56Zg5dXPRuenLz0fnpkcunRq5+ejaEZjoo1hz0bnWRG1FlTVkQ6LRBhKWkpa7ZijSlpO9LWoYbvS96Wl71rMMNS0tLTGoaloUtMMHvS1FMMGhQAtQQRSlUgTS6CSQJIIEkikCSFAgoKBIwRpUFD0azGoRpRrKjQo2puemFGgR0c9G56c/OmoHLo56Pz05tG56ZjPLp56Pz05uejc9MwcunRtObno+hBy6OehrDno2mYzCUKWlr0Qw1LQBqGCAATEAgSHQSJgAKiRUKSKoaJEgQ8SVJAh4okzR4oCQDxRIgHgREoGiiJQMgioUCCSSQggRo0qCPRrMyEaUedZUaFG3On056asxmN9H56c9NoCOjno2nPz0NA5aoE9DIIUjAQgUCGJIAhkUWKGSRIoeIAkA8USIEaBEiRQ8CIkih4okzgRpAiNJAjSBEqzih4ojWcCNIEBZxQ8CAkA8BEoHgQEqGKBAhAEUCCNRpUEejSJCNaNZCFHckndySQlAkkkkkAQpAEKSBCkgQpAAMkioUiAGSBUYESwIdJEgQ6BZRRpAiLOBGkCAs4EaBAWcUaQIDWcCNIERZo8CAkiPABKjRQIooQgQgi+ikndwSQJCCRSSBIUCQggqFSgoFUIKCqpCgqSESpIUkkkkggSCSEAUBgSCBDIGlhY0AEkCNEDWUCNIERpIEPFBSzgRpFAWcCNIESpIoeKAs0eBEXYgoV3chRaFShwpaFKhlSVVKHqpKFSh6FLVUoaqkqqUPVSKoQ9Gs6NSh6qSqpRpVWdGpQ4s6qBGiJRoUMi0aAKBJGQIJJCCEQgCgFBFihkiSKHAEkCNEkzgRpFAWcUPFERoVFegDQQdSGhQRSqoJIaFBJDUCSVVBJDVQSA1UEENGlFIUkgNQCEI0qSNRpRCMNBBDRKI0CkABkkEKBBCkkgFIHEAgikkCkkU//2Q==`,jd=`/assets/bloom-BpfZWiaG.mp4`,Md=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFwAAAMBAQEBAAAAAAAAAAAAAAECAAMEBQcBAQEBAQEAAAAAAAAAAAAAAAABAgMEEAEBAQEBAQAAAAAAAAAAAAAAEQESAkERAQEBAQAAAAAAAAAAAAAAAAARAUH/wAARCADYAYADASIAAhEAAxEA/9oADAMBAAIRAxEAPwD4lUhdHABSWIkk1ESQtZiJCmsxAEYMaiAoaGjUQhoaGjUQkGHg8tRGcGNOR5WIzijXkeViVjBjXkeVhWMGNeVCFYxRryuVisYo15DcIrFRrCxFJAjSFgpEeFiRQA0SRSoQZjSSSaqAUy0GCkipAkVkhTjGEkLUQBEY1EBQ0GNRCw0NDRrMZJDQ+YbPLUQkND55Ny1mMs+TctOT8tRGXI8teTcrEY8m5a8jyqMeR5bcjyQY8rltyPKjDlct+VysGHIcujkOQc/Icujku+RXPyEdHIckVzwsdELyiueBG+4XfJGmMCNYG4kXGUA8CMxrCAeBGdxoqFMxQAQZaBDFEVmIwY5xzCDmGhsxqISGzDQ2Y3mMlhobk/K5iEhs8tOT55bzEZZ5Pnlrnk3Kxlnyblpnk3Koz5Ny0hooz5HMaQYqE5XLSCozgw6EJFDpSEih0BIuTqCs+Q5ahFVlyHLaBAYcl5dELuCufkm+XTyXfKDm5LuOnfJN8jTm5LHRyTfKNMIEbb5LuMxWMBruBGdxqskcIzuNYRGgMbjSg5h4bPKRyJD55Pnk+eWoyzzybPLXPJs8tZiM88nzy0zybPK5iEzybPLTPJs8qhM8m5PBioXkYYWgoiiIkCqgotVUMiVVQ6J0qBxrOqg0qZ0aB0WqimBUQUCCgLCxoERWW4TlvAgrn3yTfLphd8iuXcLy6d8l3yzxXNvkkdO4TlNaxz8ljeF3yyrCBG24WM61jXk3LXkc8o5M88n5aZ5NGkJnk2eWmeTRQmYbMNBVCwRSokFDdUMiUvSjSlrPou+lRrQ6ZdF6UbdB0x6DoG/QdMOl0o26XTDoegjboenP0PQRv0PTn6HoI6Oh6c/RugdFGufo3QN6NYZ6P0K1FlRrKtEWjRVAhgQJCb5bQEVhvkvLeByiubfJN8unkm+UXHPvkm46eS8o1jaGhoaI5kh4hVAFBVBAtLWoh6FZ7pd9LBpvom+ib6JvpRr0TfTPfROlRrvovTLfRd9BG3RemNDpVjXpdMaFCNug6ZdBQjbpdMaqLG3S6Y1UI36XTCjTdI6Oh6c/Q9FHR0bPTn6HPQR056P05c9Gz0EdWejZ6c2ejdIOrNGufPRs9IropmGejVBqiUzKiEQopYEOCDLfJeW8LEaFAFajmYN0tJvpqDSk30TfRN9LBp0TpnvovSxGm+idM90taGm+ib6Z0tFadFrOhQh99FpKqENQpKqLD0KRVCGoUtVCGqpFRYeqkqCNKqRUI0qrOjUI16GsaNKRt0bPTCjmhHRno2enPTUI6c9Hz05c9Gz0hHXno+enJno+ekHX0bPTlz0fPSDppq5s9Hz0it6LGm6QaIlGsqy30XpnQ6d4wfou6z6LurA++ib6JS7qhqXdLS1SGpaBRYNLUAQaWoBYgSCAkkAQgKgEEEkkEgQCgQCgSVYKoJCGo0iKRpRrOjSkbUc1jRqUjo6HPTCmpUjoz0fPTmz0bPSEdWej56cuejZ6Qjrz0bPTlz0bPSDqz0frHLno3SDKl3S7pXpSGpaBVINBAqwAEAiAUBQMoBQh4oikgQ8UBnFGkCAQGkLEQoHigpIB0BEYGQqMEAEMBFSSZEkkVJIBVBIGo0glGlHNZUag3o1jRzSkdGejZ6c9NUHTno3Tm6NRIZJPUAhBQAMghUeKCwiPFBISKNIECEih4ogSBGkUUZxQ8UBnFGkCAzijSBEGcCNYEBlAjWBEGcCNIEQZwI0gIEA8CMhEeBEUqFMgJJFSSQSSSrBGlQQ9GkFKRpRrOqg7YMMnsIWKHQQkGGQQsUMoEKJgCAhSgBDIQsUMgLFDIQkUMhSRQ4QQkCNIEQZwI1gQGUUaQIgzgRpAjIygRrAiDKKNIEZGcBpAiKzUOEQJAaQIypEYIighSKApIJJIPURge0gJIEklEgVAUACGRaqqGRaqBgCoQUCAUCAUCQSSQSSAAhkhCwIcEISBDxIsZwsawIiM4EaQIis4EaQIyM4WNYEQZwI1gRlWcBpAiKQI0iiDOI8UFegiqvYCi0KIZUtCqHoUlCiHqZ1UQ9VZ1URpVWdGgeqkoUGlVZ1UGlGs6qDSolVBoqSqoNESqoHRaqimRaKApJAEKRSxQUgSKHSDOBGkCMqzijSBEGcCNIoKzgRpFEGcCNIog0oVaHx60GhSoBoUErKqoAA0KgEGqglBqoJEGqggFVAA0aUQGqgIDVQTIZUEBqOFNgoiAsqKAUBQCioQFFSSQQCCKkkgEUFIpYoKAIEMCD//2Q==`,Nd=`/assets/drift-BRBSQL2_.mp4`,Pd=`data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAyAP/bAEMACAgICQgJCwsLCwsLDQwNDQ0NDQ0NDQ0NDQ4ODhEREQ4ODg0NDg4QEBEREhMSERERERMTFBQUGBgXFxwcHSIiKf/EAFoAAAMBAQEAAAAAAAAAAAAAAAEAAgMEBwEBAQEBAQAAAAAAAAAAAAAAAAECAwQQAQEBAQEAAAAAAAAAAAAAAAARARICEQEBAQEAAAAAAAAAAAAAAAAAEQES/8AAEQgA2AGAAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A8aAl5HpJJVCSRkklQkjFQCIiAVQxQCMGIJGKgwRMMXDFqoFcCFElcMKIK4YogrhgICNIYKzgNIEVUFUKCSJFAiRQIgikkikQKKJARoklBmSWXMkiqAJEQCJVCVQwAGKgwImDFQYURFRcGBEQYuDEqxnBjWGFOWcPLWGFWM4Y0hi0jOBGsMSkZcmNoEWkZQI1hi05YwxrA5KRlAjWBFpGUCNIECMy0gQqsyqGCpIlFAkigJKKSSKgiKOaREYIkYqDAiYMVmKhSIioqKgREVFxWeUqxnFZi4qJSIgxcHMKsRBi4MKvKIMXDCrEQxYxKsRDFwwpEQxcMCIgRpDFpyyh5awIU5ZQI1gRacsoEbQItTlhuBG24EKkYwI2iItIyhjSJi0jOA0gQqxANIkEgoEUCJBIqgxliJioqKgREGNIMFiIrlcVmJSIzFRcVEa5ZxUXBiVYmDFCLEwqIsASQhJIEkikkiEQIowwKNAww0RQgRRBEMWARnAjSFanLKJjWBFqcsYEbRMWnLGBG0TCpGMCNYEEjKBGkCKM4DSBBRiovkYxUiMxUXmKhV5RFRcGIsTBi4KLEwYJFhJIEkFgJTQqxFGooUiVdNZ01YlaUKzppErSmsqasK1o1lTSFa01nTUi1rRrKjSLWtLOjUjVWKKNRVEKIpCDRRYjcCNElIzgRpAi1OWUTG0CFTlhExvExacsYEbRO4tSNIMXBjCxMGKgwaiRgwgAgRBAKFVBCp3QqxKtNRU1qMbq6FRU1YzWlCs+grUStKFZ00iVdNZ0KsStKazppCtKNZU0hW1HpjRpFrWjWNNSLW9VWHQ9JFreqrDpVZjea2o1jVVI1mtc1TLpVZjeasUUUaqgIoBAigSrEQI0gQpGXIRrAi1IoSQICFWIQChViCmhU7rUZ3VVNTQrWYxujuhUboVrMZqqmpoVYzRoVNTutRldCpBYiqFTSRBpqSQVTUEgumoIq6NZiIujWdGkWtKqsqakVtRrHNVUjWa26VWFVWY1mt6qsKrpncazW+aqsM1WazG81tmqrHNVWY3mtSijWY1mrIGs60SJRYmgAV1jnVVNTQ3WoxR3U7oVNazGd0aFTU1rMY3VVNCg1ENTukFjJApaINSICQgIKkICAEBASEkgSBASBASBQUakoLGoEVdVWVGo01qqxo5rMVtV5rDNVWdxqt80axzVVncbzW+aqsM1VZjea3qqwqs9M7jVbUWVVWY3mooVNCu8cRoUAajJAKGtIUiCpAJKpAASqRIKhCJBRUiQWAkSCiETDFQwSIhUARJVACJKiJEkSEAiCEJJCCaBQVRqSiqqqgorWjWY1mK1qqxqs1I1W1VWNGsxvNb5qqwzVZrMaqgEHaJCBKkSRBSARhVIkqCBABRCJKgUiSoiRJUQiIYqESIhiwUiIVhBIiBGkCIkRCuAEQVGBEFUCCRMKgQiSoiQCIIsJJQEQKKoagQXRqBZaaVVZDUV0kQdHWEkqQCJCASQiSoFIBJEJJEAiQAiAhJIARIAAkSBCJFiQiwgkTAiyJEQIuEIzCNIYiRmDSJgRJijAiQVChAJIkJJRSICgRAUV2AS29BJAQkKCoopIggFKpRACIJCmhRIUgJSRFECAkCFEgQEgRRAigBEAJIoJhgkIkIshEQI0AIiBFwxEiIDSGBGZi4YEQVwEIkqhiEdFCppdHSjQCmiUTU0FSqCppEqqaimiVVNTQqpV01FCiVdNRTQq6amhQrShU0iVdNRRFqqKKahV0UUi1ZSNQokKRaIgUUSBRRJIEkooQSSgQwSlEwxRCJhURYkxRCJpoF0ZIEqyaFICGhSVQCSIQJEJpBQaaBEEkBBICgRAgJARaNGpEXBopUijSAookBRRopFFwSSNEQFFwiA4ypIkAMEigRKKBEg/9k=`,Fd=`/assets/ember-CtSz0YxR.mp4`,Id=[{name:`blue`,accent:`#3b82f6`,secondary:`#6366f1`},{name:`indigo`,accent:`#6366f1`,secondary:`#8b5cf6`},{name:`violet`,accent:`#8b5cf6`,secondary:`#d946ef`},{name:`teal`,accent:`#14b8a6`,secondary:`#0ea5e9`},{name:`green`,accent:`#22c55e`,secondary:`#14b8a6`},{name:`amber`,accent:`#f59e0b`,secondary:`#f97316`},{name:`rose`,accent:`#f43f5e`,secondary:`#ec4899`},{name:`slate`,accent:`#64748b`,secondary:`#94a3b8`}],Ld=[{id:`aurora`,name:`aurora`},{id:`dunes`,name:`dunes`},{id:`tide`,name:`tide`}],Rd=[{id:`builtin:video:drift`,name:`drift`,url:Nd,poster:Md},{id:`builtin:video:ember`,name:`ember`,url:Fd,poster:Pd},{id:`builtin:video:bloom`,name:`bloom`,url:jd,poster:Ad}],zd=Ld.map(e=>({...e,variants:Id.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Gd(Kd(e.id,t,!1)),lightUrl:Gd(Kd(e.id,t,!0))}))})),Bd=[{id:`ridgeline`,name:`ridgeline`},{id:`skyline`,name:`skyline`},{id:`orbit`,name:`orbit`}].flatMap(e=>Id.map(t=>({id:`builtin:${e.id}:${t.name.toLowerCase()}`,concept:e.name,preset:t.name,url:Gd(qd(e.id,t,!1)),lightUrl:Gd(qd(e.id,t,!0))}))),Vd=new Map([...zd.flatMap(e=>e.variants),...Bd].map(e=>[e.id,e])),Hd=new Map(Rd.map(e=>[e.id,e]));function Ud(e,t=`dark`){if(Hd.has(e))return Hd.get(e).url;let n=Vd.get(e)??Vd.get(`builtin:${e.split(`:`)[1]??``}:indigo`);return n?t===`light`?n.lightUrl:n.url:null}function Wd(e){return Hd.has(e)}function Gd(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}function Kd(e,t,n){return e===`dunes`?ef(t,n):e===`tide`?tf(t,n):$d(t,n)}function qd(e,t,n){return e===`skyline`?Yd(t,n):e===`orbit`?Xd(t,n):Jd(t,n)}function Jd({accent:e,secondary:t},n){let r=Qd(t,n?`#e8eefc`:`#05070f`,n?.9:.86),i=Qd(e,n?`#f6f8ff`:`#0b1020`,n?.84:.72),a=Qd(t,n?`#dbe3f0`:`#0a0f1d`,n?.55:.66),o=Qd(e,n?`#c3cfdf`:`#060a14`,n?.6:.74),s=n?`#e9eefb`:`#05070d`,c=Qd(e,n?`#a9b8cc`:`#03050a`,n?.62:.9);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1450" cy="330" r="120" fill="${Qd(t,`#ffffff`,n?.45:.2)}" opacity="0.75"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560 V1080 H0 Z" fill="${a}" opacity="0.72"/>
    <path d="M0 790 L300 620 L560 760 L860 540 L1120 760 L1420 600 L1700 780 L1920 680 V1080 H0 Z" fill="${o}"/>
    <path d="M0 900 L240 810 L520 900 L800 760 L1080 900 L1380 800 L1660 900 L1920 830 V1080 H0 Z" fill="${c}"/>
    <path d="M0 650 L260 470 L470 610 L720 380 L980 640 L1240 430 L1520 620 L1750 470 L1920 560"
          fill="none" stroke="${e}" stroke-width="2.5" opacity="0.5"/>
    </svg>`}function Yd({accent:e,secondary:t},n){let r=Qd(t,n?`#e9eefc`:`#07040d`,n?.9:.84),i=Qd(e,n?`#f4f6ff`:`#100716`,n?.82:.7),a=Qd(e,n?`#b7c4d6`:`#08050e`,n?.7:.82),o=Qd(t,n?`#c9d3e2`:`#0b0613`,n?.66:.78),s=[[60,560,110],[190,470,90],[300,620,130],[450,390,100],[570,510,120],[710,330,110],[840,580,150],[1010,450,90],[1120,360,120],[1260,540,110],[1390,420,100],[1510,590,150],[1680,460,120],[1820,520,100]].map(([t,n,r],i)=>`<rect x="${t}" y="${n}" width="${r}" height="${1080-n}" fill="${i%2?a:o}" opacity="0.92"/>`+Array.from({length:5},(a,o)=>`<rect x="${t+14}" y="${n+24+o*34}" width="${Math.max(8,r-28)}" height="9" fill="${e}" opacity="${.16+i%3*.05}"/>`).join(``)).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <rect x="0" y="720" width="1920" height="360" fill="${Qd(e,n?`#d5deea`:`#040208`,n?.7:.94)}" opacity="0.72"/>
    <path d="M0 720 H1920" stroke="${e}" stroke-width="2" opacity="0.35"/>
    </svg>`}function Xd({accent:e,secondary:t},n){let r=Qd(e,n?`#eef3ff`:`#03050d`,n?.88:.9),i=Qd(t,n?`#f8faff`:`#05030c`,n?.9:.94),a=Qd(t,e,.35),o=Array.from({length:90},(e,t)=>`<circle cx="${(t*197+83)%1920}" cy="${(t*311+149)%1080}" r="${t%9==0?2.4:1.2}" fill="${n?`#64748b`:`#ffffff`}" opacity="${.18+t%5*.08}"/>`).join(``);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <radialGradient id="space" cx="0.5" cy="0.45" r="0.78">
            <stop offset="0" stop-color="${Qd(e,t,.4)}" stop-opacity="0.5"/>
            <stop offset="0.55" stop-color="${r}"/>
            <stop offset="1" stop-color="${i}"/>
        </radialGradient>
        <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stop-color="${Qd(t,`#ffffff`,.32)}"/>
            <stop offset="0.6" stop-color="${t}"/>
            <stop offset="1" stop-color="${Qd(e,n?`#cfd9e6`:`#08050f`,n?.55:.7)}"/>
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
    <circle cx="1450" cy="300" r="18" fill="${Qd(t,`#ffffff`,.4)}" opacity="0.9"/>
    </svg>`}function Zd(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function Qd(e,t,n){let[r,i,a]=Zd(e),[o,s,c]=Zd(t),l=(e,t)=>Math.round(e+(t-e)*n);return`#${[l(r,o),l(i,s),l(a,c)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function $d({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${Qd(e,n?`#f2f6ff`:`#05070f`,.9)}"/>
            <stop offset="0.55" stop-color="${Qd(t,n?`#eef2ff`:`#070b1c`,n?.86:.85)}"/>
            <stop offset="1" stop-color="${Qd(e,n?`#e8f0fb`:`#04060c`,n?.9:.94)}"/>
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
    <ellipse cx="1050" cy="820" rx="620" ry="300" fill="${Qd(e,t,.5)}" opacity="${n?.26:.42}" filter="url(#soft)"/>
    <path d="M-100 700 C 380 460 760 880 1180 640 S 1780 380 2050 600" fill="none" stroke="url(#ribbon)" stroke-width="90" opacity="${n?.32:.5}" filter="url(#soft2)"/>
    <path d="M-100 760 C 380 520 760 940 1180 700 S 1780 420 2050 660" fill="none" stroke="${e}" stroke-width="3" opacity="${n?.3:.42}" filter="url(#soft2)"/>
    <path d="M-100 860 C 420 640 820 1040 1240 800 S 1820 540 2050 760" fill="none" stroke="${t}" stroke-width="3" opacity="${n?.26:.36}" filter="url(#soft2)"/>
</svg>`}function ef({accent:e,secondary:t},n){let r=Qd(t,n?`#fff4e2`:`#120a05`,n?.9:.84),i=Qd(t,n?`#fff8ee`:`#1c0f07`,n?.82:.7),a=Qd(e,t,.25),o=Qd(e,n?`#e2cdae`:`#160b04`,n?.5:.55),s=Qd(e,n?`#ecdcc2`:`#1a0d05`,n?.6:.7),c=Qd(e,n?`#d9c1a2`:`#0b0603`,n?.7:.82);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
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
    <circle cx="1480" cy="250" r="110" fill="${Qd(t,`#ffffff`,.25)}" opacity="0.18" filter="url(#haze)"/>
    <path d="M0 690 C 320 600 560 700 840 650 C 1180 590 1430 680 1920 610 V1080 H0 Z" fill="url(#dune1)"/>
    <path d="M0 820 C 360 740 680 860 980 800 C 1320 730 1620 830 1920 770 V1080 H0 Z" fill="url(#dune2)"/>
    <path d="M0 940 C 420 880 760 980 1100 930 C 1440 880 1700 950 1920 910 V1080 H0 Z" fill="${c}" opacity="${n?.5:.75}"/>
</svg>`}function tf({accent:e,secondary:t},n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${Qd(e,n?`#e6f7fb`:`#02070a`,n?.88:.9)}"/>
            <stop offset="0.5" stop-color="${Qd(t,n?`#eefaf8`:`#03100f`,n?.85:.82)}"/>
            <stop offset="1" stop-color="${Qd(e,n?`#dff2f7`:`#020609`,n?.9:.94)}"/>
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
    <ellipse cx="1200" cy="960" rx="700" ry="240" fill="${Qd(e,t,.4)}" opacity="${n?.34:.5}" filter="url(#blur)"/>
    <path d="M-50 640 C 400 560 760 720 1160 640 S 1780 520 2000 600" fill="none" stroke="url(#wave)" stroke-width="3"/>
    <path d="M-50 740 C 420 660 800 820 1200 730 S 1800 620 2000 700" fill="none" stroke="url(#wave)" stroke-width="2"/>
    <path d="M-50 850 C 460 760 820 920 1220 830 S 1820 720 2000 800" fill="none" stroke="url(#wave)" stroke-width="2" opacity="0.75"/>
</svg>`}var nf=/\.(mp4|webm|mov|m4v|ogv|mkv|avi|wmv)$/i;function rf(e){return nf.test(e)}function af({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):re(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=xn(i),o=n?.startsWith(`builtin:`)?Ud(n,t):r??a,s=r===null?i===null?n!==null&&Wd(n):rf(i):rf(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=`blur(${e?.backgroundBlur??un().backgroundBlur}px) saturate(${e?.backgroundSaturation??un().backgroundSaturation}%) brightness(${e?.backgroundBrightness??un().backgroundBrightness}%)`;return(0,$.jsxs)(of,{"aria-hidden":!0,children:[s?(0,$.jsx)(cf,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:o,style:{filter:c}}):(0,$.jsx)(sf,{src:o,style:{filter:c}}),(0,$.jsx)(lf,{})]})}var of=W.div`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
`,sf=W.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,cf=W.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,lf=W.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;function uf({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=V(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return La({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(mf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(vi,{children:o(`protected_folder`)}),(0,$.jsx)(hf,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(gf,{children:t.map(e=>(0,$.jsxs)(_f,{children:[(0,$.jsx)(vf,{children:e.path}),(0,$.jsx)(yf,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(bf,{children:df(o,u,r??!1)}),(0,$.jsx)(xf,{children:ff(o,u)}),(0,$.jsx)(Sf,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(xi,{children:[(0,$.jsx)(h,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(Cf,{disabled:c>0,onClick:a,type:`button`,children:c>0?pf(o,u,c):pf(o,u,0)})]})]})}),document.body)}function df(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function ff(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function pf(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var mf=W(yi)`
    width: min(560px, 100%);
`,hf=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,gf=W.div`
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
`,_f=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,vf=W.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,yf=W.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,bf=W.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,xf=W.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Sf=W.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Cf=W(k)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function wf(){let e=V(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(pa(e=>new Promise(t=>{r.current=t,n(e)})),()=>pa(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return La({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Tf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(vi,{children:e(`notice`)}),(0,$.jsx)(Ef,{children:t}),(0,$.jsx)(xi,{children:(0,$.jsx)(h,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Tf=W(yi)`
    width: min(440px, 100%);
`,Ef=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Df({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=V(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Ia.createPortal)((0,$.jsxs)(Of,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys($r).map(n=>(0,$.jsx)(kf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:$r[n](16)},n)),(0,$.jsx)(kf,{onClick:async()=>{let e=await Rr(P);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(en,{size:13})}),r&&(0,$.jsx)(kf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(It,{size:12})})]}),document.body)]})}var Of=W.div`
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
    ${qt}
    transform-origin: top left;
`,kf=W.button`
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
`,Af=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function jf({request:e}){let t=V(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,Y.useState)(`general`),[s,c]=(0,Y.useState)(e.items[0]),[l,u]=(0,Y.useState)(s.name),[d,f]=(0,Y.useState)(Hf(s,`ReadOnly`)),[p,m]=(0,Y.useState)(Hf(s,`Hidden`)),[h,g]=(0,Y.useState)(Hf(s,`Archive`)),[_,v]=(0,Y.useState)(s.unixModeValue??0),[y,b]=(0,Y.useState)(!1),[x,S]=(0,Y.useState)(null),[C,ee]=(0,Y.useState)(null),[w,T]=(0,Y.useState)(!1),E=(0,Y.useRef)(!1),[D,O]=(0,Y.useState)(null),[te,ne]=(0,Y.useState)(0),[re,k]=(0,Y.useState)(``),[ie,ae]=(0,Y.useState)([]),[A,oe]=(0,Y.useState)({}),[j,se]=(0,Y.useState)(!1),[M,ce]=(0,Y.useState)(!1),[le,ue]=(0,Y.useState)(!1),N=(0,Y.useRef)(!1),P=r&&!s.error,de=r&&!s.directory&&!s.error,fe=P&&l.trim()!==s.name,pe=P&&i&&(d!==Hf(s,`ReadOnly`)||p!==Hf(s,`Hidden`)||!s.directory&&h!==Hf(s,`Archive`)),me=P&&!i&&_!==(s.unixModeValue??0),he=P&&!i&&(me||j&&s.directory),ge=D!==null&&!Lf(ie,D.tags),F=D!==null&&te!==D.rating,_e=D!==null&&re!==(D.comment??``),ve=D!==null&&!Rf(A,D.colors),ye=ge||F||_e||ve,be=fe||pe||he||ye,xe=e=>{c(e),u(e.name),f(Hf(e,`ReadOnly`)),m(Hf(e,`Hidden`)),g(Hf(e,`Archive`)),v(e.unixModeValue??0)},Se=async()=>{if(!be||y)return!0;b(!0),S(null);try{let e=s.path;if(fe){let n=await K(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(pe||he){let n=await Yn({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?j:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(xe(n.info),e=n.info.path)}if(ye){if(!await $n({path:e,tags:ge?ie:void 0,rating:F?te:void 0,comment:_e?re:void 0,colors:ve?A:void 0}))return S(t(`could_not_change_the_properties`)),!1;O({tags:[...ie],rating:te,comment:re.length>0?re:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:A[e.name]??e.color})),colors:{...A}})}if(fe&&!pe&&!me){let t=await ir(e);t&&xe(t)}return!0}finally{b(!1)}},Ce=()=>hr(),I=async()=>{await Se()&&Ce()};(0,Y.useEffect)(()=>{a===`hashes`&&!E.current&&de&&(E.current=!0,T(!0),nr(s.path).then(e=>ee(e),()=>ee({items:[]})).finally(()=>T(!1)))},[a,de,s.path]),(0,Y.useEffect)(()=>{a===`details`&&!N.current&&r&&(N.current=!0,tr(s.path).then(e=>{e&&(O(e),ne(e.rating),k(e.comment??``),ae(e.tags),oe(e.colors))},()=>void 0))},[a,r,s.path]);let we=async()=>{let e=await ir(s.path);e&&xe(e)},Te=async e=>{if(ue(!1),!P)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=Oe(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await dn(n,r,i)?(c(e=>({...e,iconSource:i})),on()):S(t(`could_not_change_the_properties`))};return La({onCancel:hr,initialFocus:n}),(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Ce()},children:(0,$.jsxs)(Wf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Gf,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(qf,{disabled:!P,onClick:()=>ue(e=>!e),title:P?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Vf,{info:s})}),le&&(0,$.jsx)(Df,{allowDefault:!0,onClose:()=>ue(!1),onPick:e=>void Te(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,$.jsxs)(Jf,{children:[(0,$.jsx)(Xf,{"aria-label":t(`name`),disabled:!P,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&I()},spellCheck:!1,value:l}),(0,$.jsx)(Zf,{children:ra(s.name,s.directory,s.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(qf,{children:(0,$.jsx)(pt,{size:30})}),(0,$.jsxs)(Jf,{children:[(0,$.jsx)(Yf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Zf,{children:t(`selection`)})]})]})}),(0,$.jsx)(Qf,{}),r&&(0,$.jsxs)($f,{role:`tablist`,children:[(0,$.jsx)(ep,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(ep,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),de&&(0,$.jsx)(ep,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(ep,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(tp,{children:[r?s.error?(0,$.jsx)(Kp,{children:s.error}):a===`general`?(0,$.jsx)(Mf,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:P,onRefresh:()=>void we(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,$.jsx)(Nf,{info:s,editable:P&&D!==null,allTags:D?.allTags??[],tags:ie,colors:A,rating:te,comment:re,onTags:ae,onColors:oe,onRating:ne,onComment:k}):a===`hashes`?(0,$.jsx)(Pf,{hashes:C,hashing:w}):(0,$.jsx)(Ff,{info:s,mode:_,recursive:j,advanced:M,onAdvanced:ce,onRecursive:se,onChange:v}):(0,$.jsx)(Hp,{children:e.items.map(e=>(0,$.jsxs)(Up,{children:[(0,$.jsx)(Wp,{title:e.path,children:e.name}),(0,$.jsx)(Gp,{children:e.error?e.error:e.directory?t(`folder`):Pe(e.size)})]},e.path))}),x&&(0,$.jsx)(Kp,{children:x})]}),(0,$.jsx)(Qf,{}),(0,$.jsxs)(qp,{children:[i&&(0,$.jsx)(Yp,{onClick:()=>void Qn(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(Jp,{}),(0,$.jsx)(Xp,{disabled:y,onClick:()=>void I(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Xp,{disabled:y,onClick:Ce,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Xp,{disabled:y||!be,onClick:()=>void Se(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Mf({info:t,readOnly:n,hidden:r,archive:i,windows:a,editable:o,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=V(),f=t.path.slice(0,Math.max(0,t.path.length-t.name.length-1)),p=Math.max(0,t.volumeTotal-t.volumeFree),m=t.volumeTotal>0?p/t.volumeTotal:0;return(0,$.jsxs)(rp,{children:[(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:d(`general`)}),(0,$.jsx)(op,{onClick:s,title:d(`refresh`),type:`button`,children:(0,$.jsx)(Ct,{size:12})})]}),(0,$.jsxs)(np,{children:[(0,$.jsx)(zf,{label:d(`type`),value:ra(t.name,t.directory,t.linkTarget,d)}),(0,$.jsx)(zf,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(zf,{label:d(`size`),value:t.size>0?d(`bytes_in_parentheses`,{size:Pe(t.size),bytes:t.size.toLocaleString()}):`—`}),t.directory&&(0,$.jsx)(zf,{label:d(`items`),value:d(`count_files_and_folders`,{files:t.fileCount,folders:t.folderCount})}),!t.directory&&t.sizeOnDisk>0&&(0,$.jsx)(zf,{label:d(`size_on_disk`),value:Pe(t.sizeOnDisk)}),t.fileSystem&&(0,$.jsx)(zf,{label:d(`filesystem`),value:t.fileSystem}),t.mountPoint&&(0,$.jsx)(zf,{label:d(`mount_point`),value:t.mountPoint,wrap:!0}),t.mountSource&&(0,$.jsx)(zf,{label:d(`mount_source`),value:t.mountSource,wrap:!0}),a?(0,$.jsx)(zf,{label:d(`attributes`),value:(0,$.jsxs)(jp,{children:[(0,$.jsx)(Bf,{checked:n,disabled:!o,label:d(`read_only`),onChange:c}),(0,$.jsx)(Bf,{checked:r,disabled:!o,label:d(`hidden`),onChange:l}),!t.directory&&(0,$.jsx)(Bf,{checked:i,disabled:!o,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(zf,{label:d(`attributes`),value:t.attributes.map(e=>Uf(d,e)).join(`, `)||`—`}),(0,$.jsx)(zf,{label:d(`created`),value:(0,$.jsx)(If,{value:t.created})}),(0,$.jsx)(zf,{label:d(`modified`),value:(0,$.jsx)(If,{value:t.modified})}),(0,$.jsx)(zf,{label:d(`accessed`),value:(0,$.jsx)(If,{value:t.accessed})})]}),t.volumeTotal>0&&(0,$.jsxs)(cp,{children:[(0,$.jsxs)(lp,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[Pe(t.volumeFree),` / `,Pe(t.volumeTotal)]})]}),(0,$.jsx)(e,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:x(m),track:`var(--bg-input)`}),(0,$.jsxs)(up,{children:[Math.round((1-m)*100),`%`]})]})]})}function Nf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=V(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(rp,{children:[(0,$.jsx)(ip,{children:(0,$.jsx)(ap,{children:d(`details`)})}),(0,$.jsxs)(np,{children:[(0,$.jsx)(zf,{label:d(`type`),value:ra(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(zf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(zf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(zf,{label:d(`permissions`),value:(0,$.jsx)(Np,{children:e.unixMode})})]}),(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(mp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(hp,{children:[(0,$.jsx)(Ss,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(gp,{$color:n,$ink:Us(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(B,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(pp,{children:[(0,$.jsx)(Ss,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(_p,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(vp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(en,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:d(`rating`)}),(0,$.jsx)(yp,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(bp,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Ye,{size:16})},e))})]}),(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:d(`comment`)}),(0,$.jsx)(xp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Pf({hashes:e,hashing:t}){let n=V(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(Pp,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(Kp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(np,{children:a.map(e=>(0,$.jsx)(zf,{label:e.name,value:(0,$.jsxs)(Fp,{children:[(0,$.jsx)(Ip,{children:e.value}),(0,$.jsx)(Lp,{onClick:()=>void di(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(Ue,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Rp,{children:[(0,$.jsx)(zp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(Bp,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Vp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Ff({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=V(),c=(0,Y.useMemo)(()=>Af.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Af.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Af.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(rp,{children:[(0,$.jsx)(ip,{children:(0,$.jsx)(ap,{children:s(`permissions`)})}),(0,$.jsxs)(np,{children:[(0,$.jsx)(zf,{label:s(`permissions`),value:(0,$.jsx)(Np,{children:c})}),e.owner&&(0,$.jsx)(zf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(zf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(dp,{children:[(0,$.jsx)(fp,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Sp,{children:[(0,$.jsx)(Cp,{children:s(e)}),(0,$.jsx)(wp,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(dp,{children:[(0,$.jsxs)(Tp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(Ep,{children:[(0,$.jsx)(Op,{}),(0,$.jsx)(Op,{children:s(`read`)}),(0,$.jsx)(Op,{children:s(`write`)}),(0,$.jsx)(Op,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Dp,{children:[(0,$.jsx)(Op,{children:s(e)}),Af.filter(t=>t.group===e).map(e=>(0,$.jsx)(Op,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(dp,{children:(0,$.jsx)(Bf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function If({value:e}){let t=(0,Y.useSyncExternalStore)(ca,la),n=ue(e),r=te(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(sp,{children:[` · `,r]})]})}function Lf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Rf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function zf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(kp,{children:e}),(0,$.jsx)(Ap,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Bf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Mp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Vf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=kn(n),i=zn(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Pr,{name:t.slice(5),size:30}):r?(0,$.jsx)(Kf,{alt:``,src:r}):i?(0,$.jsx)(Kf,{alt:``,src:i}):e.directory?(0,$.jsx)(pt,{size:30}):(0,$.jsx)(dt,{size:30})}function Hf(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Uf(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Wf=W(yi)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Gf=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Kf=W.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,qf=W.button`    display: grid;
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
`,Jf=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Yf=W.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xf=W(ze)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Zf=W.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qf=W.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,$f=W.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,ep=W.button`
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
`,tp=W.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,np=W.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,rp=W.div`
    display: flex;
    flex-direction: column;
`,ip=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,ap=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,op=W.button`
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
`,sp=W.span`
    color: var(--text-muted);
`,cp=W.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,lp=W.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,up=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,dp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,fp=W.div`
    color: var(--text-muted);
    font-size: 11px;
`,pp=W.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,mp=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,hp=W.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,gp=W.button`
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
`,_p=W(ze)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,vp=W(ke)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,yp=W.div`
    display: flex;
    gap: 2px;
`,bp=W.button`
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
`,xp=W.textarea`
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
`,Sp=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Cp=W.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,wp=W.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Tp=W.button`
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
`,Ep=W.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Dp=W.div`
    display: contents;
`,Op=W.div`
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
`,kp=W.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Ap=W.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,jp=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Mp=W.label`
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
`,Np=W.span`
    font-family: var(--font-mono);
`,Pp=W.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Fp=W.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Ip=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Lp=W.button`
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
`,Rp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,zp=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,Bp=W(ze)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Vp=W.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Hp=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Up=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Wp=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gp=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Kp=W.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,qp=W(xi)`
    align-items: center;
    padding: 10px 14px;
`,Jp=W.div`
    flex: 1;
`,Yp=W.button`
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
`,Xp=W(h)`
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
`,Zp=`yafm.conflicts.last`;function Qp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function $p({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=V(),c=(r?Qp(si(Zp)):null)??Qp(n),[l,u]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,Y.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return La({onCancel:()=>i(null),initialFocus:d}),(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(tm,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(nm,{children:[(0,$.jsx)(rm,{children:a??s(`copy_conflicts`)}),(0,$.jsx)(im,{children:o??(0,$.jsxs)($.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(um,{children:[(0,$.jsx)(dm,{children:s(`apply_to_all`)}),(0,$.jsx)(bm,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(bm,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,$.jsx)(bm,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,$.jsx)(am,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(om,{children:[(0,$.jsxs)(sm,{children:[(0,$.jsxs)(cm,{title:e.source,children:[(0,$.jsx)(em,{directory:e.directory,path:e.source}),(0,$.jsx)(fm,{children:e.name})]}),(0,$.jsx)(lm,{children:`→`}),(0,$.jsxs)(cm,{title:e.destination,children:[(0,$.jsx)(em,{directory:e.directory,path:e.destination}),(0,$.jsx)(fm,{children:e.name})]}),e.samePath?(0,$.jsx)(mm,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(pm,{$older:!1,$newer:!1}):(0,$.jsx)(pm,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(hm,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(gm,{children:s(`source`)}),(0,$.jsx)(gm,{children:s(`destination`)}),(0,$.jsxs)(_m,{children:[s(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(vm,{$new:a,children:ue(e.sourceModified)}),(0,$.jsx)(vm,{$new:i,children:e.targetModified>0?ue(e.targetModified):`—`}),(0,$.jsxs)(_m,{children:[s(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,$.jsx)(vm,{$new:o,children:ue(e.sourceCreated)}),(0,$.jsx)(vm,{$new:c,children:e.targetCreated>0?ue(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(_m,{children:s(`size`)}),(0,$.jsx)(vm,{$new:e.sourceSize>e.targetSize,children:Pe(e.sourceSize)}),(0,$.jsx)(vm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?Pe(e.targetSize):`—`})]})]}),(0,$.jsxs)(ym,{children:[(0,$.jsx)(bm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,$.jsx)(bm,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,$.jsx)(bm,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(xm,{children:[(0,$.jsx)(Sm,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Cm,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(mm,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(wm,{children:[(0,$.jsx)(Tm,{}),(0,$.jsx)(Em,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,$.jsx)(Dm,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];ti(Zp,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function em({path:e,directory:t}){let n=zn(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(pt,{size:22}):(0,$.jsx)(dt,{size:22})}var tm=W(yi)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,nm=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,rm=W.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,im=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,am=W.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,om=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,sm=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,cm=W.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,lm=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,um=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,dm=W.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,fm=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pm=W.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,mm=W.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,hm=W.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,gm=W.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,_m=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,vm=W.span`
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
`,ym=W.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,bm=W.button`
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
`,xm=W.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Sm=W(ze)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Cm=W(ke)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,wm=W(xi)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Tm=W.div`
    flex: 1;
`,Em=W(h)`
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
`,Dm=W(Em)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Om(){let e=V(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Mi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&H.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(to,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function km(){let e=V(),[t,n]=(0,Y.useState)(null),[r,i]=(0,Y.useState)(``),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(ha((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>ha(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(La({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(Am,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(vi,{children:e(`archive_password`)}),(0,$.jsx)(jm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Mm,{title:t.archive,children:t.archive}),(0,$.jsx)(Nm,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(Pm,{children:[(0,$.jsx)(h,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(f,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Am=W(yi)`
    width: min(430px, 100%);
`,jm=W.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Mm=W.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nm=W(g)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Pm=W(xi)`
    margin-top: 16px;
`;function Fm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=V(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Im,{children:[(0,$.jsx)(rn,{}),(0,$.jsx)(Lm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Rm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(zm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(B,{size:12})}),(0,$.jsx)(zm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(tn,{size:12})}),(0,$.jsx)(zm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(tn,{size:12})})]}),(0,$.jsx)(Bm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Bm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Vm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(Qe,{size:12}):(0,$.jsx)(ft,{size:12})}),(0,$.jsx)(zm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(It,{size:12})})]})}var Im=W.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Gt}
    color: var(--text-muted);
    ${Et}
`,Lm=W.input`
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
`,Rm=W.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,zm=W.button`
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
`,Bm=W.button`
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
`,Vm=W(Bm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Hm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=V(),s=$i(),[c,l]=(0,Y.useState)(!1),[u,f]=(0,Y.useState)(``),[m,h]=(0,Y.useState)([]),[g,_]=(0,Y.useState)(0),[v,y]=(0,Y.useState)(null),[b,x]=(0,Y.useState)(null),S=yd(),C=(0,Y.useRef)(null),ee=(0,Y.useRef)(null),w=(0,Y.useRef)(0),T=d(e),E=T?S[`${T.deviceId}/${T.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||f(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==w.current&&(w.current=r,f(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&C.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let D=()=>{f(e.replace(/\\/g,`/`)),l(!0)},O=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){h([]);return}let e=Km(u);if(!e){h([]);return}let t=!1,n=window.setTimeout(()=>{En(e.parent,!1).then(n=>{if(t)return;let r=e.prefix.toLowerCase(),i=n.entries.filter(e=>e.isDirectory&&e.name.toLowerCase().startsWith(r)).sort((e,t)=>e.name.localeCompare(t.name)).slice(0,40).map(e=>({name:e.name,path:e.fullPath}));h(i),_(0)},()=>{t||h([])})},120);return()=>{t=!0,window.clearTimeout(n)}},[u,c]);let te=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){y(null);return}let e=()=>{let e=ee.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);y({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(Qm,{onPointerDown:e=>e.stopPropagation(),ref:ee,children:[(0,$.jsxs)(nh,{children:[(0,$.jsx)(`input`,{onChange:e=>f(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&m.length>0)e.preventDefault(),_(e=>(e+1)%m.length);else if(e.key===`ArrowUp`&&m.length>0)e.preventDefault(),_(e=>(e-1+m.length)%m.length);else if(e.key===`Tab`&&m.length>0){e.preventDefault();let t=m[Math.min(g,m.length-1)];f(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?m.length>0?te(m[Math.min(g,m.length-1)],e.ctrlKey||e.metaKey):O(e):e.key===`Escape`&&(m.length>0?h([]):l(!1))},ref:C,spellCheck:!1,value:u}),(0,$.jsx)(p,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(It,{size:12})}),(0,$.jsx)(p,{$apply:!0,onClick:O,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(B,{size:14})})]}),m.length>0&&v&&(0,Ia.createPortal)((0,$.jsx)($m,{onPointerDown:e=>e.stopPropagation(),style:{left:v.left,top:v.top,width:v.width},children:m.map((e,t)=>(0,$.jsxs)(eh,{$active:t===g,onClick:t=>te(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>_(t),type:`button`,children:[(0,$.jsx)(tc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(th,{children:e.name})]},e.path))}),document.body)]});let ne=t?[{label:t,path:e,icon:n}]:Um(e,E)??Gm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(qm,{onClick:D,title:o(`click_to_type_a_path`),children:ne.map((t,n)=>(0,$.jsxs)(Jm,{$last:n===ne.length-1,children:[n>0&&(0,$.jsx)(Xm,{children:(0,$.jsx)(tn,{size:9})}),(0,$.jsxs)(Zm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):x({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Ym,{children:(0,$.jsx)(ts,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Ym,{children:t.icon}),t.label]})]},t.path))}),b&&(0,$.jsx)(gi,{items:[{label:o(`open`),icon:(0,$.jsx)(Mt,{size:14}),onSelect:()=>i(b.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>i(b.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(Ue,{size:14}),separatorBefore:!0,onSelect:()=>void di(b.path)},...Cd(b.path)?[{label:o(`open_with`),icon:(0,$.jsx)(Ge,{size:14}),onSelect:()=>void sr(b.path)},{label:o(`properties`),icon:(0,$.jsx)(Wt,{size:14}),onSelect:()=>void or([b.path])}]:[]],onClose:()=>x(null),x:b.x,y:b.y})]})}function Um(e,t){let n=d(e);if(!n)return null;let r=m(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(lt,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Wm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Gm(e,t){let n=Wm(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>y(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Km(e){if(Cd(e)||w(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var qm=W.div`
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
`,Jm=W.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Ym=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Xm=W.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Zm=W.button`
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
`,Qm=W.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,$m=W.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Gt}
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
`,eh=W.button`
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
`,th=W.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nh=W(E)`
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
`;function rh({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:u=[],asideRef:d,onNavigate:f,onOpenView:p}){let[m,h]=(0,Y.useState)([]),g=V(),[_,v]=(0,Y.useState)(null),b=$i();(0,Y.useEffect)(()=>{cn().then(e=>{v(e),h(Br(e,o).filter(e=>e.pinned))},()=>{v(null),h([])})},[s,o]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=m.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return H.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>H.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[m,o]);let S=a===`files`;return(0,$.jsxs)(dh,{ref:d,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(fh,{children:[!l.includes(`home`)&&(0,$.jsxs)(_h,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>p(`home`,Ur(e)),title:g(`overview`),type:`button`,children:[(0,$.jsx)(Tt,{}),(0,$.jsx)(yh,{children:g(`overview`)})]}),!l.includes(`recycle`)&&(0,$.jsxs)(_h,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>p(`recycle`,Ur(e)),title:g(`recycle_bin`),type:`button`,children:[(0,$.jsx)(nt,{}),(0,$.jsx)(yh,{children:g(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,$.jsxs)(_h,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>p(`gallery`,Ur(e)),title:g(`gallery`),type:`button`,children:[(0,$.jsx)(Xt,{}),(0,$.jsx)(yh,{children:g(`gallery`)})]}),!l.includes(`history`)&&(0,$.jsxs)(_h,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>p(`history`,Ur(e)),title:g(`history`),type:`button`,children:[(0,$.jsx)(ut,{}),(0,$.jsx)(yh,{children:g(`history`)})]})]}),m.filter(e=>!u.includes(e.kind)).map(a=>(0,$.jsxs)(mh,{children:[(0,$.jsxs)(_h,{as:`div`,$active:!1,children:[(0,$.jsx)(vh,{children:(0,$.jsx)(q,{panel:a,size:16})}),(0,$.jsx)(yh,{children:g(a.title)})]}),(0,$.jsx)(hh,{children:(0,$.jsxs)(gh,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Ar(a,e,_).map(e=>(0,$.jsxs)(_h,{$active:S&&y(i,e.path),"data-sidebar-active":S&&y(i,e.path)?`true`:void 0,onClick:t=>f(e.path,Ur(t)),title:e.path,type:`button`,children:[(0,$.jsx)(ts,{place:e}),(0,$.jsx)(yh,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ea(b,e.path);return(0,$.jsxs)(_h,{$active:S&&y(i,e.path),onClick:t=>e.isDirectory?f(e.path,Ur(t)):void Kn(e.path),title:e.path,type:`button`,children:[t&&b.useIcons?(0,$.jsx)(ts,{place:t}):(0,$.jsx)(tc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(yh,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(oh,{historyVersion:c,onNavigate:f}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(_h,{$active:S&&y(i,e.name),onClick:t=>f(e.name,Ur(t)),title:e.name,type:`button`,children:[(0,$.jsx)(ot,{}),(0,$.jsxs)(yh,{children:[ve(e),(0,$.jsxs)(bh,{children:[Pe(e.freeSpace),` free`]}),(0,$.jsx)(xh,{duration:130,ratio:t,tone:x(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(ch,{favorites:_?.favorites??[],onNavigate:f}),a.kind===`share`&&(0,$.jsx)(sh,{onNavigate:f}),a.kind===`folder`&&(0,$.jsx)(lh,{onNavigate:f,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,$.jsx)(ph,{children:(0,$.jsxs)(_h,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>p(`settings`,Ur(e)),title:g(`settings`),type:`button`,children:[(0,$.jsx)(Wt,{}),(0,$.jsx)(yh,{children:g(`settings`)})]})})]})}var ih=10,ah=40;function oh({historyVersion:e=0,onNavigate:t}){let r=V(),[i,a]=(0,Y.useState)(null),o=$i();return(0,Y.useEffect)(()=>{Dn().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=ea(o,e.path);return(0,$.jsxs)(_h,{$active:!1,onClick:n=>t(e.path,Ur(n)),title:n(r,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,$.jsx)(ts,{place:i}):(0,$.jsx)(tc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(yh,{children:i?.name||e.name})]},e.path)})}function sh({onNavigate:e}){let t=V(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{qr().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>H.on(e=>{e.type===`share.peers`&&qr().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(_h,{as:`div`,$active:!1,children:(0,$.jsx)(yh,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(_h,{$active:!1,onClick:r=>e(m(t.id,n.id),Ur(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(lt,{size:16}),(0,$.jsxs)(yh,{children:[n.name,(0,$.jsx)(bh,{children:t.name})]})]},`${t.id}:${n.id}`))})}function ch({favorites:e,onNavigate:t}){let n=V(),r=$i();return e.length===0?(0,$.jsx)(_h,{as:`div`,$active:!1,children:(0,$.jsx)(yh,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ea(r,e.path);return(0,$.jsxs)(_h,{$active:!1,onClick:n=>e.isDirectory?t(e.path,Ur(n)):void Kn(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(ts,{place:n}):(0,$.jsx)(tc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(yh,{children:n?.name||e.name})]},e.path)})})}function lh({path:e,onNavigate:t}){let[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(r(null),En(e,!1).then(r,()=>r(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&H.available)return Mi(`fs.changed`,t=>{typeof t?.path==`string`&&y(t.path,e)&&En(e,!1).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,ih),o=i.filter(e=>!e.isDirectory).slice(0,ah);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(uh,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(uh,{entry:e,onNavigate:t},e.fullPath))]})}function uh({entry:e,onNavigate:t}){let n=$i(),r=ea(n,e.fullPath);return(0,$.jsxs)(_h,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,Ur(n)):void Kn(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(ts,{place:r}):(0,$.jsx)(tc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(yh,{children:r?.name||e.name})]})}var dh=W.aside`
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

    &:not(:hover):not(:focus-within) ${()=>bh},
    &:not(:hover):not(:focus-within) ${()=>xh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,fh=W.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,ph=W(fh)`
    margin-top: auto;
`,mh=W.div`
    display: flex;
    flex-direction: column;
`,hh=W.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${dh}:hover ${mh}:hover > &,
    ${dh}:focus-within ${mh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,gh=W.div`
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
`,_h=W.button`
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
`,vh=W.span`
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
`,yh=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bh=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,xh=W(e)`
    margin-top: 1px;
`;function Sh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=V(),o=kd(),s=(0,Y.useRef)(null),c=r;return Ee(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Ch,{ref:s,children:[(0,$.jsx)(I,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Je,{size:15})}),n&&(0,$.jsxs)(Ae,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(De,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Je,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(M,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),e.length===0?(0,$.jsx)(Oh,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(ye,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Td(n);return(0,$.jsxs)(wh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(Dd,{location:n}),(0,$.jsxs)(Th,{children:[(0,$.jsx)(Eh,{children:o(n)}),(0,$.jsx)(Dh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Ch=W.div`
    position: relative;
    display: flex;
`,wh=W.button`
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
`,Th=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Eh=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dh=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Oh=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function kh({tabs:e,groups:t,savedGroups:r,onSelect:i,onRestoreGroup:a,onOpenHistory:o,open:s,onOpenChange:c}){let l=V(),u=(0,Y.useRef)(null),d=c;return Ee(u,()=>d(!1),{enabled:s}),(0,$.jsxs)(jh,{ref:u,children:[(0,$.jsx)(I,{$active:s,onClick:()=>d(!s),title:l(`all_tabs`),type:`button`,children:(0,$.jsx)(rt,{size:15})}),s&&(0,$.jsxs)(Ae,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(De,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(rt,{size:12}),l(`all_tabs`)]}),(0,$.jsx)(M,{onClick:()=>d(!1),title:l(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),(0,$.jsxs)(ye,{children:[(0,$.jsx)(Mh,{children:l(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Nh,{onClick:()=>{d(!1),i(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Ph,{children:(0,$.jsx)(Ah,{tab:e})}),(0,$.jsxs)(Fh,{children:[(0,$.jsxs)(Ih,{children:[e.pinned&&(0,$.jsx)(Lh,{children:(0,$.jsx)(Nt,{size:9})}),e.title]}),(0,$.jsxs)(zh,{children:[n&&(0,$.jsxs)(Bh,{children:[(0,$.jsx)(Vh,{$color:n.color}),n.name]}),(0,$.jsx)(Rh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Mh,{children:l(`saved_groups`)}),r.length===0?(0,$.jsx)(Uh,{children:l(`no_closed_groups`)}):r.map((e,t)=>(0,$.jsxs)(Nh,{onClick:()=>{d(!1),a(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Ph,{children:(0,$.jsx)(Hh,{$color:e.color})}),(0,$.jsxs)(Fh,{children:[(0,$.jsx)(Ih,{children:e.name}),(0,$.jsx)(Rh,{children:n(l,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(Wh,{onClick:e=>{d(!1),o(e.ctrlKey||e.metaKey)},title:l(`history`),type:`button`,children:[(0,$.jsx)(ut,{size:14}),l(`history`)]})]})]})}function Ah({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ve,{size:13});case`settings`:return(0,$.jsx)(Wt,{size:13});case`recycle`:return(0,$.jsx)(nt,{size:13});case`gallery`:return(0,$.jsx)(Xt,{size:13});case`history`:return(0,$.jsx)(ut,{size:13});default:return e.archive?(0,$.jsx)(Rt,{size:13}):(0,$.jsx)(pt,{size:13})}}var jh=W.div`
    position: relative;
    display: flex;
`,Mh=W.span`
    padding: 9px 12px 5px;
    ${pe}
    font-size: 9px;
`,Nh=W.button`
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
`,Ph=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Fh=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ih=W.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lh=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Rh=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zh=W.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Bh=W.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Vh=W.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Hh=W.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Uh=W.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Wh=W.button`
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
`,Gh=W.span`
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
`;function Kh({tasks:e,onClear:t,onCancel:r,open:i,onOpenChange:a,shortcut:o=``}){let s=V(),c=(0,Y.useRef)(null),l=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return Ee(c,()=>a(!1),{enabled:i}),(0,$.jsxs)(Jh,{ref:c,children:[(0,$.jsxs)(Yh,{$active:i,"data-shortcut":o||void 0,onClick:()=>a(!i),title:l>0?n(s,l,`k_1_operation_running`,`count_operations_running`):s(`status_center`),type:`button`,children:[(0,$.jsx)(qe,{size:13}),u>0&&(0,$.jsx)(Gh,{children:u>9?`9+`:u})]}),i&&(0,$.jsxs)(Ae,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(Xh,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(qe,{size:12}),s(`status_center`)]}),(0,$.jsxs)(Zh,{children:[(0,$.jsx)(Qh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:s(`clear_finished`)}),(0,$.jsx)(M,{onClick:()=>a(!1),title:s(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]})]}),e.length===0?(0,$.jsx)($h,{children:s(`no_operations_yet`)}):(0,$.jsx)(ye,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(qh,{onCancel:r,task:e},e.id))})]})]})}function qh({task:e,onCancel:t}){let n=V(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(eg,{children:[(0,$.jsxs)(tg,{children:[(0,$.jsx)(ng,{$state:e.state,children:e.state===`done`?(0,$.jsx)(B,{size:10}):e.state===`failed`?(0,$.jsx)(It,{size:10}):(0,$.jsx)(T,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(rg,{title:e.label,children:e.label}),s&&(0,$.jsx)(ig,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(ig,{children:[Pe(e.bytesDone),` / `,Pe(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(ig,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(ag,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(It,{size:9})})]}),o&&(0,$.jsx)(og,{children:(0,$.jsx)(sg,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(cg,{children:e.error})]})}var Jh=W.div`
    position: relative;
    display: flex;
`,Yh=W(I)`
    position: relative;
`,Xh=W(De)`
    gap: 10px;
`,Zh=W.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Qh=W.button`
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
`,$h=W.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,eg=W.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Vt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,tg=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,ng=W.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,rg=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ig=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,ag=W.button`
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
`,og=W.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,sg=W.div`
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
`,cg=W.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function lg(){if(!H.available)return[];try{return(await pn.readBlock(`/history`)).rows.map(e=>{let t=dg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await H.request(`fs.history.list`)).entries}}async function ug(e){return H.available?(await H.request(`fs.history.undoTo`,{id:e})).ok:!1}function dg(e){return typeof e==`string`?e:``}function fg({open:e,onOpenChange:t,shortcut:n=``}){let r=V(),[i,a]=(0,Y.useState)([]),[o,s]=(0,Y.useState)(!1),c=(0,Y.useRef)(null),l=t,u=()=>void lg().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),Ee(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await ug(e),u()}finally{s(!1)}};return(0,$.jsxs)(hg,{ref:c,children:[(0,$.jsx)(I,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(ut,{size:14})}),e&&(0,$.jsxs)(Ae,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(De,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(ut,{size:12}),r(`history`)]}),(0,$.jsx)(M,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),i.length===0?(0,$.jsx)(Cg,{children:r(`no_operations_yet`)}):(0,$.jsx)(ye,{children:i.map(e=>(0,$.jsxs)(gg,{children:[(0,$.jsxs)(_g,{children:[(0,$.jsxs)(vg,{children:[(0,$.jsx)(mg,{label:e.label}),pg(r,e.label)]}),(0,$.jsx)(yg,{children:z(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(bg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(xg,{children:(0,$.jsx)(Sg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function pg(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function mg({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(nt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(Ue,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(Bt,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(Rt,{size:13}):e.startsWith(`new`)?(0,$.jsx)(en,{size:13}):(0,$.jsx)(Mt,{size:13})}var hg=W.div`
    position: relative;
    display: flex;
`,gg=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,_g=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,vg=W.span`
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
`,yg=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,bg=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xg=W.div`
    display: flex;
    justify-content: flex-end;
`,Sg=W(ke)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,Cg=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,wg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(wg||{}),Tg=[0,1],Eg=[1,0],Dg=[2,3],Og=[3,2],kg={L:Tg,M:Eg,Q:Dg,H:Og},Ag=/^\d*$/,jg=/^[A-Z0-9 $%*+./:-]*$/,Mg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Ng=1,Pg=40,Fg=3,Ig=3,Lg=40,Rg=10,zg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Bg=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Vg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Ng||e>Pg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,wg.Timing),this.setFunctionModule(e,6,e%2==0,wg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Ug(r,e));this.setFunctionModule(8,7,Ug(r,6)),this.setFunctionModule(8,8,Ug(r,7)),this.setFunctionModule(7,8,Ug(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Ug(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Ug(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Ug(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Ug(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,wg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,wg.Alignment)}setFunctionModule(e,t,n,r=wg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==i_(t,n))throw RangeError(`Invalid argument`);let r=Bg[n[0]][t],i=zg[n[0]][t],a=Math.floor(r_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=a_(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=o_(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(r_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Ug(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Fg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Lg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Lg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Fg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Lg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Lg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Ig)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Rg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Hg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Ug(e,t){return!!(e>>>t&1)}var Wg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Gg=[1,10,12,14],Kg=[2,9,11,13],qg=[4,8,16,16];function Jg(e,t){return e[Math.floor((t+7)/17)+1]}function Yg(e){let t=[];for(let n of e)Hg(n,8,t);return new Wg(qg,e.length,t)}function Xg(e){if(!$g(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Hg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Wg(Gg,e.length,t)}function Zg(e){if(!e_(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Mg.indexOf(e.charAt(n))*45;r+=Mg.indexOf(e.charAt(n+1)),Hg(r,11,t)}return n<e.length&&Hg(Mg.indexOf(e.charAt(n)),6,t),new Wg(Kg,e.length,t)}function Qg(e){return e===``?[]:$g(e)?[Xg(e)]:e_(e)?[Zg(e)]:[Yg(n_(e))]}function $g(e){return Ag.test(e)}function e_(e){return jg.test(e)}function t_(e,t){let n=0;for(let r of e){let e=Jg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function n_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function r_(e){if(e<Ng||e>Pg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function i_(e,t){return Math.floor(r_(e)/8)-zg[t[0]][e]*Bg[t[0]][e]}function a_(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=s_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=s_(n,2)}return t}function o_(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=s_(t,e))}return n}function s_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function c_(e,t,n=1,r=40,i=-1,a=!0){if(!(Ng<=n&&n<=r&&r<=Pg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=i_(o,t)*8,i=t_(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Eg,Dg,Og])a&&s<=i_(o,e)*8&&(t=e);let c=[];for(let t of e){Hg(t.mode[0],4,c),Hg(t.numChars,Jg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=i_(o,t)*8;Hg(0,Math.min(4,l-c.length),c),Hg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Hg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Vg(o,t,u,i)}function l_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Qg(e):Array.isArray(e)?[Yg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=c_(c,kg[n],i,a,o,r),u=u_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function u_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=wg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function d_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function f_(e,t={}){let n=l_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${d_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${d_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function p_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=V(),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void Xr().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),Ee(l,()=>u(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void Xr().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>y(t.path,e))??!1;return(0,$.jsxs)(m_,{ref:l,children:[(0,$.jsxs)(h_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(lt,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(Gh,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(Ae,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(De,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Ke,{size:12}),i(`share`)]}),(0,$.jsx)(M,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),(0,$.jsxs)(ye,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(g_,{children:[(0,$.jsx)(Ut,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(x_,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(S_,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(C_,{children:[(0,$.jsxs)(w_,{children:[(0,$.jsx)(T_,{title:e.path,children:e.name}),(0,$.jsx)(D_,{disabled:s,onClick:()=>void d(()=>Kr(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(It,{size:10})})]}),(0,$.jsx)(E_,{title:e.path,children:e.path}),(0,$.jsxs)(O_,{children:[(0,$.jsxs)(k_,{$active:e.mode===`client`,onClick:()=>void d(()=>ei(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(Ut,{size:11}),i(`app`)]}),(0,$.jsxs)(k_,{$active:e.mode===`web`,onClick:()=>void d(()=>ei(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(mt,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(A_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>Zr(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(en,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(j_,{children:[(0,$.jsxs)(M_,{children:[(0,$.jsx)(mt,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(v_,{children:[(0,$.jsx)(y_,{children:a.urls.map(e=>(0,$.jsx)(N_,{onClick:()=>void Ze(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(__,{value:a.preferredUrl})]}),(0,$.jsx)(x_,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var m_=W.div`
    position: relative;
    display: flex;
`,h_=W(I)`
    position: relative;
`,g_=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${Jt}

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
`;function __({value:e}){let t=V(),n=(0,Y.useMemo)(()=>f_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(b_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var v_=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,y_=W.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,b_=W.div`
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
`,x_=W.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,S_=W.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,C_=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${Jt}
`,w_=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,T_=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,E_=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,D_=W.button`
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
`,O_=W.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,k_=W.button`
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
`,A_=W.button`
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
`,j_=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,M_=W.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,N_=W.button`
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
`,P_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),F_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),I_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),L_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),R_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),z_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function B_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:ee,onToggleDetails:w,shortcuts:T,currentFolder:E,groups:D=[],selectedTabs:O,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:k,onReorderGroup:ie,onReorderToEnd:ae,onReorderGroupToEnd:A,savedGroups:oe=[],onRestoreSavedGroup:j,onOpenHistory:se}){let M=V(),ce=at(),le=Ot(),[ue,N]=(0,Y.useState)({left:!1,right:!1}),[P,de]=(0,Y.useState)(null),[fe,pe]=(0,Y.useState)(null),[me,he]=(0,Y.useState)(null),[ge,F]=(0,Y.useState)(null),[_e,ve]=(0,Y.useState)(`before`),[ye,be]=(0,Y.useState)(null),[xe,Se]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),I=(0,Y.useRef)(null),we=(0,Y.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,Y.useCallback)(()=>{let e=I.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;N(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{Oe();let e=I.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,Y.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,Y.useEffect)(()=>{we.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>I.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,F(null)},je=(0,Y.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,he(null)},Ne=()=>{ye||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>he(null),160))},L=()=>{window.clearTimeout(je.current),je.current=void 0},R=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();he({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,Y.useEffect)(()=>{me&&!D.find(e=>e.id===me.id)?.collapsed&&he(null)},[D,me]);let Pe=e=>e.groupId?D.find(t=>t.id===e.groupId):void 0,Fe=[],Ie=new Map;for(let n of e){let e=Pe(n);if(!e){Fe.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),Fe.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,$.jsxs)(rv,{$active:e.id===t,$dragging:P===e.id,$dropTarget:ge===e.id,$dropAfter:_e===`after`,$pinned:!!e.pinned,$selected:O?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!ic(t.dataTransfer)||!V_(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Ae(),F(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||ge===e.id)&&Ae()},onDragEnd:()=>{de(null),Ae()},onDragOver:t=>{if(fe||P){if(e.id!==P&&e.groupId!==fe){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ge!==e.id||_e!==r)&&(F(e.id),ve(r))}t.preventDefault()}else ic(t.dataTransfer)&&V_(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>de(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(fe)ie?.(fe,e.id,r),pe(null);else if(P)s(P,e.id,r,e.groupId??null);else if(V_(e)&&ic(t.dataTransfer)){let{paths:n,move:r}=ac(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}de(null),Ae()},onClick:t=>{k?k(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?we:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(H_,{tab:e}),!e.pinned&&(0,$.jsx)(iv,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(av,{children:`|`}),(0,$.jsx)(U_,{place:e.partner.place}),(0,$.jsx)(iv,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(ov,{"data-shortcut":Mr(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:M(`close_tab`),children:(0,$.jsx)(I_,{})})]},e.id),Re={onDragOver:e=>{(P||fe)&&e.preventDefault()},onDrop:e=>{(P||fe)&&(e.preventDefault(),fe?(A?.(fe),pe(null)):P&&(ae?.(P),de(null),Ae()))}};return(0,$.jsxs)(W_,{children:[(0,$.jsx)(G_,{children:(0,$.jsx)(Ut,{size:19})}),(0,$.jsxs)(K_,{children:[ue.left&&(0,$.jsx)(nv,{onClick:()=>ke(-180),title:M(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(P_,{})}),(0,$.jsx)(q_,{"data-scrollbar":`none`,onScroll:Oe,onWheel:e=>{let t=I.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:I,children:Fe.map(t=>t.kind===`group`?(0,$.jsxs)(J_,{$color:t.group.color,children:[(0,$.jsxs)(Y_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>pe(null),onDragOver:e=>{(fe&&fe!==t.group.id||P)&&e.preventDefault()},onDragStart:e=>{pe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(fe){if(fe===t.group.id)return;n.preventDefault(),o&&ie?.(fe,o.id,a),pe(null)}else P&&!r.some(e=>e.id===P)&&(n.preventDefault(),o&&s(P,o.id,a,t.group.id),de(null))},onPointerEnter:e=>R(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?M(`expand_group`):M(`collapse_group`),type:`button`,children:[(0,$.jsx)(X_,{style:{background:t.group.color}}),(0,$.jsx)(Z_,{children:t.group.name}),(0,$.jsx)(Q_,{children:t.group.count}),(0,$.jsx)($_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(F_,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),ue.right&&(0,$.jsx)(nv,{onClick:()=>ke(180),title:M(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(F_,{})}),(0,$.jsx)(cv,{"data-shortcut":Mr(T.newTab),onClick:o,title:M(`new_tab`),type:`button`,children:(0,$.jsx)(en,{size:13})}),(0,$.jsx)(sv,{...Re})]}),me&&(()=>{let t=D.find(e=>e.id===me.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Ia.createPortal)((0,$.jsx)(ev,{onPointerEnter:L,onPointerLeave:Ne,style:{left:me.left,top:me.top},children:n.map(e=>(0,$.jsxs)(tv,{$drop:xe?.id===e.id?xe.after?`after`:`before`:null,$dragging:ye===e.id,draggable:!0,onClick:()=>{Me(),i(e.id)},onDragEnd:()=>{be(null),Se(null)},onDragOver:t=>{if(!ye||ye===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(xe?.id!==e.id||xe.after!==r)&&Se({id:e.id,after:r}),L()},onDragStart:t=>{be(e.id),t.dataTransfer.effectAllowed=`move`,L()},onDrop:n=>{if(!ye||ye===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(ye,e.id,n.clientY>r.top+r.height/2,t.id),be(null),Se(null),L()},type:`button`,children:[(0,$.jsx)(H_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(lv,{...le,...Re}),(0,$.jsxs)(uv,{children:[(0,$.jsx)(fv,{$active:b,"data-shortcut":Mr(T.splitView),disabled:!x,onClick:S,title:M(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(nn,{size:15})}),(0,$.jsx)(fv,{$active:C,"data-shortcut":Mr(T.detailsPanel),disabled:!ee,onClick:w,title:M(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Dt,{size:15})}),(0,$.jsxs)(dv,{$active:v,"data-shortcut":Mr(T.fileTray),onClick:y,title:M(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Lt,{size:14}),_>0&&(0,$.jsx)(Gh,{children:_>9?`9+`:_})]}),(0,$.jsx)(kh,{tabs:e,groups:D,savedGroups:oe,onSelect:e=>i(e),onRestoreGroup:e=>j?.(e),onOpenHistory:e=>se?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Sh,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Mr(T.closedTabsPanel)}),(0,$.jsx)(fg,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Mr(T.historyPanel)}),(0,$.jsx)(p_,{currentFolder:E,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Mr(T.sharePanel)}),(0,$.jsx)(Kh,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Mr(T.statusCenter)}),(0,$.jsx)(Te,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Mr(T.viewMenu)}),(0,$.jsx)(pv,{onClick:ce.minimize,title:M(`minimize`),type:`button`,children:(0,$.jsx)(L_,{})}),(0,$.jsx)(pv,{onClick:ce.toggleMaximize,title:ce.maximized?M(`restore`):M(`maximize`),type:`button`,children:ce.maximized?(0,$.jsx)(z_,{}):(0,$.jsx)(R_,{})}),(0,$.jsx)(mv,{onClick:ce.close,title:M(`close`),type:`button`,children:(0,$.jsx)(I_,{})})]})]})}function V_(e){return e.kind===`files`&&(!a(e.path)||l(e.path))}function H_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(Ve,{size:13});case`settings`:return(0,$.jsx)(Wt,{size:13});case`recycle`:return(0,$.jsx)(nt,{size:13});default:return e.archive?(0,$.jsx)(Rt,{size:13}):(0,$.jsx)(U_,{place:e.place})}}function U_({place:e}){return e?(0,$.jsx)(ts,{place:e,size:13}):(0,$.jsx)(pt,{size:13})}var W_=W.header`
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
`,G_=W.span`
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
`,K_=W.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,q_=W.div`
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
`,J_=W.div`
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
`,Y_=W.button`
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
`,X_=W.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Z_=W.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Q_=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,$_=W.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,ev=W.div`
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
    ${qt}
`,tv=W.button`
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
`,nv=W.button`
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
`,rv=W.button`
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
`,iv=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,av=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,ov=W.span`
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
`,sv=W.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,cv=W.button`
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
`,lv=W.div`
    flex: 1;
    min-width: 28px;
`,uv=W.div`
    display: flex;
    flex-shrink: 0;
`,dv=W.button`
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
`,fv=W.button`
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
`,pv=W.button`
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
`,mv=W(pv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function hv(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Ia.createPortal)((0,$.jsx)(gv,{tooltip:e}),document.body):null}function gv({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(_v,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(vv,{children:e.text}),e.shortcut&&(0,$.jsx)(yv,{children:e.shortcut})]})}var _v=W.div`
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
    ${Vt}
`,vv=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,yv=W.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,bv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function xv(e){return`"${e.replaceAll(`"`,``)}"`}function Sv(e){let t=document.documentElement.style;for(let n of bv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${xv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Cv(){return H.available?(await H.request(`app.fonts`)).fonts??[]:[]}var wv=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Tv=`yafm.recycle.columns`,Ev=`yafm.recycle.preview`,Dv=`yafm.recycle.mode`,Ov=`yafm.recycle.gridSize`,kv=`yafm.recycle.iconSize`;function Av(){let e=si(Tv),t=wv.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function jv(e){ti(Tv,e)}function Mv(){return si(Ev)??!0}function Nv(e){ti(Ev,e)}function Pv(){return si(Dv)===`grid`?`grid`:`list`}function Fv(e){ti(Dv,e)}function Iv(){return ri(Ov,148)}function Lv(e){oi(Ov,e)}function Rv(){return ri(kv,18)}function zv(e){oi(kv,e)}function Bv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=V(),a=(0,Y.useRef)(null);return La({onCancel:r,onConfirm:n,initialFocus:a}),(0,Ia.createPortal)((0,$.jsx)(bi,{$zIndex:4500,children:(0,$.jsxs)(Vv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Hv,{children:[(0,$.jsx)(lt,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Uv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Wv,{children:t}),(0,$.jsx)(Gv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(Kv,{children:[(0,$.jsx)(ae,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(qv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Vv=W(yi)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Hv=W(vi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Uv=W.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Wv=W.div`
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
`,Gv=W.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Kv=W(xi)`
    margin-top: 4px;
`,qv=W(f)`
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
`,Jv=new Map;function Yv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Xv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Zv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Yv(e,t);if(r.length===0)return;let i=Jv.get(n);i||(i=new Map,Jv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Qv(e){Jv.delete(e)}function $v(e,t){let n=Jv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Xv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var ey=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function ty(e){return e?e instanceof HTMLInputElement?!ey.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function ny(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(ty(t))return t;return null}function ry(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function iy(e){e.focus(),document.execCommand(`delete`)}function ay(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function oy(){let e=V(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=ny(e.target)??ny(document.activeElement),r=t?ry(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(tt,{size:14}),disabled:!t.cuttable,onSelect:()=>{di(t.text),r&&iy(r)}},{label:e(`copy`),icon:(0,$.jsx)(Ue,{size:14}),disabled:!i,onSelect:()=>void di(t.text)},{label:e(`paste`),icon:(0,$.jsx)(jt,{size:14}),onSelect:()=>void Li().then(e=>{r&&e&&ay(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>void di(t.text)}];return(0,$.jsx)(gi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var sy=W.button`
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
`,cy=W.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ly=`modulepreload`,uy=function(e){return`/`+e},dy={},fy=function(e){return e.pathname.endsWith(`.css`)},py=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},my=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=uy(t,n);let r=s(t),i=fy(r);return py(dy,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ly,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},hy=(0,Y.lazy)(()=>my(()=>import(`./OverviewView-iGoZcCZ4.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),gy=(0,Y.lazy)(()=>my(()=>import(`./SettingsView-zYRDKX51.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),_y=(0,Y.lazy)(()=>my(()=>import(`./GalleryView-BuXtuwQw.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),vy=(0,Y.lazy)(()=>my(()=>import(`./RecycleView-CcG4J9sd.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),yy=(0,Y.lazy)(()=>my(()=>import(`./HistoryView-D_49Jhge.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),by=0,xy=new Set;function Sy(e){xy.add(e),H.send({type:`app.navigate.done`,payload:{path:e}})}var Cy=20,wy=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Ty=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Ey(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var Dy=4e3,Oy=2e4,ky=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Ay(e){return e.history[e.index]??wd(`home`)}function jy(e){return Td(Ay(e))??`files`}function My(e){let t=Ay(e);return Td(t)?``:e.listing?.path||t}function Ny(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||jy(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Py(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Fy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||On().iconSize,gridSize:e.view?.gridSize||t.gridSize||On().gridSize,sort:e.view?.sort??On().sort,sortDescending:e.view?.sortDescending??On().sortDescending,columns:t.columns??On().columns??[]}}function Iy(e=wd(`home`)){return by+=1,{id:`tab-${by}`,listing:null,loading:!Td(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Ly(e){let t=Oe(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Ry(e){return a(e)?Mn(e):void 0}function zy(e,t){let r=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return n(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:Pe(r)})}function By(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Vy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Hy(){let e=V(),[t,r]=(0,Y.useState)(()=>[Iy()]),[i,o]=(0,Y.useState)(()=>t[0].id),[c,d]=(0,Y.useState)(()=>new Set([t[0].id])),f=(0,Y.useRef)(t[0].id),[p,m]=(0,Y.useState)([]),[h,g]=(0,Y.useState)([]),[v,b]=(0,Y.useState)(null),[x,S]=(0,Y.useState)(null),[ee,T]=(0,Y.useState)(null),[E,D]=(0,Y.useState)(()=>{let e=ri(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[O,te]=(0,Y.useState)([]),[ne,re]=(0,Y.useState)([]),[k,ie]=(0,Y.useState)(null),[ae,A]=(0,Y.useState)(null),[oe,j]=(0,Y.useState)(null),se=He(),M=er(),[le,ue]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(gr(e=>ue(e)),()=>gr(null)),[]),(0,Y.useEffect)(()=>{if(!le)return;let t=null,n=!0;return Ki(le.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:qi(e)},()=>void 0),()=>{n=!1,qi(t)}},[le]);let[N,P]=(0,Y.useState)(ci),[de,pe]=(0,Y.useState)(0),[me,ge]=(0,Y.useState)(0),[_e,ve]=(0,Y.useState)(0),[ye,be]=(0,Y.useState)(null),Se=(0,Y.useRef)(0),[Ce,I]=(0,Y.useState)(ci),[we,Te]=(0,Y.useState)(0),[Ee,De]=(0,Y.useState)(0),[ke,Ae]=(0,Y.useState)(0),[Me,Ne]=(0,Y.useState)(0),R=(0,Y.useRef)(Me);R.current=Me;let[Pe,Fe]=(0,Y.useState)([]),[Le,Re]=(0,Y.useState)(10),[z,ze]=(0,Y.useState)(null),Be=ht(je(z?.themeMode)),Ve=(0,Y.useMemo)(()=>(z?.favorites??[]).map(e=>s(e.path)),[z?.favorites]),[We,Ge]=(0,Y.useState)(0),[B,Ke]=(0,Y.useState)(()=>Hr()),[qe,Je]=(0,Y.useState)(0),[Ye,Xe]=(0,Y.useState)(0),[Ze,Qe]=(0,Y.useState)(0),[$e,et]=(0,Y.useState)(!0),[tt,rt]=(0,Y.useState)(()=>{let e=ri(`yafm.preview.width`,320);return e>=220?e:320}),[it,at]=(0,Y.useState)(null),[ot,ct]=(0,Y.useState)(null),[lt,dt]=(0,Y.useState)({kind:null,info:null}),[ft,pt]=(0,Y.useState)(`primary`),[gt,yt]=(0,Y.useState)(null),[bt,xt]=(0,Y.useState)(null),[Ct,wt]=(0,Y.useState)(null),[Et,Dt]=(0,Y.useState)(null),[Ot,kt]=(0,Y.useState)(null),[At,jt]=(0,Y.useState)({primary:0,secondary:0}),[Ft,zt]=(0,Y.useState)({primary:null,secondary:null}),[Vt,Ht]=(0,Y.useState)(null),[Ut,W]=(0,Y.useState)([]),[Gt,Kt]=(0,Y.useState)({}),[qt,Jt]=(0,Y.useState)(!1),[Yt,Zt]=(0,Y.useState)(null),Qt=(0,Y.useRef)(null),[nn,dn]=(0,Y.useState)(null),[pn,mn]=(0,Y.useState)(``),gn=(0,Y.useRef)([]),xn=(0,Y.useRef)([]),[wn,Dn]=(0,Y.useState)([]),[kn,Pn]=(0,Y.useState)([]),[Fn,Rn]=(0,Y.useState)(!1),[zn,Vn]=(0,Y.useState)(Av),[Jn,Yn]=(0,Y.useState)(Mv),[Xn,Qn]=(0,Y.useState)(Pv),[$n,tr]=(0,Y.useState)(Iv),[nr,ir]=(0,Y.useState)(Rv),ar=(0,Y.useCallback)(e=>{Vn(e),jv(e)},[]),or=(0,Y.useCallback)(e=>{Yn(e),Nv(e)},[]),sr=(0,Y.useCallback)(e=>{e.mode&&(Qn(e.mode),Fv(e.mode)),e.gridSize!==void 0&&(tr(e.gridSize),Lv(e.gridSize)),e.iconSize!==void 0&&(ir(e.iconSize),zv(e.iconSize))},[]),cr=(0,Y.useMemo)(()=>Fn?new Set(kn.map(e=>e.path)):new Set,[kn,Fn]),[ur,G]=(0,Y.useState)(!1),[dr,fr]=(0,Y.useState)([]),[mr,hr]=(0,Y.useState)(null),xr=(0,Y.useRef)(0),[Tr,Er]=(0,Y.useState)(()=>{let e=si(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Py({x:e.x,y:e.y}):Py({x:Math.max(20,window.innerWidth-340),y:110})}),Dr=(0,Y.useCallback)(()=>{Er(e=>Py(e)),G(!0)},[]),K=t.find(e=>e.id===i)??t[0],q=jy(K),Ar=Ay(K),Pr=My(K),Ir=q===`files`?K.listing?.parent??C(Pr):null,Lr=K.splitWith?t.find(e=>e.id===K.splitWith):void 0,Rr=q===`files`&&Lr!==void 0,zr=Lr?My(Lr):``,Kr=Lr?Lr.listing?.parent??C(zr):null,qr=Rr&&Lr&&ft===`secondary`?Lr:K,Yr=z?.defaultView??On(),Xr=Fy(qr,Yr);(0,Y.useEffect)(()=>{ce(z?.accentColor,z?.secondaryColor,Be)},[z?.accentColor,z?.secondaryColor,Be]),(0,Y.useEffect)(()=>{Sv(z?.fonts)},[z?.fonts]),(0,Y.useEffect)(()=>{fe(z?.timeFormat,z?.timeFormatPattern),L(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,Y.useEffect)(()=>(Ln(e=>new Promise(t=>{hr({id:++xr.current,prompt:e,resolve:t})})),()=>Ln(null)),[]),(0,Y.useEffect)(()=>{pt(`primary`)},[i]),(0,Y.useEffect)(()=>{I(ci),De(0),Ae(0)},[q]),(0,Y.useEffect)(()=>{De(0)},[Ce.query,Ce.matchCase,Ce.regex]),(0,Y.useEffect)(()=>{De(e=>ke===0?0:Math.min(e,ke-1))},[ke]);let Zr=Xr.columns.includes(`linkCount`),$r=(0,Y.useMemo)(()=>{let e={},t=Br(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[s(e)]=t;for(let t of O)e[s(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=s(t),i=O.find(e=>s(e.path)===r);e[r]={name:n[r]??i?.name??(Oe(t)||t),path:t,kind:`folder`,icon:i?.icon??z?.placeIcons?.[t]??null}}return e},[O,z]),ei=yd(),ni=(0,Y.useMemo)(()=>({places:$r,useIcons:z?.systemIcons===!1}),[$r,z?.systemIcons]),ai=z?.defaultView?.showImages??On().showImages,li=z?.defaultView?.imageStripHeight??On().imageStripHeight,ui=q===`home`?(0,$.jsx)(Tt,{size:13}):q===`settings`?(0,$.jsx)(Wt,{size:13}):q===`recycle`?(0,$.jsx)(nt,{size:13}):q===`gallery`?(0,$.jsx)(Xt,{size:13}):q===`history`?(0,$.jsx)(ut,{size:13}):void 0,di=N.open&&N.query.length>0,fi=(0,Y.useDeferredValue)(N),pi=(0,Y.useMemo)(()=>di&&qr.listing?qr.listing.entries.filter(e=>ii(e.isDirectory?ta(ni,e.fullPath,e.name):e.name,fi)).map(e=>e.fullPath):[],[di,fi,qr.listing,ni]);(0,Y.useEffect)(()=>{pe(0)},[N.query,N.matchCase,N.regex,qr.listing?.path]);let mi=pi.length===0?-1:Math.min(de,pi.length-1);(0,Y.useEffect)(()=>{d(e=>e.has(i)?e:new Set([i]))},[i]);let hi=(0,Y.useRef)(null),_i=(0,Y.useRef)(qr.id);_i.current=qr.id;let vi=qr.id,yi=Ay(qr);(0,Y.useEffect)(()=>{let e=hi.current;if(!e)return;let t=t=>Zv(e,t.target,_i.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let bi=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=bi.current;bi.current={id:vi,location:yi},e&&e.id===vi&&e.location!==yi&&Qv(vi)},[vi,yi]),(0,Y.useEffect)(()=>{let e=hi.current;if(e)return $v(e,vi)},[vi,yi]);let xi=(0,Y.useCallback)(()=>{P(e=>({...e,open:!1,query:``})),pe(0)},[]),Si=(0,Y.useCallback)(()=>{P(e=>({...e,open:!0})),ge(e=>e+1)},[]),Ci=(0,Y.useCallback)(()=>{I(e=>({...e,open:!0})),Te(e=>e+1)},[]),wi=(0,Y.useCallback)(()=>{I(ci),De(0),Ae(0)},[]),Di=(0,Y.useCallback)(e=>{De(t=>ke===0?0:(Math.min(t,ke-1)+e+ke)%ke)},[ke]),Oi=(0,Y.useCallback)(e=>{P(t=>({...t,open:!0,query:t.open?t.query+e:e})),ge(e=>e+1)},[]),ki=(0,Y.useCallback)(e=>{pe(t=>pi.length===0?0:(Math.min(t,pi.length-1)+e+pi.length)%pi.length)},[pi.length]),X=(0,Y.useRef)({tabs:t,activeId:i,activePane:ft});X.current={tabs:t,activeId:i,activePane:ft};let Ai=(0,Y.useRef)(z);Ai.current=z;let ji=(0,Y.useRef)(!1),Ni=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{r(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Pi=(0,Y.useRef)(new Map),Fi=(0,Y.useCallback)(e=>{let t=(Pi.current.get(e)??0)+1;return Pi.current.set(e,t),()=>Pi.current.get(e)===t},[]),Ii=(0,Y.useRef)(new Map),Li=(0,Y.useRef)(new Map),Ri=(0,Y.useRef)(new Map),zi=(0,Y.useCallback)((e,t)=>{let n=Ri.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Bi=(0,Y.useCallback)(e=>{let t=Ii.current.get(e.path),n=Li.current.get(e.path),r=zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[zi]),Vi=(0,Y.useCallback)((e,t)=>{H.available&&t&&e===Ny(X.current)&&H.send({type:`fs.focus`,payload:{path:t}})},[]),Hi=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&w(t)))try{let r=(await In(t,Zr)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Bi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[Zr,Z,Bi]),Q=(0,Y.useCallback)(async(e,t,n=!1)=>{let r=Fi(e);xi(),Vi(e,t);let i=!n||!X.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Z(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&y(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&Hi(e,t,r);let o=t&&w(t)?await Qr(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await En(t,!0,Zr,R.current,t?Ry(t):void 0,e,n);if(!r())return;if(o.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Bi(o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!w(o.path)&&Gn(o.path).then(()=>Ge(e=>e+1))}catch(i){if(!r())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?My(a):``,s=C(o),c=F(i);if(o&&Un(c)){let i=he(o),a=await ga(i,!!Mn(i));if(a){Tn(i,a),r()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Fi,Zr,Z,Vi,xi,Hi,Bi]),Xi=(0,Y.useRef)(new Set),Zi=(0,Y.useRef)(new Set),$i=(0,Y.useCallback)((e,t,n)=>Zi.current.has(e)?Ei(t,n):t,[]),na=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||jy(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||ra.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(Xi.current.add(i))try{let i=await bn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,a=>{let o=a.listing;if(!o||!y(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...zi(o.path,i.entries)],c=i.total,l=$i(e,s,Fy(t,Yr));return c>0&&l.length>=c&&Zi.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{Xi.current.delete(i)}},[zi,Z,$i,Yr]),ra=(0,Y.useRef)(new Set),ia=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&jy(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&ra.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await bn(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(Dy,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(zi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Z(e,r=>{let a=r.listing;return!a||!y(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Zi.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{ra.current.delete(e)}},[zi,Z]),aa=(0,Y.useCallback)(async e=>{await ia(e)},[ia]),oa=qr.id,sa=jy(qr),ca=qr.listing?.entries.length??0,la=qr.listing?.total??0;(0,Y.useEffect)(()=>{N.open&&N.query.length!==0&&(sa!==`files`||ca>=la||ia(oa))},[N.open,N.query,oa,sa,ca,la,ia]),(0,Y.useEffect)(()=>{if(Xr.mode!==`grid`||sa!==`files`||ca>=la||la>Oy||w(qr.listing?.path??``))return;let e=window.setTimeout(()=>void ia(oa),300);return()=>window.clearTimeout(e)},[Xr.mode,oa,sa,ca,la,ia,qr.listing?.path]);let ua=(0,Y.useCallback)((e,t)=>{let n=Ed(t);n&&(Td(n)?(xi(),Fi(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Fi,Q,Z,xi]),da=(0,Y.useCallback)(async(e,t,n)=>{if(xi(),Td(t)){Fi(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Fi(e);Vi(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{w(t)||Hi(e,t,r);let n=w(t)?await Qr(t):await En(t,!0,Zr,R.current,Ry(t),e);if(!r())return;Z(e,()=>({listing:Bi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=F(i);if(Un(a)){let i=he(t),a=await ga(i,!!Mn(i));if(a){Tn(i,a),r()&&da(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:C(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:F(i)}))}},[Fi,Zr,Z,Vi,xi,Hi,Bi]),fa=(0,Y.useCallback)((e,t=!0,n=!0)=>{let{tabs:i,activeId:a}=X.current,s=(n?i.find(e=>e.id===a&&!e.hidden):void 0)?.group,c={...Iy(e??wd(`home`)),group:s};return r(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&o(c.id),e&&!Td(e)&&Q(c.id,e),c.id},[Q]),pa=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)jy(t)===`files`&&y(My(t),e)&&Q(t.id,e,!0)},[Q]),ha=(0,Y.useCallback)((e,t)=>{let n=Oe(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>y(t.fullPath,e))&&Z(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>y(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Z]),_a=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&a(t)&&e.add(s(he(t)))}let n=_a.current.filter(t=>!e.has(t));_a.current=[...e],n.length>0&&ln(n)},[t]);let va=(0,Y.useCallback)((e,t=!1)=>{t?fa(wd(e)):ua(X.current.activeId,wd(e))},[fa,ua]),ya=(0,Y.useCallback)(()=>{let e=Qt.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),ba=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let a=t.filter(e=>i.has(e.id));if(a.length===0)return;let s=!1;for(let e of a)e.hidden||(s=!0,xn.current.push(Ay(e)),xn.current.length>Cy&&xn.current.shift());s&&Dn([...xn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=Iy();r([e]),o(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);r(c),i.has(n)&&o(c[Math.min(l,c.length-1)].id)},[]),xa=(0,Y.useCallback)(e=>ba([e]),[ba]),Sa=(0,Y.useCallback)(()=>{let e=xn.current.pop();if(!e)return;Dn([...xn.current]);let t={...Iy(e),fresh:!1};r(e=>[...e,t]),o(t.id),jy(t)===`files`&&Q(t.id,My(t))},[Q]),Ca=(0,Y.useCallback)(e=>{let t=xn.current,n=t[e];if(!n)return;t.splice(e,1),Dn([...t]);let i={...Iy(n),fresh:!1};r(e=>[...e,i]),o(i.id),jy(i)===`files`&&Q(i.id,My(i))},[Q]),wa=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let n={...Iy(Ay(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};r(t=>{let r=t.findIndex(t=>t.id===e);return r<0?[...t,n]:[...t.slice(0,r+1),n,...t.slice(r+1)]}),o(n.id),jy(n)===`files`&&Q(n.id,My(n),!0)},[Q]),Ta=(e,t)=>{if(t.ctrlKey||t.metaKey)d(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),f.current=e;else{if(t.shiftKey&&f.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(f.current),r=t.indexOf(e);if(n>=0&&r>=0){d(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),o(e);return}}d(new Set([e])),f.current=e,o(e)}},Ea=(0,Y.useCallback)((e,t)=>{r(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Da=(t,n)=>{let r={id:Ey(),name:t.trim()||e(`group`),color:n??wy[p.length%wy.length],collapsed:!1};return m(e=>[...e,r]),r},Oa=(e,t)=>{r(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},ka=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Aa=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,color:t}:n)),ja=e=>{m(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ma=e=>{m(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Pa=e=>{let t=X.current.tabs.filter(t=>t.group===e);m(t=>t.filter(t=>t.id!==e)),t.length>0&&ba(t.map(e=>e.id))},Fa=e=>{let t=p.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(n.length===0)return;let i={id:Ey(),name:t.name,color:t.color,collapsed:!1},a=n.map(e=>({...Iy(Ay(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));m(e=>[...e,i]),r(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...a),r}),o(a[0].id);for(let e of a)jy(e)===`files`&&Q(e.id,My(e),!0)},Ia=e=>{let t=p.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(g(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Ay)}]),m(t=>t.filter(t=>t.id!==e)),ba(n.map(e=>e.id)))},La=e=>{let t=h[e];if(!t)return;let n={id:Ey(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...Iy(e),fresh:!1,group:n.id}));if(i.length!==0){m(e=>[...e,n]),r(e=>[...e,...i]),g(t=>t.filter((t,n)=>n!==e)),o(i[0].id);for(let e of i){if(jy(e)!==`files`)continue;let t=My(e);Q(e.id,t,!0),Td(t)||Gn(t).then(()=>Ge(e=>e+1))}}},Ra=(e,t)=>{if(!h[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Ay);r.length!==0&&(g(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),ba(t))},za=e=>{let t={...Iy(),group:e};r(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),m(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),o(t.id)},Ba=(e,t,n=!1)=>{r(r=>{let i=r.filter(t=>t.group===e),a=r.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return r;let o=r.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return r;let c=n?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},Va=e=>{r(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},Ha=e=>{r(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},Wa=(e,t)=>{let n=x;S(null),n&&(n.kind===`rename-group`?ka(n.group,e):Oa(n.tabs,Da(e,t).id))},Ga=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>c.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],s=o.length>1,l=o.every(e=>r.find(t=>t.id===e)?.pinned),u=o.filter(e=>r.find(t=>t.id===e)?.group),d=[{label:e(`new_group`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>S({kind:`new-group`,tabs:o})},...p.map(e=>({label:e.name,icon:(0,$.jsx)(Gy,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Oa(o,e.id)}))];u.length>0&&d.push({label:e(`remove_from_group`),icon:(0,$.jsx)(It,{size:14}),separatorBefore:!0,onSelect:()=>Oa(o,null)}),h.forEach((t,n)=>{d.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(Ky,{$color:t.color}),onSelect:()=>Ra(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let f=[];return s||f.push({label:e(`duplicate`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>wa(i.id)}),f.push({label:s?`${e(l?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Nt,{size:14}),onSelect:()=>Ea(o,!l)}),f.push({label:e(`group`),icon:(0,$.jsx)(Lt,{size:16}),children:d,onSelect:()=>void 0}),f.push({label:s?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,$.jsx)(It,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)xa(e)}}),f},Ka=(e,t,n)=>{c.has(e)||(d(new Set([e])),f.current=e),b({x:t,y:n,tab:e})},qa=t=>{let n=p.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>za(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(Ue,{size:14}),onSelect:()=>Fa(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(Rt,{size:14}),onSelect:()=>Ia(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(Bt,{size:14}),separatorBefore:!0,onSelect:()=>S({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(tn,{size:12}),onSelect:()=>ja(n.id)},{label:e(`color`),icon:(0,$.jsx)($t,{size:16}),children:wy.map((t,r)=>({label:e(Ty[r]),icon:(0,$.jsx)(Gy,{style:{background:t}}),checked:n.color===t,onSelect:()=>Aa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(It,{size:14}),separatorBefore:!0,onSelect:()=>Ma(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(nt,{size:14}),danger:!0,onSelect:()=>Pa(n.id)}]:[]},Ja=(0,Y.useCallback)((e,t=!1)=>{t?fa(e):ua(Ny(X.current),e??wd(`home`))},[ua,fa]),Ya=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;o(r[i].id)},[]),Xa=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||jy(n)!==`files`)return;let i=n.splitWith?e.find(e=>e.id===n.splitWith):void 0;if(i){r(e=>e.filter(e=>e.id!==i.id)),Z(t,()=>({splitWith:void 0})),pt(`primary`);return}let a=My(n),o={...Iy(a),hidden:!0};r(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),pt(`primary`)},[Q,Z]),Za=(0,Y.useCallback)(e=>{rt(e),oi(`yafm.preview.width`,e)},[]),Qa=(0,Y.useCallback)((e,t,n)=>dt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),$a=(0,Y.useCallback)((e,t)=>Qa(`gallery`,e,t),[Qa]),eo=(0,Y.useCallback)((e,t)=>Qa(`recycle`,e,t),[Qa]),to=Rr?ft===`secondary`?ot??it:it??ot:it,no=Rr&&ft===`secondary`?At.secondary:At.primary,ro=q===`files`?to:lt.kind===q?lt.info:null,ao=q===`files`?no>1?n(e,no,`k_1_item_selected`,`count_items_selected`):void 0:lt.kind===q?lt.note:void 0,oo=(0,Y.useMemo)(()=>q===`files`&&K.listing?zy(e,K.listing):pn,[q,K.listing,e,pn]),so=q===`files`?K.listing?.git??null:null,co=(0,Y.useRef)(null),lo=e=>{e.preventDefault();let t=co.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1),r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);D(r),oi(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},uo=(e,t,n)=>{t&&yt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},fo=(0,Y.useCallback)((e,t)=>{jt(n=>n[e]===t?n:{...n,[e]:t})},[]),po=(0,Y.useCallback)(e=>fo(`primary`,e),[fo]),mo=(0,Y.useCallback)(e=>fo(`secondary`,e),[fo]);(0,Y.useEffect)(()=>{q!==`files`&&jt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[q]);let ho=(e,t)=>{At[e]!==0&&zt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},go=async(e,t=!1)=>{let n=gt;if(yt(null),!n)return;let r=e===null?await pr(n.directory,t):await vr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;xi(),Ht(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},_o=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ny(X.current));t&&t.index>0&&da(t.id,t.history[t.index-1],t.index-1)},[da]),vo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ny(X.current));t&&t.index<t.history.length-1&&da(t.id,t.history[t.index+1],t.index+1)},[da]),yo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ny(X.current));t&&jy(t)===`files`&&t.listing?.parent&&Ja(t.listing.parent)},[Ja]),bo=(0,Y.useRef)(null),xo=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),So=(0,Y.useCallback)(e=>{e.length!==0&&(fr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Dr())},[Dr]),Co=(0,Y.useCallback)(async e=>{let t=await _r(e);t.length!==0&&So(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[So]),wo=(0,Y.useCallback)(e=>{let t=new Set(e);fr(e=>e.filter(e=>!t.has(e.path)))},[]),To=(0,Y.useCallback)(async e=>{let t=Ai.current;if(!t)return;let n=await _r(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>s(e.path))),i=n.filter(e=>!r.has(s(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};ze(a),await _n(a),Je(e=>e+1)},[]),Eo=(0,Y.useCallback)(async e=>{let t=Ai.current;if(!t)return;let n=new Set(e.map(s)),r=(t.favorites??[]).filter(e=>!n.has(s(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};ze(i),await _n(i),Je(e=>e+1)},[]),Do=(0,Y.useCallback)(()=>fr([]),[]),Oo=(0,Y.useRef)(-1),ko=(0,Y.useCallback)(e=>{Pn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Rn(e.move),e.entries.length>0&&Dr()},[Dr]),Ao=(0,Y.useCallback)(async()=>{if(H.available)try{let e=await Cr();Oo.current=e.sequence,ko(e)}catch{}},[ko]),Mo=(0,Y.useCallback)(async e=>{e.length!==0&&await Sr(e,!1)&&await Ao()},[Ao]),No=(0,Y.useRef)(dr);No.current=dr;let Po=(0,Y.useRef)(ur);Po.current=ur;let Fo=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=z?.trayAutoShow??un().trayAutoShow,t=t=>{e&&ic(t)&&(Po.current||(Fo.current=!0),Dr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{Fo.current&&window.setTimeout(()=>{Fo.current&&No.current.length===0&&G(!1),Fo.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Dr,z?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>Er(e=>Py(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let Io=(0,Y.useCallback)(async()=>{let e=No.current;if(e.length>0){let t=await _r(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));fr(e=>e.filter(e=>n.has(e.path)))}await Ao()},[Ao]),Lo=(0,Y.useCallback)(()=>{Io(),Qe(e=>e+1),xo()},[Io,xo]),Ro=(0,Y.useCallback)(e=>{let t=Py(e);Er(t),ti(`yafm.tray.position`,t)},[]),zo=(0,Y.useCallback)(()=>{Fo.current=!1,ur?G(!1):Dr()},[Dr,ur]),Bo=(0,Y.useCallback)(async(t,n,r)=>{let i=await Zn(t,n,r);if(i.cancelled)return;if(!i.ok){ma(i.error??e(`the_files_could_not_be_transferred`));return}r&&wo(t),Qe(e=>e+1),xo(),Ao();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===Ny({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&y(My(c),n)&&(Se.current+=1,be({directory:n,paths:i.created,token:Se.current}))},[xo,Ao,wo]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await Ui(),t=n&&e.some(e=>{let t=gn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});gn.current=e,W(e),t&&Jt(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),H.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Vo=(0,Y.useCallback)(()=>{Wi().then(()=>Ui().then(e=>{gn.current=e,W(e)},()=>void 0))},[]),Ho=(0,Y.useCallback)(e=>{Gi(e)},[]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{Ji().then(Kt,()=>void 0)};return e(),Mi(`fs.busy.changed`,t=>{t?.entries?Kt(Yi(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await Cr();if(!e||t.sequence===Oo.current)return;Oo.current=t.sequence,ko(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[ko]);let Uo=(0,Y.useCallback)(async e=>{let t=e?await rr():await lr();t.ok?(Qe(e=>e+1),xo()):t.error&&!t.error.startsWith(`Nothing to`)&&ma(t.error)},[xo]),Wo=(0,Y.useRef)(Zr);(0,Y.useEffect)(()=>{Wo.current!==Zr&&(Wo.current=Zr,xo())},[Zr,xo]);let Go=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||jy(r)!==`files`)return;let i=My(r),a=Ai.current?.defaultView??On(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||On().iconSize,gridSize:r.view?.gridSize||a.gridSize||On().gridSize,sort:r.view?.sort??On().sort,sortDescending:r.view?.sortDescending??On().sortDescending,...t};Z(e,()=>({view:o})),bo.current!==null&&window.clearTimeout(bo.current),bo.current=window.setTimeout(()=>{bo.current=null,An(i,o)},250)},[Z]),Ko=(0,Y.useCallback)(e=>{Go(Ny(X.current),e)},[Go]),qo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??On(),columns:e}};ze(n),_n(n)},[]),Jo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??On(),showImages:e}};ze(n),_n(n)},[]),Yo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??On(),imageStripHeight:e}};ze(n),_n(n)},[]),Xo=(0,Y.useCallback)(e=>{let t=Ai.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??On(),gridSize:e.gridSize}};ze(n),_n(n)},[]),Zo=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||jy(i)!==`files`||!i.listing)return;let a=My(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),sn(a,t,n,r)},[Z]),Qo=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=Fy(n,Ai.current?.defaultView??On());Go(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,My(n),!0)},[Go,Q]),$o=(0,Y.useCallback)((e,t,n=!1,i)=>{r(r=>{let a=r.findIndex(t=>t.id===e);if(a<0||e===t)return r;let o=i===void 0?r[a]:{...r[a],group:i??void 0,pinned:!i&&r[a].pinned},s=r.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?r:(s.splice(n?c+1:c,0,o),s)})},[]),es=(0,Y.useCallback)(()=>{Wn().then(te,()=>te([]))},[]),ts=(0,Y.useCallback)(e=>{g(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Ed).filter(e=>e!==null);if(t.length===0)return!1;let n=new Set(e.pinnedTabs??[]),i=t.map((t,r)=>e.restoreTabs||n.has(r));if(!i.some(Boolean))return!1;let a=t.map((e,t)=>t).filter(e=>i[e]),s=a.map(e=>({...Iy(t[e]),fresh:!1,pinned:n.has(e)})),c=new Map(a.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}r(s),m(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),d=s[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}o(s[u].id);let f=s[u];return(jy(f)===`files`?Q(f.id,My(f),!0):Promise.resolve()).then(()=>{for(let e of s)e!==f&&jy(e)===`files`&&Q(e.id,My(e),!0)}),!0},[Q]),ns=(0,Y.useCallback)(e=>{let t=Ni.current;if(Ni.current=[],t.length===0)return;let n=t.filter(e=>!xy.has(e));for(let e of t)n.includes(e)||Sy(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){ua(r[0].id,n[0]),Sy(n[0]);for(let e of n.slice(1))fa(e,!0,!1),Sy(e);return}let i=n.map(e=>{let t=fa(e,!0,!1);return Sy(e),t}).at(-1);i&&setTimeout(()=>o(i),0)},[fa,ua]),rs=(0,Y.useCallback)(()=>{cn().then(e=>{ze(e),Re(e.recentLimit);let t=Fr(e.shortcuts);Ke(t),Jr(Nr(t,`openInNewTab`)),Je(e=>e+1),ji.current||(ji.current=!0,ns(ts(e)))},()=>{Re(10),ji.current=!0,ns(!1)})},[ns,ts]),is=(0,Y.useCallback)(()=>{qn().then(Fe,()=>Fe([]))},[]),as=(0,Y.useCallback)(()=>{Nn().then(re,()=>re([]))},[]),os=t.filter(e=>!e.hidden),ss=os.map(Ay),cs=Math.max(os.findIndex(e=>e.id===i),0),ls=os.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),us=p.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:os.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ds=JSON.stringify([ss,cs,ls,us,h]);(0,Y.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&ls.length===0&&us.length===0&&h.length===0)return;let t=setTimeout(()=>void hn(ss,cs,ls,us,h),700);return()=>clearTimeout(t)},[ds,z?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&jy(n)===`files`&&Q(n.id,My(n),!0),es(),rs(),as(),st().then(ie,()=>ie(null))},[Q,es,rs,as]),(0,Y.useEffect)(()=>{if(an().then(A,()=>A(null)),H.available)return Mi(`update.checked`,()=>{an().then(A,()=>A(null))})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let t=Mi(`share.pair.request`,e=>{e.requestId&&e.code&&T({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Mi(`share.pair.code`,t=>{t.code&&ma(e(`pairing_code_code`,{code:t.code}))}),r=Mi(`share.pair.result`,t=>{t.ok===!1&&ma(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(as,3e4);return()=>clearInterval(e)},[as]),(0,Y.useEffect)(()=>{q===`home`&&(is(),as())},[q,K.id,is,as]),(0,Y.useEffect)(()=>{if(H.available)return Mi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;vn(t).then(e=>{Object.keys(e).length!==0&&(Vy(Ri.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=H.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>H.send({type:`app.ready`}),200)});return H.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(H.available)return Mi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&xy.has(t)?Sy(t):r&&!ji.current?Ni.current.includes(t)||Ni.current.push(t):(r&&n.length===1&&n[0].fresh?ua(n[0].id,t):Td(t)?ua(Ny(X.current),t):fa(t,!0,!1),r&&Sy(t))})},[ua,fa]),(0,Y.useEffect)(()=>{if(H.available)return Mi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;yn(t).then(({sizes:e,counts:n})=>{Object.keys(e).length>0&&(By(Ii.current,t,e),r(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(n).length>0&&(By(Li.current,t,n),r(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...n}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(Vr(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),_o();return}if(e.key===`BrowserForward`){e.preventDefault(),vo();return}if(e.key===`Escape`&&N.open){e.preventDefault(),xi();return}let t=kr(e);if(J(B,`closeTab`,t)&&(e.preventDefault(),xa(Ny(X.current))),J(B,`newTab`,t)&&(e.preventDefault(),fa()),J(B,`reopenTab`,t)&&(e.preventDefault(),Sa()),J(B,`goBack`,t)&&(e.preventDefault(),_o()),J(B,`goForward`,t)&&(e.preventDefault(),vo()),J(B,`goUp`,t)&&(e.preventDefault(),yo()),J(B,`find`,t)&&(e.preventDefault(),q===`files`?Si():Ci()),J(B,`location`,t)&&(e.preventDefault(),Xe(e=>e+1)),J(B,`home`,t)){e.preventDefault();let t=O.find(e=>e.kind===`home`)?.path;t&&Ja(t)}J(B,`iconsView`,t)&&(e.preventDefault(),q===`files`&&Ko({mode:`grid`})),J(B,`detailsView`,t)&&(e.preventDefault(),q===`files`&&Ko({mode:`list`})),J(B,`nextTab`,t)&&(e.preventDefault(),Ya(1)),J(B,`previousTab`,t)&&(e.preventDefault(),Ya(-1)),J(B,`hidden`,t)&&(e.preventDefault(),fn().then(()=>{Qe(e=>e+1),xo()})),J(B,`undo`,t)&&(e.preventDefault(),Uo(!0)),J(B,`redo`,t)&&(e.preventDefault(),Uo(!1)),J(B,`statusCenter`,t)&&(e.preventDefault(),Zt(null),Jt(e=>!e)),J(B,`historyPanel`,t)&&(e.preventDefault(),Jt(!1),Zt(e=>e===`history`?null:`history`)),J(B,`sharePanel`,t)&&(e.preventDefault(),Jt(!1),Zt(e=>e===`share`?null:`share`)),J(B,`closedTabsPanel`,t)&&(e.preventDefault(),Jt(!1),Zt(e=>e===`closedTabs`?null:`closedTabs`)),J(B,`viewMenu`,t)&&(e.preventDefault(),q===`files`&&(Jt(!1),Zt(e=>e===`view`?null:`view`))),J(B,`fileTray`,t)&&(e.preventDefault(),zo()),J(B,`detailsPanel`,t)&&(e.preventDefault(),(q===`files`||q===`recycle`||q===`gallery`)&&et(e=>!e)),J(B,`overview`,t)&&(e.preventDefault(),Zt(null),Jt(!1),va(`home`)),J(B,`recycleBin`,t)&&(e.preventDefault(),Zt(null),Jt(!1),va(`recycle`)),J(B,`gallery`,t)&&(e.preventDefault(),Zt(null),Jt(!1),va(`gallery`)),J(B,`settings`,t)&&(e.preventDefault(),Zt(null),Jt(!1),va(`settings`)),J(B,`sidebar`,t)&&(e.preventDefault(),ya()),J(B,`splitView`,t)?(e.preventDefault(),Xa()):Object.keys(B).some(e=>e!==`openInNewTab`&&J(B,e,t))||q!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Oi(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[B,q,N.open,xa,Sa,fa,_o,vo,yo,Si,Ci,xi,Oi,Ko,Ya,Ja,O,xo,Uo,Xa,va,ya,zo]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),_o()):(e.button===4||e.button===9)&&(e.preventDefault(),vo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[_o,vo]),(0,Y.useEffect)(()=>{if(H.available)return Mi(`app.navigation`,e=>{switch(e?.direction){case`back`:_o();break;case`forward`:vo()}})},[_o,vo]);let fs=(0,Y.useMemo)(()=>{let e=new Set;for(let n of t){if(jy(n)!==`files`)continue;let t=My(n);if(t&&!w(t)){if(a(t)){let n=C(he(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),ps=fs.join(`\0`);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>H.send({type:`fs.watch`,payload:{paths:fs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[ps,i]);let ms=jy(qr)===`files`?My(qr):``;(0,Y.useEffect)(()=>{H.available&&H.send({type:`fs.focus`,payload:{path:ms||null}})},[ms]);let hs=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||jy(n)!==`files`||n.loading)return;let r=My(n);r&&Q(n.id,r,!0)},[Q]),gs=(0,Y.useRef)(new Map),_s=(0,Y.useRef)(i);(0,Y.useEffect)(()=>{if(_s.current===i)return;_s.current=i;let e=Date.now();e-(gs.current.get(i)??0)<1e3||(gs.current.set(i,e),hs())},[i,hs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{document.visibilityState===`visible`&&hs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[hs]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(jy(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=My(r);t&&w(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let vs=(0,Y.useCallback)((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(jy(r)!==`files`||!i||!y(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>y(t.fullPath,e.path)))){n=!1;continue}let a=Fy(r,Yr);Z(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>y(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Ti(i,l,a),0,l),(n.total??0)>i.length&&Zi.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Z,Yr]);(0,Y.useEffect)(()=>{if(H.available)return Mi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&vs(t,e.entries))return;let n=X.current.tabs.filter(e=>jy(e)===`files`&&y(My(e),t)),r=X.current.tabs.filter(e=>{let n=My(e);return jy(e)===`files`&&n.length>0&&a(n)&&y(he(n),t)});if(n.length!==0||r.length!==0){Hn(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?My(n):``;n&&jy(n)===`files`&&!n.loading&&a(r)&&y(he(r),t)&&Q(e.id,r,!0)}n.length!==0&&En(t,!0,Zr,0,void 0,void 0,!0).then(e=>{let t=t=>Bi({...e,folderSizes:{...t?.folderSizes??{},...e.folderSizes},counts:{...t?.counts??{},...e.counts}}),r=(n,i)=>{window.setTimeout(()=>{let a=X.current.tabs.find(e=>e.id===n);a&&jy(a)===`files`&&y(My(a),e.path)&&(a.loading?i>1&&r(n,i-1):Z(n,()=>({listing:t(a.listing??void 0)})))},300)};for(let i of n){let n=X.current.tabs.find(e=>e.id===i.id);n&&jy(n)===`files`&&y(My(n),e.path)&&(n.loading?r(i.id,10):Z(i.id,()=>({listing:t(n.listing??void 0)})))}},()=>void 0)}})},[Zr,Q,Z,vs,Bi]);let ys=K.index>0,bs=K.index<K.history.length-1,xs=(e,t)=>{let n=Fy(e,Yr),r=e.listing?.path??e.history[e.index]??``,i=a(r),o=i&&l(r);return(0,$.jsx)(Ic,{platform:k?.platform,busyPaths:Gt,confirmDelete:z?.confirmDelete??un().confirmDelete,cutPaths:cr,previewVideoAudio:z?.previewVideoAudio??un().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??un().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?at:ct,onActivate:()=>pt(t?`primary`:`secondary`),enableShortcuts:!Rr||(t?ft===`primary`:ft===`secondary`),error:e.error,find:e.id===qr.id?{...N,currentPath:mi<0?null:pi[mi]}:void 0,selectMatchesToken:e.id===qr.id?_e:0,selectRequest:e.id===qr.id?ye:null,imageStripHeight:li,listing:e.listing,loading:e.loading,onImageStripHeight:Yo,readOnly:i&&!o||w(e.listing?.path??``),onOpen:(t,n)=>{n?fa(t):Q(e.id,t)},onOpenFile:(t,n)=>{w(t)?Gr(t).catch(e=>void ma(F(e))):Ie(t)?z?.archiveHandler??un().archiveHandler?n?fa(t):Q(e.id,t):Kn(t):a(t)?(async()=>{let e=await Sn(t,R.current,Ry(t));if(!e.path&&Un(e.error)){let n=he(t),r=Mn(n);r&&Cn(n);let i=await ga(n,!!r);i&&(Tn(n,i),e=await Sn(t,R.current,i))}e.path?Kn(e.path):e.error&&ma(e.error)})():Kn(t)},onRefresh:()=>{let t=e.listing?.path;t&&pa(t)},onLoadMore:()=>void na(e.id),onLoadRest:()=>void ia(e.id),onEnsureComplete:()=>void aa(e.id),onRename:ha,onSelectionCountChange:t?po:mo,onSetTags:(t,n,r)=>Zo(e.id,t,n,r),selectionMenuRequest:t?Ft.primary:Ft.secondary,onSort:t=>Qo(e.id,t),onPaste:Lo,onClipboardChanged:()=>void Ao(),onTransfer:Bo,onAddToTray:e=>void Co(e),onAddFavorite:e=>void To(e),onRemoveFavorite:e=>void Eo(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void Os(e,t),onOpenAsArchive:e=>void js(e),onAddToStartMenu:(e,t,n)=>void As(e,t,n),openOnSingleClick:z?.openOnSingleClick??un().openOnSingleClick,pendingRename:Vt&&t===(ft===`primary`)&&y(Vt.directory,e.listing?.path??``)?Vt.path:null,pendingRenameToken:Vt?.token??0,refreshToken:Ze,shortcuts:B,showCheckboxes:z?.showCheckboxes??un().showCheckboxes,showImages:ai,view:n})},Ss=N.open&&(0,$.jsx)(Fm,{current:mi,focusToken:me,matchCase:N.matchCase,mode:N.mode,onClose:xi,onMatchCase:()=>P(e=>({...e,matchCase:!e.matchCase})),onMode:()=>P(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ki(1),onPrevious:()=>ki(-1),onQuery:e=>P(t=>({...t,query:e})),onRegex:()=>P(e=>({...e,regex:!e.regex})),query:N.query,regex:N.regex,total:pi.length,onSelectMatches:pi.length>0?()=>ve(e=>e+1):void 0}),Cs=q===`files`&&a(Pr),ws=Cs&&l(Pr),Ts=Cs&&K.listing?.archiveEncrypted===!0,Es=async(e,t,n=!1)=>{let r=he(e),i=await Bn(r,t,R.current,Ry(r),n);if(!i.ok&&Un(i.error)){let e=Mn(r);e&&Cn(r);let a=await ga(r,!!e);a&&(Tn(r,a),i=await Bn(r,t,R.current,a,n))}return i.cancelled||i.ok?null:i.error??``},Ds=async(e,t)=>{let n=C(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=y(e,Pr)?K.listing?.entries??[]:(await En(e,!1,!1,R.current,Ry(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${Ly(e)}`:n},Os=async(t,n)=>{let r=n.endsWith(`-delete`),i=r?n.slice(0,-7):n,o=t.map(he),s=[];if(i===`choose`){let e=C(o[0]),t=e?await jr(e):null;if(!t)return;for(let e of o)s.push({archive:e,target:t})}else for(let e of o){let t=await Ds(e,i);t&&s.push({archive:e,target:t})}let c=[];for(let{archive:e,target:t}of s){let n=await Es(e,t,r);n!==null&&c.push(n.length>0&&s.length>1?`${Oe(e)}: ${n}`:n)}on();for(let e of new Set([...s.map(e=>e.target),Pr]))pa(e);if(c.length>0){ma(`${e(`could_not_extract_the_archive`)}\n${c.join(`
`)}`);return}let l=r&&a(Pr)?s.find(e=>y(he(Pr),e.archive)):void 0;if(l){let e=C(l.archive)??Pr;Z(K.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(K.id,e,!0)}},ks=async(e,t)=>{await Os([e],t)},As=async(t,n,r)=>{let i=await wr(t,n,r);i.ok?r&&!i.pinned&&ma(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):ma(i.error??e(`could_not_add_the_shortcut`))},js=async t=>{await jn(t)?(xe(t),Q(K.id,t)):ma(e(`this_file_could_not_be_opened_as_an_archive`))},Ms=async e=>{Cs&&await ks(Pr,e)},Ns=async()=>{Cs&&await ks(Pr,`choose`)},Ps=e=>{let t=Number(e);Ne(t),R.current=t,Cs&&Q(K.id,Pr,!0)},Fs=q===`home`&&!!z?.overviewBanner,Is=(0,$.jsxs)(Yy,{children:[(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goBack),disabled:!ys,onClick:e=>{K.index>0&&Ur(e)?fa(K.history[K.index-1]):_o()},onContextMenu:e=>{K.index<=0||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Pt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goForward),disabled:!bs,onClick:e=>{K.index<K.history.length-1&&Ur(e)?fa(K.history[K.index+1]):vo()},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Mt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goUp),disabled:q!==`files`||!Ir,onClick:e=>{Ir&&(Ur(e)?fa(Ir):Ja(Ir))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(vt,{})}),(0,$.jsx)(Hm,{focusToken:Ye,icon:ui,label:q===`files`?void 0:e(bd[q]),onContextMenu:q===`files`?(e,t,n)=>Dt({x:t,y:n,path:e}):void 0,onNavigate:Ja,path:q===`files`?Pr:Ar}),q===`files`&&(!Cs||ws)&&(0,$.jsx)(Zy,{onClick:e=>uo(e,Pr,()=>void Q(K.id,Pr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(en,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.find),onClick:()=>q===`files`?Si():Ci(),title:e(`search`),type:`button`,children:(0,$.jsx)(rn,{})}),q===`files`&&At.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(cy,{}),(0,$.jsx)(Zy,{onClick:e=>ho(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(U,{})})]}),(0,$.jsx)(`span`,{ref:dn,style:{display:`contents`}}),Cs&&(0,$.jsxs)(Qy,{children:[(0,$.jsx)(cy,{}),Ts&&(0,$.jsxs)($y,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(St,{size:12}),e(`encrypted`)]}),(0,$.jsx)(Zy,{onClick:()=>void Ns(),onContextMenu:e=>{e.preventDefault(),xt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(Rt,{})}),(0,$.jsx)(u,{icon:(0,$.jsx)(mt,{size:15}),onChange:Ps,options:ky.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(ky.find(e=>e.value===String(Me))?.label??`auto`)}`,value:String(Me)})]})]}),Ls=Ce.open?{...Ce,index:Ee}:null,Rs=t=>{let n=Td(t);return n?e(bd[n]):_(t,ei)??ta(ni,t,Od(t)||e(`files`))},zs=(0,Y.useMemo)(()=>({columns:zn,gridSize:$n,iconSize:nr,mode:Xn,sort:`name`,sortDescending:!1}),[zn,$n,nr,Xn]),Bs=(0,Y.useMemo)(()=>({...Xr,columns:[],mode:`grid`}),[Xr]),Vs=(0,Y.useMemo)(()=>q===`recycle`?{columnList:wv,columns:zn,defaults:On(),global:!1,onChange:sr,onColumns:ar,onShowImages:or,resetSizes:{iconSize:18},resetWidths:!1,showImages:Jn,view:zs}:q===`gallery`?{columnsPanel:!1,defaults:On(),listIconSize:!1,modeSwitch:!1,onChange:Xo,view:Bs}:{defaults:On(),onChange:Ko,onColumns:qo,onShowImages:Jo,showImages:ai,view:Xr},[q,zn,Jn,zs,ar,or,sr,Bs,Xo,Xr,Ko,qo,ai,Jo]);return(0,$.jsx)(Qi,{value:ni,children:(0,$.jsxs)(Uy,{$rounded:se,children:[(0,$.jsx)(af,{settings:z,theme:Be}),(0,$.jsx)(B_,{activeId:K.id,closedTabs:wn,groups:p.map(e=>({...e,count:os.filter(t=>t.group===e.id).length})),selectedTabs:c,onClose:xa,onGroupContextMenu:(e,t,n)=>b({x:t,y:n,group:e}),onNewTab:()=>fa(),onReorder:$o,onReorderGroup:Ba,onReorderGroupToEnd:Ha,onReorderToEnd:Va,savedGroups:h.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:La,onOpenHistory:e=>va(`history`,e),onRestoreClosed:Ca,onTabContextMenu:Ka,onTabSelect:Ta,onToggleGroup:ja,onTransferToTab:Bo,onSelect:o,viewMenu:Vs,tasks:Ut,onClearTasks:Vo,onCancelTask:Ho,activityOpen:qt,onActivityOpenChange:Jt,panel:Yt,onPanelChange:Zt,trayCount:dr.length+kn.length,trayVisible:ur,onToggleTray:zo,split:Rr,canSplit:q===`files`,onToggleSplit:Xa,details:$e,canDetails:q===`files`||q===`recycle`||q===`gallery`,onToggleDetails:()=>et(e=>!e),currentFolder:q===`files`&&!w(Pr)?Pr:``,shortcuts:B,tabs:t.filter(e=>!e.hidden).map(n=>{let r=jy(n),i=My(n),o=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,s=o?My(o):``;return{id:n.id,kind:r,path:o?`${i}  |  ${s}`:i,place:r===`files`?ea(ni,i):void 0,archive:r===`files`&&a(i),split:!!o,pinned:n.pinned,groupId:n.group,title:r===`files`?_(i,ei)??ta(ni,i,Oe(i)||e(`files`)):e(bd[r]),partner:o?{title:_(s,ei)??ta(ni,s,Oe(s)||e(`files`)),place:ea(ni,s)}:void 0}})}),(0,$.jsxs)(Wy,{children:[(0,$.jsx)(rh,{activeKind:q,asideRef:Qt,currentPath:q===`files`?Ar:``,drives:ne,historyVersion:We,onNavigate:Ja,onOpenView:va,homePath:O.find(e=>e.kind===`home`)?.path??``,places:O,recent:Pe,recentLimit:Le,version:qe}),(0,$.jsxs)(qy,{ref:hi,children:[(0,$.jsxs)(ab,{children:[(0,$.jsxs)(ob,{children:[q!==`files`&&(Fs?(0,$.jsx)(Xy,{children:Is}):Is),(0,$.jsx)(Jy,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[q!==`files`&&Ce.open&&(0,$.jsx)(Fm,{current:Ee,focusToken:we,matchCase:Ce.matchCase,mode:Ce.mode,onClose:wi,onMatchCase:()=>I(e=>({...e,matchCase:!e.matchCase})),onMode:()=>I(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Di(1),onPrevious:()=>Di(-1),onQuery:e=>I(t=>({...t,query:e})),onRegex:()=>I(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Ce.query,regex:Ce.regex,total:ke,onSelectMatches:q===`gallery`||q===`recycle`?()=>ve(e=>e+1):void 0}),q===`files`?Rr&&Lr?(0,$.jsxs)(tb,{ref:co,children:[(0,$.jsxs)(nb,{style:{flex:E},children:[(0,$.jsxs)(eb,{$active:ft===`primary`,onPointerDown:()=>pt(`primary`),children:[(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goBack),disabled:!ys,onClick:e=>{let t=K.index-1;t<0||(Ur(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index<=0||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:K,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Pt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goForward),disabled:!bs,onClick:e=>{let t=K.index+1;t>=K.history.length||(Ur(e)?fa(K.history[t]):da(K.id,K.history[t],t))},onContextMenu:e=>{K.index>=K.history.length-1||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:K,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Mt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goUp),disabled:!Ir,onClick:e=>{Ir&&(Ur(e)?fa(Ir):Q(K.id,Ir))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(vt,{})}),(0,$.jsx)(Hm,{focusToken:ft===`primary`?Ye:void 0,onContextMenu:(e,t,n)=>Dt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(K.id,e),path:Pr}),(0,$.jsx)(Zy,{onClick:e=>uo(e,Pr,()=>void Q(K.id,Pr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(en,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(rn,{})}),At.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(cy,{}),(0,$.jsx)(Zy,{onClick:e=>ho(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(U,{})})]})]}),xs(K,!0),ft===`primary`&&Ss]}),(0,$.jsx)(rb,{onDoubleClick:()=>D(.5),onPointerDown:lo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(nb,{$enter:!0,style:{flex:1-E},children:[(0,$.jsxs)(eb,{$active:ft===`secondary`,onPointerDown:()=>pt(`secondary`),children:[(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goBack),disabled:Lr.index<=0,onClick:e=>{let t=Lr.index-1;t<0||(Ur(e)?fa(Lr.history[t]):da(Lr.id,Lr.history[t],t))},onContextMenu:e=>{Lr.index<=0||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:Lr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(Pt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goForward),disabled:Lr.index>=Lr.history.length-1,onClick:e=>{let t=Lr.index+1;t>=Lr.history.length||(Ur(e)?fa(Lr.history[t]):da(Lr.id,Lr.history[t],t))},onContextMenu:e=>{Lr.index>=Lr.history.length-1||(e.preventDefault(),wt({x:e.clientX,y:e.clientY,tab:Lr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Mt,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.goUp),disabled:!Kr,onClick:e=>{Kr&&(Ur(e)?fa(Kr):Q(Lr.id,Kr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(vt,{})}),(0,$.jsx)(Hm,{focusToken:ft===`secondary`?Ye:void 0,onContextMenu:(e,t,n)=>Dt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?fa(e):void Q(Lr.id,e),path:zr}),(0,$.jsx)(Zy,{onClick:e=>uo(e,zr,()=>void Q(Lr.id,zr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(en,{})}),(0,$.jsx)(Zy,{"data-shortcut":Mr(B.find),onClick:Si,title:e(`search`),type:`button`,children:(0,$.jsx)(rn,{})}),At.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(cy,{}),(0,$.jsx)(Zy,{onClick:e=>ho(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(U,{})})]})]}),xs(Lr,!1),ft===`secondary`&&Ss]})]}):(0,$.jsxs)($.Fragment,{children:[Is,(0,$.jsxs)(ib,{children:[xs(K,!0),Ss]})]}):q===`home`?(0,$.jsx)(hy,{platform:k?.platform,drives:ne,find:Ls,historyVersion:We,onSearchMatches:Ae,homePath:O.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:as,onHistoryChanged:()=>Ge(e=>e+1),onAddToTray:e=>void Co(e),onAddFavorite:e=>void To(e),onRemoveFavorite:e=>void Eo(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void Os(e,t),onOpenAsArchive:e=>void js(e),onAddToStartMenu:(e,t,n)=>void As(e,t,n),settingsVersion:qe,theme:Be,onOpen:Ja,onLayoutChanged:rs,onPlacesChanged:te,onRecentCleared:is,places:O,recent:Pe,recentLimit:Le,visibilityVersion:Ze}):q===`settings`?(0,$.jsx)(gy,{appInfo:k,find:Ls,focusSection:oe,onSearchMatches:Ae,onSettingsChanged:rs}):q===`gallery`?(0,$.jsx)(_y,{platform:k?.platform,toolbarSlot:nn,onStatusChange:mn,confirmDelete:z?.confirmDelete??un().confirmDelete,find:Ls,onSearchMatches:Ae,openOnSingleClick:z?.openOnSingleClick??un().openOnSingleClick,onAddToTray:e=>void Co(e),onAddFavorite:e=>void To(e),onRemoveFavorite:e=>void Eo(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void Os(e,t),onOpenAsArchive:e=>void js(e),onAddToStartMenu:(e,t,n)=>void As(e,t,n),shortcuts:B,showCheckboxes:z?.showCheckboxes??un().showCheckboxes,selectMatchesToken:_e,onPreviewChange:$a,view:Xr}):q===`history`?(0,$.jsx)(yy,{onOpen:(e,t)=>t?fa(e):Ja(e),onStatusChange:mn,toolbarSlot:nn}):(0,$.jsx)(vy,{find:Ls,toolbarSlot:nn,columns:zn,gridSize:$n,iconSize:nr,imageStripHeight:li,mode:Xn,onImageStripHeight:Yo,onStatusChange:mn,onOpenLocation:Ja,onShowDetails:()=>et(!0),platform:k?.platform,selectMatchesToken:_e,showPreview:Jn,onPreviewChange:eo})]})},q)]}),(q===`files`||q===`gallery`||q===`recycle`)&&(0,$.jsx)(jo,{emptyNote:e(`nothing_selected`),info:ro,onWidth:Za,open:$e,selectionNote:ao,videoAudio:z?.previewVideoAudio??un().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??un().previewVideoAutoplay,width:tt})]}),(0,$.jsxs)(db,{children:[(0,$.jsx)(`span`,{children:oo}),k?(0,$.jsxs)(sb,{children:[(0,$.jsx)(Gu,{}),so&&(0,$.jsx)(iu,{git:so}),(0,$.jsxs)(`span`,{children:[`v`,k.version,` · `,k.platform]}),k.debug&&(0,$.jsx)(ub,{children:`debug`}),ae?.available&&(0,$.jsxs)(cb,{onClick:e=>{j(`updates`),va(`settings`,Ur(e))},title:e(`version_version_is_available`,{version:ae.latest}),type:`button`,children:[(0,$.jsx)(lb,{}),e(`update_available`)]})]}):(0,$.jsxs)(sb,{children:[so&&(0,$.jsx)(iu,{git:so}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(uc,{clipboardItems:kn,clipboardMove:Fn,currentDirectory:q===`files`?Ar:``,items:dr,onAdd:e=>void Co(e),onClear:Do,onClose:()=>G(!1),onCopyToClipboard:e=>void Mo(e),onPosition:Ro,onRemove:wo,onTransfer:Bo,position:Tr,visible:ur}),gt&&(0,$.jsx)(Na,{creationOnly:!0,directory:gt.directory,menu:{x:gt.x,y:gt.y,paths:[],background:!0},onClose:()=>yt(null),onCreateFile:e=>void go(e),onCreateFolder:e=>void go(null,e),shortcuts:B}),Et&&(0,$.jsx)(Na,{allowCompression:!0,directory:C(Et.path)??Et.path,menu:{x:Et.x,y:Et.y,paths:[Et.path]},onAddToTray:e=>void Co(e),onAddFavorite:e=>void To(e),onRemoveFavorite:e=>void Eo(e),favoritePaths:Ve,onExtractArchive:(e,t)=>void Os(e,t),onOpenAsArchive:e=>void js(e),onAddToStartMenu:(e,t,n)=>void As(e,t,n),onArchiveCreated:e=>{e&&pa(C(Et.path)??Et.path)},onClose:()=>Dt(null),onCompressTo:(e,t)=>kt({paths:e,name:t}),onCopy:(e,t)=>void Sr(e,t),onDelete:e=>void br(e,!1).then(()=>pa(C(Et.path)??Et.path)),onOpen:(e,t)=>t?fa(e):void Q(K.id,e),onOpenFile:e=>void Kn(e),onPaste:e=>void Or(e).then(t=>{t.ok&&pa(e)}),onRefresh:()=>pa(Et.path),shortcuts:B,target:{path:Et.path,isDirectory:!0}}),Ot&&(0,$.jsx)(Ua,{initialDirectory:C(Et?.path??Pr)??Pr,initialName:Ot.name,onCancel:()=>kt(null),onCompress:async e=>{let t=await yr(Ot.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&ma(t.error),t.ok)}}),Ct&&(0,$.jsx)(gi,{items:[{label:Rs(Ct.tab.history[Ct.tab.index]??``),icon:(0,$.jsx)(Dd,{location:Ct.tab.history[Ct.tab.index]??``}),tooltip:Ct.tab.history[Ct.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Ct.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Ct.direction===`back`?e<Ct.tab.index:e>Ct.tab.index).sort((e,t)=>Ct.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Rs(e),icon:(0,$.jsx)(Dd,{location:e}),tooltip:e,onSelect:()=>{let n=Ct.tab;wt(null),da(n.id,e,t)}}))],onClose:()=>wt(null),x:Ct.x,y:Ct.y}),v&&`tab`in v&&(0,$.jsx)(gi,{items:Ga(v.tab),onClose:()=>b(null),x:v.x,y:v.y}),v&&`group`in v&&(0,$.jsx)(gi,{items:qa(v.group),onClose:()=>b(null),x:v.x,y:v.y}),x&&(0,$.jsx)(io,{colors:x.kind===`new-group`?wy.map((t,n)=>({value:t,label:e(Ty[n])})):void 0,confirmLabel:e(`ok`),initial:x.kind===`rename-group`?x.value:e(`group`),initialColor:x.kind===`new-group`?wy[p.length%wy.length]:void 0,onCancel:()=>S(null),onConfirm:Wa,title:x.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(oy,{}),bt&&(0,$.jsx)(gi,{items:[{label:e(`extract_here`),onSelect:()=>void Ms(`here`)},{label:e(`extract_to_a_folder_named_after_the_archive`),onSelect:()=>void Ms(`named`)},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Ms(`auto`)},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Ms(`here-delete`)},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Ms(`named-delete`)},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Ms(`auto-delete`)}],onClose:()=>xt(null),x:bt.x,y:bt.y}),mr&&(0,$.jsx)(uf,{action:mr.prompt.action,delaySeconds:mr.prompt.delaySeconds,hits:mr.prompt.hits,onCancel:()=>{mr.resolve(!1),hr(null)},onConfirm:()=>{mr.resolve(!0),hr(null)},permanent:mr.prompt.permanent},mr.id),(0,$.jsx)(wf,{}),(0,$.jsx)(km,{}),(0,$.jsx)(Om,{}),M&&(0,$.jsx)(jf,{request:M}),le&&(0,$.jsx)($p,{conflicts:le.conflicts,move:le.move,defaultAction:z?.conflictDefaultAction??un().conflictDefaultAction,remember:z?.conflictRememberChoice??un().conflictRememberChoice,onResolve:e=>{le.resolve(e),ue(null)}}),ee&&(0,$.jsx)(Bv,{code:ee.code,deviceName:ee.deviceName,onAccept:()=>{Wr(ee.requestId,!0),T(null)},onReject:()=>{Wr(ee.requestId,!1),T(null)}}),(0,$.jsx)(hv,{}),(0,$.jsx)(_t,{})]})})}var Uy=W.div`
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
`,Wy=W.div`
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
`,Gy=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ky=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,qy=W.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Jy=W.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${wt}
`,Yy=W.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${xt}
`,Xy=W.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Zy=sy,Qy=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,$y=W.span`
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
`,eb=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${xt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&At`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,tb=W.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,nb=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    ${({$enter:e})=>e?Vt:``}
`,rb=W.div`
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
        ${kt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,ib=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ab=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ob=W.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,sb=W.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,cb=W.button`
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
`,lb=W.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,ub=W.span`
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
`,db=W.footer`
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
`;async function fb(){return H.available?await H.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=et()?`dark`:`light`;var pb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,pb),Me(),window.addEventListener(`pagehide`,li);var mb=document.getElementById(`root`),hb=new URLSearchParams(window.location.search).get(`picker`),gb=hb===`folder`||hb===`file`||hb===`save`?(0,Y.lazy)(()=>my(()=>import(`./PickerWindow-CXEsHqL7.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,_b=gb===null?Promise.resolve(null):fb().catch(()=>null);if(mb){let e=e=>{ai(),(0,Si.createRoot)(mb).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)(Yt,{children:gb===null?(0,$.jsx)(Hy,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(gb,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:hb===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:hb===`save`})})})}))};Promise.all([Jn().catch(()=>null),_b]).then(([t,n])=>{t!==null&&(zr(t.shortcuts),fe(t.timeFormat,t.timeFormatPattern)),e(n)})}export{to as A,Ii as B,Td as C,Ss as D,Hs as E,$i as F,Mi as G,Bi as H,Ri as I,Z as L,ma as M,ra as N,ps as O,ea as P,zi as R,kd as S,tc as T,Q as U,Fi as V,Pi as W,Bd as _,Cv as a,Id as b,Fm as c,Df as d,wf as f,Rd as g,zd as h,bv as i,Na as j,ts as k,Om as l,rf as m,sy as n,rh as o,uf as p,cy as r,Hm as s,my as t,$p as u,Ud as v,Ic as w,Dd as x,Wd as y,Hi as z};