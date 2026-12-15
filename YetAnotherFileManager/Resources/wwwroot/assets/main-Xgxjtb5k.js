const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-CBdtxjXy.js","assets/panel-BdA7hLwv.js","assets/files-D0g_vQf7.js","assets/scrollbars-D4kNL76V.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-DRrkhTD1.js","assets/storage-BjM9bpSD.js","assets/share-BF-RMWd3.js","assets/grouping-BWoDhApR.js","assets/operations-BrPXYxzj.js","assets/SettingsView-Blvz4x8q.js","assets/GalleryView-HGT89RL7.js","assets/RecycleView-CHr2fpss.js","assets/HistoryView-CkhFuTW8.js","assets/PickerWindow-Che__x48.js","assets/dialog-BBMOFDvk.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as ee,Mt as T,N as te,Nt as E,O as ne,Ot as re,P as ie,Pt as ae,Q as oe,R as D,Rt as O,S as se,St as ce,T as k,Tt as le,U as A,Ut as j,V as ue,Vt as de,W as fe,Wt as pe,X as me,Xt as M,Y as he,Yt as ge,_ as _e,_t as ve,a as ye,b as be,bt as N,ct as P,et as xe,f as F,ft as Se,g as Ce,h as we,ht as Te,it as Ee,j as De,k as Oe,kt as ke,l as Ae,lt as je,m as Me,n as Ne,nt as Pe,ot as Fe,p as I,q as L,qt as Ie,r as Le,rt as Re,st as ze,t as Be,u as Ve,ut as He,v as Ue,vt as We,w as Ge,xt as Ke,y as R,z as qe,zt as Je}from"./scrollbars-D4kNL76V.js";import{$ as Ye,A as Xe,At as Ze,D as Qe,Dt as $e,E as z,Et as et,F as tt,G as nt,H as rt,Ht as it,I as at,It as ot,J as st,Jt as ct,K as lt,Mt as ut,O as dt,Ot as ft,P as pt,Pt as mt,Q as ht,Qt as gt,St as _t,Tt as vt,W as yt,Z as bt,Zt as xt,_ as St,_n as Ct,a as wt,at as Tt,b as Et,bn as Dt,bt as Ot,c as kt,cn as B,d as At,dt as jt,en as Mt,f as Nt,fn as V,ft as Pt,g as Ft,gn as H,gt as It,h as Lt,hn as Rt,ht as zt,i as Bt,in as Vt,jt as Ht,k as Ut,ln as Wt,lt as Gt,m as Kt,mt as qt,nn as Jt,nt as Yt,o as Xt,p as Zt,pn as Qt,pt as $t,q as en,r as tn,rn as U,rt as nn,s as rn,st as an,t as on,tn as sn,tt as cn,u as W,ut as ln,v as un,vt as dn,wt as fn,x as pn,xt as mn,y as hn,z as gn}from"./panel-BdA7hLwv.js";import{C as _n,D as vn,H as yn,I as bn,K as xn,L as Sn,M as Cn,N as wn,Q as Tn,R as En,T as Dn,U as On,W as kn,X as An,Y as jn,_ as Mn,_t as Nn,at as Pn,b as Fn,c as In,ct as Ln,dt as Rn,et as zn,f as Bn,ft as Vn,g as Hn,h as Un,ht as Wn,i as Gn,it as Kn,k as qn,l as Jn,lt as Yn,m as Xn,mt as Zn,nt as Qn,ot as $n,p as er,pt as tr,q as nr,s as rr,st as ir,u as ar,ut as or,w as sr,x as cr,y as lr}from"./files-D0g_vQf7.js";import{A as ur,C as dr,D as fr,E as pr,F as mr,I as hr,L as gr,M as _r,N as vr,O as yr,P as br,S as xr,T as Sr,_ as Cr,a as wr,b as Tr,c as Er,d as Dr,f as Or,g as kr,h as Ar,i as jr,j as Mr,k as Nr,l as Pr,m as Fr,n as G,o as K,p as Ir,r as Lr,s as Rr,t as q,u as zr,v as Br,w as Vr,x as Hr,y as Ur}from"./operations-BrPXYxzj.js";import{B as Wr,C as Gr,D as Kr,F as qr,G as Jr,H as Yr,I as Xr,K as Zr,L as Qr,N as $r,P as ei,R as ti,T as ni,U as ri,V as ii,Z as ai,_ as oi,d as si,m as ci,o as li,q as ui,r as di,s as fi,t as pi,u as mi,w as hi,y as gi,z as J}from"./share-BF-RMWd3.js";import{a as _i,c as vi,i as yi,l as bi,n as xi,o as Si,r as Ci,s as wi,t as Ti,u as Ei}from"./storage-BjM9bpSD.js";import{c as Di,i as Oi,l as ki,n as Ai,r as ji,s as Mi,t as Ni}from"./grouping-BWoDhApR.js";import{i as Pi,n as Fi,r as Ii,t as Y}from"./dialog-BBMOFDvk.js";var X=Dt(Ct(),1),Li=ge();function Ri(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function zi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Ri(c(e.name),c(t.name)):Ri(e.name,t.name);return i===0&&n!==`name`&&(i=Ri(e.name,t.name)),r?-i:i}function Bi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;zi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Vi(e,t){return[...e].sort((e,n)=>zi(e,n,t.sort,t.sortDescending))}var Hi=new Map,Ui=new Map,Wi=new Set,Gi=new Set,Ki=new Map;async function qi(e){if(V.available){if(Wi.has(e))Gi.add(e);else{Wi.add(e);try{let t=Ui.get(e)??0,n=await V.request(`app.ping.pending`,{type:e,since:t});Ui.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Hi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Wi.delete(e),Gi.delete(e)&&qi(e)}}}}function Ji(e,t){let n=Hi.get(e);n||(n=new Set,Hi.set(e,n));let r=e=>t(e);return n.add(r),!Ki.has(e)&&V.available&&Ki.set(e,V.on(t=>{t.type===e&&qi(e)})),n.size===1&&qi(e),()=>{n.delete(r),n.size>0||(Hi.delete(e),Ki.get(e)?.(),Ki.delete(e))}}var Yi=4e3;async function Xi(){return V.available?await V.request(`app.info`,void 0,Yi):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var Zi={managed:0,private:0,workingSet:0,available:0};async function Qi(){return V.available?await V.request(`app.memory`):Zi}async function $i(){return V.available?await V.request(`app.memory.trim`):Zi}async function ea(){return V.available?(await V.request(`app.memory.webview`)).ok===!0:!1}async function ta(){V.available&&await V.request(`app.openCrashDumps`)}async function na(){return V.available?(await V.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var ra={registered:!1,pathMatches:!1,registeredPath:null};async function Z(){return V.available?await V.request(`app.scheme`):ra}async function ia(e){return V.available?await V.request(`app.scheme.set`,{enabled:e}):ra}var aa={supported:!1,mode:`none`,active:!1,error:null};async function oa(){return V.available?await V.request(`app.startup`):aa}async function sa(e){return V.available?await V.request(`app.startup.set`,{mode:e}):aa}async function ca(){return V.available?(await V.request(`app.tasks`)).tasks:[]}async function la(){V.available&&await V.request(`app.tasks.clear`)}async function ua(e){return V.available?(await V.request(`app.tasks.cancel`,{id:e})).ok:!1}async function da(e,t){return V.available?(await V.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function fa(e,t=null){V.available&&e&&await V.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function pa(){return V.available?ma((await V.request(`fs.busy`)).entries??[]):{}}function ma(e){let t={};for(let n of e)t[O(n.path)]=n.kind;return t}function ha(e,t){let n=O(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=Je(n);if(r===null)return null;n=O(r)}return null}var ga=(0,X.createContext)({places:{},useIcons:!1}),_a=ga.Provider;function va(){return(0,X.useContext)(ga)}function ya(e,t){return e.places[O(t)]}function ba(e,t,n){return ya(e,t)?.name||n}var xa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(xa[Qr(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Ca=Date.now(),wa=new Set,Ta=null,Ea=()=>{Ca=Date.now();for(let e of wa)e()};function Da(e){return wa.add(e),Ta===null&&(Ta=window.setInterval(Ea,1e3)),()=>{wa.delete(e),wa.size===0&&Ta!==null&&(window.clearInterval(Ta),Ta=null)}}function Oa(){return Ca}var Q=Wt();function $({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa);return(0,Q.jsx)(Q.Fragment,{children:T(e,t)})}var ka=null,Aa=null;function ja(e){ka=e}function Ma(e){return ka?ka(e):Promise.resolve()}function Na(e){Aa=e}function Pa(e,t=!1){return Aa?Aa(e,t):Promise.resolve(null)}async function Fa(e,t){if(!V.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await V.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:u(e)}}}async function Ia(e,t=0,n=50){if(!V.available)throw Error(`Git is unavailable in the browser preview.`);return await V.request(`git.log`,{path:e,skip:t,limit:n})}async function La(e,t){if(!V.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await V.request(e,t)}catch(e){return{ok:!1,message:u(e)}}}async function Ra(e){return await La(`git.fetch`,{path:e})}async function za(e){return await La(`git.pull`,{path:e})}async function Ba(e){return await La(`git.push`,{path:e})}async function Va(e,t,n){return await La(`git.commit`,{path:e,message:t,paths:n})}var Ha=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ua=null,Wa=0,Ga=new Set;function Ka(){Wa+=1;for(let e of Ga)e()}function qa(e){return Ga.add(e),()=>Ga.delete(e)}function Ja(){return Wa}function Ya(e){Ua=e,Ka()}function Xa(){return(0,X.useSyncExternalStore)(qa,Ja,Ja),Ua}function Za({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:ee,onAddToStartMenu:T,allowCompression:te=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:oe,gitRepository:D,onGitChanged:se,onGitCommit:ce}){let k=B(),le=Xa(),A=E(t),j=new Set((0,X.useSyncExternalStore)(An,kn)?.contextMenuHidden??[]),ue=ne===`windows`,[de,fe]=(0,X.useState)({verbs:[],covered:0,total:0,loading:!1}),[pe,me]=(0,X.useState)({recommended:[],other:[],loading:!1}),[M,he]=(0,X.useState)(null),ge=(0,X.useRef)(0),_e=(0,X.useRef)(0),ve=e?.paths.length===1,ye=e?.background?t?[t]:[]:e?.paths??[],be=e?.background?t||null:ve&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){fe({verbs:[],covered:0,total:0,loading:!1}),me({recommended:[],other:[],loading:!1});return}let t=++ge.current,r=ue&&!A?G(ye):null;fe(r?{...r,loading:!1}:{verbs:[],covered:0,total:0,loading:ue&&ye.length>0&&!A}),!r&&ue&&ye.length>0&&!A&&Fr(ye).then(e=>{ge.current===t&&fe({...e,loading:!1})},()=>{ge.current===t&&fe({verbs:[],covered:0,total:0,loading:!1})});let i=++_e.current;!A&&ve&&n&&ue?(me({recommended:[],other:[],loading:!0}),Ir(n.path).then(e=>{_e.current===i&&me({...e,loading:!1})},()=>{_e.current===i&&me({recommended:[],other:[],loading:!1})})):me({recommended:[],other:[],loading:!1})},[e,ve,n?.path,n?.isDirectory,ye.length,A]),(0,X.useEffect)(()=>{if(!e||A||!be){he(null);return}let t=!0;return Or(be).then(e=>{t&&he(e)},()=>{t&&he(null)}),()=>{t=!1}},[e,be,A]),!e)return null;let N=[],P=[],xe=()=>v||u?N:$r(N,j),F=new Set((C??[]).map(O)),Se=e.background?t?[t]:[]:e.paths,Ce=Se.length>0&&Se.every(e=>F.has(O(e))),we=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&ae(e.path)).map(e=>e.path),Te=()=>n?Ee(n.path,n.isDirectory):`Archive`,Ee=(e,t)=>{let n=o(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},De=async(e,n=Te())=>{let r=await Lr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):Ma(r.error??k(`could_not_create_the_archive`)))},Oe=e=>Di(e.join(`
`)),ke=new Map(Object.entries(oe??{}).map(([e,t])=>[e.toLowerCase(),t])),Ae=e=>ke.get(o(e).toLowerCase())??null,je=async(e,t)=>{let n=await Fa(e,t);n.ok?se?.():Ma(n.error??k(`git_index_change_failed`))},Me=async e=>{let t=await e;t.ok?se?.():Ma(t.message??k(`git_operation_failed`))},Ne=e=>{let n=[],r=[];for(let t of e){let e=Ae(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:k(`git_commit`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>ce?.(e)},{label:k(`git_fetch`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Me(Ra(t))},{label:k(`git_pull`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Me(za(t))},{label:k(`git_push`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Me(Ba(t))}];return r.length>0&&i.push({label:k(`git_stage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void je(r,!1)}),n.length>0&&i.push({label:k(`git_unstage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:r.length===0,onSelect:()=>void je(n,!0)}),i},Pe=async()=>{if(!be||M===null)return;let e=await dr(be,!M);e.ok?(he(e.enabled),y?.()):Ma(e.error??k(`could_not_change_the_case_sensitivity`))},Fe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await wr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await wr(e,t,`${a}\\${$a(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?y?.():Ma(o.error??k(`could_not_create_the_link`))},I=async e=>{if(!n)return;let r=await qr(t);r&&await Fe(e,n.path,r,o(n.path),e.endsWith(`-copy`))},L=async e=>{let n=le?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),s=O(a)===O(t);await Fe(n,r.path,t,o(r.path),i&&!s)}},Ie=async e=>{let t=null;for(let n of e)t??=(await K(n)).error;t?Ma(t):y?.()},Le=async e=>{let n=e===`file`?await ei():await qr();if(!n)return;let r=await K(n,t);r.ok?y?.():Ma(r.error??k(`could_not_create_the_shortcut`))},Re=async()=>{let t=(await zr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ya({paths:t})},ze=()=>{let e=le?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(tt,{size:14}),onSelect:()=>Ya(null)},...t?[{label:k(`hard_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard`)}]:[],{label:k(`symbolic_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!t,onSelect:()=>void L(`symbolic-file`)},...n?[...ue?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[]]};if(e.background){if(g&&P.push({label:k(`new_folder`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Jr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:k(`folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>g(!1)}),!A&&ue&&e.push({label:k(`case_sensitive_folder`),icon:(0,Q.jsx)(z,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Ha.map((e,t)=>({label:`${k(e.label)} (${e.extension})`,icon:(0,Q.jsx)(en,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!A&&ue&&e.push({label:k(`shortcut_to_a_file`),icon:(0,Q.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Le(`file`)},{label:k(`shortcut_to_a_folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void Le(`folder`)}),N.push({id:`new`,label:k(`new`),icon:(0,Q.jsx)(_t,{size:14}),children:e,onSelect:()=>void 0})}if(A||N.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)($e,{size:14}),disabled:!le,children:ze(),onSelect:()=>void 0}),v)return(0,Q.jsx)(Mi,{items:xe(),onClose:s,quick:P,x:e.x,y:e.y});!A&&c&&N.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>c(t,!0)}),N.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Oe([t])}),b&&N.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)($t,{size:14}),onSelect:()=>b([t])}),!A&&(Ce?S:x)&&N.push({id:`add_to_favorites`,label:k(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,Q.jsx)(Yt,{size:14}):(0,Q.jsx)(cn,{size:14}),onSelect:()=>Ce?S?.([t]):x?.([t])}),!A&&M!==null&&N.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:M,onSelect:()=>void Pe()}),!A&&se&&D&&N.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:Ne([]),onSelect:()=>void 0}),!A&&te&&(N.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void Cr(t)}),N.push({id:`show_in_explorer`,label:k(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(t)})),h&&P.push({label:k(`paste`),icon:(0,Q.jsx)(It,{size:16}),disabled:!a,shortcut:Jr(i.paste),onSelect:()=>h(t)}),A||P.push({label:k(`properties`),icon:(0,Q.jsx)(bt,{size:16}),shortcut:Jr(i.properties),onSelect:()=>void pr([t])})}else{if(u&&N.push({label:k(`choose`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({id:`open`,label:k(`open`),icon:(0,Q.jsx)(Et,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({id:`paste_into_folder`,label:k(`paste_into_folder`),icon:(0,Q.jsx)(It,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),A||N.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void Cr(n.path)})),!A&&ve&&n&&!n.isDirectory&&ee&&N.push({id:`open_as_archive`,label:k(`open_as_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>ee(n.path)}),!A&&se&&D&&N.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:Ne(e.paths),onSelect:()=>void 0}),!A&&we.length>0&&w&&N.push({id:`extract_archive`,label:k(`extract_archive`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,children:[{label:k(`extract_here`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`here`})},{label:k(`extract_here_and_free_the_archive_s_space`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:k(`extract_here_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`here`,nested:!0})},{label:k(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:k(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>w(we,{base:`named`})},{label:k(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`auto`})},{label:k(`extract_here_and_delete`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>w(we,{base:`here`,deleteAfter:!0})},{label:k(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`named`,deleteAfter:!0})},{label:k(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(we,{base:`auto`,deleteAfter:!0})},{label:k(`extract_to`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>w(we,{base:`choose`})}],onSelect:()=>void 0}),ne===`windows`&&!A&&ve&&n&&T&&N.push({id:`add_to_start_menu`,label:k(`add_to_start_menu`),icon:(0,Q.jsx)(Ze,{size:14}),separatorBefore:!0,children:[{label:k(`add_to_user_start_menu`),icon:(0,Q.jsx)(Ze,{size:14}),onSelect:()=>T(n.path,`user`,!1)},{label:k(`pin_to_user_start_menu`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>T(n.path,`user`,!0)},{label:k(`add_to_global_start_menu`),icon:(0,Q.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`machine`,!1)},{label:k(`pin_to_global_start_menu`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>T(n.path,`machine`,!0)}],onSelect:()=>void 0}),!A&&ue&&ve&&n){let e=[];if(pe.loading)e.push({label:k(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of pe.recommended)e.push({label:t.name,group:k(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ur(n.path,t.path).then(e=>{e||Br(n.path)})});for(let t of pe.other)e.push({label:t.name,group:k(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ur(n.path,t.path).then(e=>{e||Br(n.path)})})}e.push({label:k(`choose_another_app`),icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,onSelect:()=>void Br(n.path)}),N.push({id:`open_with_2`,label:k(`open_with_2`),icon:(0,Q.jsx)(yt,{size:14}),children:e,onSelect:()=>void Br(n.path)})}if(!A&&ne===`windows`&&e.paths.length>0&&N.push({id:`share`,label:k(`share`),icon:(0,Q.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Vr(e.paths).then(e=>{e.ok||Ma(e.error??k(`could_not_open_the_share_sheet`))})}),A||N.push({id:`compress`,label:k(`compress`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,children:[{label:k(`compress_to_zip`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>void De(e.paths)},{label:k(`compress_to`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>re?.(e.paths,Te())}],onSelect:()=>void 0}),!A&&(e?.paths.length??0)>0){let e=[{label:k(`select_link_source`),icon:(0,Q.jsx)($e,{size:14}),onSelect:()=>void Re()},...le?[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(tt,{size:14}),onSelect:()=>Ya(null)}]:[],...ve&&n?n.isDirectory?[{label:k(`symbolic_link`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-folder`)},...ue?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[{label:k(`symbolic_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void I(`symbolic-file`)},{label:k(`hard_link`),icon:(0,Q.jsx)(en,{size:14}),onSelect:()=>void I(`hard`)}]:[]];N.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)($e,{size:14}),children:e,onSelect:()=>void 0})}!A&&ue&&e.paths.length>0&&N.push({id:`create_shortcut`,label:k(`create_shortcut`),icon:(0,Q.jsx)($e,{size:14}),onSelect:()=>void Ie(e.paths)}),!A&&n?.isDirectory&&M!==null&&N.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:M,onSelect:()=>void Pe()}),N.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Oe(e.paths)}),b&&N.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)($t,{size:14}),onSelect:()=>b(e.paths)}),!A&&(Ce?S:x)&&N.push({id:`add_to_favorites`,label:k(Ce?`remove_from_favorites`:`add_to_favorites`),icon:Ce?(0,Q.jsx)(Yt,{size:14}):(0,Q.jsx)(cn,{size:14}),onSelect:()=>Ce?S?.(Se):x?.(Se)}),A||N.push({id:`show_in_explorer`,label:k(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(Se[0])}),m&&P.push({label:k(`cut`),icon:(0,Q.jsx)(at,{size:16}),shortcut:Jr(i.cut),onSelect:()=>m(e.paths,!0)},{label:k(`copy`),icon:(0,Q.jsx)(pt,{size:16}),shortcut:Jr(i.copy),onSelect:()=>m(e.paths,!1)}),ve&&n&&f&&P.push({label:k(`rename`),icon:(0,Q.jsx)(dn,{size:16}),shortcut:Jr(i.rename),onSelect:()=>f(n.path)}),p&&P.push({label:k(`delete`),icon:(0,Q.jsx)(ot,{size:16}),danger:!0,shortcut:Jr(i.delete),onSelect:()=>p(e.paths)}),A||P.push({label:k(`properties`),icon:(0,Q.jsx)(bt,{size:16}),shortcut:Jr(i.properties),onSelect:()=>void pr(e.paths)})}if(de.loading)N.push({id:`more_actions`,label:k(`more_actions`),icon:(0,Q.jsx)(yt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(de.verbs.length>0){let e={items:[],children:new Map};for(let t of de.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(Qa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Dr(ye,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(Qa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=de.total>de.covered?` (${de.covered}/${de.total})`:``;N.push({id:`more_actions`,label:`${k(`more_actions`)}${r}`,icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(Mi,{items:xe(),onClose:s,quick:P,x:e.x,y:e.y})}function Qa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(Et,{size:14});case`document`:return(0,Q.jsx)(gn,{size:14});case`cut`:return(0,Q.jsx)(at,{size:14});case`copy`:return(0,Q.jsx)(pt,{size:14});case`paste`:return(0,Q.jsx)(It,{size:14});case`trash`:return(0,Q.jsx)(ot,{size:14});case`pencil`:return(0,Q.jsx)(dn,{size:14});case`gear`:return(0,Q.jsx)(bt,{size:14});case`star`:return(0,Q.jsx)(Ze,{size:14});case`pin`:return(0,Q.jsx)(Ot,{size:14});case`executable`:return(0,Q.jsx)(yt,{size:14});case`share`:return(0,Q.jsx)($e,{size:14});case`arrow`:return(0,Q.jsx)(Et,{size:14});default:return(0,Q.jsx)(St,{size:14})}}function $a(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var eo=M();function to({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var no=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ro=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ao=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],oo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function so({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=B(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,p]=(0,X.useState)(`5`),[m,h]=(0,X.useState)(`default`),[g,_]=(0,X.useState)(`none`),[v,y]=(0,X.useState)(``),[b,x]=(0,X.useState)(`0`),[S,C]=(0,X.useState)(!1);to({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let w=no.find(e=>e.value===u)??no[0],ee=u===`zip`||u===`zipx`,T=g!==`none`,te=ee||u===`7z`,E=u===`zip`||u===`7z`,ne=async()=>{if(S||!c.trim()||!o||T&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:te?g:`none`,password:T?v:void 0,splitSize:E?Number(b):0});n(),await e};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)(co,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(lo,{children:i(`compress_to`)}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`archive_name`)}),(0,Q.jsx)(po,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,Q.jsx)(mo,{children:w.extension})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`format`)}),(0,Q.jsx)(fe,{onChange:e=>d(e),options:no.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`method`)}),(0,Q.jsx)(fe,{disabled:!ee,onChange:h,options:ro.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`encryption`)}),(0,Q.jsx)(fe,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:io.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),T&&(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`password`)}),(0,Q.jsx)(po,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`split_volumes`)}),(0,Q.jsx)(fe,{disabled:!E,onChange:x,options:ao.map(e=>({...e,label:i(e.label)})),value:E?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`compression_level`)}),(0,Q.jsx)(fe,{disabled:!w.level,onChange:p,options:oo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{$stack:!0,children:[(0,Q.jsx)(fo,{children:i(`destination`)}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{title:o,children:o}),(0,Q.jsx)(vo,{disabled:S,onClick:()=>void qr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(_o,{children:[(0,Q.jsx)(vo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(yo,{disabled:S||!c.trim()||T&&v.length===0,onClick:()=>void ne(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var co=H(Fi)`
    width: min(490px, 100%);
    padding: 18px;
`,lo=H(Pi)`
    margin: 0 0 18px;
`,uo=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,fo=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,po=H(y)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mo=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ho=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,go=H.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=H(Y)`
    margin-top: 20px;
`,vo=H(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yo=H(xe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=B(),c=(0,X.useRef)(null);if(to({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?oe:Re;return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(xo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:t}),(0,Q.jsx)(So,{children:n}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(Re,{onClick:o,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var xo=H(Fi)`
    width: min(420px, 100%);
`,So=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Co({title:t,initial:n,confirmLabel:r,colors:i,initialColor:a,onCancel:o,onConfirm:s}){let c=B(),[l,u]=(0,X.useState)(n),[d,f]=(0,X.useState)(a??i?.[0]?.value),p=(0,X.useRef)(null);to({onCancel:o,initialFocus:p,stopOtherKeys:!1}),(0,X.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&s(e,d)};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(wo,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(To,{as:`h3`,children:t}),(0,Q.jsx)(Eo,{"aria-label":t,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),i&&i.length>0&&(0,Q.jsx)(Do,{children:i.map(e=>(0,Q.jsx)(Oo,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,Q.jsxs)(ko,{children:[(0,Q.jsx)(e,{onClick:o,type:`button`,children:c(`cancel`)}),(0,Q.jsx)(Ao,{disabled:l.trim().length===0,onClick:m,type:`button`,children:r})]})]})}),document.body)}var wo=H(Fi)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,To=H(Pi)`
    margin-bottom: 14px;
    font-size: 13px;
`,Eo=H(x)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Do=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Oo=H.button`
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
`,ko=H(Y)`
    margin-top: 18px;
`,Ao=H(xe)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function jo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=B(),o=(0,X.useRef)(null);return to({onCancel:r,initialFocus:o}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(No,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:a(`the_program_is_running`)}),(0,Q.jsx)(Po,{children:t}),(0,Q.jsx)(Fo,{children:e.map(e=>(0,Q.jsx)(Mo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(Re,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(oe,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Mo({program:e,title:t}){let n=ir(e.path,!1,!0);return(0,Q.jsxs)(Io,{title:e.path,children:[(0,Q.jsx)(Lo,{children:n?(0,Q.jsx)(Ro,{alt:``,src:n}):(0,Q.jsx)(zo,{})}),(0,Q.jsxs)(Bo,{children:[(0,Q.jsx)(Vo,{children:e.name}),(0,Q.jsx)(Ho,{children:t})]})]})}var No=H(Fi)`
    width: min(520px, 100%);
`,Po=H.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Fo=H.div`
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
`,Io=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Lo=H.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ro=H.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,zo=H.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Bo=H.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vo=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ho=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function Uo({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,Q.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function Wo({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function Go(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Ko=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,qo=H(Ko)`
    video,
    canvas {
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    canvas {
        display: block;
        object-fit: contain;
    }
`,Jo=H.button`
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
        margin-left: ${({$play:e=!0})=>e?`3px`:`0`};
        fill: currentColor;
        stroke: currentColor;
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: rgba(var(--bg-rgb), 0.86);
        transform: scale(1.06);
    }
`,Yo=H.div`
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
`,Xo=H.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Zo=H.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Qo=H.button`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: #e2e8f0;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &:hover {
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
    }
`,$o=H.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function es({audioOn:e,volume:t,onVolumeChange:n,onToggleMute:r,volumeLabel:i,muteLabel:a,unmuteLabel:o}){let s=e?a:o;return(0,Q.jsxs)($o,{children:[(0,Q.jsx)(Qo,{"aria-label":s,onClick:r,title:s,type:`button`,children:e?(0,Q.jsx)(Uo,{size:15}):(0,Q.jsx)(Wo,{size:15})}),(0,Q.jsx)(he,{$fill:me(t,0,1),"aria-label":i,max:1,min:0,onChange:e=>n(Number(e.target.value)),step:.01,title:i,type:`range`,value:Math.min(1,Math.max(0,t))})]})}var ts=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        -webkit-user-drag: none;
    }

    svg {
        color: var(--text-muted);
    }
`,ns=H.span`
    position: absolute;
    bottom: 10px;
    left: 50%;
    max-width: calc(100% - 20px);
    padding: 3px 9px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.86);
    color: var(--text-secondary);
    font-family: var(--font-sans);
    font-size: 10px;
    line-height: 1.4;
    text-align: center;
    transform: translateX(-50%);
`;function rs({src:e,autoplay:t}){let n=B(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(1),[h,g]=(0,X.useState)(!0),[_,v]=(0,X.useState)(!1);(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(1),g(!0),v(!1)},[e]),(0,X.useEffect)(()=>{let e=r.current;e&&(e.volume=p,e.muted=!h)},[h,p,e]);let y=()=>{let e=r.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return _?(0,Q.jsxs)(ts,{children:[(0,Q.jsx)(as,{"aria-hidden":!0,children:(0,Q.jsx)(jt,{size:76})}),(0,Q.jsx)(ns,{children:n(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(is,{onClick:y,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,Q.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{t&&!i.current&&(i.current=!0,e.currentTarget.play().catch(()=>void 0))},onDurationChange:e=>u(e.currentTarget.duration||0),onEnded:()=>{o(!1),f(l)},onError:e=>{e.currentTarget.error?.code!==1&&v(!0)},onLoadedMetadata:e=>{u(e.currentTarget.duration||0),f(e.currentTarget.currentTime)},onPause:()=>o(!1),onPlay:()=>o(!0),onTimeUpdate:e=>f(e.currentTarget.currentTime),preload:`metadata`,ref:r,src:e},e),(0,Q.jsx)(as,{"aria-hidden":!0,children:(0,Q.jsx)(jt,{size:76})}),!a&&(0,Q.jsx)(Jo,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),y()},title:n(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(Yo,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Xo,{children:[(0,Q.jsx)(`span`,{children:Go(d)}),(0,Q.jsx)(`span`,{children:Go(l)})]}),(0,Q.jsxs)(Zo,{children:[(0,Q.jsx)(he,{$fill:me(d,0,l||0),"aria-label":n(`seek`),max:l||0,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l||0)}),(0,Q.jsx)(es,{audioOn:h,muteLabel:n(`mute`),onToggleMute:()=>{let e=!h,t=e&&p<=0?1:p;e&&p<=0&&m(1);let n=r.current;n&&(n.muted=!e,n.volume=t),g(e)},onVolumeChange:e=>{let t=Math.min(1,Math.max(0,e)),n=r.current;n&&(n.volume=t,n.muted=t<=0),m(t),g(t>0)},unmuteLabel:n(`unmute`),volume:p,volumeLabel:n(`volume`)})]})]})]})}var is=H(Ko)`
    cursor: pointer;
`,as=H.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,os=.08,ss=24;function cs({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=B(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(n),[_,v]=(0,X.useState)(1),[y,b]=(0,X.useState)(!1),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(null),ee=(0,X.useRef)(!1),T=(0,X.useRef)(!1),te=(0,X.useRef)(!1),E=(0,X.useRef)(0),ne=(0,X.useRef)(r),re=(0,X.useRef)(n),ie=(0,X.useRef)(1),ae=(0,X.useRef)(null),oe=(0,X.useRef)(null),D=(0,X.useRef)([]),O=(0,X.useRef)(0),se=(0,X.useRef)(null),ce=(0,X.useRef)(!1),k=(0,X.useRef)([]),le=(0,X.useRef)(null),A=(0,X.useRef)(0);ne.current=r;let j=()=>{k.current=[],le.current=null;let e=D.current;D.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}O.current=0},ue=()=>{let e=ae.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=re.current?ie.current:0,t.connect(e.destination),ae.current=e,oe.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},de=()=>{let e=oe.current;e&&(e.gain.value=re.current?ie.current:0)},fe=(e,t)=>{if(!re.current||e.length===0)return;let n=ue(),r=oe.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+os,O.current);a.start(o),O.current=o+i.duration,D.current.push(a),a.onended=()=>{D.current=D.current.filter(e=>e!==a)}},pe=e=>{if(!re.current)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}fe(r,i)},M=e=>{ce.current=!0,le.current=null;let t=se.current;se.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...k.current]:k.current;k.current=[];for(let e of n)pe(e.buffer)},ge=()=>{let e=se.current;if(!e||le.current)return;let t=k.current.shift();if(!t)return;let n=++A.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),le.current={id:n,ptsMs:t.ptsMs}}catch{M(t)}},_e=e=>{let t=le.current;t&&t.id===e.id&&(le.current=null,fe(e.left,e.right),ge())},ve=()=>{if(ce.current)return null;if(se.current)return se.current;if(typeof Worker>`u`)return ce.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return ce.current=!0,null}return e.onmessage=e=>_e(e.data),e.onerror=()=>M(),se.current=e,e},ye=(e,t)=>{if(!re.current)return;if(!ve()){pe(e);return}let n=k.current;n.length>=ss&&n.shift(),n.push({buffer:e,ptsMs:t}),ge()},be=e=>{let t=C.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}};(0,X.useEffect)(()=>{ie.current=1,v(1)},[e]),(0,X.useEffect)(()=>{re.current=n,g(n),de(),n||j()},[e,n]),(0,X.useEffect)(()=>()=>{let e=se.current;se.current=null,k.current=[],le.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),b(!1),ee.current=!1,T.current=!1,te.current=!1,E.current=0,w.current=null,j();let n=()=>C.current,r=x.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||T.current)return;T.current=!0,c(!1),o(`error`),j();let e=C.current;if(C.current=null,e)try{e.close()}catch{}},l=0,d=null,p=null,h=()=>{l=0;let e=d;if(d=null,!t||!e)return;let n=new DataView(e.buffer),r=n.getInt32(9,!0),i=n.getInt32(13,!0),a=r*i*4;if(r<=0||i<=0||e.buffer.byteLength<17+a)return;let o=S.current;if(!o)return;(o.width!==r||o.height!==i)&&(o.width=r,o.height=i,w.current=new ImageData(r,i));let s=w.current??=new ImageData(r,i);s.data.set(new Uint8Array(e.buffer,17,a)),p??=o.getContext(`2d`),p?.putImageData(s,0,0),ee.current||(ee.current=!0,b(!0)),m(e.ptsMs/1e3)},g=e=>{if(e.byteLength<3)return;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<17)return;d={buffer:e,ptsMs:Number(t.getBigInt64(1,!0))},l===0&&(l=requestAnimationFrame(h))}else if(n===2){if(e.byteLength<13)return;let n=t.getInt32(9,!0);if(n<=0||e.byteLength<13+n)return;ye(e.slice(13,13+n),Number(t.getBigInt64(1,!0)))}},_=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=S.current;r&&e>0&&n>0&&(r.width=e,r.height=n,w.current=new ImageData(e,n));let i=typeof t.duration==`number`&&Number.isFinite(t.duration)?t.duration:0;E.current=i,f(i),o(`ready`),ne.current&&(te.current=!1,ue(),be({type:`play`}),c(!0));break}case`end`:te.current=!0,c(!1),m(E.current),j();break;case`error`:s()}};return(async()=>{let n=await _n();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,C.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?_(e.data):e.data instanceof ArrayBuffer&&g(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,l!==0&&(cancelAnimationFrame(l),l=0),d=null;let e=n();if(C.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}j();let r=ae.current;ae.current=null,oe.current=null,r&&r.close().catch(()=>void 0)}},[e]);let N=()=>{a===`ready`&&(s?(c(!1),be({type:`pause`}),j()):(te.current&&(te.current=!1,m(0),be({type:`seek`,t:0})),ue(),be({type:`play`}),c(!0)))},P=()=>{let e=!h;e&&ie.current<=0&&(ie.current=1,v(1)),re.current=e,g(e),de(),e?ue():j()},xe=e=>{let t=Math.min(1,Math.max(0,e)),n=t>0;ie.current=t,v(t),re.current=n,g(n),de(),n?ue():j()},F=e=>{if(a!==`ready`)return;let t=Math.max(0,Math.min(e,d||e));te.current=!1,m(t),j(),be({type:`seek`,t})};return a===`error`?(0,Q.jsxs)(ts,{children:[t?(0,Q.jsx)(`img`,{alt:``,src:t}):(0,Q.jsx)(en,{size:64}),(0,Q.jsx)(ns,{children:i(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(qo,{onClick:N,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:x,children:[!y&&(t?(0,Q.jsx)(ts,{children:(0,Q.jsx)(`img`,{alt:``,src:t})}):(0,Q.jsx)(en,{size:64})),(0,Q.jsx)(`canvas`,{ref:S}),a===`ready`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Jo,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),N()},title:i(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(Yo,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Xo,{children:[(0,Q.jsx)(`span`,{children:Go(p)}),(0,Q.jsx)(`span`,{children:Go(d)})]}),(0,Q.jsxs)(Zo,{children:[(0,Q.jsx)(he,{$fill:me(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>F(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,Q.jsx)(es,{audioOn:h,muteLabel:i(`mute`),onToggleMute:P,onVolumeChange:xe,unmuteLabel:i(`unmute`),volume:_,volumeLabel:i(`volume`)})]})]})]})]})}var ls=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),us=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ds=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),fs=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ps=new Set([...ds,...fs]),ms=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function hs({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,videoAudio:a,videoAutoplay:o,selectionNote:s,emptyNote:c}){let l=B(),u=(0,X.useSyncExternalStore)(An,kn,kn)?.previewAudioAutoplay??!1,[d,f]=(0,X.useState)(null),[p,m]=(0,X.useState)(a),[h,g]=(0,X.useState)(1),[_,v]=(0,X.useState)(!1),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(0),[C,w]=(0,X.useState)(0),[ee,T]=(0,X.useState)(null),[te,ne]=(0,X.useState)(!1),[re,ie]=(0,X.useState)(!1),ae=(0,X.useRef)(null),oe=(0,X.useRef)(null),D=(0,X.useRef)(null),O=(0,X.useRef)(null),se=(0,X.useRef)(n);se.current=n;let ce=(0,X.useRef)(r);ce.current=r;let[k,le]=(0,X.useState)(()=>{let e=yi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{D.current?.frame&&cancelAnimationFrame(D.current.frame),O.current?.frame&&cancelAnimationFrame(O.current.frame),D.current=null,O.current=null},[]);let A=i?e?.path??null:null,j=$n(A),ue=A?E(A)?j:A:null,de=e?gs(e.name):``,fe=!!e&&!e.isDirectory&&ls.has(de),pe=!!e&&!e.isDirectory&&us.has(de),M=!!e&&!e.isDirectory&&ps.has(de),ge=!!e&&!e.isDirectory&&ms.has(de),_e=!!e&&!e.isDirectory&&de===`pdf`,ve=Rn(fe?ue:null,512,e?.modified??0),ye=M&&ds.has(de),be=Rn(M&&!ye?ue:null,1024,e?.modified??0),N=Yn(ye?ue:null,e?.modified??0,de),P=Yn(fe||pe?ue:null,e?.modified??0,de),xe=or(_e?ue:null,e?.modified??0),F=ir(!fe&&!pe&&!M&&!ge&&!_e?ue:null,e?.isDirectory??!1);if((0,X.useEffect)(()=>{f(null),v(!1),b(!1),S(0),w(0)},[P]),(0,X.useEffect)(()=>{f(null),m(a),ie(!1)},[A,a]),(0,X.useEffect)(()=>{g(1)},[A]),(0,X.useEffect)(()=>{let e=ae.current;e&&(e.volume=h,e.muted=!p)},[p,h,P]),(0,X.useEffect)(()=>{if(!ue||!ge){T(null),ne(!1);return}let e=!0;return ne(!0),T(null),Dn(ue).then(t=>{e&&(T(t),ne(!1))},()=>{e&&(T({text:null,truncated:!1,error:l(`could_not_read_this_file`)}),ne(!1))}),()=>{e=!1}},[ue,ge]),!e&&!c)return null;let Se=()=>{n(320),r?.(320)},Ce=e=>{let n=oe.current?.getBoundingClientRect().width??t;D.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},we=e=>{let t=D.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,se.current(t.latest))})))},Te=e=>{let t=D.current;D.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,se.current(t.latest)),t.moved&&ce.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ee=e=>{O.current={y:e.clientY,height:k,latest:k,applied:k,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},De=e=>{let t=O.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,le(t.latest))})))},Oe=e=>{let t=O.current;O.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,le(t.latest)),t.moved&&Si(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(_s,{$open:i,children:[i&&(0,Q.jsx)(vs,{onPointerDown:Ce,onPointerMove:we,onPointerUp:Te,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(ys,{$open:i,ref:oe,style:{width:i?t:0},children:(0,Q.jsxs)(bs,{children:[(0,Q.jsx)(st,{size:56}),(0,Q.jsx)(`span`,{children:c})]})})]});let ke=()=>{let e=ae.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(_s,{$open:i,children:[i&&(0,Q.jsx)(vs,{onPointerDown:Ce,onPointerMove:we,onPointerUp:Te,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(ys,{$open:i,ref:oe,style:{width:i?t:0},children:[(0,Q.jsx)(xs,{style:{height:k},children:fe?P?d===P?(0,Q.jsx)(cs,{path:ue,poster:ve,videoAudio:a,videoAutoplay:o},P):(0,Q.jsxs)(qo,{onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),children:[(0,Q.jsx)(`video`,{autoPlay:o,controls:!1,muted:!p,onClick:ke,onDurationChange:e=>S(e.currentTarget.duration||0),onError:e=>{e.currentTarget.error?.code!==1&&f(P)},onLoadedMetadata:e=>{e.currentTarget.muted=!p,e.currentTarget.volume=h,S(e.currentTarget.duration||0),w(e.currentTarget.currentTime)},onPause:()=>v(!1),onPlay:()=>v(!0),onTimeUpdate:e=>w(e.currentTarget.currentTime),playsInline:!0,poster:ve??void 0,preload:`metadata`,ref:ae,src:P},P),(0,Q.jsx)(Jo,{$play:!0,$visible:!_,onClick:ke,title:l(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(Yo,{$visible:y,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Xo,{children:[(0,Q.jsx)(`span`,{children:Go(C)}),(0,Q.jsx)(`span`,{children:Go(x)})]}),(0,Q.jsxs)(Zo,{children:[(0,Q.jsx)(he,{$fill:me(C,0,x||0),"aria-label":l(`seek`),max:x||0,min:0,onChange:e=>{let t=ae.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,w(n)},step:.1,type:`range`,value:Math.min(C,x||0)}),(0,Q.jsx)(es,{audioOn:p,muteLabel:l(`mute`),onToggleMute:()=>{let e=!p,t=e&&h<=0?1:h;e&&h<=0&&g(1);let n=ae.current;n&&(n.muted=!e,n.volume=t),m(e)},onVolumeChange:e=>{let t=Math.min(1,Math.max(0,e)),n=ae.current;n&&(n.volume=t,n.muted=t<=0),g(t),m(t>0)},unmuteLabel:l(`unmute`),volume:h,volumeLabel:l(`volume`)})]})]})]}):ve?(0,Q.jsx)(`img`,{alt:``,src:ve}):(0,Q.jsx)(en,{size:64}):pe?P?(0,Q.jsx)(rs,{autoplay:u,src:P}):(0,Q.jsx)(en,{size:64}):M&&(N??be)?(0,Q.jsx)(Ss,{children:(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:N??be})}):_e&&xe&&!re?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ie(!0),src:xe}):_e?(0,Q.jsx)(en,{size:64}):ge?(0,Q.jsx)(ws,{children:te||!ee?(0,Q.jsx)(Es,{children:l(`loading`)}):ee.error?(0,Q.jsx)(Es,{children:ee.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ts,{children:ee.text}),ee.truncated&&(0,Q.jsx)(Es,{children:l(`showing_the_first_256_kb`)})]})}):F?(0,Q.jsx)(`img`,{alt:``,src:F}):e.isDirectory?(0,Q.jsx)(st,{size:64}):(0,Q.jsx)(en,{size:64})}),(0,Q.jsx)(Cs,{onDoubleClick:()=>{le(210),Si(`yafm.preview.media.height`,210)},onPointerDown:Ee,onPointerMove:De,onPointerUp:Oe,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Ds,{children:[(0,Q.jsx)(Os,{title:e.path,children:e.name}),s&&(0,Q.jsx)(ks,{children:s}),(0,Q.jsx)(As,{children:e.fields.map(e=>(0,Q.jsxs)(js,{children:[(0,Q.jsx)(Ms,{children:e.label}),(0,Q.jsx)(Ns,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)($,{value:e.time})})]},e.label))})]})]})]})}function gs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var _s=H.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,vs=H.div`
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
`,ys=H.aside`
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
`,bs=H.div`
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
`,xs=H.div`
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
`,Ss=H.div`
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
`,Cs=H.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ws=H.div`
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
`,Ts=H.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Es=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ds=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Os=H.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,ks=H.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,As=H.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,js=H.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ms=H.span`
    color: var(--text-muted);
`,Ns=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function Ps({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ln(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&hi[e.icon]?(0,Q.jsx)(Q.Fragment,{children:hi[e.icon](t)}):(0,Q.jsx)(st,{size:t})}var Fs=`yafm.colors.saved`,Is=`yafm.colors.history`,Ls=24,Rs=16,zs=0,Bs=new Set;function Vs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Hs(e,t){let n=Ci(e),r=new Set,i=[];for(let e of n??[]){let n=Vs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Us(){return Hs(Fs,Ls)}function Ws(){return Hs(Is,Rs)}function Gs(){zs+=1;for(let e of Bs)e()}function Ks(e){let t=Vs(e);if(!t)return;let n=[t,...Ws().filter(e=>e!==t)].slice(0,Rs);_i(Is,n),Gs()}function qs(e){let t=Vs(e);if(!t)return;let n=[t,...Us().filter(e=>e!==t)].slice(0,Ls);_i(Fs,n),Gs()}function Js(e){let t=Vs(e);t&&(_i(Fs,Us().filter(e=>e!==t)),Gs())}function Ys(e){return Bs.add(e),()=>{Bs.delete(e)}}function Xs(){let e=(0,X.useSyncExternalStore)(Ys,()=>zs);return(0,X.useMemo)(()=>({saved:Us(),history:Ws()}),[e])}function Zs(e){let t=Vs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Qs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function $s({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function ec({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function tc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=B(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=Zs(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>$s(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=Xs(),C=Qs(ec(_)),w=ec(_),[ee,T]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),te=(0,X.useRef)(C);te.current=C;let E=(0,X.useCallback)(()=>{p(!1),d.current&&=(Ks(te.current),!1)},[]),ne=e=>{v(e);let n=Qs(ec(e));b(n),d.current=!0,t(n)},re=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ne($s({...w,[e]:n}))},ie=e=>T(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=Zs(e);t&&(v($s(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{T({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let ae=()=>{if(n)return;if(f){E();return}let t=Zs(e);t&&(v($s(t)),b(e)),p(!0)},oe=(0,X.useRef)(0),D=(0,X.useRef)(null),O=(0,X.useRef)(ne);O.current=ne;let se=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));O.current({h:n,s:i,v:a})},ce=e=>{D.current={x:e.clientX,y:e.clientY,h:_.h},oe.current===0&&(oe.current=requestAnimationFrame(()=>{oe.current=0;let e=D.current;D.current=null,e&&se(e.x,e.y,e.h)}))},k=()=>{oe.current!==0&&(cancelAnimationFrame(oe.current),oe.current=0);let e=D.current;D.current=null,e&&se(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{oe.current!==0&&cancelAnimationFrame(oe.current),oe.current=0,D.current=null},[]);let le=e=>{let n=Zs(e);n&&(v($s(n)),b(e),te.current=e,d.current=!1,t(e),Ks(e),p(!1))},A=Vs(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(nc,{$variant:a,"aria-label":i??r,disabled:n,onClick:ae,ref:s,title:r,type:`button`,children:(0,Q.jsx)(rc,{$color:A})}),f&&m&&(0,eo.createPortal)((0,Q.jsxs)(ic,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(ac,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ce(e)},onPointerMove:e=>{u.current&&ce(e)},onPointerUp:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(oc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,Q.jsx)(sc,{$fill:me(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ne({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(cc,{children:[(0,Q.jsx)(lc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Vs(n),i=r?Zs(r):null;i&&(v($s(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(mc,{onClick:()=>qs(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(_t,{size:11})})]}),(0,Q.jsx)(uc,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(dc,{children:[(0,Q.jsx)(fc,{children:e.toUpperCase()}),(0,Q.jsx)(pc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ie(e),onChange:t=>re(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,Q.jsxs)(hc,{children:[(0,Q.jsx)(gc,{children:o(`saved_colors`)}),(0,Q.jsx)(_c,{children:x.map(e=>(0,Q.jsxs)(vc,{children:[(0,Q.jsx)(yc,{$color:e,onClick:()=>le(e),title:e,type:`button`}),(0,Q.jsx)(bc,{onClick:t=>{t.stopPropagation(),Js(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(tt,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(hc,{children:[(0,Q.jsx)(gc,{children:o(`color_history`)}),(0,Q.jsx)(_c,{children:S.map(e=>(0,Q.jsx)(yc,{$color:e,onClick:()=>le(e),title:e,type:`button`},e))})]})]}),document.body)]})}var nc=H.button`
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
`,rc=H.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,ic=H.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${tn}
    ${W}
`,ac=H.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,oc=H.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,sc=H(he)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,cc=H.div`
    display: flex;
    gap: 5px;
`,lc=H(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,uc=H.div`
    display: flex;
    gap: 5px;
`,dc=H.label`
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
`,fc=H.span`
    color: var(--text-muted);
    font-size: 9px;
`,pc=H.input`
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
`,mc=H.button`    display: grid;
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
`,hc=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,gc=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,_c=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,vc=H.div`
    position: relative;
`,yc=H.button`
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
`,bc=H.button`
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

    ${vc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,xc=`#64748b`;function Sc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Cc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=B(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);Se(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,eo.createPortal)((0,Q.jsxs)(wc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(Tc,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(Ec,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:11})})]}),(0,Q.jsxs)(Dc,{children:[p.length===0&&(0,Q.jsx)(Ac,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Oc,{children:[(0,Q.jsx)(tc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(kc,{$color:t,$ink:Sc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(Qe,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(jc,{children:[(0,Q.jsx)(tc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(Mc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(Nc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var wc=H.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${W}
`,Tc=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Ec=H.button`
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
`,Dc=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Oc=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,kc=H.button`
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
`,Ac=H.span`
    font-size: 11px;
    color: var(--text-muted);
`,jc=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Mc=H(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,Nc=H.button`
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
`;function Pc({path:e,name:t,isDirectory:n,size:r=18}){let i=ir(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(st,{size:r}):(0,Q.jsx)(Xr,{name:Qr(t),size:r})}var Fc=`application/x-yafm-paths`,Ic=[Fc,`text/uri-list`];function Lc(e){return e?.types.some(e=>Ic.includes(e.toLowerCase()))??!1}function Rc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Fc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Bc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var zc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Bc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return zc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Vc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Hc(e,t,n=!0){e.dataTransfer.setData(Fc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Vc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Uc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:a,currentDirectory:o,onPosition:s,onPositionCommit:c,onAdd:l,onRemove:u,onClear:d,onClose:f,onCopyToClipboard:p,onTransfer:m}){let h=B(),[g,_]=(0,X.useState)(()=>new Set),[v,y]=(0,X.useState)(!1),b=(0,X.useRef)(null),x=(0,X.useRef)(0),S=(0,X.useRef)(null),C=(0,X.useMemo)(()=>e.filter(e=>g.has(e.path)),[e,g]),w=(0,X.useMemo)(()=>t.filter(e=>g.has(e.path)),[t,g]),ee=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=ee.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Lc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Rc(t);n.length!==0&&(t.preventDefault(),l(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,l]),(0,X.useEffect)(()=>()=>{x.current!==0&&cancelAnimationFrame(x.current),x.current=0,S.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),te=T.size>0&&[...T].every(e=>g.has(e)),E=T.size,ne=e=>{_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},re=()=>{_(te?new Set:T)},ie=e=>{b.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),y(!0)},ae=e=>{let t=b.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));S.current={x:n,y:r},x.current===0&&(x.current=requestAnimationFrame(()=>{x.current=0,S.current&&s(S.current)}))},oe=e=>{if(b.current){if(b.current=null,x.current!==0&&(cancelAnimationFrame(x.current),x.current=0),S.current){let e=S.current;S.current=null,s(e),c?.(e)}y(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},D=()=>{let e=C.map(e=>e.path);e.length!==0&&(u(e),_(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},O=()=>{let e=C.map(e=>e.path);e.length!==0&&p(e)},se=()=>{let e=new Map;for(let t of C)e.set(t.path,!0);for(let t of w)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&m(t,o,!0),r.length>0&&m(r,o,!1),_(new Set)},ce=(e,t)=>{let n=g.has(e.path);return(0,Q.jsxs)(el,{$checked:n,draggable:!0,onClick:()=>ne(e.path),onDragStart:r=>{Hc(r,n&&g.size>0?[...new Set([...C,...w].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,Q.jsx)(tl,{$checked:n,onClick:t=>{t.stopPropagation(),ne(e.path)},type:`button`,children:n&&(0,Q.jsx)(Qe,{size:8})}),(0,Q.jsx)(Pc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,Q.jsxs)(nl,{children:[(0,Q.jsx)(rl,{children:e.name}),(0,Q.jsx)(il,{children:i(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},k=e=>{Lc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(Wc,{$dragging:v,"data-tray":`true`,ref:ee,style:{left:a.x,top:a.y},onDragEnter:k,onDragOver:k,onDrop:e=>{let{paths:t}=Rc(e);t.length>0&&(e.preventDefault(),l(t))},children:[(0,Q.jsxs)(Gc,{onPointerDown:ie,onPointerMove:ae,onPointerUp:oe,children:[(0,Q.jsxs)(Kc,{children:[(0,Q.jsx)($t,{size:12}),h(`tray`),(0,Q.jsx)(Ee,{filled:!0,padding:`0 5px`,tone:`count`,children:E})]}),(0,Q.jsxs)(qc,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(Jc,{onClick:re,title:h(te?`select_none`:`select_all`),type:`button`,children:h(te?`none`:`all`)}),(0,Q.jsx)(Jc,{onClick:d,title:h(`remove_everything_from_the_tray`),type:`button`,children:h(`clear`)}),(0,Q.jsx)(Yc,{onClick:f,title:h(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]})]}),(0,Q.jsxs)(Xc,{children:[(0,Q.jsxs)(Qc,{children:[h(`in_this_app`),(0,Q.jsx)(Ee,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,Q.jsx)(Zc,{children:h(`drag_files_or_folders_here`)}),e.map(e=>ce(e,!0)),t.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Qc,{$clipboard:!0,children:[h(`clipboard`),(0,Q.jsx)(Ee,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,Q.jsx)($c,{children:h(`cut`)})]}),t.map(e=>ce(e,n))]})]}),(0,Q.jsxs)(al,{children:[(0,Q.jsx)(ol,{$plain:!0,disabled:C.length===0,onClick:O,title:h(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:h(`to_clipboard`)}),(0,Q.jsx)(ol,{disabled:g.size===0||!o,onClick:se,type:`button`,children:h(`move_here`)}),(0,Q.jsx)(ol,{$danger:!0,disabled:C.length===0,onClick:D,type:`button`,children:h(`remove`)})]})]})}var Wc=H.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${tn}
    ${W}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Gc=H.div`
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
`,Kc=H.span`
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
`,qc=H.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Jc=H.button`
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
`,Yc=H.button`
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
`,Xc=H.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Zc=H.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Qc=H.div`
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
`,$c=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,el=H.div`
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
`,tl=H.button`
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
`,nl=H.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,rl=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,il=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,al=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,ol=H.button`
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
`,sl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function cl(e,t){return bi(e,t)}function ll(e,t){return!!e&&(t===`modified`||t===`created`)}function ul(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function dl(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:sl.compare(String(t),String(r));return i?-a:a}function fl(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function pl(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function ml(e){return{labels:e.labels,fields:pl(e)}}function hl(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function gl(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!cl(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(ll(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=ul(t,o,n.sort));s.sort((t,r)=>dl(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function _l(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!cl(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(ll(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=ul(t,r,i.sort)}for(let e of l)d[e]=ul(t,e,i.sort);l.sort((e,t)=>dl(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];dl(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function vl(e,t){return e.isDirectory?ba(t,e.fullPath,e.name):e.name}function yl(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return bl(a,e,0,e.length,t,n,r,i),a}function bl(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ba(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Sa(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function xl(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=vl(e[r],t);return n}function Sl(e,t,n,r,i){for(let a=n;a<r;a++)e.push(vl(t[a],i))}var Cl=null,wl=!1,Tl=1,El=new Map;function Dl(){return!wl&&typeof Worker<`u`}function Ol(){wl=!0;let e=Cl;if(Cl=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...El.values()];El.clear();for(let e of t)e.onFailed()}function kl(){if(Cl)return Cl;if(wl||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CR0E55-Z.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=El.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(El.delete(t.client),n.onFailed()))},e.onerror=()=>Ol(),e.onmessageerror=()=>Ol(),Cl=e,e}catch{return wl=!0,null}}function Al(e,t){if(!kl())return null;let n=Tl++;El.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Cl?.postMessage(e)}catch{Ol()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,El.delete(n),Cl)){let e={type:`dispose`,client:n};try{Cl.postMessage(e)}catch{}}}}}var jl=200,Ml=3e3,Nl=new Set,Pl={},Fl=`yafm.columnWidths`,Il=64,Ll=720,Rl=160;function zl({listing:e,loading:t,error:r,find:i=vi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:g,onSelectEntry:_,onOpenExternally:v,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=ii(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:ae=Nl,onTransfer:oe,onAddToTray:D,platform:O,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onPaste:pe,confirmDelete:me=!1,previewVideoAudio:M=!1,previewVideoAutoplay:he=!1,showDetails:ge=!0,onPreviewInfo:_e,onActivate:ve,groupOf:ye,onGridScroll:N,gridFooter:P,allowBackgroundMenu:xe=!0,readOnly:F=!1,onSelectionChange:Se,onSelectionCountChange:Ce,selectionMenuRequest:we,selectionMenuId:Te,singleSelect:Ee=!1,pendingRename:ke=null,pendingRenameToken:Ae=0,selectMatchesToken:je=0,selectRequest:Me=null,onLoadMore:Ne,onLoadRest:Pe,onEnsureComplete:Fe,busyPaths:I=Pl}){let L=B(),Ie=va(),Le=(0,X.useRef)(null),Re=(0,X.useRef)(null),ze=(0,X.useRef)(null),Be=(0,X.useRef)(0),Ve=(0,X.useRef)(null),He=(0,X.useRef)(null),We=(0,X.useRef)(0),Ge=(0,X.useRef)(null),[Ke,qe]=(0,X.useState)({top:0,height:640}),Je=(0,X.useRef)(null),Ye=(0,X.useRef)(!1),Xe=(0,X.useRef)(!1),Ze=(0,X.useRef)(null),$e=(0,X.useRef)(null),[z,et]=(0,X.useState)(null),tt=be(l,u),[nt,rt]=(0,X.useState)(jl),[it,at]=(0,X.useState)(()=>new Set),[ot,st]=(0,X.useState)(()=>Ci(Fl)??{}),ct=(0,X.useRef)(it),lt=(0,X.useRef)([]);ct.current=it,(0,X.useEffect)(()=>Se?.([...it]),[it,Se]),(0,X.useEffect)(()=>Ce?.(it.size),[it,Ce]),(0,X.useEffect)(()=>{let e=we;if(!e||e.token===ft.current)return;ft.current=e.token;let t=[...ct.current].filter(e=>!ha(I,e));t.length!==0&&(dt({x:e.x,y:e.y,paths:t,background:!1}),Pr().then(kt,()=>kt(!1)))},[I,we]);let[ut,dt]=(0,X.useState)(null),ft=(0,X.useRef)(0),[pt,mt]=(0,X.useState)(null),[ht,gt]=(0,X.useState)(null),[_t,vt]=(0,X.useState)(null),[yt,bt]=(0,X.useState)(null),xt=(0,X.useRef)(yt);xt.current=yt;let St=(0,X.useRef)(0),Ct=(0,X.useRef)(ve);Ct.current=ve;let[wt,Tt]=(0,X.useState)(()=>{let e=yi(`yafm.preview.width`,320);return e>=220?e:320}),Et=(0,X.useCallback)(e=>{Tt(e)},[]),Dt=(0,X.useCallback)(e=>{Si(`yafm.preview.width`,e)},[]),[Ot,kt]=(0,X.useState)(!1),At=(0,X.useCallback)((e,t)=>{let n=[...ct.current];n.length!==0&&(dt({x:e,y:t,paths:n,background:!1}),Pr().then(kt,()=>kt(!1)))},[]);(0,X.useEffect)(()=>{if(Te)return Oi(Te,it.size>0?At:null),()=>Oi(Te,null)},[Te,it,At]),(0,X.useEffect)(()=>{at(new Set),bt(null),dt(null),Je.current=null},[e?.path]),(0,X.useEffect)(()=>{at(new Set),bt(null),Je.current=null},[C]);let jt=i.query.length>0,Mt=(0,X.useMemo)(()=>R.filter(e=>s.columns?.includes(e.id)),[s.columns]),Nt=s.columns?.includes(`linkTarget`)??!1,V=(0,X.useCallback)(e=>Math.min(Ll,Math.max(Il,ot[e.id]??e.width)),[ot]),Pt=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${Mt.map(e=>`${V(e)}px`).join(` `)}`.trim(),[Mt,V]),Ft=(0,X.useRef)(null),H=(0,X.useRef)(null),It=()=>Math.floor(H.current?.getBoundingClientRect().width??Rl),Lt=e=>{let t=Mt[0];t&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:t.id,start:V(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=Mt[t],r=Mt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:n.id,start:V(n)},right:{id:r.id,start:V(r)},startX:e.clientX,nameStart:0})},zt=e=>st(t=>{let n={...t};return delete n[e],_i(Fl,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Ft.current;if(!n)return;let r=t-n.startX;st(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Rl),i=Math.min(Math.min(Ll,n.left.start+t),Math.max(Il,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Ll,Math.max(Il,n.left.start+r)),a=Math.min(Math.min(Ll,t-Il),Math.max(Math.max(Il,t-Ll),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Ft.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Ft.current&&(e!==0&&(cancelAnimationFrame(e),n()),Ft.current=null,st(e=>(_i(Fl,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>st(()=>(_i(Fl,{}),{}));return window.addEventListener(Ue,e),()=>window.removeEventListener(Ue,e)},[]);let Bt=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,X.useDeferredValue)(Bt),Ut=(0,X.useMemo)(()=>({searching:jt,query:Ht,mode:Vt,sort:s.sort,descending:s.sortDescending,ordered:e?.ordered??!1}),[jt,Ht,Vt,s.sort,s.sortDescending,e?.ordered]),Wt=(0,X.useMemo)(()=>fl(Ut),[Ut]),[Gt,Kt]=(0,X.useState)(!1),[qt,Jt]=(0,X.useState)(null),Yt=(0,X.useRef)(null),Xt=(0,X.useRef)(0),Zt=(0,X.useRef)(``),Qt=(0,X.useRef)(null),$t=(0,X.useRef)(0),en=(0,X.useRef)(null),tn=(e?.entries.length??0)>8e3&&!Gt&&Dl(),U=(0,X.useMemo)(()=>{if(!e)return null;let t=s.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,Ie,L],r=en.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),a=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&a&&(!t||r.types))return e.entries.length>r.entries.length&&bl(r.data,e.entries,r.entries.length,e.entries.length,e,Ie,L,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let o=t||(r?.types??!1),c=yl(e.entries,e,Ie,L,o),l=++$t.current;return en.current={shape:n,entries:e.entries,data:c,generation:l,types:o},{data:c,generation:l,count:e.entries.length,types:o}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,s.sort===`type`,Ie,L]),nn=(0,X.useRef)(U);nn.current=U,(0,X.useEffect)(()=>{if(!tn||Yt.current)return;let e=Al(e=>{e.generation===nn.current?.generation&&e.request===Xt.current&&Jt({...e,specKey:Zt.current})},()=>Kt(!0));e?(Yt.current=e,Qt.current=null,Jt(null)):Kt(!0)},[tn]),(0,X.useEffect)(()=>{let e=Yt.current;if(!tn||!e||!U)return;let t=Qt.current;!t||t.generation!==U.generation?(e.snapshot(U.generation,ml(U.data)),Qt.current={generation:U.generation,length:U.count}):t.length<U.count?(e.append(U.generation,hl(U.data,t.length,U.count)),Qt.current={generation:U.generation,length:U.count}):t.length>U.count&&(e.snapshot(U.generation,ml(U.data)),Qt.current={generation:U.generation,length:U.count})},[tn,U?.generation,U?.count]),(0,X.useEffect)(()=>{let e=Yt.current;if(!tn||!e||!U)return;let t=++Xt.current;Zt.current=Wt,e.query(U.generation,t,Ut)},[tn,U?.generation,U?.count,Ut,Wt]),(0,X.useEffect)(()=>()=>{Yt.current?.dispose(),Yt.current=null,Qt.current=null},[]);let rn=(0,X.useRef)(null),an=(0,X.useMemo)(()=>{if(!U||tn)return null;let e=rn.current,t=U.data;if(e&&e.generation===U.generation&&e.specKey===Wt&&e.matched.length<=U.count){if(e.matched.length<U.count){let n=_l(t.labels,t,e,e.matched.length,Ut);return rn.current={generation:U.generation,specKey:Wt,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=gl(t.labels,t,Ut);return rn.current={generation:U.generation,specKey:Wt,order:n.order,matched:n.matched},n},[U,tn,Ut,Wt]),on=tn&&!(qt&&U&&qt.generation===U.generation&&qt.specKey===Wt&&qt.matched.length===U.count),sn=(0,X.useRef)(null),cn=(0,X.useRef)(!1),W=(0,X.useMemo)(()=>{if(!e||!U)return cn.current=!1,[];let t=qt,n=tn&&t!==null&&t.generation===U.generation&&t.specKey===Wt&&t.matched.length===U.count;if(tn&&!n){let t=sn.current,n=t!==null&&t.path===e.path&&t.entries.length<=e.entries.length&&(t.entries===e.entries||t.entries.length===0||t.entries[0]===e.entries[0]&&t.entries[t.entries.length-1]===e.entries[t.entries.length-1]);return cn.current=!n,n&&t?t.rows:[]}let r=tn?t===null?null:{order:t.order,matched:t.matched}:an;if(!r)return cn.current=!1,[];cn.current=!1;let i=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=e.repositories?new Set(e.repositories):null,o=[e.path,e.signature,e.tags,e.git,e.repositories,Ie,ae,Ut.searching,Ut.query],s=(t,n)=>{let o=t.isDirectory?ya(Ie,t.fullPath):void 0,s=o?.name||t.name;return{entry:t,place:o,label:s,ranges:Ut.searching&&r.matched[n]===1?Ei(s,Ut.query):null,tags:e.tags[t.name]??[],git:i?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(a?.has(t.name)??!1),cut:ae.has(t.fullPath)}},c=sn.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=e.entries.length&&(c.entries.length===0||c.entries[0]===e.entries[0]&&c.entries[c.entries.length-1]===e.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(e.entries.length),f=Array(r.order.length);for(let t=0;t<r.order.length;t++){let n=r.order[t],i=d[n];i||(i=s(e.entries[n],n),d[n]=i),f[t]=i}return sn.current={shape:o,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,Ie,ae,Ut,Wt,U,tn,qt,an]),ln=cn.current,un=t&&!e||ln;lt.current=W,(0,X.useEffect)(()=>{je!==0&&at(new Set(lt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[je]);let dn=Math.max(40,s.iconSize+20),fn=(Ne!==void 0||Pe!==void 0)&&!jt?Math.max(W.length,e?.total??0):W.length,pn=Math.min(Math.max(0,Math.floor(Ke.top/dn)-4),fn),mn=Math.min(fn,pn+Math.ceil(Ke.height/dn)+10),hn=Math.min(mn,W.length),gn=(0,X.useMemo)(()=>W.slice(Math.min(pn,W.length),hn),[W,pn,hn]),_n=Math.max(0,mn-Math.max(pn,W.length));(0,X.useEffect)(()=>{on||W.length===0||fn<=W.length||(pn>=W.length?Pe?Pe():Ne?.():mn>=W.length&&Ne?.())},[Ne,Pe,W.length,fn,pn,mn,on]),(0,X.useEffect)(()=>{let e=He.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),qe({top:0,height:e.clientHeight});let t=()=>qe(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,X.useEffect)(()=>{qe(e=>({...e,top:0})),He.current&&He.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(s.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===i.currentPath),t=He.current;if(e<0||!t)return;let n=e*dn;(n<t.scrollTop||n+dn>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Le.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,s.mode,W,dn]);let[vn,yn]=(0,X.useState)({section:0,line:0}),[bn,xn]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),Sn=(0,X.useRef)(null),Cn=s.mode===`grid`,wn=(0,X.useMemo)(()=>{if(!Cn)return[];if(!ye)return ji(W,Ni,e=>e.entry);let e=[];for(let t of W){let n=ye(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,Cn,ye]);(0,X.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:bn.margin;xn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Tn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Ze.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>Tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let En=(0,X.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,bn.columns),{header:n,gap:r,margin:i}=bn,a=0;return{items:wn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===wn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[wn,bn,s.gridSize]),Dn=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=En;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(vn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(vn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[En,vn]),On=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Ze.current,t=Sn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=tu(En,Math.max(0,r-e.clientHeight/2));yn(e=>e.section===i.section&&e.line===i.line?e:i)},[En.columns,En.tile,En.header,En.gap,En.margin]),(0,X.useLayoutEffect)(()=>{let e=On.current,t=Ze.current,n=Sn.current;if(On.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[vn]);let kn=(0,X.useRef)(0),An=(0,X.useCallback)(e=>{kn.current===0&&(kn.current=requestAnimationFrame(()=>{kn.current=0;let t=Sn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Dn;if(r<a-2||r+i*1.5>a+o){let e=tu(En,Math.max(0,r-i));yn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Ne?.()}))},[En,Dn,Ne]);(0,X.useEffect)(()=>()=>{We.current!==0&&cancelAnimationFrame(We.current),kn.current!==0&&cancelAnimationFrame(kn.current)},[]);let jn=(0,X.useCallback)(e=>{for(let t=0;t<En.items.length;t++){let n=En.items[t].section.items.findIndex(t=>j(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/En.columns),i=En.items[t].start+(r>0?En.header+r*(En.tile+En.gap):0);return On.current={top:i},yn({section:t,line:r}),!0}return!1},[En]),Mn=(0,X.useCallback)(e=>{let t=e.filter(e=>W.some(t=>j(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=W.findIndex(e=>j(e.entry.fullPath,n));return at(new Set(t)),Je.current=n,s.mode===`list`&&He.current&&r>=0?He.current.scrollTo({top:Math.max(0,r*dn-He.current.clientHeight/2),behavior:`instant`}):jn(n),!0},[W,dn,s.mode,jn]);(0,X.useEffect)(()=>{let e=Re.current;e&&e.length!==0&&Mn(e)&&(Re.current=null)},[Mn]);let Nn=(0,X.useRef)(0);(0,X.useEffect)(()=>{Me&&j(Me.directory,e?.path??``)&&Me.token!==Nn.current&&Mn(Me.paths)&&(Nn.current=Me.token)},[Me,e?.path,Mn]),(0,X.useEffect)(()=>{On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{vn.section<wn.length||(On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[wn.length,vn.section]),(0,X.useEffect)(()=>{i.currentPath&&s.mode===`grid`&&jn(i.currentPath)},[i.currentPath,jn,s.mode]);let Pn=(0,X.useMemo)(()=>c?W.filter(e=>!e.entry.isDirectory&&ki(e.entry.name)):[],[W,c]),Fn=Pn.length,In=(0,X.useMemo)(()=>Pn.map(e=>e.entry.fullPath),[Pn]),Ln=(0,X.useMemo)(()=>Pn.slice(0,nt),[Pn,nt]),Rn=(0,X.useMemo)(()=>c?ji(Ln,Ai,e=>e.entry):[],[Ln,c]),zn=(0,X.useMemo)(()=>Rn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Rn]),Bn=In.filter(e=>it.has(e)).length,Vn=In.length>0&&Bn===In.length,Hn=Bn>0&&!Vn;(0,X.useEffect)(()=>{rt(jl),ze.current=null,window.clearTimeout(Be.current)},[e?.path]),(0,X.useEffect)(()=>{c&&s.mode===`list`||(Ye.current=!1)},[c,s.mode]);let Un=(0,X.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),Wn=(0,X.useMemo)(()=>Cn?wn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Un,[Un,Cn,wn]),Gn=W.length>0&&it.size>=W.length,Kn=it.size>0&&!Gn,qn=!Fe||jt||(e?.entries.length??0)>=(e?.total??0),Jn=e=>{if(Ee)return;if(!qn){ze.current=e,Fe?.(),window.clearTimeout(Be.current),Be.current=window.setTimeout(()=>{ze.current&&(ze.current=null,at(new Set(lt.current.map(e=>e.entry.fullPath))))},Ml);return}let t=e===`rows`?Un:In;window.clearTimeout(Be.current),ze.current=null,at(new Set(t)),Je.current=t[0]??null};(0,X.useEffect)(()=>{let e=ze.current;if(!e||!qn)return;window.clearTimeout(Be.current),ze.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):In;at(new Set(t)),Je.current=t[0]??null},[In,W,qn]);let Yn=()=>{Ee||(Gn?nr():Jn(`rows`))},Xn=(0,X.useCallback)((e,t)=>{Ee||e.length===0||(at(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Je.current=e[0]??null))},[Ee]),Zn=e?.path??``,Qn=(0,X.useCallback)((e,t)=>{if(Ee){Je.current=t,at(new Set([t]));return}let n=e.ctrlKey||e.metaKey;at(r=>{if(e.shiftKey&&Je.current!==null){let e=Un.indexOf(Je.current),i=Un.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Un[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Je.current=t,e}return Je.current=t,new Set([t])})},[Un,Ee]),$n=(0,X.useCallback)((e,t)=>{Xe.current=!1,Qn(e,t)},[Qn]),er=(0,X.useCallback)((e,t)=>{Xe.current=!0,Qn(e,t)},[Qn]),tr=(0,X.useCallback)(e=>{Ee?(Je.current=e,at(new Set([e]))):(Je.current=e,at(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[Ee]),nr=(0,X.useCallback)(()=>{Je.current=null,Xe.current=!1,ze.current=null,window.clearTimeout(Be.current),at(new Set)},[]);(0,X.useEffect)(()=>{if(Ae===0||!ke||St.current===Ae||!e?.entries.some(e=>e.fullPath===ke))return;St.current=Ae,Je.current=ke,at(new Set([ke])),bt({path:ke,value:o(ke)});let t=W.findIndex(e=>e.entry.fullPath===ke),n=He.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*dn;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(ke)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,e,ke,Ae,dn,W,s.mode]),(0,X.useEffect)(()=>{if(!yt)return;let e=W.findIndex(e=>e.entry.fullPath===yt.path),t=He.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*dn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[He,yt,dn,W,s.mode]);let rr=(0,X.useCallback)(()=>dt(null),[]),ir=(0,X.useCallback)((e,t)=>{ha(I,e.fullPath)||(e.isDirectory?p(e.fullPath,ai(t)):g?.(e.fullPath,ai(t)))},[I,p,g]),ar=(0,X.useCallback)((e,t,n)=>{ha(I,e.fullPath)||et({entry:e,x:t,y:n})},[I]),or=(0,X.useRef)(null),sr=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=it.has(n)?[...it]:[n];r.some(e=>ha(I,e))?e.preventDefault():Hc(e,r)},[I,it]),cr=(0,X.useCallback)(e=>{if(!Lc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);or.current=t?.dataset.directory===`true`?t.dataset.path??Zn:Zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Zn]),lr=(0,X.useCallback)(e=>{if(F)return;let{paths:t,move:n}=Rc(e),r=or.current??Zn;or.current=null,t.length!==0&&oe&&(e.preventDefault(),oe(t,r,!e.ctrlKey&&n))},[Zn,oe,F]),ur=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),F||ha(I,t??Zn)||!t&&!xe||t&&ha(I,t))return;let n=ct.current;t&&!n.has(t)&&at(new Set([t])),t&&(Je.current=t);let r=t?n.has(t)?[...n]:[t]:[];dt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Pr().then(kt,()=>kt(!1))},[xe,I,Zn]),dr=(0,X.useCallback)(()=>w?.(),[w]),fr=(e,t)=>{Je.current=e,at(new Set([e])),t&&bt({path:e,value:o(e)}),dr()},mr=pt&&(0,Q.jsx)(so,{initialDirectory:Zn,initialName:pt.name,onCancel:()=>mt(null),onCompress:async e=>{let t=await Lr(pt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ma(t.error??L(`could_not_create_the_archive`)),!1):(fr(t.path,!1),!0)}}),hr=ht&&(0,Q.jsx)(Co,{confirmLabel:L(`git_commit`),initial:``,onCancel:()=>gt(null),onConfirm:e=>{let t=ht;gt(null),Va(Zn,e,t).then(e=>{e.ok?dr():Ma(e.message??L(`git_operation_failed`))})},title:L(`git_commit_message`)}),gr=async(e,t=!1)=>{let n=e.filter(e=>!ha(I,e));if(n.length===0)return;let r=t;if(e.some(m)){let t=[];for(let n of e)if(!m(n))t.push(n);else{if(lt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ma(L(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await di(n))}catch(e){Ma(e instanceof Error?e.message:L(`the_file_could_not_be_copied`));return}}n=t,r=!1}await jr(n,r)&&(kt(!0),E?.())},_r=async e=>{if(!e||ha(I,e))return;let t=await Tr(e);t.cancelled||(t.ok?(Re.current=t.created,dr(),pe?.()):Ma(L(`nothing_on_the_clipboard_could_be_pasted_here`)))},vr=async(e,t=!1)=>{if(!Zn)return;let n=e===null?await kr(Zn,t):await Ar(Zn,e);!n.ok||n.path===null?Ma(n.error??L(`could_not_create_the_item`)):(Je.current=n.path,at(new Set([n.path])),bt({path:n.path,value:o(n.path)}),dr())},br=e=>{ha(I,e.fullPath)||(at(new Set([e.fullPath])),Je.current=e.fullPath,bt({path:e.fullPath,value:e.name}))},Sr=(0,X.useCallback)(e=>bt(t=>t&&{...t,value:e}),[]),wr=(0,X.useCallback)(()=>bt(null),[]),Er=(0,X.useCallback)(async()=>{let e=xt.current;if(bt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=lt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ha(I,e.path))return;let r=await xr(e.path,t);r.ok?(nr(),r.path&&T?.(e.path,r.path),dr(),window.setTimeout(()=>dr(),250)):Ma(r.error??L(`could_not_rename_the_entry`))},[I,nr,T,dr,L]),Dr=async(e,t=!1)=>{let n=e.filter(e=>!ha(I,e));if(n.length===0||(t||me)&&!await Or(n,t))return;let r=t,i=await Rr(n,r);if(!i.ok&&i.needsPermanent){if(!await Or(n,!0))return;r=!0,i=await Rr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Mr(n,r,i.running??[],!1))return;i=await Rr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Mr(n,r,i.running??[],!0);else if(i.ok)nr(),dr();else{if(i.cancelled){dr();return}Ma(i.error??L(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Or=(0,X.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),Mr=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Nr=(0,X.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),Fr=(0,X.useCallback)(()=>Xe.current&&$e.current!==null,[]),G=(0,X.useCallback)(()=>Fr()?zn:Wn,[Fr,zn,Wn]),K=(0,X.useCallback)(e=>{let t=Fr(),n=t?$e.current:s.mode===`grid`?Ze.current:He.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=G();if(r.length===0)return;let i=Je.current&&r.includes(Je.current)?Je.current:it.size===1?[...it][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Vl(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(at(new Set([u])),Je.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[G,it,Fr,s.mode]);(0,X.useEffect)(()=>{if(!S||ut)return;let e=e=>{if(ri(e.target))return;Ct.current?.();let t=Wr(e),n=[...it],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),K(t.slice(5));else if(t===`home`||t===`end`){let n=G();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];at(new Set([r])),Je.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(x,`copy`,t)&&i(()=>{n.length>0&&gr(n)}),!F&&J(x,`duplicate`,t)&&i(()=>{n.length!==0&&Zn&&yr(n,Zn,!1).then(e=>{e.ok&&(e.created.length>0&&at(new Set(e.created)),dr())})}),J(x,`cut`,t)&&i(()=>{n.length>0&&gr(n,!0)}),!F&&J(x,`paste`,t)&&i(()=>void _r(Zn)),!F&&J(x,`delete`,t)&&i(()=>{n.length>0&&Dr(n)}),!F&&J(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Dr(n,!0)}),J(x,`selectAll`,t)&&i(()=>{Jn(Ye.current&&c&&In.length>0?`previews`:`rows`)}),J(x,`invertSelection`,t)&&i(()=>{at(new Set(Un.filter(e=>!it.has(e)))),Je.current=Un[0]??null}),!F&&J(x,`rename`,t)&&r&&i(()=>void br(r)),J(x,`open`,t)&&r&&!ha(I,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):g?.(r.fullPath)}),!F&&J(x,`newFolder`,t)&&i(()=>void vr(null)),!F&&J(x,`terminal`,t)&&i(()=>void Cr(Zn)),!F&&J(x,`properties`,t)&&i(()=>void pr(n.length>0?n:Zn?[Zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Un,I,gr,vr,Zn,S,ut,p,g,G,_r,In,F,Dr,br,W,it,x,c,K]);let Ir=_t?.running?(0,Q.jsx)(jo,{confirmLabel:_t.permanent?L(`delete`):L(`move`),message:_t.blocked?L(`programs_are_using_target_close_them_and_try_again`,{programs:iu(_t.programs),target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}):L(`programs_are_using_target_continue`,{programs:iu(_t.programs),target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}),onCancel:()=>Nr(!1),onConfirm:_t.blocked?void 0:()=>Nr(!0),programs:_t.programs??[]}):_t?(0,Q.jsx)(bo,{confirmLabel:_t.permanent?L(`delete`):L(`move`),danger:_t.permanent,message:_t.permanent?L(`permanently_delete_target_this_cannot_be_undone`,{target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}):L(`move_target_to_the_recycle_bin`,{target:_t.paths.length===1?L(`this_item`):L(`count_items`,{count:_t.paths.length})}),onCancel:()=>Nr(!1),onConfirm:()=>Nr(!0),open:!0,title:_t.permanent?L(`delete_permanently`):L(`move_to_the_recycle_bin`)}):null,q=(0,X.useMemo)(()=>{if(!e||it.size===0)return null;let t=Un.find(e=>it.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Un,e,W,it]),zr=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:o(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:L(`type`),value:L(`folder`)},{label:L(`location`),value:e.parent??`—`},{label:L(`path`),value:e.path},{label:L(`size`),value:re(t)},{label:L(`items`),value:de(L,n,`k_1_item`,`count_items`)},{label:L(`modified`),value:`—`},{label:L(`created`),value:`—`},{label:L(`attributes`),value:`—`}]}},[e,L]),Br=(0,X.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,r=e.tags[q.name]??[],i=q.name.lastIndexOf(`.`),a=i>0&&i<q.name.length-1?q.name.slice(i+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:L(`type`),value:Sa(q.name,q.isDirectory,q.linkTarget,L)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:L(`git`),value:L(`git_repository`)}]:[],...q.isEncrypted?[{label:L(`encryption`),value:L(`password_required`)}]:[],{label:L(`extension`),value:q.isDirectory?`—`:a},{label:L(`location`),value:e.path},{label:L(`full_path`),value:q.fullPath},{label:L(`size`),value:q.isDirectory?t===void 0?`—`:re(t):re(q.size)},...q.isDirectory?[{label:L(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:L(`modified`),value:n(q.modified),time:q.modified},{label:L(`created`),value:n(q.created),time:q.created},{label:L(`link_status`),value:q.linkTarget==null?q.linkCount>1?L(`hard_link`):`—`:q.linkValid?`ok`:L(`broken`)},...q.linkTarget?[{label:L(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:L(`links`),value:String(q.linkCount)}]:[],{label:L(`attributes`),value:[q.isHidden?L(`hidden`):``,q.isSystem?L(`system`):``].filter(Boolean).join(`, `)||`—`},...r.length>0?[{label:L(`tags`),value:r.join(`, `)}]:[]]}},[e,q,L]),Vr=ut?.paths.length===1?ut.paths[0]:null,Hr=Vr?W.find(e=>e.entry.fullPath===Vr)?.entry:void 0,Ur=Hr?{path:Hr.fullPath,isDirectory:Hr.isDirectory}:null,Gr=(0,X.useMemo)(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ut?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ut,W]),Kr=Br??zr,qr=(0,X.useRef)(_e);qr.current=_e,(0,X.useEffect)(()=>{qr.current?.(Kr)},[_e,Kr]);let Jr=ge&&Kr&&(0,Q.jsx)(hs,{info:Kr,onWidth:Et,onWidthCommit:Dt,selectionNote:it.size>1?de(L,it.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:M,videoAutoplay:he,width:wt});return r&&!e?(0,Q.jsx)(ed,{children:(0,Q.jsx)(Wl,{error:r,t:L})}):!e&&!t?(0,Q.jsx)(Qu,{children:(0,Q.jsx)($u,{children:L(`nothing_selected`)})}):s.mode===`grid`?(0,Q.jsxs)(xu,{onPointerDown:ve,children:[(0,Q.jsxs)(Su,{children:[(0,Q.jsxs)(a,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;N?.(t),An(t)},children:[y&&W.length>0&&(0,Q.jsxs)(ne,{children:[(0,Q.jsx)(Oe,{$checked:!Ee&&Gn,$partial:!Ee&&Kn,"aria-label":L(Gn?`select_none`:`select_all`),disabled:Ee,onClick:e=>{e.stopPropagation(),Yn()},title:L(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)(Qe,{size:10}):Kn?(0,Q.jsx)(se,{}):null}),(0,Q.jsx)(`span`,{children:L(Gn?`select_none`:`select_all`)})]}),un?(0,Q.jsx)(h,{$size:s.gridSize,children:(0,Q.jsx)(lu,{size:s.gridSize})}):(0,Q.jsxs)(`div`,{ref:Sn,children:[(0,Q.jsx)(Eu,{"aria-hidden":`true`,style:{height:Dn.top}}),(0,Q.jsx)(du,{busyPaths:I,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Dn.parts,gridSize:s.gridSize,innerRef:Le,onContextMenu:ur,onOpen:p,onOpenFile:g,onRenameCancel:wr,onRenameChange:Sr,onRenameCommit:Er,onSelect:$n,onToggle:tr,onTogglePaths:Ee?void 0:Xn,openOnSingleClick:b,renaming:yt,searching:jt,selected:it,showCheckboxes:y,showTarget:Nt}),(0,Q.jsx)(Eu,{"aria-hidden":`true`,style:{height:Math.max(0,Dn.total-Dn.top-Dn.height)}})]}),!t&&!ln&&e&&W.length===0&&(r?(0,Q.jsx)(ed,{children:(0,Q.jsx)(Wl,{error:r,t:L})}):(0,Q.jsx)(Zu,{children:(0,Q.jsx)($u,{children:jt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})})),P]}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:O,allowCompression:!0,menu:ut,onAddToTray:D,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Dr,onOpen:p,onOpenFile:g,onPaste:_r,onRefresh:dr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:x,target:Ur,targets:Gr}),mr,hr,Ir]}),Jr]}):(0,Q.jsxs)(xu,{onPointerDown:ve,children:[(0,Q.jsxs)(Su,{children:[(0,Q.jsxs)(Cu,{"data-scrollbar":`none`,onScroll:e=>{He.current&&He.current.scrollLeft!==e.currentTarget.scrollLeft&&(He.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ve,style:{gridTemplateColumns:Pt},children:[(0,Q.jsxs)(gu,{ref:H,children:[y&&(0,Q.jsx)(Oe,{$checked:!Ee&&Gn,$partial:!Ee&&Kn,"aria-label":L(Gn?`select_none`:`select_all`),disabled:Ee,onClick:e=>{e.stopPropagation(),Yn()},title:L(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)(Qe,{size:10}):Kn?(0,Q.jsx)(se,{}):null}),(0,Q.jsxs)(wu,{onClick:()=>d(`name`),type:`button`,children:[L(`name`),Bl(s,`name`)]}),(0,Q.jsx)(vu,{"aria-label":L(`resize_column`),onDoubleClick:()=>Mt[0]&&zt(Mt[0].id),onPointerDown:Lt,role:`separator`})]}),Mt.map((e,t)=>(0,Q.jsxs)(_u,{children:[(0,Q.jsxs)(wu,{onClick:()=>d(e.id),type:`button`,children:[L(e.label),Bl(s,e.id)]}),t<Mt.length-1&&(0,Q.jsx)(vu,{"aria-label":L(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(Tu,{onClick:e=>{e.target===e.currentTarget&&nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;Ve.current&&Ve.current.scrollLeft!==t.scrollLeft&&(Ve.current.scrollLeft=t.scrollLeft),Ge.current=t,We.current===0&&(We.current=requestAnimationFrame(()=>{We.current=0;let e=Ge.current;e&&qe(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:He,children:[un?(0,Q.jsx)(su,{template:Pt,columns:Mt.length}):(0,Q.jsxs)(Q.Fragment,{children:[pn>0&&(0,Q.jsx)(`div`,{style:{height:pn*dn}}),gn.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(pu,{busy:ha(I,n),current:jt&&n===i.currentPath,dim:jt&&t.ranges===null,height:dn,iconSize:s.iconSize,innerRef:Le,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ur,onOpen:ir,onRenameCancel:wr,onRenameChange:Sr,onRenameCommit:Er,onSelect:$n,onTagEdit:ar,onToggle:tr,openOnSingleClick:b,renaming:yt?.path===n?{value:yt.value}:null,row:t,selected:it.has(n),showCheckboxes:y,showTarget:Nt,template:Pt,visible:Mt},n)}),_n>0&&Array.from({length:_n},(e,t)=>(0,Q.jsx)(cu,{height:dn},`pending-${t}`)),mn<fn&&(0,Q.jsx)(`div`,{style:{height:(fn-mn)*dn}})]}),!t&&!ln&&e&&W.length===0&&(r?(0,Q.jsx)(ed,{children:(0,Q.jsx)(Wl,{error:r,t:L})}):(0,Q.jsx)(Qu,{children:(0,Q.jsx)($u,{children:jt&&i.mode===`hide`?L(`no_entries_match_the_search`):L(`this_folder_is_empty`)})}))]}),c&&Pn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(De,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:L(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(ee,{onPointerEnter:()=>{Ye.current=!0},onPointerLeave:()=>{Ye.current=!1},style:{height:tt.height},children:[(0,Q.jsxs)(ie,{children:[y&&!Ee&&In.length>0&&(0,Q.jsx)(Oe,{$checked:Vn,$partial:Hn,"aria-label":L(Vn?`select_none`:`select_all`),disabled:Ee,onClick:e=>{e.stopPropagation(),Vn?(ze.current=null,Xn(In,!1)):Jn(`previews`)},title:L(Vn?`select_none`:`select_all`),type:`button`,children:Vn?(0,Q.jsx)(Qe,{size:10}):Hn?(0,Q.jsx)(se,{}):null}),L(`preview`),(0,Q.jsx)(te,{children:Fn>nt?`${Ln.length} / ${Fn}`:Fn})]}),(0,Q.jsx)(a,{ref:$e,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<Fn?Math.min(Fn,e+jl):e)},children:(0,Q.jsx)(du,{busyPaths:I,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Rn,gridSize:s.gridSize,onContextMenu:ur,onOpen:p,onOpenFile:g,onSelect:er,onToggle:tr,onTogglePaths:Ee?void 0:Xn,openOnSingleClick:b,searching:jt,selected:it,showCheckboxes:y,showTarget:Nt})})]})]}),z&&e&&(0,Q.jsx)(Cc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(z.entry.name,e,t),onClose:()=>et(null),tags:e.tags[z.entry.name]??[],x:z.x,y:z.y}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:O,allowCompression:!0,menu:ut,onAddToTray:D,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Dr,onOpen:p,onOpenExternally:v,onOpenFile:g,onSelectEntry:_,onPaste:_r,onRefresh:dr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:x,target:Ur,targets:Gr}),mr,hr,Ir]}),Jr]})}function Bl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Vl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Hl(e,t){return e(t===`move`?`moving`:`deleting`)}function Ul(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Wl({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,Q.jsxs)(td,{role:`alert`,children:[(0,Q.jsx)(nd,{children:t(`could_not_open_this_folder`)}),(0,Q.jsx)(rd,{children:n.trim()}),i.length>0&&(0,Q.jsx)(id,{children:i})]})}function Gl(e,t,r,i,a){switch(e){case`type`:return Sa(t.name,t.isDirectory,t.linkTarget,a);case`size`:return au(t,r);case`modified`:return n(t.modified);case`created`:return n(t.created);case`items`:return t.isDirectory?i[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:a(`broken`);default:return``}}function Kl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function ql(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Kl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Jl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function Yl(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Xl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Kl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${Yl(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${Yl(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Zl(e,t){return`${e(`git_changes_inside`)}\n${Xl(e,t)}`}function Ql({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(Xu,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var $l=new Map;function eu(e){let t=$l.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},$l.set(e,t)}return t}function tu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function nu(e,t,n){let r=eu(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function ru(e,t,n){return nu(e,e=>{e&&t()},n)}function iu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function au(e,t){if(!e.isDirectory)return re(e.size);let n=t[e.name];return n===void 0?`—`:re(n)}function ou({entry:e,size:t=18}){let n=B(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||Kn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return ru(e,()=>a(!0),o)}},[i,o]);let s=ir(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=Ln(c);return(0,Q.jsxs)(mu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(Xr,{name:e.iconSource.slice(5),size:t}):l?(0,Q.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,Q.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,Q.jsx)(st,{size:t}):(0,Q.jsx)(Xr,{name:Qr(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(hu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(Gt,{size:Math.max(8,Math.round(t*.52))})})]})}function su({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(Du,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(ju,{children:[(0,Q.jsx)(ku,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(ku,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(ku,{style:{width:t%2==0?44:92}},t))]},r))})}function cu({height:e}){return(0,Q.jsxs)(Ou,{style:{height:e},children:[(0,Q.jsx)(ku,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(ku,{style:{width:`34%`}})]})}function lu({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(d,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(D,{children:(0,Q.jsx)(ku,{style:{height:e,width:e}})}),(0,Q.jsx)(_,{children:(0,Q.jsx)(ku,{style:{height:9,width:`${t}%`}})})]},n))})}var uu=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:f,renaming:p,onRenameChange:m,onRenameCommit:h,onRenameCancel:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onOpenFile:x}){let S=B(),w=va(),ee=!e.entry.isDirectory&&ki(e.entry.name),T=(0,X.useRef)(null),[te,E]=(0,X.useState)(!1),[ne,ie]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!ee)return;let e=T.current;if(!e)return;if(!(`IntersectionObserver`in window)){E(!0),ie(!0);return}let t=nu(e,E,`300px`),n=nu(e,ie,`0px`);return()=>{t(),n()}},[ee]);let ae=Rn(ee&&te?e.entry.fullPath:null,192,e.entry.modified,+!ne),[oe,O]=(0,X.useState)(null),[se,ce]=(0,X.useState)(null);(0,X.useEffect)(()=>{te||(O(null),ce(null))},[te]);let k=ee?ae:null,le=k!==null&&oe!==k&&se===k,A=e.entry.fullPath,j=n=>{t||(e.entry.isDirectory?b(A,ai(n)):x?.(A,ai(n)))};return(0,Q.jsxs)(d,{$busy:t!==null,$current:n,$dim:i,$image:le,$selected:l,onClick:e=>{_(e,A),f&&j(e)},onContextMenu:e=>y(e,A),onDoubleClick:e=>{f||j(e)},ref:e=>{T.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!p&&!t,children:[u&&(0,Q.jsx)(yu,{$checked:l,onClick:e=>{e.stopPropagation(),v(A)},onDoubleClick:e=>e.stopPropagation(),title:S(l?`deselect`:`select`),type:`button`,children:l&&(0,Q.jsx)(Qe,{size:10})}),(0,Q.jsxs)(D,{children:[k!==null&&oe!==k&&(0,Q.jsx)(ue,{$shown:le,alt:``,decoding:`async`,onError:()=>O(k),onLoad:()=>ce(k),src:k}),!le&&(0,Q.jsx)(C,{children:e.place&&w.useIcons?(0,Q.jsx)(Ps,{place:e.place,size:a}):(0,Q.jsx)(ou,{entry:e.entry,size:a})}),e.git&&(0,Q.jsx)(Ru,{code:e.git,mark:!0,title:e.entry.isDirectory?Zl(S,e.git):Xl(S,e.git)}),e.repository&&(0,Q.jsx)(Pu,{title:S(`git_repository`),children:(0,Q.jsx)(ht,{size:9})})]}),(0,Q.jsxs)(bu,{children:[p?(0,Q.jsx)(fu,{onCancel:()=>g?.(),onChange:e=>m?.(e),onCommit:()=>h?.(),value:p.value}):(0,Q.jsx)(r,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(Ql,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Fe,{tone:`amber`,title:S(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:9}),S(`encrypted`)]}),t&&(0,Q.jsxs)(Fe,{gap:4,tone:`danger`,title:Ul(S,t),children:[(0,Q.jsx)(Nu,{}),Hl(S,t)]}),e.cut&&(0,Q.jsxs)(Hu,{tone:`accent`,title:S(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(at,{size:9}),S(`cut`)]}),(0,Q.jsx)(qe,{children:e.entry.isDirectory?o===void 0?Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S):S(`type_count_items`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),count:o}):S(`type_size`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),size:re(e.entry.size)})}),s&&e.entry.linkTarget&&(0,Q.jsxs)(Wu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(an,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function du({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:c,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onSelect:m,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=B();return(0,Q.jsx)(Q.Fragment,{children:t.map(t=>{let ee=t.items.map(e=>e.entry.fullPath),T=ee.filter(e=>u.has(e)).length,te=ee.length>0&&T===ee.length,E=T>0&&!te,ne=t.total!==void 0&&t.items.length<t.total;return(0,Q.jsxs)(s,{children:[t.headerShown!==!1&&(0,Q.jsxs)(k,{children:[d&&_&&!ne&&ee.length>0&&(0,Q.jsx)(Oe,{$checked:te,$partial:E,"aria-label":w(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(ee,!te)},title:w(te?`select_none`:`select_all`),type:`button`,children:te?(0,Q.jsx)(Qe,{size:10}):E?(0,Q.jsx)(se,{}):null}),w(t.label),(0,Q.jsx)(Ge,{children:t.total??t.items.length}),(0,Q.jsx)(l,{})]}),(0,Q.jsx)(h,{$size:n,children:t.items.map(t=>(0,Q.jsx)(uu,{busy:ha(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:A(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:m,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function fu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(Uu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var pu=(0,X.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onTagEdit:S,onRenameChange:C,onRenameCommit:w,onRenameCancel:ee}){let T=B(),te=va(),E=e.entry.fullPath;return(0,Q.jsxs)(Au,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,E),c&&!n&&x(e.entry,t)},onContextMenu:e=>b(e,E),onDoubleClick:t=>{!c&&!n&&x(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!_&&!n,children:[(0,Q.jsxs)(ju,{children:[o&&(0,Q.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(E)},onDoubleClick:e=>e.stopPropagation(),title:T(a?`deselect`:`select`),type:`button`,children:a&&(0,Q.jsx)(Qe,{size:10})}),e.place&&te.useIcons?(0,Q.jsx)(mu,{children:(0,Q.jsx)(Ps,{place:e.place,size:l})}):(0,Q.jsx)(ou,{entry:e.entry,size:l}),_?(0,Q.jsx)(fu,{onCancel:ee,onChange:C,onCommit:w,value:_.value}):(0,Q.jsx)(Mu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(Ql,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Fe,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:9}),T(`encrypted`)]}),n&&(0,Q.jsxs)(Fe,{gap:4,tone:`danger`,title:Ul(T,n),children:[(0,Q.jsx)(Nu,{}),Hl(T,n)]}),e.git&&(0,Q.jsx)(Ru,{code:e.git,title:e.entry.isDirectory?Zl(T,e.git):Xl(T,e.git)}),e.repository&&(0,Q.jsxs)(Fe,{tone:`violet`,title:T(`git_repository`),children:[(0,Q.jsx)(ht,{size:9}),T(`git`)]}),e.cut&&(0,Q.jsxs)(Hu,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(at,{size:9}),T(`cut`)]}),s&&e.entry.linkTarget&&(0,Q.jsxs)(Wu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(an,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,Q.jsx)(Gu,{children:t.id===`tags`?(0,Q.jsx)(Ku,{onClick:t=>{t.stopPropagation(),S(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,Q.jsx)(qu,{$color:t,$ink:Sc(t),children:e},e)}):(0,Q.jsx)(Ju,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(Yu,{children:T(`broken`)}):t.id===`modified`?(0,Q.jsx)($,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)($,{value:e.entry.created}):Gl(t.id,e.entry,p,m,T)},t.id))]})}),mu=H.span`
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
`,hu=H.span`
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
`,gu=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,_u=H.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,vu=H.span`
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
`,yu=H(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,bu=H(_)`
    user-select: none;
`,xu=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Su=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Cu=H.div`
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
`,wu=H.button`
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
`,Tu=H.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Eu=H.div`
    flex: none;
`,Du=H.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Ou=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,ku=H.span`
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
`,Au=H.div`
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
`,ju=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Mu=H.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Nu(){return(0,Q.jsx)(P,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Pu=H.span`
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
`;function Fu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Iu(e){return`color-mix(in srgb, ${Fu(e)} 62%, var(--text-primary))`}function Lu(e,t){return`color-mix(in srgb, ${Fu(e)} ${t}%, transparent)`}function Ru({code:e,title:t,mark:n=!1}){let r=n?Vu:Bu;return(0,Q.jsx)(zu,{$mark:n,title:t,children:ql(e).map(t=>(0,Q.jsx)(r,{$tone:Jl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var zu=H.span`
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
`,Bu=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Lu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Lu(e,12)};
    color: ${({$tone:e})=>Iu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,Vu=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Lu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Lu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Iu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,Hu=H(Fe)`
    opacity: 0.85;
`,Uu=H.input`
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
`,Wu=H.span`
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
`,Gu=H.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ku=H.button`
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
`,qu=H.span`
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
`,Ju=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,Yu=H.span`
    color: #fca5a5;
`,Xu=H.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Zu=H.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Qu=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,$u=H.p`
    font-size: 13px;
    color: var(--text-muted);
`,ed=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,td=H.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${tn}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,nd=H.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,rd=H.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,id=H.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,ad=50,od=160;function sd({git:e}){let t=B(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[g,_]=(0,X.useState)(null),v=cd(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Ia(e,n,ad);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=(0,X.useCallback)(()=>s(!1),[]),C=(0,X.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);Se(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(hd,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?de(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(ht,{size:11}),(0,Q.jsx)(gd,{children:y}),v===`synced`&&(0,Q.jsx)(vd,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(Qe,{size:9})}),v===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(vd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(vd,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Q.jsx)(_d,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(yd,{children:e.changed})]}),o&&c&&(0,eo.createPortal)((0,Q.jsxs)(bd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(xd,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(ht,{size:12}),t(`git`)]}),(0,Q.jsx)(I,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsx)(Sd,{title:e.root,children:e.root}),(0,Q.jsxs)(Cd,{children:[(0,Q.jsxs)(wd,{title:y,children:[(0,Q.jsx)(ht,{size:10}),y]}),e.upstream&&(0,Q.jsxs)(Td,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(Ed,{$state:v,children:[v===`synced`&&(0,Q.jsx)(Qe,{size:9}),w]})]}),e.changed>0&&(0,Q.jsxs)(Dd,{children:[(0,Q.jsx)(Od,{}),de(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(kd,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(Ad,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(jd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-od&&C()},ref:r,children:[u.length===0&&!g&&(0,Q.jsx)(Vd,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(ud,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(Wd,{children:t(`git_loading_commits`)}),g&&(0,Q.jsxs)(Hd,{children:[(0,Q.jsx)(`span`,{children:g}),(0,Q.jsx)(Ud,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function cd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function ld(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function ud({commit:e}){let t=ld(e),n=t.slice(0,2);return(0,Q.jsxs)(Md,{children:[(0,Q.jsxs)(Nd,{children:[(0,Q.jsx)(Pd,{title:e.hash,children:e.short}),(0,Q.jsx)(Fd,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Id,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(Ld,{children:`·`}),(0,Q.jsx)($,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Rd,{children:[n.map(e=>(0,Q.jsx)(zd,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(Bd,{children:[`+`,t.length-n.length]})]})]})]})}function dd(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function fd(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var pd=`#58c982`,md=`#e7b341`,hd=H.button`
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
`,gd=H.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_d=H.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${dd(md)};
`,vd=H.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>dd(e===`synced`?pd:md)};
`,yd=H.span`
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
`,bd=H(we)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,xd=H(Me)`
    gap: 10px;
    padding: 10px 12px;
`,Sd=H.div`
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
`,Cd=H.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,wd=H.span`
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
`,Td=H.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ed=H.span`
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
`,Dd=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Od=H.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,kd=H.div`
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
`,Ad=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,jd=H(F)`
    flex: 1;
    padding: 0 6px;
`,Md=H.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Nd=H.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Pd=H.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Fd=H.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Id=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Ld=H.span`
    opacity: 0.6;
`,Rd=H.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,zd=H.span`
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
`,Bd=H.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Vd=H.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Hd=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Ud=H.button`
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
`,Wd=H.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Gd=1500,Kd=40;function qd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Jd(){let e=B(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||Bn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,Gd);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return Se(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Qd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)($d,{$busy:f.length>0,children:(0,Q.jsx)(Ht,{size:11})}),(0,Q.jsx)(ef,{children:h>9?`9+`:h})]}),i&&o&&(0,eo.createPortal)((0,Q.jsxs)(tf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Me,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(Ht,{size:12}),e(`background_tasks`),(0,Q.jsx)(Ee,{filled:!0,tone:`count`,children:h})]}),(0,Q.jsx)(I,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(F,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,Q.jsx)(Yd,{busy:!0,glyph:(0,Q.jsx)(sf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Q.jsx)(Yd,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Q.jsx)(Yd,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Q.jsx)(Yd,{glyph:(0,Q.jsx)(Ht,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Q.jsx)(Yd,{glyph:(0,Q.jsx)(Ut,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Q.jsx)(ff,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Yd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Q.jsxs)(nf,{children:[(0,Q.jsxs)(rf,{children:[(0,Q.jsxs)(af,{$active:r===`active`,children:[n,e]}),(0,Q.jsx)(of,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,Kd).map(e=>(0,Q.jsx)(Xd,{busy:i,path:e},e)),t.length>Kd&&(0,Q.jsxs)(df,{children:[`+`,t.length-Kd]})]})}function Xd({path:e,busy:t=!1}){let{name:n,parent:r}=qd(e);return(0,Q.jsxs)(cf,{$busy:t,title:e,children:[(0,Q.jsx)(lf,{children:n}),r&&(0,Q.jsx)(uf,{children:r})]})}var Zd=Qt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Qd=H.button`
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
`,$d=H.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,ef=H.span`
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
`,tf=H(we)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,nf=H.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${on}
`,rf=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,af=H(ze)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,of=H(Ee)`
    margin-left: auto;
`,sf=H.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Zd} 1.35s ease-in-out infinite;
`,cf=H.div`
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
`,lf=H.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uf=H.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,df=H.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ff=H.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,pf={},mf=!1,hf=new Set;function gf(e){pf=e;for(let e of hf)e()}async function _f(){let e=await li(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};gf(t)}function vf(){mf||(mf=!0,_f().catch(()=>void 0),V.on(e=>{e.type===`share.peers`&&_f().catch(()=>void 0)}))}function yf(e){return vf(),hf.add(e),()=>{hf.delete(e)}}var bf=()=>pf;function xf(){return(0,X.useSyncExternalStore)(yf,bf)}var Sf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Cf=`yafm://`,wf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Tf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Ef(e){return`${Cf}${e===`home`?`overview`:e}`}function Df(e){return Tf(e)?wf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Of(e){let t=e.trim();if(t.length===0)return null;if(!Tf(t))return t;let n=wf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Ef(n):null}function kf({location:e,size:t=13}){switch(Df(e)){case`home`:return(0,Q.jsx)(nn,{size:t});case`settings`:return(0,Q.jsx)(bt,{size:t});case`recycle`:return(0,Q.jsx)(ot,{size:t});case`gallery`:return(0,Q.jsx)(st,{size:t});default:return E(e)?(0,Q.jsx)(un,{size:t}):(0,Q.jsx)(st,{size:t})}}function Af(e){return o(e)}function jf(){let e=B(),t=xf();return n=>{let r=Df(n);return r?e(Sf[r]):b(n,t)??Af(n)}}function Mf({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=B(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);to({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(Nf,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:o(`extract_archive`)}),t>1&&(0,Q.jsx)(Vf,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,Q.jsxs)(Pf,{children:[(0,Q.jsx)(Ff,{children:o(`destination`)}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(Lf,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,Q.jsx)(Uf,{onClick:()=>void qr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,Q.jsxs)(Rf,{children:[(0,Q.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,Q.jsxs)(zf,{children:[(0,Q.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,Q.jsx)(Bf,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,Q.jsxs)(Rf,{children:[(0,Q.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,Q.jsxs)(zf,{children:[(0,Q.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,Q.jsx)(Bf,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,Q.jsxs)(Hf,{children:[(0,Q.jsx)(Uf,{onClick:i,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(Wf,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var Nf=H(Fi)`
    width: min(520px, 100%);
    padding: 18px;
`,Pf=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Ff=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,If=H.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,Lf=H(x)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Rf=H.label`
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 12px;
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;

    input {
        margin-top: 1px;
        accent-color: var(--accent-primary);
    }
`,zf=H.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,Bf=H.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Vf=H.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Hf=H(Y)`
    margin-top: 18px;
`,Uf=H(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Wf=H(xe)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Gf({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):f(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Yn(i),o=n?.startsWith(`builtin:`)?Ae(n,t):r??a,s=r===null?i===null?n!==null&&Ve(n):v(i):v(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??En().backgroundBlur,l=e?.backgroundSaturation??En().backgroundSaturation,u=e?.backgroundBrightness??En().backgroundBrightness;return(0,Q.jsx)(ye,{blur:c,brightness:u,saturation:l,url:o,video:s})}function Kf({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=B(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return to({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(Xf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:o(`protected_folder`)}),(0,Q.jsx)(Zf,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(Qf,{children:t.map(e=>(0,Q.jsxs)($f,{children:[(0,Q.jsx)(ep,{children:e.path}),(0,Q.jsx)(tp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(np,{children:qf(o,u,r??!1)}),(0,Q.jsx)(rp,{children:Jf(o,u)}),(0,Q.jsx)(ip,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(Re,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(ap,{disabled:c>0,onClick:a,type:`button`,children:c>0?Yf(o,u,c):Yf(o,u,0)})]})]})}),document.body)}function qf(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Jf(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Yf(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Xf=H(Fi)`
    width: min(560px, 100%);
`,Zf=H.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Qf=H.div`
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
`,$f=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ep=H.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,tp=H.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,np=H.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,rp=H.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,ip=H.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,ap=H(oe)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function op(){let e=B(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(ja(e=>new Promise(t=>{r.current=t,n(e)})),()=>ja(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return to({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(sp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:e(`notice`)}),(0,Q.jsx)(cp,{children:t}),(0,Q.jsx)(Y,{children:(0,Q.jsx)(Re,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var sp=H(Fi)`
    width: min(440px, 100%);
`,cp=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function lp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=B(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,eo.createPortal)((0,Q.jsxs)(up,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(hi).map(n=>(0,Q.jsx)(dp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:hi[n](16)},n)),(0,Q.jsx)(dp,{onClick:async()=>{let e=await ei(We);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(_t,{size:13})}),r&&(0,Q.jsx)(dp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(tt,{size:12})})]}),document.body)]})}var up=H.div`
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
    ${rn}
    transform-origin: top left;
`,dp=H.button`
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
`,fp=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function pp({request:e}){let t=B(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,X.useState)(`general`),[c,l]=(0,X.useState)(e.items[0]),[u,d]=(0,X.useState)(c.name),[f,p]=(0,X.useState)(wp(c,`ReadOnly`)),[m,h]=(0,X.useState)(wp(c,`Hidden`)),[g,_]=(0,X.useState)(wp(c,`Archive`)),[v,y]=(0,X.useState)(c.unixModeValue??0),[b,x]=(0,X.useState)(!1),[S,C]=(0,X.useState)(null),[w,ee]=(0,X.useState)(null),[T,te]=(0,X.useState)(!1),E=(0,X.useRef)(!1),[ne,ie]=(0,X.useState)(null),[ae,oe]=(0,X.useState)(0),[D,O]=(0,X.useState)(``),[se,ce]=(0,X.useState)([]),[k,le]=(0,X.useState)({}),[A,j]=(0,X.useState)(!1),[ue,de]=(0,X.useState)(!1),[fe,pe]=(0,X.useState)(!1),me=(0,X.useRef)(!1),M=r&&!c.error,he=r&&!c.directory&&!c.error,ge=M&&u.trim()!==c.name,_e=M&&i&&(f!==wp(c,`ReadOnly`)||m!==wp(c,`Hidden`)||!c.directory&&g!==wp(c,`Archive`)),ve=M&&!i&&v!==(c.unixModeValue??0),ye=M&&!i&&(ve||A&&c.directory),be=ne!==null&&!yp(se,ne.tags),N=ne!==null&&ae!==ne.rating,P=ne!==null&&D!==(ne.comment??``),xe=ne!==null&&!bp(k,ne.colors),F=be||N||P||xe,Se=ge||_e||ye||F,Ce=e=>{l(e),d(e.name),p(wp(e,`ReadOnly`)),h(wp(e,`Hidden`)),_(wp(e,`Archive`)),y(e.unixModeValue??0)},we=async()=>{if(!Se||b)return!0;x(!0),C(null);try{let e=c.path;if(ge){let n=await xr(e,u.trim());if(!n.ok)return C(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||ye){let n=await Mr({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?A:void 0});if(!n.ok)return C(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Ce(n.info),e=n.info.path)}if(F){if(!await hr({path:e,tags:be?se:void 0,rating:N?ae:void 0,comment:P?D:void 0,colors:xe?k:void 0}))return C(t(`could_not_change_the_properties`)),!1;ie({tags:[...se],rating:ae,comment:D.length>0?D:null,editable:!0,allTags:(ne?.allTags??[]).map(e=>({...e,color:k[e.name]??e.color})),colors:{...k}})}if(ge&&!_e&&!ve){let t=await mr(e);t&&Ce(t)}return!0}finally{x(!1)}},Te=()=>_r(),Ee=async()=>{await we()&&Te()};(0,X.useEffect)(()=>{a===`hashes`&&!E.current&&he&&(E.current=!0,te(!0),br(c.path).then(e=>ee(e),()=>ee({items:[]})).finally(()=>te(!1)))},[a,he,c.path]),(0,X.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,vr(c.path).then(e=>{e&&(ie(e),oe(e.rating),O(e.comment??``),ce(e.tags),le(e.colors))},()=>void 0))},[a,r,c.path]);let De=async()=>{let e=await mr(c.path);e&&Ce(e)},Oe=async e=>{if(pe(!1),!M)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=o(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await jn(n,r,i)?(l(e=>({...e,iconSource:i})),Qn()):C(t(`could_not_change_the_properties`))};return to({onCancel:_r,initialFocus:n}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Te()},children:(0,Q.jsxs)(Ep,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(Dp,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kp,{disabled:!M,onClick:()=>pe(e=>!e),title:M?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(Cp,{info:c})}),fe&&(0,Q.jsx)(lp,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void Oe(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,Q.jsxs)(Ap,{children:[(0,Q.jsx)(Mp,{"aria-label":t(`name`),disabled:!M,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ee()},spellCheck:!1,value:u}),(0,Q.jsx)(Np,{children:Sa(c.name,c.directory,c.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kp,{children:(0,Q.jsx)(st,{size:30})}),(0,Q.jsxs)(Ap,{children:[(0,Q.jsx)(jp,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(Np,{children:t(`selection`)})]})]})}),(0,Q.jsx)(Pp,{}),r&&(0,Q.jsxs)(Fp,{role:`tablist`,children:[(0,Q.jsx)(Ip,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(Ip,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,Q.jsx)(Ip,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(Ip,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(Lp,{children:[r?c.error?(0,Q.jsx)(Om,{children:c.error}):a===`general`?(0,Q.jsx)(mp,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:M,onRefresh:()=>void De(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,Q.jsx)(hp,{info:c,editable:M&&ne!==null,allTags:ne?.allTags??[],tags:se,colors:k,rating:ae,comment:D,onTags:ce,onColors:le,onRating:oe,onComment:O}):a===`hashes`?(0,Q.jsx)(gp,{hashes:w,hashing:T}):(0,Q.jsx)(_p,{info:c,mode:v,recursive:A,advanced:ue,onAdvanced:de,onRecursive:j,onChange:y}):(0,Q.jsx)(wm,{children:e.items.map(e=>(0,Q.jsxs)(Tm,{children:[(0,Q.jsx)(Em,{title:e.path,children:e.name}),(0,Q.jsx)(Dm,{children:e.error?e.error:e.directory?t(`folder`):re(e.size)})]},e.path))}),S&&(0,Q.jsx)(Om,{children:S})]}),(0,Q.jsx)(Pp,{}),(0,Q.jsxs)(km,{children:[i&&(0,Q.jsx)(jm,{onClick:()=>void fr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Am,{}),(0,Q.jsx)(Mm,{disabled:b,onClick:()=>void Ee(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Mm,{disabled:b,onClick:Te,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Mm,{disabled:b||!Se,onClick:()=>void we(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function mp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=B(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,Q.jsxs)(zp,{children:[(0,Q.jsxs)(Bp,{children:[(0,Q.jsx)(Vp,{children:u(`general`)}),(0,Q.jsx)(Hp,{onClick:o,title:u(`refresh`),type:`button`,children:(0,Q.jsx)(fn,{size:12})})]}),(0,Q.jsxs)(Rp,{children:[(0,Q.jsx)(xp,{label:u(`type`),value:Sa(e.name,e.directory,e.linkTarget,u)}),(0,Q.jsx)(xp,{label:u(`location`),value:d,wrap:!0}),(0,Q.jsx)(xp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:re(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(xp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(xp,{label:u(`size_on_disk`),value:re(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(xp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(xp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(xp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,Q.jsx)(xp,{label:u(`attributes`),value:(0,Q.jsxs)(pm,{children:[(0,Q.jsx)(Sp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,Q.jsx)(Sp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,Q.jsx)(Sp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,Q.jsx)(xp,{label:u(`attributes`),value:e.attributes.map(e=>Tp(u,e)).join(`, `)||`—`}),(0,Q.jsx)(xp,{label:u(`created`),value:(0,Q.jsx)(vp,{value:e.created})}),(0,Q.jsx)(xp,{label:u(`modified`),value:(0,Q.jsx)(vp,{value:e.modified})}),(0,Q.jsx)(xp,{label:u(`accessed`),value:(0,Q.jsx)(vp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(Wp,{children:[(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(`span`,{children:u(`free_space`)}),(0,Q.jsxs)(`span`,{children:[re(e.volumeFree),` / `,re(e.volumeTotal)]})]}),(0,Q.jsx)(je,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:pe(p),track:`var(--bg-input)`}),(0,Q.jsxs)(Kp,{children:[Math.round((1-p)*100),`%`]})]})]})}function hp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=B(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(zp,{children:[(0,Q.jsx)(Bp,{children:(0,Q.jsx)(Vp,{children:d(`details`)})}),(0,Q.jsxs)(Rp,{children:[(0,Q.jsx)(xp,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(xp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(xp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(xp,{label:d(`permissions`),value:(0,Q.jsx)(hm,{children:e.unixMode})})]}),(0,Q.jsxs)(qp,{children:[(0,Q.jsx)(Jp,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(Xp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(Zp,{children:[(0,Q.jsx)(tc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(Qp,{$color:n,$ink:Sc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(Qe,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(Yp,{children:[(0,Q.jsx)(tc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)($p,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(em,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(_t,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(qp,{children:[(0,Q.jsx)(Jp,{children:d(`rating`)}),(0,Q.jsx)(tm,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(nm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(Ze,{size:16})},e))})]}),(0,Q.jsxs)(qp,{children:[(0,Q.jsx)(Jp,{children:d(`comment`)}),(0,Q.jsx)(rm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function gp({hashes:e,hashing:t}){let n=B(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,Q.jsxs)(gm,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Om,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(Rp,{children:a.map(e=>(0,Q.jsx)(xp,{label:e.name,value:(0,Q.jsxs)(_m,{children:[(0,Q.jsx)(vm,{children:e.value}),(0,Q.jsx)(ym,{onClick:()=>void Di(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(pt,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(bm,{children:[(0,Q.jsx)(xm,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(Sm,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(Cm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function _p({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=B(),c=(0,X.useMemo)(()=>fp.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>fp.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=fp.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(zp,{children:[(0,Q.jsx)(Bp,{children:(0,Q.jsx)(Vp,{children:s(`permissions`)})}),(0,Q.jsxs)(Rp,{children:[(0,Q.jsx)(xp,{label:s(`permissions`),value:(0,Q.jsx)(hm,{children:c})}),e.owner&&(0,Q.jsx)(xp,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(xp,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(qp,{children:[(0,Q.jsx)(Jp,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(im,{children:[(0,Q.jsx)(am,{children:s(e)}),(0,Q.jsx)(om,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(qp,{children:[(0,Q.jsxs)(sm,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(cm,{children:[(0,Q.jsx)(um,{}),(0,Q.jsx)(um,{children:s(`read`)}),(0,Q.jsx)(um,{children:s(`write`)}),(0,Q.jsx)(um,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(lm,{children:[(0,Q.jsx)(um,{children:s(e)}),fp.filter(t=>t.group===e).map(e=>(0,Q.jsx)(um,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(qp,{children:(0,Q.jsx)(Sp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function vp({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa),r=n(e),i=T(e,t);return(0,Q.jsxs)(`span`,{children:[r,i!==r&&(0,Q.jsxs)(Up,{children:[` · `,i]})]})}function yp(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function bp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function xp({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(dm,{children:e}),(0,Q.jsx)(fm,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Sp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(mm,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Cp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ln(n),i=ir(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(Xr,{name:t.slice(5),size:30}):r?(0,Q.jsx)(Op,{alt:``,src:r}):i?(0,Q.jsx)(Op,{alt:``,src:i}):e.directory?(0,Q.jsx)(st,{size:30}):(0,Q.jsx)(en,{size:30})}function wp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Tp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Ep=H(Fi)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Dp=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Op=H.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,kp=H.button`    display: grid;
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
`,Ap=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,jp=H.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mp=H(y)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Np=H.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pp=H.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Fp=H.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Ip=H.button`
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
`,Lp=H.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Rp=H.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,zp=H.div`
    display: flex;
    flex-direction: column;
`,Bp=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Vp=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Hp=H.button`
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
`,Up=H.span`
    color: var(--text-muted);
`,Wp=H.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Gp=H.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Kp=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,qp=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Jp=H.div`
    color: var(--text-muted);
    font-size: 11px;
`,Yp=H.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Xp=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Zp=H.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Qp=H.button`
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
`,$p=H(y)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,em=H(Pe)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,tm=H.div`
    display: flex;
    gap: 2px;
`,nm=H.button`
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
`,rm=H.textarea`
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
`,im=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,am=H.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,om=H.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,sm=H.button`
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
`,cm=H.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,lm=H.div`
    display: contents;
`,um=H.div`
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
`,dm=H.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,fm=H.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,pm=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,mm=H.label`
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
`,hm=H.span`
    font-family: var(--font-mono);
`,gm=H.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,_m=H.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,vm=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,ym=H.button`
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
`,bm=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,xm=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,Sm=H(y)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Cm=H.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,wm=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Tm=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Em=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dm=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Om=H.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,km=H(Y)`
    align-items: center;
    padding: 10px 14px;
`,Am=H.div`
    flex: 1;
`,jm=H.button`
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
`,Mm=H(Re)`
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
`,Nm=`yafm.conflicts.last`;function Pm(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Fm({conflicts:e,move:t,defaultAction:r,remember:i,onResolve:a,title:o,subtitle:s}){let c=B(),l=(i?Pm(Ci(Nm)):null)??Pm(r),[u,d]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,X.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return to({onCancel:()=>a(null),initialFocus:f}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&a(null)},children:(0,Q.jsxs)(Lm,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(Rm,{children:[(0,Q.jsx)(zm,{children:o??c(`copy_conflicts`)}),(0,Q.jsx)(Bm,{children:s??(0,Q.jsxs)(Q.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(Km,{children:[(0,Q.jsx)(qm,{children:c(`apply_to_all`)}),(0,Q.jsx)(nh,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,Q.jsx)(nh,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,Q.jsx)(nh,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,Q.jsx)(Vm,{children:e.map(e=>{let t=u[e.source],r=e.targetModified>0&&e.sourceModified===e.targetModified,i=e.targetCreated>0&&e.sourceCreated===e.targetCreated,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,o=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(Hm,{children:[(0,Q.jsxs)(Um,{children:[(0,Q.jsxs)(Wm,{title:e.source,children:[(0,Q.jsx)(Im,{directory:e.directory,path:e.source}),(0,Q.jsx)(Jm,{children:e.name})]}),(0,Q.jsx)(Gm,{children:`→`}),(0,Q.jsxs)(Wm,{title:e.destination,children:[(0,Q.jsx)(Im,{directory:e.directory,path:e.destination}),(0,Q.jsx)(Jm,{children:e.name})]}),e.samePath?(0,Q.jsx)(Xm,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(Ym,{$older:!1,$newer:!1}):(0,Q.jsx)(Ym,{$older:a,$newer:o,children:c(a?`source_is_older`:o?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(Zm,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(Qm,{children:c(`source`)}),(0,Q.jsx)(Qm,{children:c(`destination`)}),(0,Q.jsxs)($m,{children:[c(`modified`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,Q.jsx)(eh,{$new:o,children:n(e.sourceModified)}),(0,Q.jsx)(eh,{$new:a,children:e.targetModified>0?n(e.targetModified):`—`}),(0,Q.jsxs)($m,{children:[c(`created`),i&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,Q.jsx)(eh,{$new:s,children:n(e.sourceCreated)}),(0,Q.jsx)(eh,{$new:l,children:e.targetCreated>0?n(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)($m,{children:c(`size`)}),(0,Q.jsx)(eh,{$new:e.sourceSize>e.targetSize,children:re(e.sourceSize)}),(0,Q.jsx)(eh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?re(e.targetSize):`—`})]})]}),(0,Q.jsxs)(th,{children:[(0,Q.jsx)(nh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,Q.jsx)(nh,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,Q.jsx)(nh,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(rh,{children:[(0,Q.jsx)(ih,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(ah,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(Xm,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(oh,{children:[(0,Q.jsx)(sh,{}),(0,Q.jsx)(ch,{onClick:()=>a(null),type:`button`,children:c(`cancel`)}),(0,Q.jsx)(lh,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(i&&t.size===1){let[e]=[...t];_i(Nm,e)}a(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function Im({path:e,directory:t}){let n=ir(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(st,{size:22}):(0,Q.jsx)(en,{size:22})}var Lm=H(Fi)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Rm=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,zm=H.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Bm=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Vm=H.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Hm=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Um=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Wm=H.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Gm=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Km=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,qm=H.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Jm=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ym=H.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Xm=H.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Zm=H.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Qm=H.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,$m=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,eh=H.span`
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
`,th=H.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,nh=H.button`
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
`,rh=H.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,ih=H(y)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,ah=H(Pe)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,oh=H(Y)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,sh=H.div`
    flex: 1;
`,ch=H(Re)`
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
`,lh=H(ch)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function uh(){let e=B(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Ji(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&V.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(bo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function dh(){let e=B(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(Na((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Na(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(to({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(fh,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:e(`archive_password`)}),(0,Q.jsx)(ph,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(mh,{title:t.archive,children:t.archive}),(0,Q.jsx)(hh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(gh,{children:[(0,Q.jsx)(Re,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(xe,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var fh=H(Fi)`
    width: min(430px, 100%);
`,ph=H.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,mh=H.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hh=H(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,gh=H(Y)`
    margin-top: 16px;
`;function _h({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=B(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(vh,{children:[(0,Q.jsx)(vt,{}),(0,Q.jsx)(yh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(bh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(xh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(Qe,{size:12})}),(0,Q.jsx)(xh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(dt,{size:12})}),(0,Q.jsx)(xh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(dt,{size:12})})]}),(0,Q.jsx)(Sh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(Sh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(Ch,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(lt,{size:12}):(0,Q.jsx)(nt,{size:12})}),(0,Q.jsx)(xh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(tt,{size:12})})]})}var vh=H.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${tn}
    color: var(--text-muted);
    ${Nt}
`,yh=H.input`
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
`,bh=H.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,xh=H.button`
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
`,Sh=H.button`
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
`,Ch=H(Sh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function wh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=B(),s=va(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,m]=(0,X.useState)([]),[h,g]=(0,X.useState)(0),[_,v]=(0,X.useState)(null),[y,b]=(0,X.useState)(null),x=xf(),C=(0,X.useRef)(null),w=(0,X.useRef)(null),ee=(0,X.useRef)(0),T=S(e),te=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==ee.current&&(ee.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&C.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},ne=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){m([]);return}let e=Oh(u);if(!e){m([]);return}let t=new AbortController,n=window.setTimeout(()=>{Mn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));m(i),g(0)},()=>{t.signal.aborted||m([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let re=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=w.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(Ph,{onPointerDown:e=>e.stopPropagation(),ref:w,children:[(0,Q.jsxs)(Rh,{children:[(0,Q.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),g(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),g(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(h,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?re(f[Math.min(h,f.length-1)],e.ctrlKey||e.metaKey):ne(e):e.key===`Escape`&&(f.length>0?m([]):l(!1))},ref:C,spellCheck:!1,value:u}),(0,Q.jsx)(p,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(tt,{size:12})}),(0,Q.jsx)(p,{$apply:!0,onClick:ne,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(Qe,{size:14})})]}),f.length>0&&_&&(0,eo.createPortal)((0,Q.jsx)(Fh,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:f.map((e,t)=>(0,Q.jsxs)(Ih,{$active:t===h,onClick:t=>re(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,Q.jsx)(Pc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(Lh,{children:e.name})]},e.path))}),document.body)]});let ie=t?[{label:t,path:e,icon:n}]:Th(e,te)??Dh(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(kh,{onClick:E,title:o(`click_to_type_a_path`),children:ie.map((t,n)=>(0,Q.jsxs)(Ah,{$last:n===ie.length-1,children:[n>0&&(0,Q.jsx)(Mh,{children:(0,Q.jsx)(dt,{size:9})}),(0,Q.jsxs)(Nh,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(jh,{children:(0,Q.jsx)(Ps,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(jh,{children:t.icon}),t.label]})]},t.path))}),y&&(0,Q.jsx)(Mi,{items:[{label:o(`open`),icon:(0,Q.jsx)(Et,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Di(y.path)},...Tf(y.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Br(y.path)},{label:o(`properties`),icon:(0,Q.jsx)(bt,{size:14}),onSelect:()=>void pr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function Th(e,t){let n=S(e);if(!n)return null;let r=Ie(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(et,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Eh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Dh(e,t){let n=Eh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>j(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Oh(e){if(Tf(e)||m(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var kh=H.div`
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
`,Ah=H.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,jh=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Mh=H.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Nh=H.button`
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
`,Ph=H.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Fh=H.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${tn}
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
`,Ih=H.button`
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
`,Lh=H.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rh=H(L)`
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
`;function zh({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:u=[],asideRef:d,onNavigate:f,onOpenView:p}){let[m,h]=(0,X.useState)([]),g=B(),[_,v]=(0,X.useState)(null),y=va();(0,X.useEffect)(()=>{On().then(e=>{v(e),h(ni(e,o).filter(e=>e.pinned))},()=>{v(null),h([])})},[s,o]),(0,X.useEffect)(()=>{if(!V.available)return;let e=m.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return V.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>V.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[m,o]);let b=a===`files`;return(0,Q.jsxs)(qh,{ref:d,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(Jh,{children:[!l.includes(`home`)&&(0,Q.jsxs)($h,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>p(`home`,ai(e)),title:g(`overview`),type:`button`,children:[(0,Q.jsx)(Pt,{}),(0,Q.jsx)(tg,{children:g(`overview`)})]}),!l.includes(`recycle`)&&(0,Q.jsxs)($h,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>p(`recycle`,ai(e)),title:g(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(ot,{}),(0,Q.jsx)(tg,{children:g(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,Q.jsxs)($h,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>p(`gallery`,ai(e)),title:g(`gallery`),type:`button`,children:[(0,Q.jsx)(Tt,{}),(0,Q.jsx)(tg,{children:g(`gallery`)})]}),!l.includes(`history`)&&(0,Q.jsxs)($h,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>p(`history`,ai(e)),title:g(`history`),type:`button`,children:[(0,Q.jsx)(Ut,{}),(0,Q.jsx)(tg,{children:g(`history`)})]})]}),m.filter(e=>!u.includes(e.kind)).map(a=>(0,Q.jsxs)(Xh,{children:[(0,Q.jsxs)($h,{as:`div`,$active:!1,children:[(0,Q.jsx)(eg,{children:(0,Q.jsx)(Gr,{panel:a,size:16})}),(0,Q.jsx)(tg,{children:g(a.title)})]}),(0,Q.jsx)(Zh,{children:(0,Q.jsxs)(Qh,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Kr(a,e,_).map(e=>(0,Q.jsxs)($h,{$active:b&&j(i,e.path),"data-sidebar-active":b&&j(i,e.path)?`true`:void 0,onClick:t=>f(e.path,ai(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Ps,{place:e}),(0,Q.jsx)(tg,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ya(y,e.path);return(0,Q.jsxs)($h,{$active:b&&j(i,e.path),onClick:t=>e.isDirectory?f(e.path,ai(t)):void sr(e.path),title:e.path,type:`button`,children:[t&&y.useIcons?(0,Q.jsx)(Ps,{place:t}):(0,Q.jsx)(Pc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(tg,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,Q.jsx)(Hh,{historyVersion:c,onNavigate:f}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)($h,{$active:b&&j(i,e.name),onClick:t=>f(e.name,ai(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(rt,{}),(0,Q.jsxs)(tg,{children:[le(e),(0,Q.jsxs)(ng,{children:[re(e.freeSpace),` free`]}),(0,Q.jsx)(rg,{duration:130,ratio:t,tone:pe(t)})]})]},e.name)}),a.kind===`favorites`&&(0,Q.jsx)(Wh,{favorites:_?.favorites??[],onNavigate:f}),a.kind===`share`&&(0,Q.jsx)(Uh,{onNavigate:f}),a.kind===`folder`&&(0,Q.jsx)(Gh,{onNavigate:f,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,Q.jsx)(Yh,{children:(0,Q.jsxs)($h,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>p(`settings`,ai(e)),title:g(`settings`),type:`button`,children:[(0,Q.jsx)(bt,{}),(0,Q.jsx)(tg,{children:g(`settings`)})]})})]})}var Bh=10,Vh=40;function Hh({historyVersion:e=0,onNavigate:t}){let n=B(),[r,i]=(0,X.useState)(null),a=va();return(0,X.useEffect)(()=>{Hn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ya(a,e.path);return(0,Q.jsxs)($h,{$active:!1,onClick:n=>t(e.path,ai(n)),title:de(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Ps,{place:r}):(0,Q.jsx)(Pc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(tg,{children:r?.name||e.name})]},e.path)})}function Uh({onNavigate:e}){let t=B(),[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{li().then(r,()=>r([]))},[]),(0,X.useEffect)(()=>V.on(e=>{e.type===`share.peers`&&li().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)($h,{as:`div`,$active:!1,children:(0,Q.jsx)(tg,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)($h,{$active:!1,onClick:r=>e(Ie(t.id,n.id),ai(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(et,{size:16}),(0,Q.jsxs)(tg,{children:[n.name,(0,Q.jsx)(ng,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Wh({favorites:e,onNavigate:t}){let n=B(),r=va();return e.length===0?(0,Q.jsx)($h,{as:`div`,$active:!1,children:(0,Q.jsx)(tg,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=ya(r,e.path);return(0,Q.jsxs)($h,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ai(n)):void sr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Ps,{place:n}):(0,Q.jsx)(Pc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(tg,{children:n?.name||e.name})]},e.path)})})}function Gh({path:e,onNavigate:t}){let[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(r(null),er(e,!1).then(r,()=>r(null)))},[e]),(0,X.useEffect)(()=>{if(e&&V.available)return Ji(`fs.changed`,t=>{typeof t?.path==`string`&&j(t.path,e)&&er(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,Bh),o=i.filter(e=>!e.isDirectory).slice(0,Vh);return(0,Q.jsxs)(Q.Fragment,{children:[a.map(e=>(0,Q.jsx)(Kh,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,Q.jsx)(Kh,{entry:e,onNavigate:t},e.fullPath))]})}function Kh({entry:e,onNavigate:t}){let n=va(),r=ya(n,e.fullPath);return(0,Q.jsxs)($h,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ai(n)):void sr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Ps,{place:r}):(0,Q.jsx)(Pc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(tg,{children:r?.name||e.name})]})}var qh=H.aside`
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

    &:not(:hover):not(:focus-within) ${()=>ng},
    &:not(:hover):not(:focus-within) ${()=>rg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Jh=H.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Yh=H(Jh)`
    margin-top: auto;
`,Xh=H.div`
    display: flex;
    flex-direction: column;
`,Zh=H.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${qh}:hover ${Xh}:hover > &,
    ${qh}:focus-within ${Xh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Qh=H.div`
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
`,$h=H.button`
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
`,eg=H.span`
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
`,tg=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ng=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,rg=H(je)`
    margin-top: 1px;
`;function ig({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=B(),o=jf(),s=(0,X.useRef)(null),c=r;return Se(s,()=>c(!1),{enabled:n}),(0,Q.jsxs)(ag,{ref:s,children:[(0,Q.jsx)(_e,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(Xe,{size:15})}),n&&(0,Q.jsxs)(we,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Me,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(Xe,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(I,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),e.length===0?(0,Q.jsx)(ug,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(F,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Df(n);return(0,Q.jsxs)(og,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(kf,{location:n}),(0,Q.jsxs)(sg,{children:[(0,Q.jsx)(cg,{children:o(n)}),(0,Q.jsx)(lg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var ag=H.div`
    position: relative;
    display: flex;
`,og=H.button`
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
`,sg=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,cg=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lg=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ug=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function dg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=B(),l=(0,X.useRef)(null),u=s;return Se(l,()=>u(!1),{enabled:o}),(0,Q.jsxs)(pg,{ref:l,children:[(0,Q.jsx)(_e,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Q.jsx)(ut,{size:15})}),o&&(0,Q.jsxs)(we,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Q.jsxs)(Me,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(ut,{size:12}),c(`all_tabs`)]}),(0,Q.jsx)(I,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(F,{children:[(0,Q.jsx)(mg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Q.jsxs)(hg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(gg,{children:(0,Q.jsx)(fg,{tab:e})}),(0,Q.jsxs)(_g,{children:[(0,Q.jsxs)(vg,{children:[e.pinned&&(0,Q.jsx)(yg,{children:(0,Q.jsx)(Ot,{size:9})}),e.title]}),(0,Q.jsxs)(xg,{children:[n&&(0,Q.jsxs)(Sg,{children:[(0,Q.jsx)(Cg,{$color:n.color}),n.name]}),(0,Q.jsx)(bg,{children:e.path})]})]})]},e.id)}),(0,Q.jsx)(mg,{children:c(`saved_groups`)}),n.length===0?(0,Q.jsx)(Tg,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Q.jsxs)(hg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Q.jsx)(gg,{children:(0,Q.jsx)(wg,{$color:e.color})}),(0,Q.jsxs)(_g,{children:[(0,Q.jsx)(vg,{children:e.name}),(0,Q.jsx)(bg,{children:de(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Q.jsxs)(Eg,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Q.jsx)(Ut,{size:14}),c(`history`)]})]})]})}function fg({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(nn,{size:13});case`settings`:return(0,Q.jsx)(bt,{size:13});case`recycle`:return(0,Q.jsx)(ot,{size:13});case`gallery`:return(0,Q.jsx)(Tt,{size:13});case`history`:return(0,Q.jsx)(Ut,{size:13});default:return e.archive?(0,Q.jsx)(un,{size:13}):(0,Q.jsx)(st,{size:13})}}var pg=H.div`
    position: relative;
    display: flex;
`,mg=H.span`
    padding: 9px 12px 5px;
    ${He}
    font-size: 9px;
`,hg=H.button`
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
`,gg=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,_g=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,vg=H.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,bg=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xg=H.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Sg=H.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Cg=H.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,wg=H.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Tg=H.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Eg=H.button`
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
`,Dg=H.span`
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
`;function Og({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=B(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Se(s,()=>i(!1),{enabled:r}),(0,Q.jsxs)(Ag,{ref:s,children:[(0,Q.jsxs)(jg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?de(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Q.jsx)(Ht,{size:13}),l>0&&(0,Q.jsx)(Dg,{children:l>9?`9+`:l})]}),r&&(0,Q.jsxs)(we,{$maxHeight:`396px`,$width:`348px`,children:[(0,Q.jsxs)(Mg,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(Ht,{size:12}),o(`status_center`)]}),(0,Q.jsxs)(Ng,{children:[(0,Q.jsx)(Pg,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Q.jsx)(I,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]})]}),e.length===0?(0,Q.jsx)(Fg,{children:o(`no_operations_yet`)}):(0,Q.jsx)(F,{$padding:`4px`,children:e.map(e=>(0,Q.jsx)(kg,{onCancel:n,task:e},e.id))})]})]})}function kg({task:e,onCancel:t}){let n=B(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Q.jsxs)(Ig,{children:[(0,Q.jsxs)(Lg,{children:[(0,Q.jsx)(Rg,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(Qe,{size:10}):e.state===`failed`?(0,Q.jsx)(tt,{size:10}):(0,Q.jsx)(P,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Q.jsx)(zg,{title:e.label,children:e.label}),s&&(0,Q.jsx)(Bg,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Q.jsxs)(Bg,{children:[re(e.bytesDone),` / `,re(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(Bg,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Q.jsx)(Vg,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Q.jsx)(tt,{size:9})})]}),o&&(0,Q.jsx)(Hg,{children:(0,Q.jsx)(Ug,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Q.jsx)(Wg,{children:e.error})]})}var Ag=H.div`
    position: relative;
    display: flex;
`,jg=H(_e)`
    position: relative;
`,Mg=H(Me)`
    gap: 10px;
`,Ng=H.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Pg=H.button`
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
`,Fg=H.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Ig=H.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${Xt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Lg=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Rg=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,zg=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bg=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Vg=H.button`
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
`,Hg=H.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Ug=H.div`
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
`,Wg=H.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Gg(){if(!V.available)return[];try{return(await Sn.readBlock(`/history`)).rows.map(e=>{let t=qg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await V.request(`fs.history.list`)).entries}}async function Kg(e){return V.available?(await V.request(`fs.history.undoTo`,{id:e})).ok:!1}function qg(e){return typeof e==`string`?e:``}function Jg({open:e,onOpenChange:t,shortcut:n=``}){let r=B(),[i,a]=(0,X.useState)([]),[o,s]=(0,X.useState)(!1),c=(0,X.useRef)(null),l=t,u=()=>void Gg().then(a,()=>a([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),Se(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await Kg(e),u()}finally{s(!1)}};return(0,Q.jsxs)(Zg,{ref:c,children:[(0,Q.jsx)(_e,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)(Ut,{size:14})}),e&&(0,Q.jsxs)(we,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Me,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)(Ut,{size:12}),r(`history`)]}),(0,Q.jsx)(I,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),i.length===0?(0,Q.jsx)(a_,{children:r(`no_operations_yet`)}):(0,Q.jsx)(F,{children:i.map(e=>(0,Q.jsxs)(Qg,{children:[(0,Q.jsxs)($g,{children:[(0,Q.jsxs)(e_,{children:[(0,Q.jsx)(Xg,{label:e.label}),Yg(r,e.label)]}),(0,Q.jsx)(t_,{children:ke(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(n_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(r_,{children:(0,Q.jsx)(i_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Yg(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Xg({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(ot,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(pt,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(dn,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(un,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(_t,{size:13}):(0,Q.jsx)(Et,{size:13})}var Zg=H.div`
    position: relative;
    display: flex;
`,Qg=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,$g=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,e_=H.span`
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
`,t_=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,n_=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,r_=H.div`
    display: flex;
    justify-content: flex-end;
`,i_=H(Pe)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,a_=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,o_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(o_||{}),s_=[0,1],c_=[1,0],l_=[2,3],u_=[3,2],d_={L:s_,M:c_,Q:l_,H:u_},f_=/^\d*$/,p_=/^[A-Z0-9 $%*+./:-]*$/,m_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,h_=1,g_=40,__=3,v_=3,y_=40,b_=10,x_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],S_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],C_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<h_||e>g_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,o_.Timing),this.setFunctionModule(e,6,e%2==0,o_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,T_(r,e));this.setFunctionModule(8,7,T_(r,6)),this.setFunctionModule(8,8,T_(r,7)),this.setFunctionModule(7,8,T_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,T_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,T_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,T_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=T_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,o_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,o_.Alignment)}setFunctionModule(e,t,n,r=o_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==B_(t,n))throw RangeError(`Invalid argument`);let r=S_[n[0]][t],i=x_[n[0]][t],a=Math.floor(z_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=V_(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=H_(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(z_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=T_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=__:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*y_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*y_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=__:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*y_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*y_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=v_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*b_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function w_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function T_(e,t){return!!(e>>>t&1)}var E_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},D_=[1,10,12,14],O_=[2,9,11,13],k_=[4,8,16,16];function A_(e,t){return e[Math.floor((t+7)/17)+1]}function j_(e){let t=[];for(let n of e)w_(n,8,t);return new E_(k_,e.length,t)}function M_(e){if(!F_(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);w_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new E_(D_,e.length,t)}function N_(e){if(!I_(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=m_.indexOf(e.charAt(n))*45;r+=m_.indexOf(e.charAt(n+1)),w_(r,11,t)}return n<e.length&&w_(m_.indexOf(e.charAt(n)),6,t),new E_(O_,e.length,t)}function P_(e){return e===``?[]:F_(e)?[M_(e)]:I_(e)?[N_(e)]:[j_(R_(e))]}function F_(e){return f_.test(e)}function I_(e){return p_.test(e)}function L_(e,t){let n=0;for(let r of e){let e=A_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function R_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function z_(e){if(e<h_||e>g_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function B_(e,t){return Math.floor(z_(e)/8)-x_[t[0]][e]*S_[t[0]][e]}function V_(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=U_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=U_(n,2)}return t}function H_(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=U_(t,e))}return n}function U_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function W_(e,t,n=1,r=40,i=-1,a=!0){if(!(h_<=n&&n<=r&&r<=g_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=B_(o,t)*8,i=L_(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[c_,l_,u_])a&&s<=B_(o,e)*8&&(t=e);let c=[];for(let t of e){w_(t.mode[0],4,c),w_(t.numChars,A_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=B_(o,t)*8;w_(0,Math.min(4,l-c.length),c),w_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)w_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new C_(o,t,u,i)}function G_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?P_(e):Array.isArray(e)?[j_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=W_(c,d_[n],i,a,o,r),u=K_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function K_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=o_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function q_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function J_(e,t={}){let n=G_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${q_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${q_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function Y_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=B(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||fi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),Se(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>j(t.path,e))??!1;return(0,Q.jsxs)(X_,{ref:l,children:[(0,Q.jsxs)(Z_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,Q.jsx)(et,{size:15}),a&&a.shares.length>0&&(0,Q.jsx)(Dg,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,Q.jsxs)(we,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Q.jsxs)(Me,{children:[(0,Q.jsxs)(Ce,{children:[(0,Q.jsx)($e,{size:12}),i(`share`)]}),(0,Q.jsx)(I,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(F,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Q.jsxs)(Q_,{children:[(0,Q.jsx)(St,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,Q.jsx)(rv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,Q.jsx)(iv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,Q.jsxs)(av,{children:[(0,Q.jsxs)(ov,{children:[(0,Q.jsx)(sv,{title:e.path,children:e.name}),(0,Q.jsx)(lv,{disabled:s,onClick:()=>void d(()=>ci(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsx)(cv,{title:e.path,children:e.path}),(0,Q.jsxs)(uv,{children:[(0,Q.jsxs)(dv,{$active:e.mode===`client`,onClick:()=>void d(()=>gi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(St,{size:11}),i(`app`)]}),(0,Q.jsxs)(dv,{$active:e.mode===`web`,onClick:()=>void d(()=>gi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(Ye,{size:11}),i(`web`)]})]})]},e.id)),(0,Q.jsxs)(fv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>pi(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(_t,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,Q.jsxs)(pv,{children:[(0,Q.jsxs)(mv,{children:[(0,Q.jsx)(Ye,{size:12}),i(`browser_access`)]}),(0,Q.jsxs)(ev,{children:[(0,Q.jsx)(tv,{children:a.urls.map(e=>(0,Q.jsx)(hv,{onClick:()=>void ct(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,Q.jsx)($_,{value:a.preferredUrl})]}),(0,Q.jsx)(rv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var X_=H.div`
    position: relative;
    display: flex;
`,Z_=H(_e)`
    position: relative;
`,Q_=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${on}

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
`;function $_({value:e}){let t=B(),n=(0,X.useMemo)(()=>J_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(nv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var ev=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,tv=H.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,nv=H.div`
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
`,rv=H.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,iv=H.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,av=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${on}
`,ov=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,sv=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cv=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lv=H.button`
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
`,uv=H.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,dv=H.button`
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
`,fv=H.button`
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
`,pv=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,mv=H.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,hv=H.button`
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
`,gv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),_v=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),vv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),yv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),bv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),xv=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Sv({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:ee,shortcuts:T,currentFolder:te,groups:E=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:ie,onGroupContextMenu:ae,onTabSelect:oe,onReorderGroup:D,onReorderToEnd:O,onReorderGroupToEnd:se,savedGroups:ce=[],onRestoreSavedGroup:k,onOpenHistory:le}){let A=B(),j=sn(),ue=U(),[de,fe]=(0,X.useState)({left:!1,right:!1}),[pe,me]=(0,X.useState)(null),[M,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),[ve,ye]=(0,X.useState)(null),[be,N]=(0,X.useState)(`before`),[P,xe]=(0,X.useState)(null),[F,Se]=(0,X.useState)(null),Ce=(0,X.useRef)(null),we=(0,X.useRef)(null),Te=(0,X.useRef)(null),Ee=e.find(e=>e.id===t)?.kind,De=Ee===`files`||Ee===`recycle`||Ee===`gallery`,Oe=(0,X.useCallback)(()=>{let e=we.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{Oe();let e=we.current;if(!e)return;let t=new ResizeObserver(Oe);return t.observe(e),()=>t.disconnect()},[Oe,e.length]),(0,X.useEffect)(()=>()=>{Ce.current&&window.clearTimeout(Ce.current.timer)},[]),(0,X.useEffect)(()=>{Te.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let ke=e=>we.current?.scrollBy({left:e,behavior:`smooth`}),Ae=()=>{Ce.current&&window.clearTimeout(Ce.current.timer),Ce.current=null,ye(null)},je=(0,X.useRef)(void 0),Me=()=>{window.clearTimeout(je.current),je.current=void 0,_e(null)},Ne=()=>{P||(window.clearTimeout(je.current),je.current=window.setTimeout(()=>_e(null),160))},Pe=()=>{window.clearTimeout(je.current),je.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(je.current),[]),(0,X.useEffect)(()=>{ge&&!E.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[E,ge]);let I=e=>e.groupId?E.find(t=>t.id===e.groupId):void 0,L=[],Ie=new Map;for(let n of e){let e=I(n);if(!e){L.push({kind:`tab`,tab:n});continue}let r=Ie.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Ie.set(e.id,r),L.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Re=e=>(0,Q.jsxs)(zv,{$active:e.id===t,$dragging:pe===e.id,$dropTarget:ve===e.id,$dropAfter:be===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Lc(t.dataTransfer)||!Cv(e)||(t.preventDefault(),Ce.current?.id===e.id))return;Ae(),ye(e.id);let n=window.setTimeout(()=>{i(e.id),Ce.current=null},500);Ce.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Ce.current?.id===e.id||ve===e.id)&&Ae()},onDragEnd:()=>{me(null),Ae()},onDragOver:t=>{if(M||pe){if(e.id!==pe&&e.groupId!==M){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ve!==e.id||be!==r)&&(ye(e.id),N(r))}t.preventDefault()}else Lc(t.dataTransfer)&&Cv(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(M)D?.(M,e.id,r),he(null);else if(pe)s(pe,e.id,r,e.groupId??null);else if(Cv(e)&&Lc(t.dataTransfer)){let{paths:n,move:r}=Rc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),Ae()},onClick:t=>{oe?oe(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ie?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Te:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(wv,{tab:e}),!e.pinned&&(0,Q.jsx)(Bv,{children:e.title}),!e.pinned&&e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Vv,{children:`|`}),(0,Q.jsx)(Tv,{place:e.partner.place}),(0,Q.jsx)(Bv,{children:e.partner.title})]}),!e.pinned&&(0,Q.jsx)(Hv,{"data-shortcut":Jr(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:A(`close_tab`),children:(0,Q.jsx)(vv,{})})]},e.id),ze={onDragOver:e=>{(pe||M)&&e.preventDefault()},onDrop:e=>{(pe||M)&&(e.preventDefault(),M?(se?.(M),he(null)):pe&&(O?.(pe),me(null),Ae()))}};return(0,Q.jsxs)(Ev,{children:[(0,Q.jsx)(Dv,{children:(0,Q.jsx)(St,{size:19})}),(0,Q.jsxs)(Ov,{children:[de.left&&(0,Q.jsx)(Rv,{onClick:()=>ke(-180),title:A(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(gv,{})}),(0,Q.jsx)(kv,{"data-scrollbar":`none`,onScroll:Oe,onWheel:e=>{let t=we.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:we,children:L.map(t=>t.kind===`group`?(0,Q.jsxs)(Av,{$color:t.group.color,children:[(0,Q.jsxs)(jv,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Me(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Me(),ae?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(M&&M!==t.group.id||pe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(M){if(M===t.group.id)return;n.preventDefault(),o&&D?.(M,o.id,a),he(null)}else pe&&!r.some(e=>e.id===pe)&&(n.preventDefault(),o&&s(pe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Ne,title:t.group.collapsed?A(`expand_group`):A(`collapse_group`),type:`button`,children:[(0,Q.jsx)(Mv,{style:{background:t.group.color}}),(0,Q.jsx)(Nv,{children:t.group.name}),(0,Q.jsx)(Pv,{children:t.group.count}),(0,Q.jsx)(Fv,{$collapsed:t.group.collapsed,children:(0,Q.jsx)(_v,{})})]}),t.tabs.map(Re)]},`group-${t.group.id}`):Re(t.tab))}),de.right&&(0,Q.jsx)(Rv,{onClick:()=>ke(180),title:A(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(_v,{})}),(0,Q.jsx)(Wv,{"data-shortcut":Jr(T.newTab),onClick:o,title:A(`new_tab`),type:`button`,children:(0,Q.jsx)(_t,{size:13})}),(0,Q.jsx)(Uv,{...ze})]}),ge&&(()=>{let t=E.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,eo.createPortal)((0,Q.jsx)(Iv,{onPointerEnter:Pe,onPointerLeave:Ne,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,Q.jsxs)(Lv,{$drop:F?.id===e.id?F.after?`after`:`before`:null,$dragging:P===e.id,draggable:!0,onClick:()=>{Me(),i(e.id)},onDragEnd:()=>{xe(null),Se(null)},onDragOver:t=>{if(!P||P===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(F?.id!==e.id||F.after!==r)&&Se({id:e.id,after:r}),Pe()},onDragStart:t=>{xe(e.id),t.dataTransfer.effectAllowed=`move`,Pe()},onDrop:n=>{if(!P||P===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(P,e.id,n.clientY>r.top+r.height/2,t.id),xe(null),Se(null),Pe()},type:`button`,children:[(0,Q.jsx)(wv,{tab:e}),(0,Q.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Q.jsx)(Gv,{...ue,...ze}),(0,Q.jsxs)(Kv,{children:[(0,Q.jsx)(Jv,{$active:b,"data-shortcut":Jr(T.splitView),disabled:!x,onClick:S,title:A(b?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(ft,{size:15})}),(0,Q.jsx)(Jv,{$active:C,"data-shortcut":Jr(T.detailsPanel),disabled:!w,onClick:ee,title:A(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(zt,{size:15})}),(0,Q.jsxs)(qv,{$active:v,"data-shortcut":Jr(T.fileTray),onClick:y,title:A(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)($t,{size:14}),_>0&&(0,Q.jsx)(Dg,{children:_>9?`9+`:_})]}),(0,Q.jsx)(dg,{tabs:e,groups:E,savedGroups:ce,onSelect:e=>i(e),onRestoreGroup:e=>k?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Q.jsx)(ig,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Jr(T.closedTabsPanel)}),(0,Q.jsx)(Jg,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Jr(T.historyPanel)}),(0,Q.jsx)(Y_,{currentFolder:te,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Jr(T.sharePanel)}),(0,Q.jsx)(Og,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Jr(T.statusCenter)}),(0,Q.jsx)(Le,{...l,disabled:!De,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Jr(T.viewMenu)}),(0,Q.jsx)(Yv,{onClick:j.minimize,title:A(`minimize`),type:`button`,children:(0,Q.jsx)(yv,{})}),(0,Q.jsx)(Yv,{onClick:j.toggleMaximize,title:j.maximized?A(`restore`):A(`maximize`),type:`button`,children:j.maximized?(0,Q.jsx)(xv,{}):(0,Q.jsx)(bv,{})}),(0,Q.jsx)(Xv,{onClick:j.close,title:A(`close`),type:`button`,children:(0,Q.jsx)(vv,{})})]})]})}function Cv(e){return e.kind===`files`&&(!E(e.path)||w(e.path))}function wv({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(nn,{size:13});case`settings`:return(0,Q.jsx)(bt,{size:13});case`recycle`:return(0,Q.jsx)(ot,{size:13});default:return e.archive?(0,Q.jsx)(un,{size:13}):(0,Q.jsx)(Tv,{place:e.place})}}function Tv({place:e}){return e?(0,Q.jsx)(Ps,{place:e,size:13}):(0,Q.jsx)(st,{size:13})}var Ev=H.header`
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
`,Dv=H.span`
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
`,Ov=H.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,kv=H.div`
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
`,Av=H.div`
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
`,jv=H.button`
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
`,Mv=H.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,Nv=H.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pv=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Fv=H.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Iv=H.div`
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
    ${rn}
`,Lv=H.button`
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
`,Rv=H.button`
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
`,zv=H.button`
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
`,Bv=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vv=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Hv=H.span`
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
`,Uv=H.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Wv=H.button`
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
`,Gv=H.div`
    flex: 1;
    min-width: 28px;
`,Kv=H.div`
    display: flex;
    flex-shrink: 0;
`,qv=H.button`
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
`,Jv=H.button`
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
`,Yv=H.button`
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
`,Xv=H(Yv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Zv(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,eo.createPortal)((0,Q.jsx)(Qv,{tooltip:e}),document.body):null}function Qv({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)($v,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(ey,{children:e.text}),e.shortcut&&(0,Q.jsx)(ty,{children:e.shortcut})]})}var $v=H.div`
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
    ${Xt}
`,ey=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,ty=H.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ny=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function ry(e){return`"${e.replaceAll(`"`,``)}"`}function iy(e){let t=document.documentElement.style;for(let n of ny){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${ry(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function ay(){return V.available?(await V.request(`app.fonts`)).fonts??[]:[]}var oy=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],sy=`yafm.recycle.columns`,cy=`yafm.recycle.preview`,ly=`yafm.recycle.mode`,uy=`yafm.recycle.gridSize`,dy=`yafm.recycle.iconSize`;function fy(){let e=Ci(sy),t=oy.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function py(e){_i(sy,e)}function my(){return Ci(cy)??!0}function hy(e){_i(cy,e)}function gy(){return Ci(ly)===`grid`?`grid`:`list`}function _y(e){_i(ly,e)}function vy(){return yi(uy,148)}function yy(e){Si(uy,e)}function by(){return yi(dy,18)}function xy(e){Si(dy,e)}function Sy({deviceName:t,code:n,onAccept:r,onReject:i}){let a=B(),o=(0,X.useRef)(null);return to({onCancel:i,onConfirm:r,initialFocus:o}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:4500,children:(0,Q.jsxs)(Cy,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(wy,{children:[(0,Q.jsx)(et,{size:15}),a(`pair_for_sharing`)]}),(0,Q.jsx)(Ty,{children:a(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:t})}),(0,Q.jsx)(Ey,{children:n}),(0,Q.jsx)(Dy,{children:a(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Oy,{children:[(0,Q.jsx)(e,{onClick:i,type:`button`,children:a(`reject`)}),(0,Q.jsx)(ky,{onClick:r,ref:o,type:`button`,children:a(`accept`)})]})]})}),document.body)}var Cy=H(Fi)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,wy=H(Pi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Ty=H.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Ey=H.div`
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
`,Dy=H.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Oy=H(Y)`
    margin-top: 4px;
`,ky=H(xe)`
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
`,Ay=new Map;function jy(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function My(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Ny(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=jy(e,t);if(r.length===0)return;let i=Ay.get(n);i||(i=new Map,Ay.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Py(e){Ay.delete(e)}function Fy(e,t){let n=Ay.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=My(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Iy=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Ly(e){return e?e instanceof HTMLInputElement?!Iy.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Ry(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Ly(t))return t;return null}function zy(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function By(e){e.focus(),document.execCommand(`delete`)}function Vy(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function Hy(){let e=B(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Ry(e.target)??Ry(document.activeElement),r=t?zy(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,Q.jsx)(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{Di(t.text),r&&By(r)}},{label:e(`copy`),icon:(0,Q.jsx)(pt,{size:14}),disabled:!i,onSelect:()=>void Di(t.text)},{label:e(`paste`),icon:(0,Q.jsx)(It,{size:14}),onSelect:()=>void na().then(e=>{r&&e&&Vy(r,e)})}]:[{label:e(`copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Di(t.text)}];return(0,Q.jsx)(Mi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Uy=H.button`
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
`,Wy=H.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Gy=`modulepreload`,Ky=function(e){return`/`+e},qy={},Jy=function(e){return e.pathname.endsWith(`.css`)},Yy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Xy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ky(t,n);let r=s(t),i=Jy(r);return Yy(qy,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Gy,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Zy=(0,X.lazy)(()=>Xy(()=>import(`./OverviewView-CBdtxjXy.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),Qy=(0,X.lazy)(()=>Xy(()=>import(`./SettingsView-Blvz4x8q.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),$y=(0,X.lazy)(()=>Xy(()=>import(`./GalleryView-HGT89RL7.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),eb=(0,X.lazy)(()=>Xy(()=>import(`./RecycleView-CHr2fpss.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),tb=(0,X.lazy)(()=>Xy(()=>import(`./HistoryView-CkhFuTW8.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),nb=0,rb=new Set;function ib(e){rb.add(e),V.send({type:`app.navigate.done`,payload:{path:e}})}var ab=20,ob=5e3,sb=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],cb=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function lb(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var ub=4e3,db=2e4,fb=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function pb(e){return e.history[e.index]??Ef(`home`)}function mb(e){return Df(pb(e))??`files`}function hb(e){let t=pb(e);return Df(t)?``:e.listing?.path||t}function gb(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||mb(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function _b(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function vb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Gn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Gn().gridSize,sort:e.view?.sort??Gn().sort,sortDescending:e.view?.sortDescending??Gn().sortDescending,columns:t.columns??Gn().columns??[]}}function yb(e=Ef(`home`)){return nb+=1,{id:`tab-${nb}`,listing:null,loading:!Df(e),error:null,history:[e],index:0,fresh:!0,view:null}}function bb(e){let t=o(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function xb(e){return E(e)?tr(e):void 0}function Sb(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return de(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:re(n)})}function Cb(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function wb(e,t,n){if(!e||!j(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>O(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(O(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=O(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(O(e.fullPath));if(!t){o.push(e);continue}let n=Cb(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function Tb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Eb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Db(){let e=B(),[t,n]=(0,X.useState)(()=>[yb()]),[r,i]=(0,X.useState)(()=>t[0].id),[a,s]=(0,X.useState)(()=>new Set([t[0].id])),c=(0,X.useRef)(t[0].id),[l,d]=(0,X.useState)([]),[f,p]=(0,X.useState)([]),[h,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),[x,S]=(0,X.useState)(null),[C,ee]=(0,X.useState)(()=>{let e=yi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[T,te]=(0,X.useState)(!1),[ne,re]=(0,X.useState)(!1),[ie,oe]=(0,X.useState)(!1),D=(0,X.useRef)(null),se=(0,X.useRef)(null),[k,le]=(0,X.useState)([]),[A,ue]=(0,X.useState)([]),[pe,me]=(0,X.useState)(null),[M,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),ye=Jt(),be=gr(),[P,xe]=(0,X.useState)(null);(0,X.useEffect)(()=>(ur(e=>xe(e)),()=>ur(null)),[]),(0,X.useEffect)(()=>{if(!P)return;let t=null,n=!0;return da(P.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:fa(e)},()=>void 0),()=>{n=!1,fa(t)}},[P]);let[F,Se]=(0,X.useState)(wi),[Ce,we]=(0,X.useState)(0),[Ee,De]=(0,X.useState)(0),[Oe,ke]=(0,X.useState)(0),[Ae,je]=(0,X.useState)(null),Me=(0,X.useRef)(0),[Ne,Pe]=(0,X.useState)(wi),[Fe,I]=(0,X.useState)(0),[L,Ie]=(0,X.useState)(0),[Le,Re]=(0,X.useState)(0),[ze,Be]=(0,X.useState)(0),Ve=(0,X.useRef)(ze);Ve.current=ze;let[He,Ue]=(0,X.useState)([]),[We,Ge]=(0,X.useState)(10),[R,qe]=(0,X.useState)(null),Xe=gt(ve(R?.themeMode)),Ze=(0,X.useMemo)(()=>(R?.favorites??[]).map(e=>O(e.path)),[R?.favorites]),[Qe,$e]=(0,X.useState)(0),[z,et]=(0,X.useState)(()=>ii()),[nt,rt]=(0,X.useState)(0),[at,st]=(0,X.useState)(0),[ct,lt]=(0,X.useState)(0),[ut,ft]=(0,X.useState)(!0),[mt,ht]=(0,X.useState)(()=>{let e=yi(`yafm.preview.width`,320);return e>=220?e:320}),[yt,xt]=(0,X.useState)(null),[St,Ct]=(0,X.useState)(null),[wt,Dt]=(0,X.useState)({kind:null,info:null}),[kt,jt]=(0,X.useState)(`primary`),[Nt,Ft]=(0,X.useState)(null),[H,It]=(0,X.useState)(null),[Lt,Rt]=(0,X.useState)(null),[zt,Bt]=(0,X.useState)(null),[Vt,Ht]=(0,X.useState)(null),[Wt,Kt]=(0,X.useState)(null),[Yt,Xt]=(0,X.useState)({primary:0,secondary:0}),[Zt,Qt]=(0,X.useState)({primary:null,secondary:null}),[en,tn]=(0,X.useState)(null),[U,nn]=(0,X.useState)([]),[rn,an]=(0,X.useState)({}),[on,sn]=(0,X.useState)(!1),[cn,W]=(0,X.useState)(null),fn=(0,X.useRef)(null),[mn,gn]=(0,X.useState)(null),[_n,yn]=(0,X.useState)(null),Sn=(0,X.useRef)([]),Dn=(0,X.useRef)([]),[kn,An]=(0,X.useState)([]),[jn,Mn]=(0,X.useState)([]),[Ln,Rn]=(0,X.useState)(!1),[Bn,Hn]=(0,X.useState)(fy),[Kn,Yn]=(0,X.useState)(my),[$n,ir]=(0,X.useState)(gy),[or,dr]=(0,X.useState)(vy),[fr,pr]=(0,X.useState)(by),mr=(0,X.useCallback)(e=>{Hn(e),py(e)},[]),hr=(0,X.useCallback)(e=>{Yn(e),hy(e)},[]),_r=(0,X.useCallback)(e=>{e.mode&&(ir(e.mode),_y(e.mode)),e.gridSize!==void 0&&(dr(e.gridSize),yy(e.gridSize)),e.iconSize!==void 0&&(pr(e.iconSize),xy(e.iconSize))},[]),vr=(0,X.useMemo)(()=>Ln?new Set(jn.map(e=>e.path)):new Set,[jn,Ln]),[br,xr]=(0,X.useState)(!1),[Sr,Cr]=(0,X.useState)([]),[wr,Dr]=(0,X.useState)(null),Or=(0,X.useRef)(0),[Mr,Pr]=(0,X.useState)(()=>{let e=Ci(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?_b({x:e.x,y:e.y}):_b({x:Math.max(20,window.innerWidth-340),y:110})}),Fr=(0,X.useCallback)(()=>{Pr(e=>_b(e)),xr(!0)},[]),G=t.find(e=>e.id===r)??t[0],K=mb(G),Ir=pb(G),Br=hb(G),Vr=K===`files`?G.listing?.parent??Je(Br):null,Ur=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Gr=K===`files`&&Ur!==void 0,Kr=T||ne,qr=Ur?hb(Ur):``,Xr=Ur?Ur.listing?.parent??Je(qr):null,Qr=Gr&&Ur&&kt===`secondary`?Ur:G,$r=R?.defaultView??Gn(),ei=vb(Qr,$r);(0,X.useEffect)(()=>{Te(R?.accentColor,R?.secondaryColor,Xe)},[R?.accentColor,R?.secondaryColor,Xe]),(0,X.useEffect)(()=>{iy(R?.fonts)},[R?.fonts]),(0,X.useEffect)(()=>{Ke(R?.timeFormat,R?.timeFormatPattern),N(R?.relativeTime,R?.relativeTimeWindowMinutes)},[R?.timeFormat,R?.timeFormatPattern,R?.relativeTime,R?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!R?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[R?.backgroundSource]),(0,X.useEffect)(()=>(Nn(e=>new Promise(t=>{Dr({id:++Or.current,prompt:e,resolve:t})})),()=>Nn(null)),[]),(0,X.useEffect)(()=>{jt(`primary`)},[r]),(0,X.useEffect)(()=>{Pe(wi),Ie(0),Re(0)},[K]),(0,X.useEffect)(()=>{Ie(0)},[Ne.query,Ne.matchCase,Ne.regex]),(0,X.useEffect)(()=>{Ie(e=>Le===0?0:Math.min(e,Le-1))},[Le]);let ti=ei.columns.includes(`linkCount`),ci=(0,X.useMemo)(()=>{let e={},t=ni(R),n={};for(let[e,t]of Object.entries(R?.placeNames??{}))n[O(e)]=t;for(let t of k)e[O(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=O(t),i=k.find(e=>O(e.path)===r);e[r]={name:n[r]??i?.name??(o(t)||t),path:t,kind:`folder`,icon:i?.icon??R?.placeIcons?.[t]??null}}return e},[k,R]),li=xf(),di=(0,X.useMemo)(()=>({places:ci,useIcons:R?.systemIcons===!1}),[ci,R?.systemIcons]),fi=R?.defaultView?.showImages??Gn().showImages,pi=R?.defaultView?.imageStripHeight??Gn().imageStripHeight,hi=K===`home`?(0,Q.jsx)(Pt,{size:13}):K===`settings`?(0,Q.jsx)(bt,{size:13}):K===`recycle`?(0,Q.jsx)(ot,{size:13}):K===`gallery`?(0,Q.jsx)(Tt,{size:13}):K===`history`?(0,Q.jsx)(Ut,{size:13}):void 0,gi=F.open&&F.query.length>0,vi=(0,X.useDeferredValue)(F),bi=Qr.listing,[xi,Ti]=(0,X.useState)(!1),[Ei,Di]=(0,X.useState)(null),Oi=(0,X.useRef)(null),ki=(0,X.useRef)(0),Ai=(0,X.useRef)(``),ji=(0,X.useRef)(null),Ni=(0,X.useRef)(0),Pi=(0,X.useRef)(null),Fi=(0,X.useRef)(null),Ii=gi&&(bi?.entries.length??0)>8e3&&!xi&&Dl(),Y=(0,X.useMemo)(()=>{if(!Ii||!bi)return null;let e=[bi.path,bi.signature,di],t=Pi.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=bi.entries.length&&(t.entries.length===0||t.entries[0]===bi.entries[0]&&t.entries[t.entries.length-1]===bi.entries[t.entries.length-1]);if(t&&r)return bi.entries.length>t.entries.length&&Sl(t.labels,bi.entries,t.entries.length,bi.entries.length,di),t.entries=bi.entries,{labels:t.labels,generation:t.generation,count:bi.entries.length};let i=xl(bi.entries,di),a=++Ni.current;return Pi.current={shape:e,entries:bi.entries,labels:i,generation:a},{labels:i,generation:a,count:bi.entries.length}},[Ii,bi?.entries,bi?.path,bi?.signature,di]),Li=(0,X.useMemo)(()=>({searching:!0,query:{query:vi.query,matchCase:vi.matchCase,regex:vi.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[vi.query,vi.matchCase,vi.regex]),Ri=(0,X.useMemo)(()=>fl(Li),[Li]),zi=(0,X.useRef)(Y);zi.current=Y,(0,X.useEffect)(()=>{if(!Ii||Oi.current)return;let e=Al(e=>{e.generation===zi.current?.generation&&e.request===ki.current&&Di({generation:e.generation,request:e.request,specKey:Ai.current,matched:e.matched})},()=>Ti(!0));e?(Oi.current=e,ji.current=null,Di(null)):Ti(!0)},[Ii]),(0,X.useEffect)(()=>{let e=Oi.current;if(!Ii||!e||!Y)return;let t=ji.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,{labels:Y.labels}),ji.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,{labels:Y.labels.slice(t.length,Y.count)}),ji.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,{labels:Y.labels}),ji.current={generation:Y.generation,length:Y.count})},[Ii,Y?.generation,Y?.count]),(0,X.useEffect)(()=>{let e=Oi.current;if(!Ii||!e||!Y)return;let t=++ki.current;Ai.current=Ri,e.query(Y.generation,t,Li)},[Ii,Y?.generation,Y?.count,Li,Ri]),(0,X.useEffect)(()=>()=>{Oi.current?.dispose(),Oi.current=null,ji.current=null},[]),(0,X.useEffect)(()=>{gi||(Fi.current=null)},[gi]);let Hi=(0,X.useMemo)(()=>{if(!gi||!bi)return[];let e=bi.entries;if(Ii){let t=Y,n=Ei;if(t&&n&&n.generation===t.generation&&n.specKey===Ri&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Fi.current={entries:e,generation:t.generation,hits:r},r}let r=Fi.current;return r!==null&&Y!==null&&r.generation===Y.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:vi.query,matchCase:vi.matchCase,regex:vi.regex},n=[];for(let r of e)cl(vl(r,di),t)&&n.push(r.fullPath);return n},[gi,vi,bi,di,Ii,Y,Ri,Ei]);(0,X.useEffect)(()=>{we(0)},[F.query,F.matchCase,F.regex,Qr.listing?.path]);let Ui=Hi.length===0?-1:Math.min(Ce,Hi.length-1);(0,X.useEffect)(()=>{s(e=>e.has(r)?e:new Set([r]))},[r]);let Wi=(0,X.useRef)(null),Gi=(0,X.useRef)(Qr.id);Gi.current=Qr.id;let Ki=Qr.id,qi=pb(Qr);(0,X.useEffect)(()=>{let e=Wi.current;if(!e)return;let t=t=>Ny(e,t.target,Gi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Yi=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Yi.current;Yi.current={id:Ki,location:qi},e&&e.id===Ki&&e.location!==qi&&Py(Ki)},[Ki,qi]),(0,X.useEffect)(()=>{let e=Wi.current;if(e)return Fy(e,Ki)},[Ki,qi]);let Zi=(0,X.useCallback)(()=>{Se(e=>({...e,open:!1,query:``})),we(0)},[]),Qi=(0,X.useCallback)(()=>{Se(e=>({...e,open:!0})),De(e=>e+1)},[]),$i=(0,X.useCallback)(()=>{Pe(e=>({...e,open:!0})),I(e=>e+1)},[]),ea=(0,X.useCallback)(()=>{Pe(wi),Ie(0),Re(0)},[]),ta=(0,X.useCallback)(e=>{Ie(t=>Le===0?0:(Math.min(t,Le-1)+e+Le)%Le)},[Le]),na=(0,X.useCallback)(e=>{Se(t=>({...t,open:!0,query:t.open?t.query+e:e})),De(e=>e+1)},[]),ra=(0,X.useCallback)(e=>{we(t=>Hi.length===0?0:(Math.min(t,Hi.length-1)+e+Hi.length)%Hi.length)},[Hi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:kt});Z.current={tabs:t,activeId:r,activePane:kt};let ia=(0,X.useRef)(R);ia.current=R;let aa=(0,X.useRef)(!1),oa=(0,X.useRef)([]),sa=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ha=(0,X.useRef)(new Map),ga=(0,X.useCallback)(e=>{let t=(ha.current.get(e)??0)+1;return ha.current.set(e,t),()=>ha.current.get(e)===t},[]),va=(0,X.useRef)(new Map),xa=(0,X.useRef)(new Map),Sa=(0,X.useRef)(new Map),Ca=(0,X.useCallback)((e,t)=>{let n=Sa.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),wa=(0,X.useCallback)(e=>{let t=va.current.get(e.path),n=xa.current.get(e.path),r=Ca(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ca]),Ta=(0,X.useCallback)((e,t)=>{V.available&&t&&e===gb(Z.current)&&V.send({type:`fs.focus`,payload:{path:t}})},[]),Ea=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&m(t)))try{let r=(await Xn(t,ti)).listing;if(!n()||!r)return;sa(e,e=>e.loading?{listing:wa({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ti,sa,wa]),Da=(0,X.useRef)(new Map),Oa=(0,X.useCallback)(async(e,t,n=!1)=>{let r=ga(e);Zi(),Ta(e,t);let i=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;sa(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&j(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&Ea(e,t,r);let o=t&&m(t)?await mi(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await er(t,!0,ti,Ve.current,t?xb(t):void 0,e,n);if(!r())return;if(o.unchanged){sa(e,()=>({loading:!1}));return}sa(e,e=>({listing:wa(n&&e.listing?wb(e.listing,o,vb(e,$r)):o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!m(o.path)&&vn(o.path).then(()=>$e(e=>e+1))}catch(i){if(!r())return;let a=Z.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?hb(a):``,s=Je(o),c=u(i);if(o&&Zn(c)){let i=ce(o),a=await Pa(i,!!tr(i));if(a){Wn(i,a),r()&&$(e,t,n);return}}sa(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[ga,ti,sa,Ta,Zi,Ea,$r,wa]),$=(0,X.useCallback)((e,t,n=!1)=>{let r=Oa(e,t,n).finally(()=>{Da.current.get(e)===r&&Da.current.delete(e)});return Da.current.set(e,r),r},[Oa]),ka=(0,X.useRef)(new Set),Aa=(0,X.useRef)(new Set),ja=(0,X.useCallback)((e,t,n)=>Aa.current.has(e)?Vi(t,n):t,[]),Na=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||mb(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Fa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ka.current.add(i))try{let i=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);sa(e,a=>{let o=a.listing;if(!o||!j(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Ca(o.path,i.entries)],c=i.total,l=ja(e,s,vb(t,$r));return c>0&&l.length>=c&&Aa.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ka.current.delete(i)}},[Ca,sa,ja,$r]),Fa=(0,X.useRef)(new Set),Ia=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&mb(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Fa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(ub,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Ca(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;sa(e,r=>{let a=r.listing;return!a||!j(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Aa.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Fa.current.delete(e)}},[Ca,sa]),La=(0,X.useCallback)(async e=>{await Ia(e)},[Ia]),Ra=Qr.id,za=mb(Qr),Ba=Qr.listing?.entries.length??0,Va=Qr.listing?.total??0;(0,X.useEffect)(()=>{F.open&&F.query.length!==0&&(za!==`files`||Ba>=Va||Ia(Ra))},[F.open,F.query,Ra,za,Ba,Va,Ia]),(0,X.useEffect)(()=>{if(ei.mode!==`grid`||za!==`files`||Ba>=Va||Va>db||m(Qr.listing?.path??``))return;let e=window.setTimeout(()=>void Ia(Ra),300);return()=>window.clearTimeout(e)},[ei.mode,Ra,za,Ba,Va,Ia,Qr.listing?.path]);let Ha=(0,X.useCallback)((e,t)=>{let n=Of(t);n&&(Df(n)?(Zi(),ga(e),sa(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):$(e,n))},[ga,$,sa,Zi]),Ua=(0,X.useCallback)(async(e,t,n)=>{if(Zi(),Df(t)){ga(e),sa(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=ga(e);Ta(e,t),sa(e,()=>({index:n,listing:null,loading:!0,error:null}));try{m(t)||Ea(e,t,r);let n=m(t)?await mi(t):await er(t,!0,ti,Ve.current,xb(t),e);if(!r())return;sa(e,()=>({listing:wa(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=u(i);if(Zn(a)){let i=ce(t),a=await Pa(i,!!tr(i));if(a){Wn(i,a),r()&&Ua(e,t,n);return}}sa(e,()=>({listing:{path:t,parent:Je(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:u(i)}))}},[ga,ti,sa,Ta,Zi,Ea,wa]),Wa=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:a,activeId:o}=Z.current,s=(r?a.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...yb(e??Ef(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&i(c.id),e&&!Df(e)&&$(c.id,e),c.id},[$]),Ga=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)mb(t)===`files`&&j(hb(t),e)&&$(t.id,e,!0)},[$]),Ka=(0,X.useCallback)((e,t)=>{let n=o(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>j(t.fullPath,e))&&sa(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>j(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[sa]),qa=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&E(t)&&e.add(O(ce(t)))}let n=qa.current.filter(t=>!e.has(t));qa.current=[...e],n.length>0&&qn(n)},[t]);let Ja=(0,X.useCallback)((e,t=!1)=>{t?Wa(Ef(e)):Ha(Z.current.activeId,Ef(e))},[Wa,Ha]),Ya=(0,X.useCallback)(()=>{let e=fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Xa=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,a=new Set(e);for(let e of t)a.has(e.id)&&e.splitWith&&a.add(e.splitWith);let o=t.filter(e=>a.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Dn.current.push(pb(e)),Dn.current.length>ab&&Dn.current.shift());s&&An([...Dn.current]);let c=t.filter(e=>!a.has(e.id));if(c.length===0){let e=yb();n([e]),i(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),a.has(r)&&i(c[Math.min(l,c.length-1)].id)},[]),Qa=(0,X.useCallback)(e=>Xa([e]),[Xa]),$a=(0,X.useCallback)(()=>{let e=Dn.current.pop();if(!e)return;An([...Dn.current]);let t={...yb(e),fresh:!1};n(e=>[...e,t]),i(t.id),mb(t)===`files`&&$(t.id,hb(t))},[$]),eo=(0,X.useCallback)(e=>{let t=Dn.current,r=t[e];if(!r)return;t.splice(e,1),An([...t]);let a={...yb(r),fresh:!1};n(e=>[...e,a]),i(a.id),mb(a)===`files`&&$(a.id,hb(a))},[$]),to=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...yb(pb(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),i(r.id),mb(r)===`files`&&$(r.id,hb(r),!0)},[$]),no=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),i(e);return}}s(new Set([e])),c.current=e,i(e)}},ro=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),io=(t,n)=>{let r={id:lb(),name:t.trim()||e(`group`),color:n??sb[l.length%sb.length],collapsed:!1};return d(e=>[...e,r]),r},ao=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},oo=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),co=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,color:t}:n)),lo=e=>{d(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},uo=e=>{d(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},fo=e=>{let t=Z.current.tabs.filter(t=>t.group===e);d(t=>t.filter(t=>t.id!==e)),t.length>0&&Xa(t.map(e=>e.id))},po=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let a={id:lb(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...yb(pb(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:a.id}));d(e=>[...e,a]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),i(o[0].id);for(let e of o)mb(e)===`files`&&$(e.id,hb(e),!0)},mo=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(p(e=>[...e,{name:t.name,color:t.color,tabs:n.map(pb)}]),d(t=>t.filter(t=>t.id!==e)),Xa(n.map(e=>e.id)))},ho=e=>{let t=f[e];if(!t)return;let r={id:lb(),name:t.name,color:t.color,collapsed:!1},a=t.tabs.map(e=>({...yb(e),fresh:!1,group:r.id}));if(a.length!==0){d(e=>[...e,r]),n(e=>[...e,...a]),p(t=>t.filter((t,n)=>n!==e)),i(a[0].id);for(let e of a){if(mb(e)!==`files`)continue;let t=hb(e);$(e.id,t,!0),Df(t)||vn(t).then(()=>$e(e=>e+1))}}},go=(e,t)=>{if(!f[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(pb);r.length!==0&&(p(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Xa(t))},_o=e=>{let t={...yb(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),d(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),i(t.id)},vo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},yo=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},bo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},xo=(e,t)=>{let n=v;y(null),n&&(n.kind===`rename-group`?oo(n.group,e):ao(n.tabs,io(e,t).id))},So=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let o=r.filter(e=>a.has(e.id)).map(e=>e.id),s=o.includes(n)&&o.length>1?o:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),d=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>y({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,Q.jsx)(Ab,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ao(s,e.id)}))];d.length>0&&p.push({label:e(`remove_from_group`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>ao(s,null)}),f.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,Q.jsx)(jb,{$color:t.color}),onSelect:()=>go(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>to(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>ro(s,!u)}),m.push({label:e(`group`),icon:(0,Q.jsx)($t,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)Qa(e)}}),m},wo=(e,t,n)=>{a.has(e)||(s(new Set([e])),c.current=e),_({x:t,y:n,tab:e})},To=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>_o(n.id)},{label:e(`duplicate_group`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>po(n.id)},{label:e(`save_group`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>mo(n.id)},{label:e(`rename_group`),icon:(0,Q.jsx)(dn,{size:14}),separatorBefore:!0,onSelect:()=>y({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,Q.jsx)(dt,{size:12}),onSelect:()=>lo(n.id)},{label:e(`color`),icon:(0,Q.jsx)(qt,{size:16}),children:sb.map((t,r)=>({label:e(cb[r]),icon:(0,Q.jsx)(Ab,{style:{background:t}}),checked:n.color===t,onSelect:()=>co(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>uo(n.id)},{label:e(`delete_group`),icon:(0,Q.jsx)(ot,{size:14}),danger:!0,onSelect:()=>fo(n.id)}]:[]},Eo=(0,X.useCallback)((e,t=!1)=>{t?Wa(e):Ha(gb(Z.current),e??Ef(`home`))},[Ha,Wa]),Do=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let a=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;i(r[a].id)},[]),Oo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),sa(e,()=>({splitWith:void 0})),jt(`primary`))},[sa]),ko=(0,X.useCallback)(()=>{D.current!==null&&window.clearTimeout(D.current),D.current=null,se.current=null,re(!1)},[]),Ao=(0,X.useCallback)(()=>{let e=se.current;ko(),e&&Oo(e.hostId,e.paneId)},[ko,Oo]);(0,X.useEffect)(()=>()=>{D.current!==null&&window.clearTimeout(D.current),D.current=null,se.current=null},[]),(0,X.useEffect)(()=>{if(!T)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>te(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[T]);let jo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||mb(r)!==`files`)return;if(se.current?.hostId===t){ko(),te(!0);return}se.current&&Ao();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(At()){Oo(t,i.id);return}se.current={hostId:t,paneId:i.id},re(!0),D.current=window.setTimeout(()=>{D.current=null,se.current=null,Oo(t,i.id),re(!1)},200);return}let a=hb(r),o={...yb(a),hidden:!0};re(!1),te(!At()),n(e=>[...e,o]),sa(t,()=>({splitWith:o.id})),$(o.id,a),jt(`primary`)},[ko,Ao,$,sa,Oo]),Mo=(0,X.useCallback)(e=>{ht(e)},[]),No=(0,X.useCallback)(e=>{Si(`yafm.preview.width`,e)},[]),Po=(0,X.useCallback)((e,t,n)=>Dt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Fo=(0,X.useCallback)((e,t)=>Po(`gallery`,e,t),[Po]),Io=(0,X.useCallback)((e,t)=>Po(`recycle`,e,t),[Po]),Lo=(0,X.useCallback)(e=>yn({tabId:r,kind:K,text:e}),[r,K]),Ro=Gr?kt===`secondary`?St??yt:yt??St:yt,zo=Gr&&kt===`secondary`?Yt.secondary:Yt.primary,Bo=K===`files`?Ro:wt.kind===K?wt.info:null,Vo=K===`files`?zo>1?de(e,zo,`k_1_item_selected`,`count_items_selected`):void 0:wt.kind===K?wt.note:void 0,Ho=(0,X.useMemo)(()=>K===`files`&&G.listing?Sb(e,G.listing):_n?.tabId===r&&_n.kind===K?_n.text:``,[K,G.listing,r,e,_n]),Uo=K===`files`?G.listing?.git??null:null,Wo=pe&&pe.platform!==`web`?pe:null,Go=!Wo&&!V.available,Ko=(0,X.useRef)(null),qo=e=>{e.preventDefault();let t=Ko.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);oe(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&ee(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(ee(i),Si(`yafm.split.ratio`,i)),oe(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Jo=(e,t,n)=>{t&&Ft({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Yo=(0,X.useCallback)((e,t)=>{Xt(n=>n[e]===t?n:{...n,[e]:t})},[]),Xo=(0,X.useCallback)(e=>Yo(`primary`,e),[Yo]),Zo=(0,X.useCallback)(e=>Yo(`secondary`,e),[Yo]);(0,X.useEffect)(()=>{K!==`files`&&Xt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let Qo=(e,t)=>{Yt[e]!==0&&Qt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},$o=async(e,t=!1)=>{let n=Nt;if(Ft(null),!n)return;let r=e===null?await kr(n.directory,t):await Ar(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Zi(),tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},es=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===gb(Z.current));t&&t.index>0&&Ua(t.id,t.history[t.index-1],t.index-1)},[Ua]),ts=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===gb(Z.current));t&&t.index<t.history.length-1&&Ua(t.id,t.history[t.index+1],t.index+1)},[Ua]),ns=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===gb(Z.current));t&&mb(t)===`files`&&t.listing?.parent&&Eo(t.listing.parent)},[Eo]),rs=(0,X.useRef)(null),is=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&$(e.id,e.listing.path,!0)},[$]),as=(0,X.useCallback)(e=>{e.length!==0&&(Cr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Fr())},[Fr]),os=(0,X.useCallback)(async e=>{let t=await zr(e);t.length!==0&&as(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[as]),ss=(0,X.useCallback)(e=>{let t=new Set(e);Cr(e=>e.filter(e=>!t.has(e.path)))},[]),cs=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=await zr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>O(e.path))),i=n.filter(e=>!r.has(O(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};qe(a),await nr(a),rt(e=>e+1)},[]),ls=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=new Set(e.map(O)),r=(t.favorites??[]).filter(e=>!n.has(O(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};qe(i),await nr(i),rt(e=>e+1)},[]),us=(0,X.useCallback)(()=>Cr([]),[]),ds=(0,X.useRef)(-1),fs=(0,X.useCallback)(e=>{Mn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Rn(e.move),e.entries.length>0&&Fr()},[Fr]),ps=(0,X.useCallback)(async()=>{if(V.available)try{let e=await Er();ds.current=e.sequence,fs(e)}catch{}},[fs]),ms=(0,X.useCallback)(async e=>{e.length!==0&&await jr(e,!1)&&await ps()},[ps]),gs=(0,X.useRef)(Sr);gs.current=Sr;let _s=(0,X.useRef)(br);_s.current=br;let vs=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=R?.trayAutoShow??En().trayAutoShow,t=t=>{e&&Lc(t)&&(_s.current||(vs.current=!0),Fr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{vs.current&&window.setTimeout(()=>{vs.current&&gs.current.length===0&&xr(!1),vs.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Fr,R?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Pr(e=>_b(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let ys=(0,X.useCallback)(async()=>{let e=gs.current;if(e.length>0){let t=await zr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Cr(e=>e.filter(e=>n.has(e.path)))}await ps()},[ps]),bs=(0,X.useCallback)(()=>{ys(),lt(e=>e+1),is()},[ys,is]),xs=(0,X.useCallback)(e=>{Pr(_b(e))},[]),Ss=(0,X.useCallback)(e=>{_i(`yafm.tray.position`,_b(e))},[]),Cs=(0,X.useCallback)(()=>{vs.current=!1,br?xr(!1):Fr()},[Fr,br]),ws=(0,X.useCallback)(async(t,n,r)=>{let i=await yr(t,n,r);if(i.cancelled)return;if(!i.ok){Ma(i.error??e(`the_files_could_not_be_transferred`));return}r&&ss(t),lt(e=>e+1),is(),ps();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===gb({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&j(hb(c),n)&&(Me.current+=1,je({directory:n,paths:i.created,token:Me.current}))},[is,ps,ss]);(0,X.useEffect)(()=>{if(!V.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ca(),t=n&&e.some(e=>{let t=Sn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Sn.current=e,nn(e),t&&sn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),V.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Ts=(0,X.useCallback)(()=>{la().then(()=>ca().then(e=>{Sn.current=e,nn(e)},()=>void 0))},[]),Es=(0,X.useCallback)(e=>{ua(e)},[]);(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>{pa().then(an,()=>void 0)};return e(),Ji(`fs.busy.changed`,t=>{t?.entries?an(ma(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await Er();if(!e||t.sequence===ds.current)return;ds.current=t.sequence,fs(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[fs]);let Ds=(0,X.useCallback)(async e=>{let t=e?await Nr():await Hr();t.ok?(lt(e=>e+1),is()):t.error&&!t.error.startsWith(`Nothing to`)&&Ma(t.error)},[is]),Os=(0,X.useRef)(ti);(0,X.useEffect)(()=>{Os.current!==ti&&(Os.current=ti,is())},[ti,is]);let ks=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||mb(r)!==`files`)return;let i=hb(r),a=ia.current?.defaultView??Gn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Gn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Gn().gridSize,sort:r.view?.sort??Gn().sort,sortDescending:r.view?.sortDescending??Gn().sortDescending,...t};sa(e,()=>({view:o})),rs.current!==null&&window.clearTimeout(rs.current),rs.current=window.setTimeout(()=>{rs.current=null,Cn(i,o)},250)},[sa]),As=(0,X.useCallback)(e=>{ks(gb(Z.current),e)},[ks]),js=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),columns:e}};qe(n),nr(n)},[]),Ms=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),showImages:e}};qe(n),nr(n)},[]),Ns=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),imageStripHeight:e}};qe(n),nr(n)},[]),Ps=(0,X.useCallback)(e=>{let t=ia.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Gn(),gridSize:e.gridSize}};qe(n),nr(n)},[]),Fs=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||mb(i)!==`files`||!i.listing)return;let a=hb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));sa(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),wn(a,t,n,r)},[sa]),Is=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=vb(n,ia.current?.defaultView??Gn());ks(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),$(e,hb(n),!0)},[ks,$]),Ls=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),Rs=(0,X.useCallback)(()=>{Fn().then(le,()=>le([]))},[]),zs=(0,X.useCallback)(e=>{p(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Of).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),a=t.map((t,n)=>e.restoreTabs||r.has(n));if(!a.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>a[e]),s=o.map(e=>({...yb(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),d(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),f=s[u].group;if(f&&l.some(e=>e.id===f&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}i(s[u].id);let m=s[u];return(mb(m)===`files`?$(m.id,hb(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&mb(e)===`files`&&$(e.id,hb(e),!0)}),!0},[$]),Bs=(0,X.useCallback)(e=>{let t=oa.current;if(oa.current=[],t.length===0)return;let n=t.filter(e=>!rb.has(e));for(let e of t)n.includes(e)||ib(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ha(r[0].id,n[0]),ib(n[0]);for(let e of n.slice(1))Wa(e,!0,!1),ib(e);return}let a=n.map(e=>{let t=Wa(e,!0,!1);return ib(e),t}).at(-1);a&&setTimeout(()=>i(a),0)},[Wa,Ha]),Vs=(0,X.useCallback)(()=>{On().then(e=>{qe(e),Ge(e.recentLimit);let t=Zr(e.shortcuts);et(t),ui(Yr(t,`openInNewTab`)),rt(e=>e+1),aa.current||(aa.current=!0,Bs(zs(e)))},()=>{Ge(10),aa.current=!0,Bs(!1)})},[Bs,zs]),Hs=(0,X.useCallback)(()=>{cr().then(Ue,()=>Ue([]))},[]),Us=(0,X.useCallback)(()=>{Un().then(ue,()=>ue([]))},[]),Ws=t.filter(e=>!e.hidden),Gs=Ws.map(pb),Ks=Math.max(Ws.findIndex(e=>e.id===r),0),qs=Ws.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Js=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Ws.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ys=JSON.stringify([Gs,Ks,qs,Js,f]);(0,X.useEffect)(()=>{if(!R)return;let e=(R.pinnedTabs?.length??0)>0||(R.tabGroups?.length??0)>0||(R.savedTabGroups?.length??0)>0;if(!R.restoreTabs&&!e&&qs.length===0&&Js.length===0&&f.length===0)return;let t=setTimeout(()=>void xn(Gs,Ks,qs,Js,f),700);return()=>clearTimeout(t)},[Ys,R?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&mb(n)===`files`&&$(n.id,hb(n),!0),Rs(),Vs(),Us()},[$,Rs,Vs,Us]),(0,X.useEffect)(()=>{let e=!0,t,n=r=>{Xi().then(i=>{e&&(i.platform===`web`?(me(e=>e&&e.platform!==`web`?e:i),t=window.setTimeout(()=>n(r+1),ob)):me(i))},()=>{if(!e)return;let i=Math.min(300*2**Math.min(r,4),ob);t=window.setTimeout(()=>n(r+1),i)})};return n(0),()=>{e=!1,t!==void 0&&window.clearTimeout(t)}},[]),(0,X.useEffect)(()=>{if(it().then(he,()=>he(null)),V.available)return Ji(`update.checked`,()=>{it().then(he,()=>he(null))})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let t=Ji(`share.pair.request`,e=>{e.requestId&&e.code&&S({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Ji(`share.pair.code`,t=>{t.code&&Ma(e(`pairing_code_code`,{code:t.code}))}),r=Ji(`share.pair.result`,t=>{t.ok===!1&&Ma(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Us()},3e4);return()=>clearInterval(e)},[Us]),(0,X.useEffect)(()=>{K===`home`&&(Hs(),Us())},[K,G.id,Hs,Us]),(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Tn(t).then(e=>{Object.keys(e).length!==0&&(Eb(Sa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let e=V.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>V.send({type:`app.ready`}),200)});return V.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(V.available)return Ji(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&rb.has(t)?ib(t):r&&!aa.current?oa.current.includes(t)||oa.current.push(t):(r&&n.length===1&&n[0].fresh?Ha(n[0].id,t):Df(t)?Ha(gb(Z.current),t):Wa(t,!0,!1),r&&ib(t))})},[Ha,Wa]),(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;zn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(Tb(va.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(Tb(xa.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(ri(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),es();return}if(e.key===`BrowserForward`){e.preventDefault(),ts();return}if(e.key===`Escape`&&F.open){e.preventDefault(),Zi();return}let t=Wr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),Qa(gb(Z.current))),J(z,`newTab`,t)&&(e.preventDefault(),Wa()),J(z,`reopenTab`,t)&&(e.preventDefault(),$a()),J(z,`goBack`,t)&&(e.preventDefault(),es()),J(z,`goForward`,t)&&(e.preventDefault(),ts()),J(z,`goUp`,t)&&(e.preventDefault(),ns()),J(z,`find`,t)&&(e.preventDefault(),K===`files`?Qi():$i()),J(z,`location`,t)&&(e.preventDefault(),st(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=k.find(e=>e.kind===`home`)?.path;t&&Eo(t)}J(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&As({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&As({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),Do(1)),J(z,`previousTab`,t)&&(e.preventDefault(),Do(-1)),J(z,`hidden`,t)&&(e.preventDefault(),bn().then(()=>{lt(e=>e+1),is()})),J(z,`undo`,t)&&(e.preventDefault(),Ds(!0)),J(z,`redo`,t)&&(e.preventDefault(),Ds(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),W(null),sn(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(sn(!1),W(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),Cs()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&ft(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),Ya()),J(z,`splitView`,t)?(e.preventDefault(),jo()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),na(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,F.open,Qa,$a,Wa,es,ts,ns,Qi,$i,Zi,na,As,Do,Eo,k,is,Ds,jo,Ja,Ya,Cs]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),es()):(e.button===4||e.button===9)&&(e.preventDefault(),ts())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[es,ts]),(0,X.useEffect)(()=>{if(V.available)return Ji(`app.navigation`,e=>{switch(e?.direction){case`back`:es();break;case`forward`:ts()}})},[es,ts]);let Xs=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(mb(n)!==`files`)continue;let t=hb(n);if(t&&!m(t)){if(E(t)){let n=Je(ce(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Zs=Xs.join(`\0`);(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>V.send({type:`fs.watch`,payload:{paths:Xs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Zs,r]);let Qs=mb(Qr)===`files`?hb(Qr):``;(0,X.useEffect)(()=>{V.available&&V.send({type:`fs.focus`,payload:{path:Qs||null}})},[Qs]);let $s=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||mb(n)!==`files`||n.loading)return;let r=hb(n);r&&$(n.id,r,!0)},[$]),ec=(0,X.useRef)(new Map),tc=(0,X.useRef)(r);(0,X.useEffect)(()=>{if(tc.current===r)return;tc.current=r;let e=Date.now();e-(ec.current.get(r)??0)<1e3||(ec.current.set(r,e),$s())},[r,$s]),(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>{document.visibilityState===`visible`&&$s()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[$s]),(0,X.useEffect)(()=>{if(!V.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(mb(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=hb(r);t&&m(t)&&$(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[$]);let nc=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(mb(r)!==`files`||!i||!j(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>j(t.fullPath,e.path)))){n=!1;continue}let a=vb(r,$r);sa(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>j(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Bi(i,l,a),0,l),(n.total??0)>i.length&&Aa.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[sa,$r]);(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&nc(t,e.entries))return;let n=Z.current.tabs.filter(e=>mb(e)===`files`&&j(hb(e),t)),r=Z.current.tabs.filter(e=>{let n=hb(e);return mb(e)===`files`&&n.length>0&&E(n)&&j(ce(n),t)});if(n.length!==0||r.length!==0){Pn(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?hb(n):``;n&&mb(n)===`files`&&!n.loading&&E(r)&&j(ce(r),t)&&$(e.id,r,!0)}n.length!==0&&(ar(t),er(t,!0,ti,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=Da.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&mb(r)===`files`&&r.listing&&j(r.listing.path,e.path)&&sa(t,()=>({listing:wa(wb(r.listing,e,vb(r,$r)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ti,$,sa,nc,$r,wa]);let rc=G.index>0,ic=G.index<G.history.length-1,ac=(e,t)=>{let n=vb(e,$r),r=e.listing?.path??e.history[e.index]??``,i=E(r),a=i&&w(r);return(0,Q.jsx)(zl,{platform:pe?.platform,busyPaths:rn,confirmDelete:R?.confirmDelete??En().confirmDelete,cutPaths:vr,previewVideoAudio:R?.previewVideoAudio??En().previewVideoAudio,previewVideoAutoplay:R?.previewVideoAutoplay??En().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?xt:Ct,onActivate:()=>jt(t?`primary`:`secondary`),enableShortcuts:!Gr||(t?kt===`primary`:kt===`secondary`),error:e.error,find:e.id===Qr.id?{...F,currentPath:Ui<0?null:Hi[Ui]}:void 0,selectMatchesToken:e.id===Qr.id?Oe:0,selectRequest:e.id===Qr.id?Ae:null,imageStripHeight:pi,listing:e.listing,loading:e.loading,onImageStripHeight:Ns,readOnly:i&&!a||m(e.listing?.path??``),onOpen:(t,n)=>{n?Wa(t):$(e.id,t)},onOpenFile:(t,n)=>{m(t)?si(t).catch(e=>void Ma(u(e))):ae(t)?R?.archiveHandler??En().archiveHandler?n?Wa(t):$(e.id,t):sr(t):E(t)?(async()=>{let e=await In(t,Ve.current,xb(t));if(!e.path&&Zn(e.error)){let n=ce(t),r=tr(n);r&&Vn(n);let i=await Pa(n,!!r);i&&(Wn(n,i),e=await In(t,Ve.current,i))}e.path?sr(e.path):e.error&&Ma(e.error)})():sr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ga(t)},onLoadMore:()=>void Na(e.id),onLoadRest:()=>void Ia(e.id),onEnsureComplete:()=>void La(e.id),onRename:Ka,onSelectionCountChange:t?Xo:Zo,onSetTags:(t,n,r)=>Fs(e.id,t,n,r),selectionMenuRequest:t?Zt.primary:Zt.secondary,onSort:t=>Is(e.id,t),onPaste:bs,onClipboardChanged:()=>void ps(),onTransfer:ws,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),openOnSingleClick:R?.openOnSingleClick??En().openOnSingleClick,pendingRename:en&&t===(kt===`primary`)&&j(en.directory,e.listing?.path??``)?en.path:null,pendingRenameToken:en?.token??0,refreshToken:ct,shortcuts:z,showCheckboxes:R?.showCheckboxes??En().showCheckboxes,showImages:fi,view:n})},oc=F.open&&(0,Q.jsx)(_h,{current:Ui,focusToken:Ee,matchCase:F.matchCase,mode:F.mode,onClose:Zi,onMatchCase:()=>Se(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Se(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ra(1),onPrevious:()=>ra(-1),onQuery:e=>Se(t=>({...t,query:e})),onRegex:()=>Se(e=>({...e,regex:!e.regex})),query:F.query,regex:F.regex,total:Hi.length,onSelectMatches:Hi.length>0?()=>ke(e=>e+1):void 0}),sc=K===`files`&&E(Br),cc=sc&&w(Br),lc=sc&&G.listing?.archiveEncrypted===!0,uc=async(e,t,n)=>{let r=ce(e),i=await rr(r,t,Ve.current,xb(r),n.deleteAfter,n);if(!i.ok&&Zn(i.error)){let e=tr(r);e&&Vn(r);let a=await Pa(r,!!e);a&&(Wn(r,a),i=await rr(r,t,Ve.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},dc=async(e,t)=>{let n=Je(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=j(e,Br)?G.listing?.entries??[]:(await er(e,!1,!1,Ve.current,xb(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${bb(e)}`:n},fc=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let s=await uc(e,a,n);i.push(...s.nested),s.error!==null&&r.push(s.error.length>0&&t.length>1?`${o(e)}: ${s.error}`:s.error)}Qn();for(let e of new Set([...t.map(e=>e.target),Br]))Ga(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}\n${i.join(`
`)}`),a.length>0&&Ma(a.join(`

`)),r.length>0)return;let s=n.deleteAfter&&E(Br)?t.find(e=>j(ce(Br),e.archive)):void 0;if(s){let e=Je(s.archive)??Br;sa(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),$(G.id,e,!0)}},pc=async(e,t)=>{let n=e.map(ce),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await dc(n[0],`here`):null;if(!t)return;Rt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??R?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await dc(e,t.base);n&&i.push({archive:e,target:n})}await fc(i,r)},mc=async(e,t)=>{await pc([e],t)},hc=async(t,n,r)=>{let i=await q(t,n,r);i.ok?r&&!i.pinned&&Ma(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ma(i.error??e(`could_not_add_the_shortcut`))},gc=async t=>{await Jn(t)?(g(t),$(G.id,t)):Ma(e(`this_file_could_not_be_opened_as_an_archive`))},_c=async e=>{sc&&await mc(Br,e)},vc=async()=>{sc&&await mc(Br,{base:`choose`})},yc=e=>{let t=Number(e);Be(t),Ve.current=t,sc&&$(G.id,Br,!0)},bc=K===`home`&&!!R?.overviewBanner,xc=(0,Q.jsxs)(Pb,{children:[(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goBack),disabled:!rc,onClick:e=>{G.index>0&&ai(e)?Wa(G.history[G.index-1]):es()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goForward),disabled:!ic,onClick:e=>{G.index<G.history.length-1&&ai(e)?Wa(G.history[G.index+1]):ts()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goUp),disabled:K!==`files`||!Vr,onClick:e=>{Vr&&(ai(e)?Wa(Vr):Eo(Vr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(wh,{focusToken:at,icon:hi,label:K===`files`?void 0:e(Sf[K]),onContextMenu:K===`files`?(e,t,n)=>Ht({x:t,y:n,path:e}):void 0,onNavigate:Eo,path:K===`files`?Br:Ir}),K===`files`&&(!sc||cc)&&(0,Q.jsx)(Ib,{onClick:e=>Jo(e,Br,()=>void $(G.id,Br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.find),onClick:()=>K===`files`?Qi():$i(),title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),K===`files`&&Yt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Wy,{}),(0,Q.jsx)(Ib,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]}),(0,Q.jsx)(`span`,{ref:gn,style:{display:`contents`}}),sc&&(0,Q.jsxs)(Lb,{children:[(0,Q.jsx)(Wy,{}),lc&&(0,Q.jsxs)(Rb,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:12}),e(`encrypted`)]}),(0,Q.jsx)(Ib,{onClick:()=>void vc(),onContextMenu:e=>{e.preventDefault(),It({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Q.jsx)(un,{})}),(0,Q.jsx)(fe,{icon:(0,Q.jsx)(Ye,{size:15}),onChange:yc,options:fb.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(fb.find(e=>e.value===String(ze))?.label??`auto`)}`,value:String(ze)})]})]}),Sc=Ne.open?{...Ne,index:L}:null,Cc=t=>{let n=Df(t);return n?e(Sf[n]):b(t,li)??ba(di,t,Af(t)||e(`files`))},wc=(0,X.useMemo)(()=>({columns:Bn,gridSize:or,iconSize:fr,mode:$n,sort:`name`,sortDescending:!1}),[Bn,or,fr,$n]),Tc=(0,X.useMemo)(()=>({...ei,columns:[],mode:`grid`}),[ei]),Ec=(0,X.useMemo)(()=>K===`recycle`?{columnList:oy,columns:Bn,defaults:Gn(),global:!1,onChange:_r,onColumns:mr,onShowImages:hr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Kn,view:wc}:K===`gallery`?{columnsPanel:!1,defaults:Gn(),listIconSize:!1,modeSwitch:!1,onChange:Ps,view:Tc}:{defaults:Gn(),onChange:As,onColumns:js,onShowImages:Ms,showImages:fi,view:ei},[K,Bn,Kn,wc,mr,hr,_r,Tc,Ps,ei,As,js,fi,Ms]);return(0,Q.jsx)(_a,{value:di,children:(0,Q.jsxs)(Ob,{$rounded:ye,children:[(0,Q.jsx)(Gf,{settings:R,theme:Xe}),(0,Q.jsx)(Sv,{activeId:G.id,closedTabs:kn,groups:l.map(e=>({...e,count:Ws.filter(t=>t.group===e.id).length})),selectedTabs:a,onClose:Qa,onGroupContextMenu:(e,t,n)=>_({x:t,y:n,group:e}),onNewTab:()=>Wa(),onReorder:Ls,onReorderGroup:vo,onReorderGroupToEnd:bo,onReorderToEnd:yo,savedGroups:f.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ho,onOpenHistory:e=>Ja(`history`,e),onRestoreClosed:eo,onTabContextMenu:wo,onTabSelect:no,onToggleGroup:lo,onTransferToTab:ws,onSelect:i,viewMenu:Ec,tasks:U,onClearTasks:Ts,onCancelTask:Es,activityOpen:on,onActivityOpenChange:sn,panel:cn,onPanelChange:W,trayCount:Sr.length+jn.length,trayVisible:br,onToggleTray:Cs,split:Gr,canSplit:K===`files`,onToggleSplit:jo,details:ut,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>ft(e=>!e),currentFolder:K===`files`&&!m(Br)?Br:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=mb(n),i=hb(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,s=a?hb(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${s}`:i,place:r===`files`?ya(di,i):void 0,archive:r===`files`&&E(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?b(i,li)??ba(di,i,o(i)||e(`files`)):e(Sf[r]),partner:a?{title:b(s,li)??ba(di,s,o(s)||e(`files`)),place:ya(di,s)}:void 0}})}),(0,Q.jsxs)(kb,{children:[(0,Q.jsx)(zh,{activeKind:K,asideRef:fn,currentPath:K===`files`?Ir:``,drives:A,historyVersion:Qe,onNavigate:Eo,onOpenView:Ja,homePath:k.find(e=>e.kind===`home`)?.path??``,places:k,recent:He,recentLimit:We,version:nt}),(0,Q.jsxs)(Mb,{ref:Wi,children:[(0,Q.jsxs)(Wb,{children:[(0,Q.jsxs)(Gb,{children:[K!==`files`&&(bc?(0,Q.jsx)(Fb,{children:xc}):xc),(0,Q.jsx)(Nb,{children:(0,Q.jsxs)(X.Suspense,{fallback:null,children:[K!==`files`&&Ne.open&&(0,Q.jsx)(_h,{current:L,focusToken:Fe,matchCase:Ne.matchCase,mode:Ne.mode,onClose:ea,onMatchCase:()=>Pe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Pe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ta(1),onPrevious:()=>ta(-1),onQuery:e=>Pe(t=>({...t,query:e})),onRegex:()=>Pe(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Ne.query,regex:Ne.regex,total:Le,onSelectMatches:K===`gallery`||K===`recycle`?()=>ke(e=>e+1):void 0}),K===`files`?Gr&&Ur?(0,Q.jsxs)(Bb,{ref:Ko,children:[(0,Q.jsxs)(Vb,{$eased:!ie,style:{flex:Kr?1:C},children:[(0,Q.jsxs)(zb,{$active:kt===`primary`,onPointerDown:()=>jt(`primary`),children:[(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goBack),disabled:!rc,onClick:e=>{let t=G.index-1;t<0||(ai(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goForward),disabled:!ic,onClick:e=>{let t=G.index+1;t>=G.history.length||(ai(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goUp),disabled:!Vr,onClick:e=>{Vr&&(ai(e)?Wa(Vr):$(G.id,Vr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(wh,{focusToken:kt===`primary`?at:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(G.id,e),path:Br}),(0,Q.jsx)(Ib,{onClick:e=>Jo(e,Br,()=>void $(G.id,Br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),Yt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Wy,{}),(0,Q.jsx)(Ib,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]})]}),ac(G,!0),kt===`primary`&&oc]}),(0,Q.jsx)(Hb,{$closing:ne,onDoubleClick:()=>ee(.5),onPointerDown:qo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Vb,{$eased:!ie,$folded:Kr,style:{flex:Kr?0:1-C},children:[(0,Q.jsxs)(zb,{$active:kt===`secondary`,onPointerDown:()=>jt(`secondary`),children:[(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goBack),disabled:Ur.index<=0,onClick:e=>{let t=Ur.index-1;t<0||(ai(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goForward),disabled:Ur.index>=Ur.history.length-1,onClick:e=>{let t=Ur.index+1;t>=Ur.history.length||(ai(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index>=Ur.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.goUp),disabled:!Xr,onClick:e=>{Xr&&(ai(e)?Wa(Xr):$(Ur.id,Xr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(wh,{focusToken:kt===`secondary`?at:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(Ur.id,e),path:qr}),(0,Q.jsx)(Ib,{onClick:e=>Jo(e,qr,()=>void $(Ur.id,qr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Ib,{"data-shortcut":Jr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),Yt.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Wy,{}),(0,Q.jsx)(Ib,{onClick:e=>Qo(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]})]}),ac(Ur,!1),kt===`secondary`&&oc]})]}):(0,Q.jsxs)(Q.Fragment,{children:[xc,(0,Q.jsxs)(Ub,{children:[ac(G,!0),oc]})]}):K===`home`?(0,Q.jsx)(Zy,{platform:pe?.platform,drives:A,find:Sc,historyVersion:Qe,onSearchMatches:Re,homePath:k.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Us,onHistoryChanged:()=>$e(e=>e+1),onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),settingsVersion:nt,theme:Xe,onOpen:Eo,onLayoutChanged:Vs,onPlacesChanged:le,onRecentCleared:Hs,places:k,recent:He,recentLimit:We,visibilityVersion:ct}):K===`settings`?(0,Q.jsx)(Qy,{appInfo:pe,find:Sc,focusSection:ge,onSearchMatches:Re,onSettingsChanged:Vs}):K===`gallery`?(0,Q.jsx)($y,{platform:pe?.platform,toolbarSlot:mn,onStatusChange:Lo,confirmDelete:R?.confirmDelete??En().confirmDelete,find:Sc,onSearchMatches:Re,openOnSingleClick:R?.openOnSingleClick??En().openOnSingleClick,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),shortcuts:z,showCheckboxes:R?.showCheckboxes??En().showCheckboxes,selectMatchesToken:Oe,onPreviewChange:Fo,view:ei}):K===`history`?(0,Q.jsx)(tb,{onOpen:(e,t)=>t?Wa(e):Eo(e),onStatusChange:Lo,toolbarSlot:mn}):(0,Q.jsx)(eb,{find:Sc,toolbarSlot:mn,columns:Bn,gridSize:or,iconSize:fr,imageStripHeight:pi,mode:$n,onImageStripHeight:Ns,onStatusChange:Lo,onOpenLocation:Eo,onShowDetails:()=>ft(!0),platform:pe?.platform,selectMatchesToken:Oe,showPreview:Kn,onPreviewChange:Io})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)(hs,{emptyNote:e(`nothing_selected`),info:Bo,onWidth:Mo,onWidthCommit:No,open:ut,selectionNote:Vo,videoAudio:R?.previewVideoAudio??En().previewVideoAudio,videoAutoplay:R?.previewVideoAutoplay??En().previewVideoAutoplay,width:mt})]}),(0,Q.jsxs)(Xb,{children:[(0,Q.jsx)(`span`,{children:Ho}),(0,Q.jsxs)(Kb,{children:[!Go&&(0,Q.jsx)(Jd,{}),Uo&&(0,Q.jsx)(sd,{git:Uo}),Wo?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{children:[`v`,Wo.version,` · `,Wo.platform]}),Wo.debug&&(0,Q.jsx)(Yb,{children:`debug`}),M?.available&&(0,Q.jsxs)(qb,{onClick:e=>{_e(`updates`),Ja(`settings`,ai(e))},title:e(`version_version_is_available`,{version:M.latest}),type:`button`,children:[(0,Q.jsx)(Jb,{}),e(`update_available`)]})]}):Go?(0,Q.jsx)(`span`,{children:e(`browser_preview`)}):null]})]})]})]}),(0,Q.jsx)(Uc,{clipboardItems:jn,clipboardMove:Ln,currentDirectory:K===`files`?Ir:``,items:Sr,onAdd:e=>void os(e),onClear:us,onClose:()=>xr(!1),onCopyToClipboard:e=>void ms(e),onPosition:xs,onPositionCommit:Ss,onRemove:ss,onTransfer:ws,position:Mr,visible:br}),Nt&&(0,Q.jsx)(Za,{creationOnly:!0,directory:Nt.directory,menu:{x:Nt.x,y:Nt.y,paths:[],background:!0},onClose:()=>Ft(null),onCreateFile:e=>void $o(e),onCreateFolder:e=>void $o(null,e),shortcuts:z}),Vt&&(0,Q.jsx)(Za,{allowCompression:!0,directory:Je(Vt.path)??Vt.path,menu:{x:Vt.x,y:Vt.y,paths:[Vt.path]},onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),onArchiveCreated:e=>{e&&Ga(Je(Vt.path)??Vt.path)},onClose:()=>Ht(null),onCompressTo:(e,t)=>Kt({paths:e,name:t}),onCopy:(e,t)=>void jr(e,t),onDelete:e=>void Rr(e,!1).then(()=>Ga(Je(Vt.path)??Vt.path)),onOpen:(e,t)=>t?Wa(e):void $(G.id,e),onOpenFile:e=>void sr(e),onPaste:e=>void Tr(e).then(t=>{t.ok&&Ga(e)}),onRefresh:()=>Ga(Vt.path),shortcuts:z,target:{path:Vt.path,isDirectory:!0}}),Wt&&(0,Q.jsx)(so,{initialDirectory:Je(Vt?.path??Br)??Br,initialName:Wt.name,onCancel:()=>Kt(null),onCompress:async e=>{let t=await Lr(Wt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ma(t.error),t.ok)}}),zt&&(0,Q.jsx)(Mi,{items:[{label:Cc(zt.tab.history[zt.tab.index]??``),icon:(0,Q.jsx)(kf,{location:zt.tab.history[zt.tab.index]??``}),tooltip:zt.tab.history[zt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...zt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>zt.direction===`back`?e<zt.tab.index:e>zt.tab.index).sort((e,t)=>zt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Cc(e),icon:(0,Q.jsx)(kf,{location:e}),tooltip:e,onSelect:()=>{let n=zt.tab;Bt(null),Ua(n.id,e,t)}}))],onClose:()=>Bt(null),x:zt.x,y:zt.y}),h&&`tab`in h&&(0,Q.jsx)(Mi,{items:So(h.tab),onClose:()=>_(null),x:h.x,y:h.y}),h&&`group`in h&&(0,Q.jsx)(Mi,{items:To(h.group),onClose:()=>_(null),x:h.x,y:h.y}),v&&(0,Q.jsx)(Co,{colors:v.kind===`new-group`?sb.map((t,n)=>({value:t,label:e(cb[n])})):void 0,confirmLabel:e(`ok`),initial:v.kind===`rename-group`?v.value:e(`group`),initialColor:v.kind===`new-group`?sb[l.length%sb.length]:void 0,onCancel:()=>y(null),onConfirm:xo,title:v.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,Q.jsx)(Hy,{}),H&&(0,Q.jsx)(Mi,{items:[{label:e(`extract_here`),onSelect:()=>void _c({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void _c({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void _c({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void _c({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void _c({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void _c({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void _c({base:`choose`})}],onClose:()=>It(null),x:H.x,y:H.y}),Lt&&(0,Q.jsx)(Mf,{count:Lt.count,destination:Lt.destination,inPlace:Lt.inPlace||Lt.deleteAfter,nested:Lt.nested,onCancel:()=>Rt(null),onExtract:e=>{let t=Lt.paths;Rt(null),fc(t.map(t=>({archive:ce(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),wr&&(0,Q.jsx)(Kf,{action:wr.prompt.action,delaySeconds:wr.prompt.delaySeconds,hits:wr.prompt.hits,onCancel:()=>{wr.resolve(!1),Dr(null)},onConfirm:()=>{wr.resolve(!0),Dr(null)},permanent:wr.prompt.permanent},wr.id),(0,Q.jsx)(op,{}),(0,Q.jsx)(dh,{}),(0,Q.jsx)(uh,{}),be&&(0,Q.jsx)(pp,{request:be}),P&&(0,Q.jsx)(Fm,{conflicts:P.conflicts,move:P.move,defaultAction:R?.conflictDefaultAction??En().conflictDefaultAction,remember:R?.conflictRememberChoice??En().conflictRememberChoice,onResolve:e=>{P.resolve(e),xe(null)}}),x&&(0,Q.jsx)(Sy,{code:x.code,deviceName:x.deviceName,onAccept:()=>{oi(x.requestId,!0),S(null)},onReject:()=>{oi(x.requestId,!1),S(null)}}),(0,Q.jsx)(Zv,{}),(0,Q.jsx)(Mt,{})]})})}var Ob=H.div`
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
`,kb=H.div`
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
`,Ab=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,jb=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Mb=H.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Nb=H.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${kt}
`,Pb=H.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${wt}
`,Fb=H.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Ib=Uy,Lb=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Rb=H.span`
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
`,zb=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${wt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Rt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Bb=H.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Vb=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Ft}
    ${({$folded:e})=>e&&Zt}
`,Hb=H.div`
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
        /* Closing folds the line away with the pane, so the divider never outlives its panes. */
        ${({$closing:e})=>e?Lt:Kt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Ub=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Wb=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Gb=H.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Kb=H.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,qb=H.button`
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
`,Jb=H.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Yb=H.span`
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
`,Xb=H.footer`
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
`;async function Zb(){return V.available?await V.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=xt()?`dark`:`light`;var Qb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Qb),Be(),Ne(),window.addEventListener(`pagehide`,Ti);var $b=document.getElementById(`root`),ex=new URLSearchParams(window.location.search).get(`picker`),tx=ex===`folder`||ex===`file`||ex===`save`?(0,X.lazy)(()=>Xy(()=>import(`./PickerWindow-Che__x48.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,nx=tx===null?Promise.resolve(null):Zb().catch(()=>null);if($b){let e=e=>{xi(),(0,Li.createRoot)($b).render((0,Q.jsx)(X.StrictMode,{children:(0,Q.jsx)(Vt,{children:tx===null?(0,Q.jsx)(Db,{}):(0,Q.jsx)(X.Suspense,{fallback:null,children:(0,Q.jsx)(tx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:ex===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:ex===`save`})})})}))};Promise.all([yn().catch(()=>null),nx]).then(([t,n])=>{t!==null&&(ti(t.shortcuts),Ke(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Qi as A,bo as C,ya as D,Sa as E,ia as F,sa as I,$i as L,oa as M,ta as N,va as O,ea as P,Ji as R,Ps as S,Ma as T,zl as _,ay as a,tc as b,_h as c,lp as d,op as f,Df as g,jf as h,ny as i,Z as j,ra as k,uh as l,kf as m,Uy as n,zh as o,Kf as p,Wy as r,wh as s,Xy as t,Fm as u,Pc as v,Za as w,Ks as x,xc as y};