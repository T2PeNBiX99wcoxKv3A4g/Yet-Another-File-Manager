const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-Bk_e7-Md.js","assets/panel-CuJdu0_t.js","assets/files-Co98WT_u.js","assets/scrollbars-64j_7wAh.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-Ba3t-SpE.js","assets/storage-Bw09vLxq.js","assets/share-BeZGv05G.js","assets/grouping-B7MWTERS.js","assets/operations-Lkg0Dple.js","assets/SettingsView-CWoL0bk9.js","assets/GalleryView-CjyhNwWR.js","assets/RecycleView-ca53KXU0.js","assets/HistoryView-CYnsZRpE.js","assets/PickerWindow-E-9tbj1g.js","assets/dialog-DNs5fECs.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as ee,Mt as T,N as te,Nt as E,O as D,Ot as O,P as ne,Pt as re,Q as k,R as ie,Rt as A,S as ae,St as oe,T as j,Tt as se,U as M,Ut as N,V as ce,Vt as le,W as ue,Wt as de,X as fe,Xt as P,Y as pe,Yt as me,_ as he,_t as ge,a as _e,b as ve,bt as F,ct as ye,et as be,f as I,ft as xe,g as Se,h as Ce,ht as we,it as Te,j as Ee,k as De,kt as Oe,l as ke,lt as Ae,m as je,n as Me,nt as Ne,ot as Pe,p as L,q as R,qt as Fe,r as Ie,rt as Le,st as Re,t as ze,u as Be,ut as Ve,v as He,vt as Ue,w as We,xt as Ge,y as z,z as Ke,zt as B}from"./scrollbars-64j_7wAh.js";import{$ as qe,$t as Je,A as Ye,Ct as Xe,D as Ze,Dt as Qe,E as V,Et as $e,F as et,Ft as tt,G as nt,H as rt,I as it,J as at,K as ot,Lt as st,Mt as ct,Nt as lt,O as ut,Ot as dt,P as ft,Q as pt,Sn as mt,St as ht,Tt as gt,Ut as _t,W as vt,Wt as yt,Xt as bt,Z as xt,_ as St,_n as Ct,_t as wt,a as Tt,an as Et,at as Dt,b as Ot,c as kt,d as At,dn as jt,dt as Mt,en as Nt,f as Pt,ft as Ft,g as It,gt as Lt,h as Rt,hn as zt,ht as Bt,i as Vt,in as Ht,jt as Ut,k as H,kt as Wt,lt as Gt,m as Kt,mn as U,mt as qt,nn as Jt,nt as Yt,o as Xt,on as Zt,p as Qt,pt as $t,q as en,r as tn,rn as nn,rt as rn,s as an,st as on,t as sn,tt as cn,u as ln,un as W,ut as un,v as dn,vn as G,x as fn,xt as pn,y as mn,yn as hn,yt as gn,z as _n}from"./panel-CuJdu0_t.js";import{C as vn,D as yn,H as bn,I as xn,K as Sn,L as Cn,M as wn,N as Tn,Q as En,R as Dn,T as On,U as kn,W as An,X as jn,Y as Mn,_ as Nn,_t as Pn,at as Fn,b as In,c as Ln,ct as Rn,dt as zn,et as Bn,f as Vn,ft as Hn,g as Un,h as Wn,ht as Gn,i as Kn,it as qn,k as Jn,l as Yn,lt as Xn,m as Zn,mt as Qn,nt as $n,ot as er,p as tr,pt as nr,q as rr,s as ir,st as ar,u as or,ut as sr,w as K,x as cr,y as lr}from"./files-Co98WT_u.js";import{A as ur,C as dr,D as fr,E as pr,F as mr,I as hr,L as gr,M as _r,N as vr,O as yr,P as br,S as xr,T as Sr,_ as Cr,a as wr,b as Tr,c as Er,d as Dr,f as Or,g as kr,h as Ar,i as jr,j as Mr,k as Nr,l as Pr,m as q,n as J,o as Fr,p as Ir,r as Lr,s as Rr,t as zr,u as Br,v as Vr,w as Hr,x as Ur,y as Wr}from"./operations-Lkg0Dple.js";import{B as Gr,C as Kr,D as qr,F as Jr,G as Yr,H as Xr,I as Zr,K as Qr,L as $r,N as ei,P as ti,R as ni,T as ri,U as ii,V as ai,Z as oi,_ as si,d as ci,m as li,o as ui,q as di,r as fi,s as pi,t as mi,u as hi,w as gi,y as _i,z as Y}from"./share-BeZGv05G.js";import{a as vi,c as yi,i as bi,l as xi,n as Si,o as Ci,r as wi,s as Ti,t as Ei,u as Di}from"./storage-Bw09vLxq.js";import{c as Oi,i as ki,l as Ai,n as ji,r as Mi,s as Ni,t as Pi}from"./grouping-B7MWTERS.js";import{i as Fi,n as Ii,r as Li,t as Ri}from"./dialog-DNs5fECs.js";var X=mt(hn(),1),Z=me();function zi(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Bi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?zi(c(e.name),c(t.name)):zi(e.name,t.name);return i===0&&n!==`name`&&(i=zi(e.name,t.name)),r?-i:i}function Vi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Bi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Hi(e,t){return[...e].sort((e,n)=>Bi(e,n,t.sort,t.sortDescending))}var Ui=new Map,Wi=new Map,Gi=new Set,Ki=new Set,qi=new Map;async function Ji(e){if(U.available){if(Gi.has(e))Ki.add(e);else{Gi.add(e);try{let t=Wi.get(e)??0,n=await U.request(`app.ping.pending`,{type:e,since:t});Wi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Ui.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Gi.delete(e),Ki.delete(e)&&Ji(e)}}}}function Yi(e,t){let n=Ui.get(e);n||(n=new Set,Ui.set(e,n));let r=e=>t(e);return n.add(r),!qi.has(e)&&U.available&&qi.set(e,U.on(t=>{t.type===e&&Ji(e)})),n.size===1&&Ji(e),()=>{n.delete(r),n.size>0||(Ui.delete(e),qi.get(e)?.(),qi.delete(e))}}var Xi={managed:0,private:0,workingSet:0,available:0};async function Zi(){return U.available?await U.request(`app.memory`):Xi}async function Qi(){return U.available?await U.request(`app.memory.trim`):Xi}async function $i(){return U.available?(await U.request(`app.memory.webview`)).ok===!0:!1}async function ea(){U.available&&await U.request(`app.openCrashDumps`)}async function ta(){return U.available?(await U.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var na={registered:!1,pathMatches:!1,registeredPath:null};async function Q(){return U.available?await U.request(`app.scheme`):na}async function ra(e){return U.available?await U.request(`app.scheme.set`,{enabled:e}):na}var ia={supported:!1,mode:`none`,active:!1,error:null};async function aa(){return U.available?await U.request(`app.startup`):ia}async function oa(e){return U.available?await U.request(`app.startup.set`,{mode:e}):ia}async function sa(){return U.available?(await U.request(`app.tasks`)).tasks:[]}async function ca(){U.available&&await U.request(`app.tasks.clear`)}async function la(e){return U.available?(await U.request(`app.tasks.cancel`,{id:e})).ok:!1}async function ua(e,t){return U.available?(await U.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function da(e,t=null){U.available&&e&&await U.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function fa(){return U.available?pa((await U.request(`fs.busy`)).entries??[]):{}}function pa(e){let t={};for(let n of e)t[A(n.path)]=n.kind;return t}function ma(e,t){let n=A(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=B(n);if(r===null)return null;n=A(r)}return null}var ha=(0,X.createContext)({places:{},useIcons:!1}),ga=ha.Provider;function _a(){return(0,X.useContext)(ha)}function va(e,t){return e.places[A(t)]}function ya(e,t,n){return va(e,t)?.name||n}var ba={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function xa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(ba[$r(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Sa=Date.now(),Ca=new Set,wa=null,Ta=()=>{Sa=Date.now();for(let e of Ca)e()};function Ea(e){return Ca.add(e),wa===null&&(wa=window.setInterval(Ta,1e3)),()=>{Ca.delete(e),Ca.size===0&&wa!==null&&(window.clearInterval(wa),wa=null)}}function Da(){return Sa}var $=jt();function Oa({value:e}){let t=(0,X.useSyncExternalStore)(Ea,Da);return(0,$.jsx)($.Fragment,{children:T(e,t)})}var ka=null,Aa=null;function ja(e){ka=e}function Ma(e){return ka?ka(e):Promise.resolve()}function Na(e){Aa=e}function Pa(e,t=!1){return Aa?Aa(e,t):Promise.resolve(null)}async function Fa(e,t){if(!U.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await U.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:u(e)}}}async function Ia(e,t=0,n=50){if(!U.available)throw Error(`Git is unavailable in the browser preview.`);return await U.request(`git.log`,{path:e,skip:t,limit:n})}async function La(e,t){if(!U.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await U.request(e,t)}catch(e){return{ok:!1,message:u(e)}}}async function Ra(e){return await La(`git.fetch`,{path:e})}async function za(e){return await La(`git.pull`,{path:e})}async function Ba(e){return await La(`git.push`,{path:e})}async function Va(e,t,n){return await La(`git.commit`,{path:e,message:t,paths:n})}var Ha=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ua=null,Wa=0,Ga=new Set;function Ka(){Wa+=1;for(let e of Ga)e()}function qa(e){return Ga.add(e),()=>Ga.delete(e)}function Ja(){return Wa}function Ya(e){Ua=e,Ka()}function Xa(){return(0,X.useSyncExternalStore)(qa,Ja,Ja),Ua}function Za({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:ee,onAddToStartMenu:T,allowCompression:te=!1,platform:D,onCompressTo:O,onArchiveCreated:ne,gitEntries:k,gitRepository:ie,onGitChanged:ae,onGitCommit:oe}){let j=W(),se=Xa(),M=E(t),N=new Set((0,X.useSyncExternalStore)(jn,An)?.contextMenuHidden??[]),ce=D===`windows`,[le,ue]=(0,X.useState)({verbs:[],safe:!0,covered:0,total:0,loading:!1}),[de,fe]=(0,X.useState)({recommended:[],other:[],loading:!1}),[P,pe]=(0,X.useState)(null),me=(0,X.useRef)(0),he=(0,X.useRef)(0),ge=e?.paths.length===1,_e=e?.background?t?[t]:[]:e?.paths??[],ve=e?.background?t||null:ge&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){ue({verbs:[],safe:!0,covered:0,total:0,loading:!1}),fe({recommended:[],other:[],loading:!1});return}let t=++me.current,r=ce&&!M?J(_e):null;ue(r?{...r,loading:!1}:{verbs:[],safe:!0,covered:0,total:0,loading:ce&&_e.length>0&&!M}),!r&&ce&&_e.length>0&&!M&&q(_e).then(e=>{me.current===t&&ue({...e,loading:!1})},()=>{me.current===t&&ue({verbs:[],safe:!0,covered:0,total:0,loading:!1})});let i=++he.current;!M&&ge&&n&&ce?(fe({recommended:[],other:[],loading:!0}),Ir(n.path).then(e=>{he.current===i&&fe({...e,loading:!1})},()=>{he.current===i&&fe({recommended:[],other:[],loading:!1})})):fe({recommended:[],other:[],loading:!1})},[e,ge,n?.path,n?.isDirectory,_e.length,M]),(0,X.useEffect)(()=>{if(!e||M||!ve){pe(null);return}let t=!0;return Or(ve).then(e=>{t&&pe(e)},()=>{t&&pe(null)}),()=>{t=!1}},[e,ve,M]),!e)return null;let F=[],ye=[],be=()=>v||u?F:ei(F,N),I=new Set((C??[]).map(A)),xe=e.background?t?[t]:[]:e.paths,Se=xe.length>0&&xe.every(e=>I.has(A(e))),Ce=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&re(e.path)).map(e=>e.path),we=()=>n?Te(n.path,n.isDirectory):`Archive`,Te=(e,t)=>{let n=o(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Ee=async(e,n=we())=>{let r=await Lr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ne?.(r.path,!0):Ma(r.error??j(`could_not_create_the_archive`)))},De=e=>Oi(e.join(`
`)),Oe=new Map(Object.entries(k??{}).map(([e,t])=>[e.toLowerCase(),t])),ke=e=>Oe.get(o(e).toLowerCase())??null,Ae=async(e,t)=>{let n=await Fa(e,t);n.ok?ae?.():Ma(n.error??j(`git_index_change_failed`))},je=async e=>{let t=await e;t.ok?ae?.():Ma(t.message??j(`git_operation_failed`))},Me=e=>{let n=[],r=[];for(let t of e){let e=ke(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:j(`git_commit`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>oe?.(e)},{label:j(`git_fetch`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void je(Ra(t))},{label:j(`git_pull`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void je(za(t))},{label:j(`git_push`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void je(Ba(t))}];return r.length>0&&i.push({label:j(`git_stage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(r,!1)}),n.length>0&&i.push({label:j(`git_unstage`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:r.length===0,onSelect:()=>void Ae(n,!0)}),i},Ne=async()=>{if(!ve||P===null)return;let e=await dr(ve,!P);e.ok?(pe(e.enabled),y?.()):Ma(e.error??j(`could_not_change_the_case_sensitivity`))},Pe=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await wr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await wr(e,t,`${a}\\${$a(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?y?.():Ma(o.error??j(`could_not_create_the_link`))},L=async e=>{if(!n)return;let r=await Jr(t);r&&await Pe(e,n.path,r,o(n.path),e.endsWith(`-copy`))},R=async e=>{let n=se?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),s=A(a)===A(t);await Pe(n,r.path,t,o(r.path),i&&!s)}},Fe=async e=>{let t=null;for(let n of e)t??=(await Fr(n)).error;t?Ma(t):y?.()},Ie=async e=>{let n=e===`file`?await ti():await Jr();if(!n)return;let r=await Fr(n,t);r.ok?y?.():Ma(r.error??j(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await Br(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ya({paths:t})},Re=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>Ya(null)},...t?[{label:j(`hard_link`),icon:(0,$.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard`)}]:[],{label:j(`symbolic_link`),icon:(0,$.jsx)(en,{size:14}),separatorBefore:!t,onSelect:()=>void R(`symbolic-file`)},...n?[...ce?[{label:j(`directory_junction`),icon:(0,$.jsx)(at,{size:14}),onSelect:()=>void R(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void R(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void R(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void R(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void R(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void R(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ye.push({label:j(`new_folder`),icon:(0,$.jsx)(Xe,{size:16}),shortcut:Yr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:j(`folder`),icon:(0,$.jsx)(at,{size:14}),onSelect:()=>g(!1)}),!M&&ce&&e.push({label:j(`case_sensitive_folder`),icon:(0,$.jsx)(V,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Ha.map((e,t)=>({label:`${j(e.label)} (${e.extension})`,icon:(0,$.jsx)(en,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!M&&ce&&e.push({label:j(`shortcut_to_a_file`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:j(`shortcut_to_a_folder`),icon:(0,$.jsx)(at,{size:14}),onSelect:()=>void Ie(`folder`)}),F.push({id:`new`,label:j(`new`),icon:(0,$.jsx)(Xe,{size:14}),children:e,onSelect:()=>void 0})}if(M||F.push({id:`create_link`,label:j(`create_link`),icon:(0,$.jsx)(dt,{size:14}),disabled:!se,children:Re(),onSelect:()=>void 0}),v)return(0,$.jsx)(Ni,{items:be(),onClose:s,quick:ye,x:e.x,y:e.y});!M&&c&&F.push({id:`open_in_new_tab`,label:j(`open_in_new_tab`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>c(t,!0)}),F.push({id:`copy_as_path`,label:j(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void De([t])}),b&&F.push({id:`add_to_file_tray`,label:j(`add_to_file_tray`),icon:(0,$.jsx)($t,{size:14}),onSelect:()=>b([t])}),!M&&(Se?S:x)&&F.push({id:`add_to_favorites`,label:j(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(Yt,{size:14}):(0,$.jsx)(cn,{size:14}),onSelect:()=>Se?S?.([t]):x?.([t])}),!M&&P!==null&&F.push({id:`case_sensitive_names`,label:j(`case_sensitive_names`),icon:(0,$.jsx)(V,{size:14}),checked:P,onSelect:()=>void Ne()}),!M&&ae&&ie&&F.push({id:`git`,label:j(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:Me([]),onSelect:()=>void 0}),!M&&te&&(F.push({id:`open_in_terminal`,label:j(`open_in_terminal`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>void Cr(t)}),F.push({id:`show_in_explorer`,label:j(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(at,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(t)})),h&&ye.push({label:j(`paste`),icon:(0,$.jsx)(Lt,{size:16}),disabled:!a,shortcut:Yr(i.paste),onSelect:()=>h(t)}),M||ye.push({label:j(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Yr(i.properties),onSelect:()=>void pr([t])})}else{if(u&&F.push({label:j(`choose`),icon:(0,$.jsx)(Ze,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&F.push({id:`open`,label:j(`open`),icon:(0,$.jsx)(Ot,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&F.push({id:`open_in_new_tab`,label:j(`open_in_new_tab`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>c(n.path,!0)}),h&&F.push({id:`paste_into_folder`,label:j(`paste_into_folder`),icon:(0,$.jsx)(Lt,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),M||F.push({id:`open_in_terminal`,label:j(`open_in_terminal`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>void Cr(n.path)})),!M&&ge&&n&&!n.isDirectory&&ee&&F.push({id:`open_as_archive`,label:j(`open_as_archive`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>ee(n.path)}),!M&&ae&&ie&&F.push({id:`git`,label:j(`git`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,children:Me(e.paths),onSelect:()=>void 0}),!M&&Ce.length>0&&w&&F.push({id:`extract_archive`,label:j(`extract_archive`),icon:(0,$.jsx)(dn,{size:14}),separatorBefore:!0,children:[{label:j(`extract_here`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`here`})},{label:j(`extract_here_and_free_the_archive_s_space`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:j(`extract_here_and_unpack_the_inner_archives`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`here`,nested:!0})},{label:j(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:j(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(dn,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`named`})},{label:j(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`auto`})},{label:j(`extract_here_and_delete`),icon:(0,$.jsx)(dn,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0})},{label:j(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`named`,deleteAfter:!0})},{label:j(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>w(Ce,{base:`auto`,deleteAfter:!0})},{label:j(`extract_to`),icon:(0,$.jsx)(at,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`choose`})}],onSelect:()=>void 0}),D===`windows`&&!M&&ge&&n&&T&&F.push({id:`add_to_start_menu`,label:j(`add_to_start_menu`),icon:(0,$.jsx)(Ut,{size:14}),separatorBefore:!0,children:[{label:j(`add_to_user_start_menu`),icon:(0,$.jsx)(Ut,{size:14}),onSelect:()=>T(n.path,`user`,!1)},{label:j(`pin_to_user_start_menu`),icon:(0,$.jsx)(pn,{size:14}),onSelect:()=>T(n.path,`user`,!0)},{label:j(`add_to_global_start_menu`),icon:(0,$.jsx)(qe,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`machine`,!1)},{label:j(`pin_to_global_start_menu`),icon:(0,$.jsx)(pn,{size:14}),onSelect:()=>T(n.path,`machine`,!0)}],onSelect:()=>void 0}),!M&&ce&&ge&&n){let e=[];if(de.loading)e.push({label:j(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of de.recommended)e.push({label:t.name,group:j(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void Wr(n.path,t.path).then(e=>{e||Vr(n.path)})});for(let t of de.other)e.push({label:t.name,group:j(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(vt,{size:14}),onSelect:()=>void Wr(n.path,t.path).then(e=>{e||Vr(n.path)})})}e.push({label:j(`choose_another_app`),icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,onSelect:()=>void Vr(n.path)}),F.push({id:`open_with_2`,label:j(`open_with_2`),icon:(0,$.jsx)(vt,{size:14}),children:e,onSelect:()=>void Vr(n.path)})}if(!M&&D===`windows`&&e.paths.length>0&&F.push({id:`share`,label:j(`share`),icon:(0,$.jsx)(dt,{size:14}),separatorBefore:!0,onSelect:()=>void Hr(e.paths).then(e=>{e.ok||Ma(e.error??j(`could_not_open_the_share_sheet`))})}),M||F.push({id:`compress`,label:j(`compress`),icon:(0,$.jsx)(dn,{size:14}),separatorBefore:!0,children:[{label:j(`compress_to_zip`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>void Ee(e.paths)},{label:j(`compress_to`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>O?.(e.paths,we())}],onSelect:()=>void 0}),!M&&(e?.paths.length??0)>0){let e=[{label:j(`select_link_source`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Le()},...se?[{label:j(`cancel_selected_link`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>Ya(null)}]:[],...ge&&n?n.isDirectory?[{label:j(`symbolic_link`),icon:(0,$.jsx)(at,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-folder`)},...ce?[{label:j(`directory_junction`),icon:(0,$.jsx)(at,{size:14}),onSelect:()=>void L(`junction`)}]:[],{label:j(`smart_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void L(`smart-copy`)},{label:j(`smart_mirror`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`smart-mirror`)},{label:j(`multi_version_smart_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`multi-version-smart-copy`)},{label:j(`hardlink_copy`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void L(`hard-copy`)},{label:j(`symbolic_link_copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void L(`symbolic-copy`)}]:[{label:j(`symbolic_link`),icon:(0,$.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void L(`symbolic-file`)},{label:j(`hard_link`),icon:(0,$.jsx)(en,{size:14}),onSelect:()=>void L(`hard`)}]:[]];F.push({id:`create_link`,label:j(`create_link`),icon:(0,$.jsx)(dt,{size:14}),children:e,onSelect:()=>void 0})}!M&&ce&&e.paths.length>0&&F.push({id:`create_shortcut`,label:j(`create_shortcut`),icon:(0,$.jsx)(dt,{size:14}),onSelect:()=>void Fe(e.paths)}),!M&&n?.isDirectory&&P!==null&&F.push({id:`case_sensitive_names`,label:j(`case_sensitive_names`),icon:(0,$.jsx)(V,{size:14}),checked:P,onSelect:()=>void Ne()}),F.push({id:`copy_as_path`,label:j(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void De(e.paths)}),b&&F.push({id:`add_to_file_tray`,label:j(`add_to_file_tray`),icon:(0,$.jsx)($t,{size:14}),onSelect:()=>b(e.paths)}),!M&&(Se?S:x)&&F.push({id:`add_to_favorites`,label:j(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,$.jsx)(Yt,{size:14}):(0,$.jsx)(cn,{size:14}),onSelect:()=>Se?S?.(xe):x?.(xe)}),M||F.push({id:`show_in_explorer`,label:j(ce?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(at,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(xe[0])}),m&&ye.push({label:j(`cut`),icon:(0,$.jsx)(it,{size:16}),shortcut:Yr(i.cut),onSelect:()=>m(e.paths,!0)},{label:j(`copy`),icon:(0,$.jsx)(ft,{size:16}),shortcut:Yr(i.copy),onSelect:()=>m(e.paths,!1)}),ge&&n&&f&&ye.push({label:j(`rename`),icon:(0,$.jsx)(gn,{size:16}),shortcut:Yr(i.rename),onSelect:()=>f(n.path)}),p&&ye.push({label:j(`delete`),icon:(0,$.jsx)(st,{size:16}),danger:!0,shortcut:Yr(i.delete),onSelect:()=>p(e.paths)}),M||ye.push({label:j(`properties`),icon:(0,$.jsx)(xt,{size:16}),shortcut:Yr(i.properties),onSelect:()=>void pr(e.paths)})}if(le.loading)F.push({id:`more_actions`,label:j(`more_actions`),icon:(0,$.jsx)(vt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(le.verbs.length>0){let e={items:[],children:new Map};for(let t of le.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Qa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Dr(_e,le.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Qa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=le.total>le.covered?` (${le.covered}/${le.total})`:``;F.push({id:`more_actions`,label:`${j(le.safe?`more_actions`:`more_actions_extensions`)}${r}`,icon:(0,$.jsx)(vt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Ni,{items:be(),onClose:s,quick:ye,x:e.x,y:e.y})}function Qa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Ot,{size:14});case`document`:return(0,$.jsx)(_n,{size:14});case`cut`:return(0,$.jsx)(it,{size:14});case`copy`:return(0,$.jsx)(ft,{size:14});case`paste`:return(0,$.jsx)(Lt,{size:14});case`trash`:return(0,$.jsx)(st,{size:14});case`pencil`:return(0,$.jsx)(gn,{size:14});case`gear`:return(0,$.jsx)(xt,{size:14});case`star`:return(0,$.jsx)(Ut,{size:14});case`pin`:return(0,$.jsx)(pn,{size:14});case`executable`:return(0,$.jsx)(vt,{size:14});case`share`:return(0,$.jsx)(dt,{size:14});case`arrow`:return(0,$.jsx)(Ot,{size:14});default:return(0,$.jsx)(St,{size:14})}}function $a(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var eo=P();function to({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var no=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ro=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ao=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],oo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function so({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=W(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,p]=(0,X.useState)(`5`),[m,h]=(0,X.useState)(`default`),[g,_]=(0,X.useState)(`none`),[v,y]=(0,X.useState)(``),[b,x]=(0,X.useState)(`0`),[S,C]=(0,X.useState)(!1);to({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let w=no.find(e=>e.value===u)??no[0],ee=u===`zip`||u===`zipx`,T=g!==`none`,te=ee||u===`7z`,E=u===`zip`||u===`7z`,D=async()=>{if(S||!c.trim()||!o||T&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:te?g:`none`,password:T?v:void 0,splitSize:E?Number(b):0});n(),await e};return(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,$.jsxs)(co,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(lo,{children:i(`compress_to`)}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`archive_name`)}),(0,$.jsx)(po,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&D()}}),(0,$.jsx)(mo,{children:w.extension})]}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`format`)}),(0,$.jsx)(ue,{onChange:e=>d(e),options:no.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`method`)}),(0,$.jsx)(ue,{disabled:!ee,onChange:h,options:ro.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`encryption`)}),(0,$.jsx)(ue,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:io.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),T&&(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`password`)}),(0,$.jsx)(po,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`split_volumes`)}),(0,$.jsx)(ue,{disabled:!E,onChange:x,options:ao.map(e=>({...e,label:i(e.label)})),value:E?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{children:i(`compression_level`)}),(0,$.jsx)(ue,{disabled:!w.level,onChange:p,options:oo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(uo,{$stack:!0,children:[(0,$.jsx)(fo,{children:i(`destination`)}),(0,$.jsxs)(ho,{children:[(0,$.jsx)(go,{title:o,children:o}),(0,$.jsx)(vo,{disabled:S,onClick:()=>void Jr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(_o,{children:[(0,$.jsx)(vo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(yo,{disabled:S||!c.trim()||T&&v.length===0,onClick:()=>void D(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var co=G(Ii)`
    width: min(490px, 100%);
    padding: 18px;
`,lo=G(Fi)`
    margin: 0 0 18px;
`,uo=G.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,fo=G.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,po=G(y)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mo=G.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ho=G.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,go=G.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=G(Ri)`
    margin-top: 20px;
`,vo=G(Le)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yo=G(be)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=W(),c=(0,X.useRef)(null);if(to({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?k:Le;return(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(xo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:t}),(0,$.jsx)(So,{children:n}),(0,$.jsxs)(Ri,{children:[(0,$.jsx)(Le,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var xo=G(Ii)`
    width: min(420px, 100%);
`,So=G.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Co({title:t,initial:n,confirmLabel:r,colors:i,initialColor:a,onCancel:o,onConfirm:s}){let c=W(),[l,u]=(0,X.useState)(n),[d,f]=(0,X.useState)(a??i?.[0]?.value),p=(0,X.useRef)(null);to({onCancel:o,initialFocus:p,stopOtherKeys:!1}),(0,X.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&s(e,d)};return(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(wo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(To,{as:`h3`,children:t}),(0,$.jsx)(Eo,{"aria-label":t,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),i&&i.length>0&&(0,$.jsx)(Do,{children:i.map(e=>(0,$.jsx)(Oo,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(ko,{children:[(0,$.jsx)(e,{onClick:o,type:`button`,children:c(`cancel`)}),(0,$.jsx)(Ao,{disabled:l.trim().length===0,onClick:m,type:`button`,children:r})]})]})}),document.body)}var wo=G(Ii)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,To=G(Fi)`
    margin-bottom: 14px;
    font-size: 13px;
`,Eo=G(x)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Do=G.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Oo=G.button`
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
`,ko=G(Ri)`
    margin-top: 18px;
`,Ao=G(be)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function jo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=W(),o=(0,X.useRef)(null);return to({onCancel:r,initialFocus:o}),(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(No,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:a(`the_program_is_running`)}),(0,$.jsx)(Po,{children:t}),(0,$.jsx)(Fo,{children:e.map(e=>(0,$.jsx)(Mo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Ri,{children:[(0,$.jsx)(Le,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(k,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Mo({program:e,title:t}){let n=ar(e.path,!1,!0);return(0,$.jsxs)(Io,{title:e.path,children:[(0,$.jsx)(Lo,{children:n?(0,$.jsx)(Ro,{alt:``,src:n}):(0,$.jsx)(zo,{})}),(0,$.jsxs)(Bo,{children:[(0,$.jsx)(Vo,{children:e.name}),(0,$.jsx)(Ho,{children:t})]})]})}var No=G(Ii)`
    width: min(520px, 100%);
`,Po=G.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Fo=G.div`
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
`,Io=G.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Lo=G.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ro=G.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,zo=G.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Bo=G.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vo=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ho=G.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function Uo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Wo=G.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Go=G(Wo)`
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
`,Ko=G.button`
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
`,qo=G.div`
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
`,Jo=G.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Yo=G.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Xo=G.button`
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
`,Zo=G.div`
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
`,Qo=G.span`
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
`;function $o({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,$.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function es({size:e=16,...t}){return(0,$.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,$.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,$.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function ts({src:e,autoplay:t}){let n=W(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(!1);(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let h=()=>{let e=r.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return p?(0,$.jsxs)(Zo,{children:[(0,$.jsx)(rs,{"aria-hidden":!0,children:(0,$.jsx)(Mt,{size:76})}),(0,$.jsx)(Qo,{children:n(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(ns,{onClick:h,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,$.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{t&&!i.current&&(i.current=!0,e.currentTarget.play().catch(()=>void 0))},onDurationChange:e=>u(e.currentTarget.duration||0),onEnded:()=>{o(!1),f(l)},onError:e=>{e.currentTarget.error?.code!==1&&m(!0)},onLoadedMetadata:e=>{u(e.currentTarget.duration||0),f(e.currentTarget.currentTime)},onPause:()=>o(!1),onPlay:()=>o(!0),onTimeUpdate:e=>f(e.currentTarget.currentTime),preload:`metadata`,ref:r,src:e},e),(0,$.jsx)(rs,{"aria-hidden":!0,children:(0,$.jsx)(Mt,{size:76})}),(0,$.jsx)(Ko,{$play:!a,$visible:!a||s,"aria-label":n(a?`pause`:`play`),onClick:e=>{e.stopPropagation(),h()},title:n(a?`pause`:`play`),type:`button`,children:a?(0,$.jsx)(wt,{size:24}):(0,$.jsx)(ht,{size:28})}),(0,$.jsxs)(qo,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Jo,{children:[(0,$.jsx)(`span`,{children:Uo(d)}),(0,$.jsx)(`span`,{children:Uo(l)})]}),(0,$.jsx)(pe,{$fill:fe(d,0,l||0),"aria-label":n(`seek`),max:l||0,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l||0)})]})]})}var ns=G(Wo)`
    cursor: pointer;
`,rs=G.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`;function is({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=W(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(n),[_,v]=(0,X.useState)(!1),y=(0,X.useRef)(null),b=(0,X.useRef)(null),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(!1),w=(0,X.useRef)(!1),ee=(0,X.useRef)(!1),T=(0,X.useRef)(0),te=(0,X.useRef)(r),E=(0,X.useRef)(n),D=(0,X.useRef)(null),O=(0,X.useRef)(null),ne=(0,X.useRef)([]),re=(0,X.useRef)(0);te.current=r;let k=()=>{let e=ne.current;ne.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}re.current=0},ie=()=>{let e=D.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=+!!E.current,t.connect(e.destination),D.current=e,O.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},A=e=>{let t=x.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}};(0,X.useEffect)(()=>{E.current=n,g(n);let e=O.current;e&&(e.gain.value=+!!n),n||k()},[e,n]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),v(!1),C.current=!1,w.current=!1,ee.current=!1,T.current=0,S.current=null,k();let n=()=>x.current,r=y.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||w.current)return;w.current=!0,c(!1),o(`error`),k();let e=x.current;if(x.current=null,e)try{e.close()}catch{}},l=(e,t,n)=>{if(!E.current||n<4)return;let r=ie(),i=O.current;if(!r||!i||r.state!==`running`)return;let a=Math.min(n,e.byteLength-t),o=Math.floor(a/4);if(o<=0)return;let s=r.createBuffer(2,o,48e3),c=s.getChannelData(0),l=s.getChannelData(1);for(let n=0;n<o;n++){let r=t+n*4;c[n]=e.getInt16(r,!0)/32768,l[n]=e.getInt16(r+2,!0)/32768}let u=r.createBufferSource();u.buffer=s,u.connect(i);let d=Math.max(r.currentTime+.08,re.current);u.start(d),re.current=d+s.duration,ne.current.push(u),u.onended=()=>{ne.current=ne.current.filter(e=>e!==u)}},d=0,p=null,h=null,g=()=>{d=0;let e=p;if(p=null,!t||!e)return;let n=new DataView(e.buffer),r=n.getInt32(9,!0),i=n.getInt32(13,!0),a=r*i*4;if(r<=0||i<=0||e.buffer.byteLength<17+a)return;let o=b.current;if(!o)return;(o.width!==r||o.height!==i)&&(o.width=r,o.height=i,S.current=new ImageData(r,i));let s=S.current??=new ImageData(r,i);s.data.set(new Uint8Array(e.buffer,17,a)),h??=o.getContext(`2d`),h?.putImageData(s,0,0),C.current||(C.current=!0,v(!0)),m(e.ptsMs/1e3)},_=e=>{if(e.byteLength<3)return;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<17)return;p={buffer:e,ptsMs:Number(t.getBigInt64(1,!0))},d===0&&(d=requestAnimationFrame(g))}else if(n===2){if(e.byteLength<13)return;let n=t.getInt32(9,!0);if(n<=0||e.byteLength<13+n)return;l(t,13,n)}},ae=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=b.current;r&&e>0&&n>0&&(r.width=e,r.height=n,S.current=new ImageData(e,n));let i=typeof t.duration==`number`&&Number.isFinite(t.duration)?t.duration:0;T.current=i,f(i),o(`ready`),te.current&&(ee.current=!1,ie(),A({type:`play`}),c(!0));break}case`end`:ee.current=!0,c(!1),m(T.current),k();break;case`error`:s()}};return(async()=>{let n=await vn();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,x.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?ae(e.data):e.data instanceof ArrayBuffer&&_(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,d!==0&&(cancelAnimationFrame(d),d=0),p=null;let e=n();if(x.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}k();let r=D.current;D.current=null,O.current=null,r&&r.close().catch(()=>void 0)}},[e]);let ae=()=>{a===`ready`&&(s?(c(!1),A({type:`pause`}),k()):(ee.current&&(ee.current=!1,m(0),A({type:`seek`,t:0})),ie(),A({type:`play`}),c(!0)))},oe=()=>{let e=!h;E.current=e,g(e);let t=O.current;t&&(t.gain.value=+!!e),e?ie():k()},j=e=>{if(a!==`ready`)return;let t=Math.max(0,Math.min(e,d||e));ee.current=!1,m(t),k(),A({type:`seek`,t})};return a===`error`?(0,$.jsxs)(Zo,{children:[t?(0,$.jsx)(`img`,{alt:``,src:t}):(0,$.jsx)(en,{size:64}),(0,$.jsx)(Qo,{children:i(`cannot_play_this_format_here`)})]}):(0,$.jsxs)(Go,{onClick:ae,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:y,children:[!_&&(t?(0,$.jsx)(Zo,{children:(0,$.jsx)(`img`,{alt:``,src:t})}):(0,$.jsx)(en,{size:64})),(0,$.jsx)(`canvas`,{ref:b}),a===`ready`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ko,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),ae()},title:i(`play`),type:`button`,children:(0,$.jsx)(ht,{size:28})}),(0,$.jsxs)(qo,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Jo,{children:[(0,$.jsx)(`span`,{children:Uo(p)}),(0,$.jsx)(`span`,{children:Uo(d)})]}),(0,$.jsxs)(Yo,{children:[(0,$.jsx)(pe,{$fill:fe(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>j(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,$.jsx)(Xo,{"aria-label":i(h?`mute`:`unmute`),onClick:e=>{e.stopPropagation(),oe()},title:i(h?`mute`:`unmute`),type:`button`,children:h?(0,$.jsx)($o,{size:15}):(0,$.jsx)(es,{size:15})})]})]})]})]})}var as=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),os=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ss=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),cs=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ls=new Set([...ss,...cs]),us=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ds({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,videoAudio:a,videoAutoplay:o,selectionNote:s,emptyNote:c}){let l=W(),u=(0,X.useSyncExternalStore)(jn,An,An)?.previewAudioAutoplay??!1,[d,f]=(0,X.useState)(null),[p,m]=(0,X.useState)(a),[h,g]=(0,X.useState)(!1),[_,v]=(0,X.useState)(!1),[y,b]=(0,X.useState)(0),[x,S]=(0,X.useState)(0),[C,w]=(0,X.useState)(null),[ee,T]=(0,X.useState)(!1),[te,D]=(0,X.useState)(!1),O=(0,X.useRef)(null),ne=(0,X.useRef)(null),re=(0,X.useRef)(null),k=(0,X.useRef)(null),ie=(0,X.useRef)(n);ie.current=n;let A=(0,X.useRef)(r);A.current=r;let[ae,oe]=(0,X.useState)(()=>{let e=bi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{re.current?.frame&&cancelAnimationFrame(re.current.frame),k.current?.frame&&cancelAnimationFrame(k.current.frame),re.current=null,k.current=null},[]);let j=i?e?.path??null:null,se=er(j),M=j?E(j)?se:j:null,N=e?fs(e.name):``,ce=!!e&&!e.isDirectory&&as.has(N),le=!!e&&!e.isDirectory&&os.has(N),ue=!!e&&!e.isDirectory&&ls.has(N),de=!!e&&!e.isDirectory&&us.has(N),P=!!e&&!e.isDirectory&&N===`pdf`,me=zn(ce?M:null,512,e?.modified??0),he=ue&&ss.has(N),ge=zn(ue&&!he?M:null,1024,e?.modified??0),_e=Xn(he?M:null,e?.modified??0,N),ve=Xn(ce||le?M:null,e?.modified??0,N),F=sr(P?M:null,e?.modified??0),ye=ar(!ce&&!le&&!ue&&!de&&!P?M:null,e?.isDirectory??!1);if((0,X.useEffect)(()=>{f(null),g(!1),v(!1),b(0),S(0)},[ve]),(0,X.useEffect)(()=>{f(null),m(a),D(!1)},[j,a]),(0,X.useEffect)(()=>{if(!M||!de){w(null),T(!1);return}let e=!0;return T(!0),w(null),On(M).then(t=>{e&&(w(t),T(!1))},()=>{e&&(w({text:null,truncated:!1,error:l(`could_not_read_this_file`)}),T(!1))}),()=>{e=!1}},[M,de]),!e&&!c)return null;let be=()=>{n(320),r?.(320)},I=e=>{let n=ne.current?.getBoundingClientRect().width??t;re.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},xe=e=>{let t=re.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ie.current(t.latest))})))},Se=e=>{let t=re.current;re.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ie.current(t.latest)),t.moved&&A.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Ce=e=>{k.current={y:e.clientY,height:ae,latest:ae,applied:ae,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},we=e=>{let t=k.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,oe(t.latest))})))},Te=e=>{let t=k.current;k.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,oe(t.latest)),t.moved&&Ci(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(ps,{$open:i,children:[i&&(0,$.jsx)(ms,{onPointerDown:I,onPointerMove:xe,onPointerUp:Se,onDoubleClick:be,title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(hs,{$open:i,ref:ne,style:{width:i?t:0},children:(0,$.jsxs)(gs,{children:[(0,$.jsx)(at,{size:56}),(0,$.jsx)(`span`,{children:c})]})})]});let Ee=()=>{let e=O.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(ps,{$open:i,children:[i&&(0,$.jsx)(ms,{onPointerDown:I,onPointerMove:xe,onPointerUp:Se,onDoubleClick:be,title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(hs,{$open:i,ref:ne,style:{width:i?t:0},children:[(0,$.jsx)(_s,{style:{height:ae},children:ce?ve?d===ve?(0,$.jsx)(is,{path:M,poster:me,videoAudio:a,videoAutoplay:o},ve):(0,$.jsxs)(Go,{onPointerEnter:()=>v(!0),onPointerLeave:()=>v(!1),children:[(0,$.jsx)(`video`,{autoPlay:o,controls:!1,muted:!p,onClick:Ee,onDurationChange:e=>b(e.currentTarget.duration||0),onError:e=>{e.currentTarget.error?.code!==1&&f(ve)},onLoadedMetadata:e=>{e.currentTarget.muted=!p,b(e.currentTarget.duration||0),S(e.currentTarget.currentTime)},onPause:()=>g(!1),onPlay:()=>g(!0),onTimeUpdate:e=>S(e.currentTarget.currentTime),playsInline:!0,poster:me??void 0,preload:`metadata`,ref:O,src:ve},ve),(0,$.jsx)(Ko,{$play:!0,$visible:!h,onClick:Ee,title:l(`play`),type:`button`,children:(0,$.jsx)(ht,{size:28})}),(0,$.jsxs)(qo,{$visible:_,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(Jo,{children:[(0,$.jsx)(`span`,{children:Uo(x)}),(0,$.jsx)(`span`,{children:Uo(y)})]}),(0,$.jsxs)(Yo,{children:[(0,$.jsx)(pe,{$fill:fe(x,0,y||0),"aria-label":l(`seek`),max:y||0,min:0,onChange:e=>{let t=O.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,S(n)},step:.1,type:`range`,value:Math.min(x,y||0)}),(0,$.jsx)(Xo,{"aria-label":l(p?`mute`:`unmute`),onClick:()=>{let e=O.current,t=!p;e&&(e.muted=!t),m(t)},title:l(p?`mute`:`unmute`),type:`button`,children:p?(0,$.jsx)($o,{size:15}):(0,$.jsx)(es,{size:15})})]})]})]}):me?(0,$.jsx)(`img`,{alt:``,src:me}):(0,$.jsx)(en,{size:64}):le?ve?(0,$.jsx)(ts,{autoplay:u,src:ve}):(0,$.jsx)(en,{size:64}):ue&&(_e??ge)?(0,$.jsx)(vs,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:_e??ge})}):P&&F&&!te?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>D(!0),src:F}):P?(0,$.jsx)(en,{size:64}):de?(0,$.jsx)(bs,{children:ee||!C?(0,$.jsx)(Ss,{children:l(`loading`)}):C.error?(0,$.jsx)(Ss,{children:C.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xs,{children:C.text}),C.truncated&&(0,$.jsx)(Ss,{children:l(`showing_the_first_256_kb`)})]})}):ye?(0,$.jsx)(`img`,{alt:``,src:ye}):e.isDirectory?(0,$.jsx)(at,{size:64}):(0,$.jsx)(en,{size:64})}),(0,$.jsx)(ys,{onDoubleClick:()=>{oe(210),Ci(`yafm.preview.media.height`,210)},onPointerDown:Ce,onPointerMove:we,onPointerUp:Te,title:l(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Cs,{children:[(0,$.jsx)(ws,{title:e.path,children:e.name}),s&&(0,$.jsx)(Ts,{children:s}),(0,$.jsx)(Es,{children:e.fields.map(e=>(0,$.jsxs)(Ds,{children:[(0,$.jsx)(Os,{children:e.label}),(0,$.jsx)(ks,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(Oa,{value:e.time})})]},e.label))})]})]})]})}function fs(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var ps=G.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,ms=G.div`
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
`,hs=G.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Vt}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,gs=G.div`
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
`,_s=G.div`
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
`,vs=G.div`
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
`,ys=G.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,bs=G.div`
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
`,xs=G.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Ss=G.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Cs=G.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,ws=G.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ts=G.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Es=G.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Ds=G.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Os=G.span`
    color: var(--text-muted);
`,ks=G.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function As({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Rn(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&gi[e.icon]?(0,$.jsx)($.Fragment,{children:gi[e.icon](t)}):(0,$.jsx)(at,{size:t})}var js=`yafm.colors.saved`,Ms=`yafm.colors.history`,Ns=24,Ps=16,Fs=0,Is=new Set;function Ls(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Rs(e,t){let n=wi(e),r=new Set,i=[];for(let e of n??[]){let n=Ls(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function zs(){return Rs(js,Ns)}function Bs(){return Rs(Ms,Ps)}function Vs(){Fs+=1;for(let e of Is)e()}function Hs(e){let t=Ls(e);if(!t)return;let n=[t,...Bs().filter(e=>e!==t)].slice(0,Ps);vi(Ms,n),Vs()}function Us(e){let t=Ls(e);if(!t)return;let n=[t,...zs().filter(e=>e!==t)].slice(0,Ns);vi(js,n),Vs()}function Ws(e){let t=Ls(e);t&&(vi(js,zs().filter(e=>e!==t)),Vs())}function Gs(e){return Is.add(e),()=>{Is.delete(e)}}function Ks(){let e=(0,X.useSyncExternalStore)(Gs,()=>Fs);return(0,X.useMemo)(()=>({saved:zs(),history:Bs()}),[e])}function qs(e){let t=Ls(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Js({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Ys({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Xs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Zs({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=W(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=qs(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>Ys(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=Ks(),C=Js(Xs(_)),w=Xs(_),[ee,T]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),te=(0,X.useRef)(C);te.current=C;let E=(0,X.useCallback)(()=>{p(!1),d.current&&=(Hs(te.current),!1)},[]),D=e=>{v(e);let n=Js(Xs(e));b(n),d.current=!0,t(n)},O=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||D(Ys({...w,[e]:n}))},ne=e=>T(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=qs(e);t&&(v(Ys(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{T({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let re=()=>{if(n)return;if(f){E();return}let t=qs(e);t&&(v(Ys(t)),b(e)),p(!0)},k=(0,X.useRef)(0),ie=(0,X.useRef)(null),A=(0,X.useRef)(D);A.current=D;let ae=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));A.current({h:n,s:i,v:a})},oe=e=>{ie.current={x:e.clientX,y:e.clientY,h:_.h},k.current===0&&(k.current=requestAnimationFrame(()=>{k.current=0;let e=ie.current;ie.current=null,e&&ae(e.x,e.y,e.h)}))},j=()=>{k.current!==0&&(cancelAnimationFrame(k.current),k.current=0);let e=ie.current;ie.current=null,e&&ae(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{k.current!==0&&cancelAnimationFrame(k.current),k.current=0,ie.current=null},[]);let se=e=>{let n=qs(e);n&&(v(Ys(n)),b(e),te.current=e,d.current=!1,t(e),Hs(e),p(!1))},M=Ls(e)??C;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Qs,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,$.jsx)($s,{$color:M})}),f&&m&&(0,eo.createPortal)((0,$.jsxs)(ec,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(tc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,oe(e)},onPointerMove:e=>{u.current&&oe(e)},onPointerUp:e=>{u.current=!1,j(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,j(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(nc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:M}})}),(0,$.jsx)(rc,{$fill:fe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>D({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(ic,{children:[(0,$.jsx)(ac,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=Ls(n),i=r?qs(r):null;i&&(v(Ys(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(uc,{onClick:()=>Us(C),title:o(`save_color`),type:`button`,children:(0,$.jsx)(Xe,{size:11})})]}),(0,$.jsx)(oc,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(sc,{children:[(0,$.jsx)(cc,{children:e.toUpperCase()}),(0,$.jsx)(lc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>O(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,$.jsxs)(dc,{children:[(0,$.jsx)(fc,{children:o(`saved_colors`)}),(0,$.jsx)(pc,{children:x.map(e=>(0,$.jsxs)(mc,{children:[(0,$.jsx)(hc,{$color:e,onClick:()=>se(e),title:e,type:`button`}),(0,$.jsx)(gc,{onClick:t=>{t.stopPropagation(),Ws(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(et,{size:8})})]},e))})]}),S.length>0&&(0,$.jsxs)(dc,{children:[(0,$.jsx)(fc,{children:o(`color_history`)}),(0,$.jsx)(pc,{children:S.map(e=>(0,$.jsx)(hc,{$color:e,onClick:()=>se(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Qs=G.button`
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
`,$s=G.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,ec=G.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${tn}
    ${ln}
`,tc=G.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,nc=G.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,rc=G(pe)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,ic=G.div`
    display: flex;
    gap: 5px;
`,ac=G(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,oc=G.div`
    display: flex;
    gap: 5px;
`,sc=G.label`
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
`,cc=G.span`
    color: var(--text-muted);
    font-size: 9px;
`,lc=G.input`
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
`,uc=G.button`    display: grid;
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
`,dc=G.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,fc=G.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,pc=G.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,mc=G.div`
    position: relative;
`,hc=G.button`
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
`,gc=G.button`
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

    ${mc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,_c=`#64748b`;function vc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function yc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=W(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);xe(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,eo.createPortal)((0,$.jsxs)(bc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(xc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(Sc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(et,{size:11})})]}),(0,$.jsxs)(Cc,{children:[p.length===0&&(0,$.jsx)(Ec,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(wc,{children:[(0,$.jsx)(Zs,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(Tc,{$color:t,$ink:vc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)(Ze,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(Dc,{children:[(0,$.jsx)(Zs,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(Oc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(kc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var bc=G.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ln}
`,xc=G.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Sc=G.button`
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
`,Cc=G.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,wc=G.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Tc=G.button`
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
`,Ec=G.span`
    font-size: 11px;
    color: var(--text-muted);
`,Dc=G.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Oc=G(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,kc=G.button`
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
`;function Ac({path:e,name:t,isDirectory:n,size:r=18}){let i=ar(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(at,{size:r}):(0,$.jsx)(Zr,{name:$r(t),size:r})}var jc=`application/x-yafm-paths`,Mc=[jc,`text/uri-list`];function Nc(e){return e?.types.some(e=>Mc.includes(e.toLowerCase()))??!1}function Pc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(jc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Ic).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Fc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Ic(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Fc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Lc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Rc(e,t,n=!0){e.dataTransfer.setData(jc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Lc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function zc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:a,currentDirectory:o,onPosition:s,onPositionCommit:c,onAdd:l,onRemove:u,onClear:d,onClose:f,onCopyToClipboard:p,onTransfer:m}){let h=W(),[g,_]=(0,X.useState)(()=>new Set),[v,y]=(0,X.useState)(!1),b=(0,X.useRef)(null),x=(0,X.useRef)(0),S=(0,X.useRef)(null),C=(0,X.useMemo)(()=>e.filter(e=>g.has(e.path)),[e,g]),w=(0,X.useMemo)(()=>t.filter(e=>g.has(e.path)),[t,g]),ee=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=ee.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Nc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Pc(t);n.length!==0&&(t.preventDefault(),l(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,l]),(0,X.useEffect)(()=>()=>{x.current!==0&&cancelAnimationFrame(x.current),x.current=0,S.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),te=T.size>0&&[...T].every(e=>g.has(e)),E=T.size,D=e=>{_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{_(te?new Set:T)},ne=e=>{b.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),y(!0)},re=e=>{let t=b.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));S.current={x:n,y:r},x.current===0&&(x.current=requestAnimationFrame(()=>{x.current=0,S.current&&s(S.current)}))},k=e=>{if(b.current){if(b.current=null,x.current!==0&&(cancelAnimationFrame(x.current),x.current=0),S.current){let e=S.current;S.current=null,s(e),c?.(e)}y(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ie=()=>{let e=C.map(e=>e.path);e.length!==0&&(u(e),_(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},A=()=>{let e=C.map(e=>e.path);e.length!==0&&p(e)},ae=()=>{let e=new Map;for(let t of C)e.set(t.path,!0);for(let t of w)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&m(t,o,!0),r.length>0&&m(r,o,!1),_(new Set)},oe=(e,t)=>{let n=g.has(e.path);return(0,$.jsxs)(Xc,{$checked:n,draggable:!0,onClick:()=>D(e.path),onDragStart:r=>{Rc(r,n&&g.size>0?[...new Set([...C,...w].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Zc,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.path)},type:`button`,children:n&&(0,$.jsx)(Ze,{size:8})}),(0,$.jsx)(Ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Qc,{children:[(0,$.jsx)($c,{children:e.name}),(0,$.jsx)(el,{children:i(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},j=e=>{Nc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(Bc,{$dragging:v,"data-tray":`true`,ref:ee,style:{left:a.x,top:a.y},onDragEnter:j,onDragOver:j,onDrop:e=>{let{paths:t}=Pc(e);t.length>0&&(e.preventDefault(),l(t))},children:[(0,$.jsxs)(Vc,{onPointerDown:ne,onPointerMove:re,onPointerUp:k,children:[(0,$.jsxs)(Hc,{children:[(0,$.jsx)($t,{size:12}),h(`tray`),(0,$.jsx)(Te,{filled:!0,padding:`0 5px`,tone:`count`,children:E})]}),(0,$.jsxs)(Uc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(Wc,{onClick:O,title:h(te?`select_none`:`select_all`),type:`button`,children:h(te?`none`:`all`)}),(0,$.jsx)(Wc,{onClick:d,title:h(`remove_everything_from_the_tray`),type:`button`,children:h(`clear`)}),(0,$.jsx)(Gc,{onClick:f,title:h(`hide_the_tray`),type:`button`,children:(0,$.jsx)(et,{size:10})})]})]}),(0,$.jsxs)(Kc,{children:[(0,$.jsxs)(Jc,{children:[h(`in_this_app`),(0,$.jsx)(Te,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(qc,{children:h(`drag_files_or_folders_here`)}),e.map(e=>oe(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Jc,{$clipboard:!0,children:[h(`clipboard`),(0,$.jsx)(Te,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Yc,{children:h(`cut`)})]}),t.map(e=>oe(e,n))]})]}),(0,$.jsxs)(tl,{children:[(0,$.jsx)(nl,{$plain:!0,disabled:C.length===0,onClick:A,title:h(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:h(`to_clipboard`)}),(0,$.jsx)(nl,{disabled:g.size===0||!o,onClick:ae,type:`button`,children:h(`move_here`)}),(0,$.jsx)(nl,{$danger:!0,disabled:C.length===0,onClick:ie,type:`button`,children:h(`remove`)})]})]})}var Bc=G.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${tn}
    ${ln}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Vc=G.div`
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
`,Hc=G.span`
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
`,Uc=G.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Wc=G.button`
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
`,Gc=G.button`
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
`,Kc=G.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,qc=G.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Jc=G.div`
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
`,Yc=G.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Xc=G.div`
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
`,Zc=G.button`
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
`,Qc=G.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,$c=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,el=G.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tl=G.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,nl=G.button`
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
`,rl=200,il=3e3,al=new Set,ol={},sl=`yafm.columnWidths`,cl=64,ll=720,ul=160;function dl({listing:e,loading:t,error:r,find:i=yi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:g,onSelectEntry:_,onOpenExternally:v,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=ai(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:re=al,onTransfer:k,onAddToTray:ie,platform:A,onAddFavorite:oe,onRemoveFavorite:j,favoritePaths:se,onExtractArchive:M,onOpenAsArchive:ce,onAddToStartMenu:ue,onPaste:de,confirmDelete:fe=!1,previewVideoAudio:P=!1,previewVideoAutoplay:pe=!1,showDetails:me=!0,onPreviewInfo:he,onActivate:ge,groupOf:_e,onGridScroll:F,gridFooter:ye,allowBackgroundMenu:be=!0,readOnly:I=!1,onSelectionChange:xe,onSelectionCountChange:Se,selectionMenuRequest:Ce,selectionMenuId:we,singleSelect:Te=!1,pendingRename:Oe=null,pendingRenameToken:ke=0,selectMatchesToken:Ae=0,selectRequest:je=null,onLoadMore:Me,onLoadRest:Ne,onEnsureComplete:Pe,busyPaths:L=ol}){let R=W(),Fe=_a(),Ie=(0,X.useRef)(null),Le=(0,X.useRef)(null),Re=(0,X.useRef)(null),ze=(0,X.useRef)(0),Be=(0,X.useRef)(null),Ve=(0,X.useRef)(null),Ue=(0,X.useRef)(0),We=(0,X.useRef)(null),[Ge,Ke]=(0,X.useState)({top:0,height:640}),B=(0,X.useRef)(null),qe=(0,X.useRef)(!1),Je=(0,X.useRef)(!1),Ye=(0,X.useRef)(null),Xe=(0,X.useRef)(null),[Qe,V]=(0,X.useState)(null),$e=ve(l,u),[et,tt]=(0,X.useState)(rl),[nt,rt]=(0,X.useState)(()=>new Set),[it,at]=(0,X.useState)(()=>wi(sl)??{}),ot=(0,X.useRef)(nt),st=(0,X.useRef)([]);ot.current=nt,(0,X.useEffect)(()=>xe?.([...nt]),[nt,xe]),(0,X.useEffect)(()=>Se?.(nt.size),[nt,Se]),(0,X.useEffect)(()=>{let e=Ce;if(!e||e.token===ut.current)return;ut.current=e.token;let t=[...ot.current].filter(e=>!ma(L,e));t.length!==0&&(lt({x:e.x,y:e.y,paths:t,background:!1}),Pr().then(Dt,()=>Dt(!1)))},[L,Ce]);let[ct,lt]=(0,X.useState)(null),ut=(0,X.useRef)(0),[dt,ft]=(0,X.useState)(null),[pt,mt]=(0,X.useState)(null),[ht,gt]=(0,X.useState)(null),[_t,vt]=(0,X.useState)(null),yt=(0,X.useRef)(_t);yt.current=_t;let bt=(0,X.useRef)(0),xt=(0,X.useRef)(ge);xt.current=ge;let[St,Ct]=(0,X.useState)(()=>{let e=bi(`yafm.preview.width`,320);return e>=220?e:320}),wt=(0,X.useCallback)(e=>{Ct(e)},[]),Tt=(0,X.useCallback)(e=>{Ci(`yafm.preview.width`,e)},[]),[Et,Dt]=(0,X.useState)(!1),Ot=(0,X.useCallback)((e,t)=>{let n=[...ot.current];n.length!==0&&(lt({x:e,y:t,paths:n,background:!1}),Pr().then(Dt,()=>Dt(!1)))},[]);(0,X.useEffect)(()=>{if(we)return ki(we,nt.size>0?Ot:null),()=>ki(we,null)},[we,nt,Ot]),(0,X.useEffect)(()=>{rt(new Set),vt(null),lt(null),B.current=null},[e?.path]),(0,X.useEffect)(()=>{rt(new Set),vt(null),B.current=null},[C]);let kt=i.query.length>0,At=(0,X.useMemo)(()=>z.filter(e=>s.columns?.includes(e.id)),[s.columns]),jt=s.columns?.includes(`linkTarget`)??!1,Mt=(0,X.useCallback)(e=>Math.min(ll,Math.max(cl,it[e.id]??e.width)),[it]),Nt=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${At.map(e=>`${Mt(e)}px`).join(` `)}`.trim(),[At,Mt]),Pt=(0,X.useRef)(null),Ft=(0,X.useRef)(null),It=()=>Math.floor(Ft.current?.getBoundingClientRect().width??ul),Lt=e=>{let t=At[0];t&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:t.id,start:Mt(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=At[t],r=At[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Pt.current={left:{id:n.id,start:Mt(n)},right:{id:r.id,start:Mt(r)},startX:e.clientX,nameStart:0})},zt=e=>at(t=>{let n={...t};return delete n[e],vi(sl,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Pt.current;if(!n)return;let r=t-n.startX;at(e=>{if(!n.right){let t=Math.max(0,n.nameStart-ul),i=Math.min(Math.min(ll,n.left.start+t),Math.max(cl,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(ll,Math.max(cl,n.left.start+r)),a=Math.min(Math.min(ll,t-cl),Math.max(Math.max(cl,t-ll),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Pt.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Pt.current&&(e!==0&&(cancelAnimationFrame(e),n()),Pt.current=null,at(e=>(vi(sl,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>at(()=>(vi(sl,{}),{}));return window.addEventListener(He,e),()=>window.removeEventListener(He,e)},[]);let Bt=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,X.useDeferredValue)(Bt),Ut=(0,X.useRef)(null),H=(0,X.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,s.sort===`size`||s.sort===`items`?e.folderSizes:null,s.sort===`size`||s.sort===`items`?e.counts:null,kt,Ht,Vt,Fe,s.sort,s.sortDescending,R,re],i=r=>{let i=r.isDirectory?va(Fe,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:kt?Di(a,Ht):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:re.has(r.fullPath)}},a=Ut.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&o&&a.entries.length<=e.entries.length&&(a.entries.length===0||a.entries[0]===e.entries[0]&&a.entries[a.entries.length-1]===e.entries[a.entries.length-1]),l=e.ordered&&(s.sort===`modified`||s.sort===`created`),u=yl(s,e,R),d;if(c&&a!==null){let t=[];for(let n=a.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);kt&&Vt!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?a.rows:[...a.rows,...t]:t.length>4e3?bl([...a.rows,...t],s,e,R):xl(a.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!kt||Vt===`dim`||e.ranges!==null);d=l?t:bl(t,s,e,R)}return Ut.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,s.sort===`size`||s.sort===`items`?e?.folderSizes:null,s.sort===`size`||s.sort===`items`?e?.counts:null,kt,Ht,Vt,Fe,s.sort,s.sortDescending,R,re]);st.current=H,(0,X.useEffect)(()=>{Ae!==0&&rt(new Set(st.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ae]);let Wt=Math.max(40,s.iconSize+20),Gt=(Me!==void 0||Ne!==void 0)&&!kt?Math.max(H.length,e?.total??0):H.length,Kt=Math.min(Math.max(0,Math.floor(Ge.top/Wt)-4),Gt),U=Math.min(Gt,Kt+Math.ceil(Ge.height/Wt)+10),qt=Math.min(U,H.length),Jt=(0,X.useMemo)(()=>H.slice(Math.min(Kt,H.length),qt),[H,Kt,qt]),Yt=Math.max(0,U-Math.max(Kt,H.length));(0,X.useEffect)(()=>{H.length===0||Gt<=H.length||(Kt>=H.length?Ne?Ne():Me?.():U>=H.length&&Me?.())},[Me,Ne,H.length,Gt,Kt,U]),(0,X.useEffect)(()=>{let e=Ve.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Ke({top:0,height:e.clientHeight});let t=()=>Ke(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,X.useEffect)(()=>{Ke(e=>({...e,top:0})),Ve.current&&Ve.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(s.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ve.current;if(e<0||!t)return;let n=e*Wt;(n<t.scrollTop||n+Wt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ie.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,s.mode,H,Wt]);let[Xt,Zt]=(0,X.useState)({section:0,line:0}),[Qt,$t]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),en=(0,X.useRef)(null),tn=s.mode===`grid`,nn=(0,X.useMemo)(()=>{if(!tn)return[];if(!_e)return Mi(H,Pi,e=>e.entry);let e=[];for(let t of H){let n=_e(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[H,tn,_e]);(0,X.useLayoutEffect)(()=>{let e=Ye.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:Qt.margin;$t(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,rn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Ye.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>rn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let an=(0,X.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,Qt.columns),{header:n,gap:r,margin:i}=Qt,a=0;return{items:nn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===nn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[nn,Qt,s.gridSize]),on=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=an;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Xt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Xt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[an,Xt]),sn=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Ye.current,t=en.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=Ml(an,Math.max(0,r-e.clientHeight/2));Zt(e=>e.section===i.section&&e.line===i.line?e:i)},[an.columns,an.tile,an.header,an.gap,an.margin]),(0,X.useLayoutEffect)(()=>{let e=sn.current,t=Ye.current,n=en.current;if(sn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Xt]);let cn=(0,X.useRef)(0),ln=(0,X.useCallback)(e=>{cn.current===0&&(cn.current=requestAnimationFrame(()=>{cn.current=0;let t=en.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=on;if(r<a-2||r+i*1.5>a+o){let e=Ml(an,Math.max(0,r-i));Zt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Me?.()}))},[an,on,Me]);(0,X.useEffect)(()=>()=>{Ue.current!==0&&cancelAnimationFrame(Ue.current),cn.current!==0&&cancelAnimationFrame(cn.current)},[]);let un=(0,X.useCallback)(e=>{for(let t=0;t<an.items.length;t++){let n=an.items[t].section.items.findIndex(t=>N(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/an.columns),i=an.items[t].start+(r>0?an.header+r*(an.tile+an.gap):0);return sn.current={top:i},Zt({section:t,line:r}),!0}return!1},[an]),dn=(0,X.useCallback)(e=>{let t=e.filter(e=>H.some(t=>N(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=H.findIndex(e=>N(e.entry.fullPath,n));return rt(new Set(t)),B.current=n,s.mode===`list`&&Ve.current&&r>=0?Ve.current.scrollTo({top:Math.max(0,r*Wt-Ve.current.clientHeight/2),behavior:`instant`}):un(n),!0},[H,Wt,s.mode,un]);(0,X.useEffect)(()=>{let e=Le.current;e&&e.length!==0&&dn(e)&&(Le.current=null)},[dn]);let G=(0,X.useRef)(0);(0,X.useEffect)(()=>{je&&N(je.directory,e?.path??``)&&je.token!==G.current&&dn(je.paths)&&(G.current=je.token)},[je,e?.path,dn]),(0,X.useEffect)(()=>{sn.current=null,Zt({section:0,line:0}),Ye.current&&Ye.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{Xt.section<nn.length||(sn.current=null,Zt({section:0,line:0}),Ye.current&&Ye.current.scrollTo({top:0,behavior:`instant`}))},[nn.length,Xt.section]),(0,X.useEffect)(()=>{i.currentPath&&s.mode===`grid`&&un(i.currentPath)},[i.currentPath,un,s.mode]);let fn=(0,X.useMemo)(()=>c?H.filter(e=>!e.entry.isDirectory&&Ai(e.entry.name)):[],[H,c]),pn=fn.length,mn=(0,X.useMemo)(()=>fn.map(e=>e.entry.fullPath),[fn]),hn=(0,X.useMemo)(()=>fn.slice(0,et),[fn,et]),gn=(0,X.useMemo)(()=>c?Mi(hn,ji,e=>e.entry):[],[hn,c]),_n=(0,X.useMemo)(()=>gn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[gn]),vn=mn.filter(e=>nt.has(e)).length,yn=mn.length>0&&vn===mn.length,bn=vn>0&&!yn;(0,X.useEffect)(()=>{tt(rl),Re.current=null,window.clearTimeout(ze.current)},[e?.path]),(0,X.useEffect)(()=>{c&&s.mode===`list`||(qe.current=!1)},[c,s.mode]);let xn=(0,X.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),Sn=(0,X.useMemo)(()=>tn?nn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):xn,[xn,tn,nn]),Cn=H.length>0&&nt.size>=H.length,wn=nt.size>0&&!Cn,Tn=!Pe||kt||(e?.entries.length??0)>=(e?.total??0),En=e=>{if(Te)return;if(!Tn){Re.current=e,Pe?.(),window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{Re.current&&(Re.current=null,rt(new Set(st.current.map(e=>e.entry.fullPath))))},il);return}let t=e===`rows`?xn:mn;window.clearTimeout(ze.current),Re.current=null,rt(new Set(t)),B.current=t[0]??null};(0,X.useEffect)(()=>{let e=Re.current;if(!e||!Tn)return;window.clearTimeout(ze.current),Re.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):mn;rt(new Set(t)),B.current=t[0]??null},[mn,H,Tn]);let Dn=()=>{Te||(Cn?Pn():En(`rows`))},On=(0,X.useCallback)((e,t)=>{Te||e.length===0||(rt(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(B.current=e[0]??null))},[Te]),kn=e?.path??``,An=(0,X.useCallback)((e,t)=>{if(Te){B.current=t,rt(new Set([t]));return}let n=e.ctrlKey||e.metaKey;rt(r=>{if(e.shiftKey&&B.current!==null){let e=xn.indexOf(B.current),i=xn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(xn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),B.current=t,e}return B.current=t,new Set([t])})},[xn,Te]),jn=(0,X.useCallback)((e,t)=>{Je.current=!1,An(e,t)},[An]),Mn=(0,X.useCallback)((e,t)=>{Je.current=!0,An(e,t)},[An]),Nn=(0,X.useCallback)(e=>{Te?(B.current=e,rt(new Set([e]))):(B.current=e,rt(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[Te]),Pn=(0,X.useCallback)(()=>{B.current=null,Je.current=!1,Re.current=null,window.clearTimeout(ze.current),rt(new Set)},[]);(0,X.useEffect)(()=>{if(ke===0||!Oe||bt.current===ke||!e?.entries.some(e=>e.fullPath===Oe))return;bt.current=ke,B.current=Oe,rt(new Set([Oe])),vt({path:Oe,value:o(Oe)});let t=H.findIndex(e=>e.entry.fullPath===Oe),n=Ve.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*Wt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Oe)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,e,Oe,ke,Wt,H,s.mode]),(0,X.useEffect)(()=>{if(!_t)return;let e=H.findIndex(e=>e.entry.fullPath===_t.path),t=Ve.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*Wt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(_t.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,_t,Wt,H,s.mode]);let Fn=(0,X.useCallback)(()=>lt(null),[]),In=(0,X.useCallback)((e,t)=>{ma(L,e.fullPath)||(e.isDirectory?p(e.fullPath,oi(t)):g?.(e.fullPath,oi(t)))},[L,p,g]),Ln=(0,X.useCallback)((e,t,n)=>{ma(L,e.fullPath)||V({entry:e,x:t,y:n})},[L]),Rn=(0,X.useRef)(null),zn=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=nt.has(n)?[...nt]:[n];r.some(e=>ma(L,e))?e.preventDefault():Rc(e,r)},[L,nt]),Bn=(0,X.useCallback)(e=>{if(!Nc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Rn.current=t?.dataset.directory===`true`?t.dataset.path??kn:kn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[kn]),Vn=(0,X.useCallback)(e=>{if(I)return;let{paths:t,move:n}=Pc(e),r=Rn.current??kn;Rn.current=null,t.length!==0&&k&&(e.preventDefault(),k(t,r,!e.ctrlKey&&n))},[kn,k,I]),Hn=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),I||ma(L,t??kn)||!t&&!be||t&&ma(L,t))return;let n=ot.current;t&&!n.has(t)&&rt(new Set([t])),t&&(B.current=t);let r=t?n.has(t)?[...n]:[t]:[];lt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Pr().then(Dt,()=>Dt(!1))},[be,L,kn]),Un=(0,X.useCallback)(()=>w?.(),[w]),Wn=(e,t)=>{B.current=e,rt(new Set([e])),t&&vt({path:e,value:o(e)}),Un()},Gn=dt&&(0,$.jsx)(so,{initialDirectory:kn,initialName:dt.name,onCancel:()=>ft(null),onCompress:async e=>{let t=await Lr(dt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ma(t.error??R(`could_not_create_the_archive`)),!1):(Wn(t.path,!1),!0)}}),Kn=pt&&(0,$.jsx)(Co,{confirmLabel:R(`git_commit`),initial:``,onCancel:()=>mt(null),onConfirm:e=>{let t=pt;mt(null),Va(kn,e,t).then(e=>{e.ok?Un():Ma(e.message??R(`git_operation_failed`))})},title:R(`git_commit_message`)}),qn=async(e,t=!1)=>{let n=e.filter(e=>!ma(L,e));if(n.length===0)return;let r=t;if(e.some(m)){let t=[];for(let n of e)if(!m(n))t.push(n);else{if(st.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ma(R(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await fi(n))}catch(e){Ma(e instanceof Error?e.message:R(`the_file_could_not_be_copied`));return}}n=t,r=!1}await jr(n,r)&&(Dt(!0),E?.())},Jn=async e=>{if(!e||ma(L,e))return;let t=await Tr(e);t.cancelled||(t.ok?(Le.current=t.created,Un(),de?.()):Ma(R(`nothing_on_the_clipboard_could_be_pasted_here`)))},Yn=async(e,t=!1)=>{if(!kn)return;let n=e===null?await kr(kn,t):await Ar(kn,e);!n.ok||n.path===null?Ma(n.error??R(`could_not_create_the_item`)):(B.current=n.path,rt(new Set([n.path])),vt({path:n.path,value:o(n.path)}),Un())},Xn=e=>{ma(L,e.fullPath)||(rt(new Set([e.fullPath])),B.current=e.fullPath,vt({path:e.fullPath,value:e.name}))},Zn=(0,X.useCallback)(e=>vt(t=>t&&{...t,value:e}),[]),Qn=(0,X.useCallback)(()=>vt(null),[]),$n=(0,X.useCallback)(async()=>{let e=yt.current;if(vt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=st.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ma(L,e.path))return;let r=await xr(e.path,t);r.ok?(Pn(),r.path&&T?.(e.path,r.path),Un(),window.setTimeout(()=>Un(),250)):Ma(r.error??R(`could_not_rename_the_entry`))},[L,Pn,T,Un,R]),er=async(e,t=!1)=>{let n=e.filter(e=>!ma(L,e));if(n.length===0||(t||fe)&&!await tr(n,t))return;let r=t,i=await Rr(n,r);if(!i.ok&&i.needsPermanent){if(!await tr(n,!0))return;r=!0,i=await Rr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await nr(n,r,i.running??[],!1))return;i=await Rr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await nr(n,r,i.running??[],!0);else if(i.ok)Pn(),Un();else{if(i.cancelled){Un();return}Ma(i.error??R(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},tr=(0,X.useCallback)((e,t)=>new Promise(n=>gt({paths:e,permanent:t,resolve:n})),[]),nr=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>gt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),rr=(0,X.useCallback)(e=>{gt(t=>(t?.resolve(e),null))},[]),ir=(0,X.useCallback)(()=>Je.current&&Xe.current!==null,[]),ar=(0,X.useCallback)(()=>ir()?_n:Sn,[ir,_n,Sn]),or=(0,X.useCallback)(e=>{let t=ir(),n=t?Xe.current:s.mode===`grid`?Ye.current:Ve.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=ar();if(r.length===0)return;let i=B.current&&r.includes(B.current)?B.current:nt.size===1?[...nt][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:pl(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(rt(new Set([u])),B.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[ar,nt,ir,s.mode]);(0,X.useEffect)(()=>{if(!S||ct)return;let e=e=>{if(ii(e.target))return;xt.current?.();let t=Gr(e),n=[...nt],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),or(t.slice(5));else if(t===`home`||t===`end`){let n=ar();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];rt(new Set([r])),B.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else Y(x,`copy`,t)&&i(()=>{n.length>0&&qn(n)}),!I&&Y(x,`duplicate`,t)&&i(()=>{n.length!==0&&kn&&yr(n,kn,!1).then(e=>{e.ok&&(e.created.length>0&&rt(new Set(e.created)),Un())})}),Y(x,`cut`,t)&&i(()=>{n.length>0&&qn(n,!0)}),!I&&Y(x,`paste`,t)&&i(()=>void Jn(kn)),!I&&Y(x,`delete`,t)&&i(()=>{n.length>0&&er(n)}),!I&&Y(x,`deletePermanently`,t)&&i(()=>{n.length>0&&er(n,!0)}),Y(x,`selectAll`,t)&&i(()=>{En(qe.current&&c&&mn.length>0?`previews`:`rows`)}),Y(x,`invertSelection`,t)&&i(()=>{rt(new Set(xn.filter(e=>!nt.has(e)))),B.current=xn[0]??null}),!I&&Y(x,`rename`,t)&&r&&i(()=>void Xn(r)),Y(x,`open`,t)&&r&&!ma(L,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):g?.(r.fullPath)}),!I&&Y(x,`newFolder`,t)&&i(()=>void Yn(null)),!I&&Y(x,`terminal`,t)&&i(()=>void Cr(kn)),!I&&Y(x,`properties`,t)&&i(()=>void pr(n.length>0?n:kn?[kn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xn,L,qn,Yn,kn,S,ct,p,g,ar,Jn,mn,I,er,Xn,H,nt,x,c,or]);let sr=ht?.running?(0,$.jsx)(jo,{confirmLabel:ht.permanent?R(`delete`):R(`move`),message:ht.blocked?R(`programs_are_using_target_close_them_and_try_again`,{programs:Fl(ht.programs),target:ht.paths.length===1?R(`this_item`):R(`count_items`,{count:ht.paths.length})}):R(`programs_are_using_target_continue`,{programs:Fl(ht.programs),target:ht.paths.length===1?R(`this_item`):R(`count_items`,{count:ht.paths.length})}),onCancel:()=>rr(!1),onConfirm:ht.blocked?void 0:()=>rr(!0),programs:ht.programs??[]}):ht?(0,$.jsx)(bo,{confirmLabel:ht.permanent?R(`delete`):R(`move`),danger:ht.permanent,message:ht.permanent?R(`permanently_delete_target_this_cannot_be_undone`,{target:ht.paths.length===1?R(`this_item`):R(`count_items`,{count:ht.paths.length})}):R(`move_target_to_the_recycle_bin`,{target:ht.paths.length===1?R(`this_item`):R(`count_items`,{count:ht.paths.length})}),onCancel:()=>rr(!1),onConfirm:()=>rr(!0),open:!0,title:ht.permanent?R(`delete_permanently`):R(`move_to_the_recycle_bin`)}):null,K=(0,X.useMemo)(()=>{if(!e||nt.size===0)return null;let t=xn.find(e=>nt.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[xn,e,H,nt]),cr=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:o(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:R(`type`),value:R(`folder`)},{label:R(`location`),value:e.parent??`—`},{label:R(`path`),value:e.path},{label:R(`size`),value:O(t)},{label:R(`items`),value:le(R,n,`k_1_item`,`count_items`)},{label:R(`modified`),value:`—`},{label:R(`created`),value:`—`},{label:R(`attributes`),value:`—`}]}},[e,R]),lr=(0,X.useMemo)(()=>{if(!K||!e)return null;let t=K.isDirectory?e.folderSizes[K.name]:void 0,r=e.tags[K.name]??[],i=K.name.lastIndexOf(`.`),a=i>0&&i<K.name.length-1?K.name.slice(i+1).toUpperCase():`—`;return{name:K.name,path:K.fullPath,isDirectory:K.isDirectory,size:K.size,modified:K.modified,created:K.created,fields:[{label:R(`type`),value:xa(K.name,K.isDirectory,K.linkTarget,R)},...K.isDirectory&&e.repositories?.includes(K.name)?[{label:R(`git`),value:R(`git_repository`)}]:[],...K.isEncrypted?[{label:R(`encryption`),value:R(`password_required`)}]:[],{label:R(`extension`),value:K.isDirectory?`—`:a},{label:R(`location`),value:e.path},{label:R(`full_path`),value:K.fullPath},{label:R(`size`),value:K.isDirectory?t===void 0?`—`:O(t):O(K.size)},...K.isDirectory?[{label:R(`items`),value:`${e.counts[K.name]??`—`}`}]:[],{label:R(`modified`),value:n(K.modified),time:K.modified},{label:R(`created`),value:n(K.created),time:K.created},{label:R(`link_status`),value:K.linkTarget==null?K.linkCount>1?R(`hard_link`):`—`:K.linkValid?`ok`:R(`broken`)},...K.linkTarget?[{label:R(`target`),value:K.linkTarget}]:[],...K.linkCount>1?[{label:R(`links`),value:String(K.linkCount)}]:[],{label:R(`attributes`),value:[K.isHidden?R(`hidden`):``,K.isSystem?R(`system`):``].filter(Boolean).join(`, `)||`—`},...r.length>0?[{label:R(`tags`),value:r.join(`, `)}]:[]]}},[e,K,R]),ur=ct?.paths.length===1?ct.paths[0]:null,dr=ur?H.find(e=>e.entry.fullPath===ur)?.entry:void 0,fr=dr?{path:dr.fullPath,isDirectory:dr.isDirectory}:null,mr=(0,X.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ct?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ct,H]),hr=lr??cr,gr=(0,X.useRef)(he);gr.current=he,(0,X.useEffect)(()=>{gr.current?.(hr)},[he,hr]);let _r=me&&hr&&(0,$.jsx)(ds,{info:hr,onWidth:wt,onWidthCommit:Tt,selectionNote:nt.size>1?le(R,nt.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:P,videoAutoplay:pe,width:St});return r&&!e?(0,$.jsx)(ju,{children:(0,$.jsx)(vl,{error:r,t:R})}):!e&&!t?(0,$.jsx)(ku,{children:(0,$.jsx)(Au,{children:R(`nothing_selected`)})}):s.mode===`grid`?(0,$.jsxs)(Ql,{onPointerDown:ge,children:[(0,$.jsxs)($l,{children:[(0,$.jsxs)(a,{ref:Ye,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;F?.(t),ln(t)},children:[y&&H.length>0&&(0,$.jsxs)(D,{children:[(0,$.jsx)(De,{$checked:!Te&&Cn,$partial:!Te&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:Te,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Ze,{size:10}):wn?(0,$.jsx)(ae,{}):null}),(0,$.jsx)(`span`,{children:R(Cn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(h,{$size:s.gridSize,children:(0,$.jsx)(Bl,{size:s.gridSize})}):(0,$.jsxs)(`div`,{ref:en,children:[(0,$.jsx)(ru,{"aria-hidden":`true`,style:{height:on.top}}),(0,$.jsx)(Hl,{busyPaths:L,counts:e?.counts,currentPath:kt?i.currentPath:null,groups:on.parts,gridSize:s.gridSize,innerRef:Ie,onContextMenu:Hn,onOpen:p,onOpenFile:g,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onToggle:Nn,onTogglePaths:Te?void 0:On,openOnSingleClick:b,renaming:_t,searching:kt,selected:nt,showCheckboxes:y,showTarget:jt}),(0,$.jsx)(ru,{"aria-hidden":`true`,style:{height:Math.max(0,on.total-on.top-on.height)}})]}),!t&&e&&H.length===0&&(r?(0,$.jsx)(ju,{children:(0,$.jsx)(vl,{error:r,t:R})}):(0,$.jsx)(Ou,{children:(0,$.jsx)(Au,{children:kt&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})})),ye]}),ct&&(0,$.jsx)(Za,{canPaste:Et,directory:kn,platform:A,allowCompression:!0,menu:ct,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:j,favoritePaths:se,onExtractArchive:M,onOpenAsArchive:ce,onAddToStartMenu:ue,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:mt,onClose:Fn,onCompressTo:(e,t)=>ft({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:p,onOpenFile:g,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:x,target:fr,targets:mr}),Gn,Kn,sr]}),_r]}):(0,$.jsxs)(Ql,{onPointerDown:ge,children:[(0,$.jsxs)($l,{children:[(0,$.jsxs)(eu,{"data-scrollbar":`none`,onScroll:e=>{Ve.current&&Ve.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ve.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Be,style:{gridTemplateColumns:Nt},children:[(0,$.jsxs)(ql,{ref:Ft,children:[y&&(0,$.jsx)(De,{$checked:!Te&&Cn,$partial:!Te&&wn,"aria-label":R(Cn?`select_none`:`select_all`),disabled:Te,onClick:e=>{e.stopPropagation(),Dn()},title:R(Cn?`select_none`:`select_all`),type:`button`,children:Cn?(0,$.jsx)(Ze,{size:10}):wn?(0,$.jsx)(ae,{}):null}),(0,$.jsxs)(tu,{onClick:()=>d(`name`),type:`button`,children:[R(`name`),fl(s,`name`)]}),(0,$.jsx)(Yl,{"aria-label":R(`resize_column`),onDoubleClick:()=>At[0]&&zt(At[0].id),onPointerDown:Lt,role:`separator`})]}),At.map((e,t)=>(0,$.jsxs)(Jl,{children:[(0,$.jsxs)(tu,{onClick:()=>d(e.id),type:`button`,children:[R(e.label),fl(s,e.id)]}),t<At.length-1&&(0,$.jsx)(Yl,{"aria-label":R(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(nu,{onClick:e=>{e.target===e.currentTarget&&Pn()},onContextMenu:e=>Hn(e),onDragOver:Bn,onDragStart:zn,onDrop:Vn,onScroll:e=>{let t=e.currentTarget;Be.current&&Be.current.scrollLeft!==t.scrollLeft&&(Be.current.scrollLeft=t.scrollLeft),We.current=t,Ue.current===0&&(Ue.current=requestAnimationFrame(()=>{Ue.current=0;let e=We.current;e&&Ke(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ve,children:[t&&!e?(0,$.jsx)(Rl,{template:Nt,columns:At.length}):(0,$.jsxs)($.Fragment,{children:[Kt>0&&(0,$.jsx)(`div`,{style:{height:Kt*Wt}}),Jt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Wl,{busy:ma(L,n),current:kt&&n===i.currentPath,dim:kt&&t.ranges===null,height:Wt,iconSize:s.iconSize,innerRef:Ie,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Hn,onOpen:In,onRenameCancel:Qn,onRenameChange:Zn,onRenameCommit:$n,onSelect:jn,onTagEdit:Ln,onToggle:Nn,openOnSingleClick:b,renaming:_t?.path===n?{value:_t.value}:null,row:t,selected:nt.has(n),showCheckboxes:y,showTarget:jt,template:Nt,visible:At},n)}),Yt>0&&Array.from({length:Yt},(e,t)=>(0,$.jsx)(zl,{height:Wt},`pending-${t}`)),U<Gt&&(0,$.jsx)(`div`,{style:{height:(Gt-U)*Wt}})]}),!t&&e&&H.length===0&&(r?(0,$.jsx)(ju,{children:(0,$.jsx)(vl,{error:r,t:R})}):(0,$.jsx)(ku,{children:(0,$.jsx)(Au,{children:kt&&i.mode===`hide`?R(`no_entries_match_the_search`):R(`this_folder_is_empty`)})}))]}),c&&fn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ee,{onDoubleClick:$e.reset,onPointerDown:$e.onPointerDown,onPointerMove:$e.onPointerMove,onPointerUp:$e.onPointerUp,title:R(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(ee,{onPointerEnter:()=>{qe.current=!0},onPointerLeave:()=>{qe.current=!1},style:{height:$e.height},children:[(0,$.jsxs)(ne,{children:[y&&!Te&&mn.length>0&&(0,$.jsx)(De,{$checked:yn,$partial:bn,"aria-label":R(yn?`select_none`:`select_all`),disabled:Te,onClick:e=>{e.stopPropagation(),yn?(Re.current=null,On(mn,!1)):En(`previews`)},title:R(yn?`select_none`:`select_all`),type:`button`,children:yn?(0,$.jsx)(Ze,{size:10}):bn?(0,$.jsx)(ae,{}):null}),R(`preview`),(0,$.jsx)(te,{children:pn>et?`${hn.length} / ${pn}`:pn})]}),(0,$.jsx)(a,{ref:Xe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||Pn()},onContextMenu:e=>Hn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||tt(e=>e<pn?Math.min(pn,e+rl):e)},children:(0,$.jsx)(Hl,{busyPaths:L,counts:e?.counts,currentPath:kt?i.currentPath:null,groups:gn,gridSize:s.gridSize,onContextMenu:Hn,onOpen:p,onOpenFile:g,onSelect:Mn,onToggle:Nn,onTogglePaths:Te?void 0:On,openOnSingleClick:b,searching:kt,selected:nt,showCheckboxes:y,showTarget:jt})})]})]}),Qe&&e&&(0,$.jsx)(yc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(Qe.entry.name,e,t),onClose:()=>V(null),tags:e.tags[Qe.entry.name]??[],x:Qe.x,y:Qe.y}),ct&&(0,$.jsx)(Za,{canPaste:Et,directory:kn,platform:A,allowCompression:!0,menu:ct,onAddToTray:ie,onAddFavorite:oe,onRemoveFavorite:j,favoritePaths:se,onExtractArchive:M,onOpenAsArchive:ce,onAddToStartMenu:ue,onArchiveCreated:Wn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:Un,onGitCommit:mt,onClose:Fn,onCompressTo:(e,t)=>ft({paths:e,name:t}),onCopy:qn,onCreateFile:e=>void Yn(e),onCreateFolder:e=>void Yn(null,e),onDelete:er,onOpen:p,onOpenExternally:v,onOpenFile:g,onSelectEntry:_,onPaste:Jn,onRefresh:Un,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&Xn(t)},shortcuts:x,target:fr,targets:mr}),Gn,Kn,sr]}),_r]})}function fl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function pl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var ml=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function hl(e,t,n,r){switch(t.sort){case`type`:return xa(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function gl(e,t){return e(t===`move`?`moving`:`deleting`)}function _l(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function vl({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,$.jsxs)(Mu,{role:`alert`,children:[(0,$.jsx)(Nu,{children:t(`could_not_open_this_folder`)}),(0,$.jsx)(Pu,{children:n.trim()}),i.length>0&&(0,$.jsx)(Fu,{children:i})]})}function yl(e,t,n){let r=new Map,i=i=>{let a=r.get(i);return a===void 0&&(a=hl(i.entry,e,t,n),r.set(i,a)),a};return(t,n)=>{if(t.entry.isDirectory!==n.entry.isDirectory)return t.entry.isDirectory?-1:1;let r=i(t),a=i(n),o=typeof r==`number`&&typeof a==`number`?r-a:ml.compare(String(r),String(a));return e.sortDescending?-o:o}}function bl(e,t,n,r){let i=new Map(e.map(e=>[e,hl(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:ml.compare(String(r),String(a));return t.sortDescending?-o:o})}function xl(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=Array(e.length+r.length),a=0,o=0,s=0;for(;a<e.length&&o<r.length;)n(e[a],r[o])<=0?i[s++]=e[a++]:i[s++]=r[o++];for(;a<e.length;)i[s++]=e[a++];for(;o<r.length;)i[s++]=r[o++];return i}function Sl(e,t,r,i,a){switch(e){case`type`:return xa(t.name,t.isDirectory,t.linkTarget,a);case`size`:return Il(t,r);case`modified`:return n(t.modified);case`created`:return n(t.created);case`items`:return t.isDirectory?i[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:a(`broken`);default:return``}}function Cl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function wl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Cl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Tl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function El(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Dl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Cl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${El(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${El(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Ol(e,t){return`${e(`git_changes_inside`)}\n${Dl(e,t)}`}function kl({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(Du,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var Al=new Map;function jl(e){let t=Al.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Al.set(e,t)}return t}function Ml(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function Nl(e,t,n){let r=jl(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function Pl(e,t,n){return Nl(e,e=>{e&&t()},n)}function Fl(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function Il(e,t){if(!e.isDirectory)return O(e.size);let n=t[e.name];return n===void 0?`—`:O(n)}function Ll({entry:e,size:t=18}){let n=W(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||qn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return Pl(e,()=>a(!0),o)}},[i,o]);let s=ar(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=Rn(c);return(0,$.jsxs)(Gl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Zr,{name:e.iconSource.slice(5),size:t}):l?(0,$.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,$.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,$.jsx)(at,{size:t}):(0,$.jsx)(Zr,{name:$r(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(Kl,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Gt,{size:Math.max(8,Math.round(t*.52))})})]})}function Rl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(iu,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(cu,{children:[(0,$.jsx)(ou,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(ou,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(ou,{style:{width:t%2==0?44:92}},t))]},r))})}function zl({height:e}){return(0,$.jsxs)(au,{style:{height:e},children:[(0,$.jsx)(ou,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(ou,{style:{width:`34%`}})]})}function Bl({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(d,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(ie,{children:(0,$.jsx)(ou,{style:{height:e,width:e}})}),(0,$.jsx)(_,{children:(0,$.jsx)(ou,{style:{height:9,width:`${t}%`}})})]},n))})}var Vl=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:f,renaming:p,onRenameChange:m,onRenameCommit:h,onRenameCancel:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onOpenFile:x}){let S=W(),w=_a(),ee=!e.entry.isDirectory&&Ai(e.entry.name),T=(0,X.useRef)(null),[te,E]=(0,X.useState)(!1),[D,ne]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!ee)return;let e=T.current;if(!e)return;if(!(`IntersectionObserver`in window)){E(!0),ne(!0);return}let t=Nl(e,E,`300px`),n=Nl(e,ne,`0px`);return()=>{t(),n()}},[ee]);let re=zn(ee&&te?e.entry.fullPath:null,192,e.entry.modified,+!D),[k,A]=(0,X.useState)(null),[ae,oe]=(0,X.useState)(null);(0,X.useEffect)(()=>{te||(A(null),oe(null))},[te]);let j=ee?re:null,se=j!==null&&k!==j&&ae===j,M=e.entry.fullPath,N=n=>{t||(e.entry.isDirectory?b(M,oi(n)):x?.(M,oi(n)))};return(0,$.jsxs)(d,{$busy:t!==null,$current:n,$dim:i,$image:se,$selected:l,onClick:e=>{_(e,M),f&&N(e)},onContextMenu:e=>y(e,M),onDoubleClick:e=>{f||N(e)},ref:e=>{T.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":M,draggable:!p&&!t,children:[u&&(0,$.jsx)(Xl,{$checked:l,onClick:e=>{e.stopPropagation(),v(M)},onDoubleClick:e=>e.stopPropagation(),title:S(l?`deselect`:`select`),type:`button`,children:l&&(0,$.jsx)(Ze,{size:10})}),(0,$.jsxs)(ie,{children:[j!==null&&k!==j&&(0,$.jsx)(ce,{$shown:se,alt:``,decoding:`async`,onError:()=>A(j),onLoad:()=>oe(j),src:j}),!se&&(0,$.jsx)(C,{children:e.place&&w.useIcons?(0,$.jsx)(As,{place:e.place,size:a}):(0,$.jsx)(Ll,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)(hu,{code:e.git,mark:!0,title:e.entry.isDirectory?Ol(S,e.git):Dl(S,e.git)}),e.repository&&(0,$.jsx)(du,{title:S(`git_repository`),children:(0,$.jsx)(pt,{size:9})})]}),(0,$.jsxs)(Zl,{children:[p?(0,$.jsx)(Ul,{onCancel:()=>g?.(),onChange:e=>m?.(e),onCommit:()=>h?.(),value:p.value}):(0,$.jsx)(r,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(kl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Pe,{tone:`amber`,title:S(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Gt,{size:9}),S(`encrypted`)]}),t&&(0,$.jsxs)(Pe,{gap:4,tone:`danger`,title:_l(S,t),children:[(0,$.jsx)(uu,{}),gl(S,t)]}),e.cut&&(0,$.jsxs)(yu,{tone:`accent`,title:S(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),S(`cut`)]}),(0,$.jsx)(Ke,{children:e.entry.isDirectory?o===void 0?xa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S):S(`type_count_items`,{type:xa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),count:o}):S(`type_size`,{type:xa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),size:O(e.entry.size)})}),s&&e.entry.linkTarget&&(0,$.jsxs)(xu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(on,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Hl({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:c,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onSelect:m,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=W();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let ee=t.items.map(e=>e.entry.fullPath),T=ee.filter(e=>u.has(e)).length,te=ee.length>0&&T===ee.length,E=T>0&&!te,D=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(s,{children:[t.headerShown!==!1&&(0,$.jsxs)(j,{children:[d&&_&&!D&&ee.length>0&&(0,$.jsx)(De,{$checked:te,$partial:E,"aria-label":w(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(ee,!te)},title:w(te?`select_none`:`select_all`),type:`button`,children:te?(0,$.jsx)(Ze,{size:10}):E?(0,$.jsx)(ae,{}):null}),w(t.label),(0,$.jsx)(We,{children:t.total??t.items.length}),(0,$.jsx)(l,{})]}),(0,$.jsx)(h,{$size:n,children:t.items.map(t=>(0,$.jsx)(Vl,{busy:ma(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:M(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:m,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function Ul({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(bu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Wl=(0,X.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onTagEdit:S,onRenameChange:C,onRenameCommit:w,onRenameCancel:ee}){let T=W(),te=_a(),E=e.entry.fullPath;return(0,$.jsxs)(su,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,E),c&&!n&&x(e.entry,t)},onContextMenu:e=>b(e,E),onDoubleClick:t=>{!c&&!n&&x(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!_&&!n,children:[(0,$.jsxs)(cu,{children:[o&&(0,$.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(E)},onDoubleClick:e=>e.stopPropagation(),title:T(a?`deselect`:`select`),type:`button`,children:a&&(0,$.jsx)(Ze,{size:10})}),e.place&&te.useIcons?(0,$.jsx)(Gl,{children:(0,$.jsx)(As,{place:e.place,size:l})}):(0,$.jsx)(Ll,{entry:e.entry,size:l}),_?(0,$.jsx)(Ul,{onCancel:ee,onChange:C,onCommit:w,value:_.value}):(0,$.jsx)(lu,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(kl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(Pe,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Gt,{size:9}),T(`encrypted`)]}),n&&(0,$.jsxs)(Pe,{gap:4,tone:`danger`,title:_l(T,n),children:[(0,$.jsx)(uu,{}),gl(T,n)]}),e.git&&(0,$.jsx)(hu,{code:e.git,title:e.entry.isDirectory?Ol(T,e.git):Dl(T,e.git)}),e.repository&&(0,$.jsxs)(Pe,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(pt,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(yu,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(it,{size:9}),T(`cut`)]}),s&&e.entry.linkTarget&&(0,$.jsxs)(xu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(on,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,$.jsx)(Su,{children:t.id===`tags`?(0,$.jsx)(Cu,{onClick:t=>{t.stopPropagation(),S(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,$.jsx)(wu,{$color:t,$ink:vc(t),children:e},e)}):(0,$.jsx)(Tu,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(Eu,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(Oa,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(Oa,{value:e.entry.created}):Sl(t.id,e.entry,p,m,T)},t.id))]})}),Gl=G.span`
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
`,Kl=G.span`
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
`,ql=G.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Jl=G.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Yl=G.span`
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
`,Xl=G(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Zl=G(_)`
    user-select: none;
`,Ql=G.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,$l=G.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,eu=G.div`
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
`,tu=G.button`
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
`,nu=G.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,ru=G.div`
    flex: none;
`,iu=G.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,au=G.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,ou=G.span`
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
`,su=G.div`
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
`,cu=G.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,lu=G.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function uu(){return(0,$.jsx)(ye,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var du=G.span`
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
`;function fu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function pu(e){return`color-mix(in srgb, ${fu(e)} 62%, var(--text-primary))`}function mu(e,t){return`color-mix(in srgb, ${fu(e)} ${t}%, transparent)`}function hu({code:e,title:t,mark:n=!1}){let r=n?vu:_u;return(0,$.jsx)(gu,{$mark:n,title:t,children:wl(e).map(t=>(0,$.jsx)(r,{$tone:Tl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var gu=G.span`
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
`,_u=G.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>mu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>mu(e,12)};
    color: ${({$tone:e})=>pu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,vu=G.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>mu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>mu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>pu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,yu=G(Pe)`
    opacity: 0.85;
`,bu=G.input`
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
`,xu=G.span`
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
`,Su=G.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cu=G.button`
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
`,wu=G.span`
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
`,Tu=G.span`
    color: var(--text-muted);
    font-size: 11px;
`,Eu=G.span`
    color: #fca5a5;
`,Du=G.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Ou=G.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,ku=G.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Au=G.p`
    font-size: 13px;
    color: var(--text-muted);
`,ju=G.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,Mu=G.div`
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
`,Nu=G.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,Pu=G.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,Fu=G.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,Iu=50,Lu=160;function Ru({git:e}){let t=W(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[g,_]=(0,X.useState)(null),v=zu(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Ia(e,n,Iu);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=(0,X.useCallback)(()=>s(!1),[]),C=(0,X.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);xe(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Ku,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?le(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(pt,{size:11}),(0,$.jsx)(qu,{children:y}),v===`synced`&&(0,$.jsx)(Yu,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)(Ze,{size:9})}),v===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(Yu,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(Yu,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,$.jsx)(Ju,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Xu,{children:e.changed})]}),o&&c&&(0,eo.createPortal)((0,$.jsxs)(Zu,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Qu,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(pt,{size:12}),t(`git`)]}),(0,$.jsx)(L,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsx)($u,{title:e.root,children:e.root}),(0,$.jsxs)(ed,{children:[(0,$.jsxs)(td,{title:y,children:[(0,$.jsx)(pt,{size:10}),y]}),e.upstream&&(0,$.jsxs)(nd,{children:[`→ `,e.upstream]}),(0,$.jsxs)(rd,{$state:v,children:[v===`synced`&&(0,$.jsx)(Ze,{size:9}),w]})]}),e.changed>0&&(0,$.jsxs)(id,{children:[(0,$.jsx)(ad,{}),le(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(od,{children:[t(`commits`),u.length>0&&(0,$.jsxs)(sd,{children:[u.length,f?`+`:``]})]}),(0,$.jsxs)(cd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-Lu&&C()},ref:r,children:[u.length===0&&!g&&(0,$.jsx)(vd,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,$.jsx)(Vu,{commit:e},e.hash)),m&&u.length>0&&(0,$.jsx)(xd,{children:t(`git_loading_commits`)}),g&&(0,$.jsxs)(yd,{children:[(0,$.jsx)(`span`,{children:g}),(0,$.jsx)(bd,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function zu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Bu(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function Vu({commit:e}){let t=Bu(e),n=t.slice(0,2);return(0,$.jsxs)(ld,{children:[(0,$.jsxs)(ud,{children:[(0,$.jsx)(dd,{title:e.hash,children:e.short}),(0,$.jsx)(fd,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(pd,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(md,{children:`·`}),(0,$.jsx)(Oa,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(hd,{children:[n.map(e=>(0,$.jsx)(gd,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(_d,{children:[`+`,t.length-n.length]})]})]})]})}function Hu(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Uu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Wu=`#58c982`,Gu=`#e7b341`,Ku=G.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Uu(Wu,50):Uu(Gu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Uu(Wu,10):Uu(Gu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Hu(e===`synced`?Wu:Gu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Uu(Wu,70):Uu(Gu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,qu=G.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ju=G.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Hu(Gu)};
`,Yu=G.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Hu(e===`synced`?Wu:Gu)};
`,Xu=G.span`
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
`,Zu=G(Ce)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Qu=G(je)`
    gap: 10px;
    padding: 10px 12px;
`,$u=G.div`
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
`,ed=G.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,td=G.span`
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
`,nd=G.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rd=G.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Uu(Wu,50):Uu(Gu,55)};
    background: ${({$state:e})=>e===`synced`?Uu(Wu,10):Uu(Gu,12)};
    color: ${({$state:e})=>Hu(e===`synced`?Wu:Gu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,id=G.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,ad=G.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,od=G.div`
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
`,sd=G.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,cd=G(I)`
    flex: 1;
    padding: 0 6px;
`,ld=G.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,ud=G.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,dd=G.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,fd=G.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pd=G.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,md=G.span`
    opacity: 0.6;
`,hd=G.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,gd=G.span`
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
`,_d=G.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,vd=G.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,yd=G.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,bd=G.button`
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
`,xd=G.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Sd=1500,Cd=40;function wd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Td(){let e=W(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||Vn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,Sd);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return xe(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(kd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(Ad,{$busy:f.length>0,children:(0,$.jsx)(ct,{size:11})}),(0,$.jsx)(jd,{children:h>9?`9+`:h})]}),i&&o&&(0,eo.createPortal)((0,$.jsxs)(Md,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(ct,{size:12}),e(`background_tasks`),(0,$.jsx)(Te,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(L,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(I,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(Ed,{busy:!0,glyph:(0,$.jsx)(Ld,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(Ed,{glyph:(0,$.jsx)(at,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(Ed,{glyph:(0,$.jsx)(at,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(Ed,{glyph:(0,$.jsx)(ct,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(Ed,{glyph:(0,$.jsx)(H,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(Hd,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function Ed({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(Nd,{children:[(0,$.jsxs)(Pd,{children:[(0,$.jsxs)(Fd,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(Id,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,Cd).map(e=>(0,$.jsx)(Dd,{busy:i,path:e},e)),t.length>Cd&&(0,$.jsxs)(Vd,{children:[`+`,t.length-Cd]})]})}function Dd({path:e,busy:t=!1}){let{name:n,parent:r}=wd(e);return(0,$.jsxs)(Rd,{$busy:t,title:e,children:[(0,$.jsx)(zd,{children:n}),r&&(0,$.jsx)(Bd,{children:r})]})}var Od=zt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,kd=G.button`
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
`,Ad=G.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,jd=G.span`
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
`,Md=G(Ce)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,Nd=G.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${sn}
`,Pd=G.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,Fd=G(Re)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Id=G(Te)`
    margin-left: auto;
`,Ld=G.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Od} 1.35s ease-in-out infinite;
`,Rd=G.div`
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
`,zd=G.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bd=G.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vd=G.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Hd=G.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Ud={},Wd=!1,Gd=new Set;function Kd(e){Ud=e;for(let e of Gd)e()}async function qd(){let e=await ui(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Kd(t)}function Jd(){Wd||(Wd=!0,qd().catch(()=>void 0),U.on(e=>{e.type===`share.peers`&&qd().catch(()=>void 0)}))}function Yd(e){return Jd(),Gd.add(e),()=>{Gd.delete(e)}}var Xd=()=>Ud;function Zd(){return(0,X.useSyncExternalStore)(Yd,Xd)}var Qd={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},$d=`yafm://`,ef={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function tf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function nf(e){return`${$d}${e===`home`?`overview`:e}`}function rf(e){return tf(e)?ef[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function af(e){let t=e.trim();if(t.length===0)return null;if(!tf(t))return t;let n=ef[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?nf(n):null}function of({location:e,size:t=13}){switch(rf(e)){case`home`:return(0,$.jsx)(rn,{size:t});case`settings`:return(0,$.jsx)(xt,{size:t});case`recycle`:return(0,$.jsx)(st,{size:t});case`gallery`:return(0,$.jsx)(at,{size:t});default:return E(e)?(0,$.jsx)(dn,{size:t}):(0,$.jsx)(at,{size:t})}}function sf(e){return o(e)}function cf(){let e=W(),t=Zd();return n=>{let r=rf(n);return r?e(Qd[r]):b(n,t)??sf(n)}}function lf({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=W(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);to({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(uf,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:o(`extract_archive`)}),t>1&&(0,$.jsx)(vf,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,$.jsxs)(df,{children:[(0,$.jsx)(ff,{children:o(`destination`)}),(0,$.jsxs)(pf,{children:[(0,$.jsx)(mf,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,$.jsx)(bf,{onClick:()=>void Jr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,$.jsxs)(hf,{children:[(0,$.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,$.jsxs)(gf,{children:[(0,$.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,$.jsx)(_f,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,$.jsxs)(hf,{children:[(0,$.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,$.jsxs)(gf,{children:[(0,$.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,$.jsx)(_f,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,$.jsxs)(yf,{children:[(0,$.jsx)(bf,{onClick:i,type:`button`,children:o(`cancel`)}),(0,$.jsx)(xf,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var uf=G(Ii)`
    width: min(520px, 100%);
    padding: 18px;
`,df=G.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,ff=G.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,pf=G.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,mf=G(x)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,hf=G.label`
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
`,gf=G.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,_f=G.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,vf=G.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,yf=G(Ri)`
    margin-top: 18px;
`,bf=G(Le)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,xf=G(be)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Sf({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):f(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Xn(i),o=n?.startsWith(`builtin:`)?ke(n,t):r??a,s=r===null?i===null?n!==null&&Be(n):v(i):v(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??Dn().backgroundBlur,l=e?.backgroundSaturation??Dn().backgroundSaturation,u=e?.backgroundBrightness??Dn().backgroundBrightness;return(0,$.jsx)(_e,{blur:c,brightness:u,saturation:l,url:o,video:s})}function Cf({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=W(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return to({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Df,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:o(`protected_folder`)}),(0,$.jsx)(Of,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(kf,{children:t.map(e=>(0,$.jsxs)(Af,{children:[(0,$.jsx)(jf,{children:e.path}),(0,$.jsx)(Mf,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(Nf,{children:wf(o,u,r??!1)}),(0,$.jsx)(Pf,{children:Tf(o,u)}),(0,$.jsx)(Ff,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Ri,{children:[(0,$.jsx)(Le,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(If,{disabled:c>0,onClick:a,type:`button`,children:c>0?Ef(o,u,c):Ef(o,u,0)})]})]})}),document.body)}function wf(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Tf(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function Ef(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Df=G(Ii)`
    width: min(560px, 100%);
`,Of=G.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,kf=G.div`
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
`,Af=G.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,jf=G.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,Mf=G.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,Nf=G.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,Pf=G.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,Ff=G.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,If=G(k)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function Lf(){let e=W(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(ja(e=>new Promise(t=>{r.current=t,n(e)})),()=>ja(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return to({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(Rf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:e(`notice`)}),(0,$.jsx)(zf,{children:t}),(0,$.jsx)(Ri,{children:(0,$.jsx)(Le,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var Rf=G(Ii)`
    width: min(440px, 100%);
`,zf=G.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Bf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=W(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,eo.createPortal)((0,$.jsxs)(Vf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(gi).map(n=>(0,$.jsx)(Hf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:gi[n](16)},n)),(0,$.jsx)(Hf,{onClick:async()=>{let e=await ti(Ue);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(Xe,{size:13})}),r&&(0,$.jsx)(Hf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(et,{size:12})})]}),document.body)]})}var Vf=G.div`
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
    ${an}
    transform-origin: top left;
`,Hf=G.button`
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
`,Uf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Wf({request:e}){let t=W(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,X.useState)(`general`),[c,l]=(0,X.useState)(e.items[0]),[u,d]=(0,X.useState)(c.name),[f,p]=(0,X.useState)(tp(c,`ReadOnly`)),[m,h]=(0,X.useState)(tp(c,`Hidden`)),[g,_]=(0,X.useState)(tp(c,`Archive`)),[v,y]=(0,X.useState)(c.unixModeValue??0),[b,x]=(0,X.useState)(!1),[S,C]=(0,X.useState)(null),[w,ee]=(0,X.useState)(null),[T,te]=(0,X.useState)(!1),E=(0,X.useRef)(!1),[D,ne]=(0,X.useState)(null),[re,k]=(0,X.useState)(0),[ie,A]=(0,X.useState)(``),[ae,oe]=(0,X.useState)([]),[j,se]=(0,X.useState)({}),[M,N]=(0,X.useState)(!1),[ce,le]=(0,X.useState)(!1),[ue,de]=(0,X.useState)(!1),fe=(0,X.useRef)(!1),P=r&&!c.error,pe=r&&!c.directory&&!c.error,me=P&&u.trim()!==c.name,he=P&&i&&(f!==tp(c,`ReadOnly`)||m!==tp(c,`Hidden`)||!c.directory&&g!==tp(c,`Archive`)),ge=P&&!i&&v!==(c.unixModeValue??0),_e=P&&!i&&(ge||M&&c.directory),ve=D!==null&&!Xf(ae,D.tags),F=D!==null&&re!==D.rating,ye=D!==null&&ie!==(D.comment??``),be=D!==null&&!Zf(j,D.colors),I=ve||F||ye||be,xe=me||he||_e||I,Se=e=>{l(e),d(e.name),p(tp(e,`ReadOnly`)),h(tp(e,`Hidden`)),_(tp(e,`Archive`)),y(e.unixModeValue??0)},Ce=async()=>{if(!xe||b)return!0;x(!0),C(null);try{let e=c.path;if(me){let n=await xr(e,u.trim());if(!n.ok)return C(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(he||_e){let n=await Mr({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?M:void 0});if(!n.ok)return C(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Se(n.info),e=n.info.path)}if(I){if(!await hr({path:e,tags:ve?ae:void 0,rating:F?re:void 0,comment:ye?ie:void 0,colors:be?j:void 0}))return C(t(`could_not_change_the_properties`)),!1;ne({tags:[...ae],rating:re,comment:ie.length>0?ie:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:j[e.name]??e.color})),colors:{...j}})}if(me&&!he&&!ge){let t=await mr(e);t&&Se(t)}return!0}finally{x(!1)}},we=()=>_r(),Te=async()=>{await Ce()&&we()};(0,X.useEffect)(()=>{a===`hashes`&&!E.current&&pe&&(E.current=!0,te(!0),br(c.path).then(e=>ee(e),()=>ee({items:[]})).finally(()=>te(!1)))},[a,pe,c.path]),(0,X.useEffect)(()=>{a===`details`&&!fe.current&&r&&(fe.current=!0,vr(c.path).then(e=>{e&&(ne(e),k(e.rating),A(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,c.path]);let Ee=async()=>{let e=await mr(c.path);e&&Se(e)},De=async e=>{if(de(!1),!P)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=o(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Mn(n,r,i)?(l(e=>({...e,iconSource:i})),$n()):C(t(`could_not_change_the_properties`))};return to({onCancel:_r,initialFocus:n}),(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&we()},children:(0,$.jsxs)(rp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(ip,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(op,{disabled:!P,onClick:()=>de(e=>!e),title:P?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(ep,{info:c})}),ue&&(0,$.jsx)(Bf,{allowDefault:!0,onClose:()=>de(!1),onPick:e=>void De(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,$.jsxs)(sp,{children:[(0,$.jsx)(lp,{"aria-label":t(`name`),disabled:!P,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Te()},spellCheck:!1,value:u}),(0,$.jsx)(up,{children:xa(c.name,c.directory,c.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(op,{children:(0,$.jsx)(at,{size:30})}),(0,$.jsxs)(sp,{children:[(0,$.jsx)(cp,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(up,{children:t(`selection`)})]})]})}),(0,$.jsx)(dp,{}),r&&(0,$.jsxs)(fp,{role:`tablist`,children:[(0,$.jsx)(pp,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(pp,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),pe&&(0,$.jsx)(pp,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(pp,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(mp,{children:[r?c.error?(0,$.jsx)(am,{children:c.error}):a===`general`?(0,$.jsx)(Gf,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:P,onRefresh:()=>void Ee(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,$.jsx)(Kf,{info:c,editable:P&&D!==null,allTags:D?.allTags??[],tags:ae,colors:j,rating:re,comment:ie,onTags:oe,onColors:se,onRating:k,onComment:A}):a===`hashes`?(0,$.jsx)(qf,{hashes:w,hashing:T}):(0,$.jsx)(Jf,{info:c,mode:v,recursive:M,advanced:ce,onAdvanced:le,onRecursive:N,onChange:y}):(0,$.jsx)(tm,{children:e.items.map(e=>(0,$.jsxs)(nm,{children:[(0,$.jsx)(rm,{title:e.path,children:e.name}),(0,$.jsx)(im,{children:e.error?e.error:e.directory?t(`folder`):O(e.size)})]},e.path))}),S&&(0,$.jsx)(am,{children:S})]}),(0,$.jsx)(dp,{}),(0,$.jsxs)(om,{children:[i&&(0,$.jsx)(cm,{onClick:()=>void fr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(sm,{}),(0,$.jsx)(lm,{disabled:b,onClick:()=>void Te(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(lm,{disabled:b,onClick:we,type:`button`,children:t(`cancel`)}),(0,$.jsx)(lm,{disabled:b||!xe,onClick:()=>void Ce(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Gf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=W(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,$.jsxs)(gp,{children:[(0,$.jsxs)(_p,{children:[(0,$.jsx)(vp,{children:u(`general`)}),(0,$.jsx)(yp,{onClick:o,title:u(`refresh`),type:`button`,children:(0,$.jsx)(gt,{size:12})})]}),(0,$.jsxs)(hp,{children:[(0,$.jsx)(Qf,{label:u(`type`),value:xa(e.name,e.directory,e.linkTarget,u)}),(0,$.jsx)(Qf,{label:u(`location`),value:d,wrap:!0}),(0,$.jsx)(Qf,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:O(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Qf,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Qf,{label:u(`size_on_disk`),value:O(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Qf,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Qf,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Qf,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Qf,{label:u(`attributes`),value:(0,$.jsxs)(Wp,{children:[(0,$.jsx)($f,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,$.jsx)($f,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,$.jsx)($f,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,$.jsx)(Qf,{label:u(`attributes`),value:e.attributes.map(e=>np(u,e)).join(`, `)||`—`}),(0,$.jsx)(Qf,{label:u(`created`),value:(0,$.jsx)(Yf,{value:e.created})}),(0,$.jsx)(Qf,{label:u(`modified`),value:(0,$.jsx)(Yf,{value:e.modified})}),(0,$.jsx)(Qf,{label:u(`accessed`),value:(0,$.jsx)(Yf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(xp,{children:[(0,$.jsxs)(Sp,{children:[(0,$.jsx)(`span`,{children:u(`free_space`)}),(0,$.jsxs)(`span`,{children:[O(e.volumeFree),` / `,O(e.volumeTotal)]})]}),(0,$.jsx)(Ae,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:de(p),track:`var(--bg-input)`}),(0,$.jsxs)(Cp,{children:[Math.round((1-p)*100),`%`]})]})]})}function Kf({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=W(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(gp,{children:[(0,$.jsx)(_p,{children:(0,$.jsx)(vp,{children:d(`details`)})}),(0,$.jsxs)(hp,{children:[(0,$.jsx)(Qf,{label:d(`type`),value:xa(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Qf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Qf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Qf,{label:d(`permissions`),value:(0,$.jsx)(Kp,{children:e.unixMode})})]}),(0,$.jsxs)(wp,{children:[(0,$.jsx)(Tp,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(Dp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(Op,{children:[(0,$.jsx)(Zs,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(kp,{$color:n,$ink:vc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)(Ze,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(Ep,{children:[(0,$.jsx)(Zs,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(Ap,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(jp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(Xe,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(wp,{children:[(0,$.jsx)(Tp,{children:d(`rating`)}),(0,$.jsx)(Mp,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(Np,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Ut,{size:16})},e))})]}),(0,$.jsxs)(wp,{children:[(0,$.jsx)(Tp,{children:d(`comment`)}),(0,$.jsx)(Pp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function qf({hashes:e,hashing:t}){let n=W(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,$.jsxs)(qp,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(am,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(hp,{children:a.map(e=>(0,$.jsx)(Qf,{label:e.name,value:(0,$.jsxs)(Jp,{children:[(0,$.jsx)(Yp,{children:e.value}),(0,$.jsx)(Xp,{onClick:()=>void Oi(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(ft,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(Zp,{children:[(0,$.jsx)(Qp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)($p,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(em,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Jf({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=W(),c=(0,X.useMemo)(()=>Uf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Uf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Uf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(gp,{children:[(0,$.jsx)(_p,{children:(0,$.jsx)(vp,{children:s(`permissions`)})}),(0,$.jsxs)(hp,{children:[(0,$.jsx)(Qf,{label:s(`permissions`),value:(0,$.jsx)(Kp,{children:c})}),e.owner&&(0,$.jsx)(Qf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Qf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(wp,{children:[(0,$.jsx)(Tp,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Fp,{children:[(0,$.jsx)(Ip,{children:s(e)}),(0,$.jsx)(Lp,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(wp,{children:[(0,$.jsxs)(Rp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(zp,{children:[(0,$.jsx)(Vp,{}),(0,$.jsx)(Vp,{children:s(`read`)}),(0,$.jsx)(Vp,{children:s(`write`)}),(0,$.jsx)(Vp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(Bp,{children:[(0,$.jsx)(Vp,{children:s(e)}),Uf.filter(t=>t.group===e).map(e=>(0,$.jsx)(Vp,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(wp,{children:(0,$.jsx)($f,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Yf({value:e}){let t=(0,X.useSyncExternalStore)(Ea,Da),r=n(e),i=T(e,t);return(0,$.jsxs)(`span`,{children:[r,i!==r&&(0,$.jsxs)(bp,{children:[` · `,i]})]})}function Xf(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Zf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Qf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Hp,{children:e}),(0,$.jsx)(Up,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function $f({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Gp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function ep({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Rn(n),i=ar(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Zr,{name:t.slice(5),size:30}):r?(0,$.jsx)(ap,{alt:``,src:r}):i?(0,$.jsx)(ap,{alt:``,src:i}):e.directory?(0,$.jsx)(at,{size:30}):(0,$.jsx)(en,{size:30})}function tp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function np(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var rp=G(Ii)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,ip=G.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,ap=G.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,op=G.button`    display: grid;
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
`,sp=G.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,cp=G.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lp=G(y)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,up=G.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dp=G.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,fp=G.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,pp=G.button`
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
`,mp=G.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,hp=G.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,gp=G.div`
    display: flex;
    flex-direction: column;
`,_p=G.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,vp=G.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,yp=G.button`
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
`,bp=G.span`
    color: var(--text-muted);
`,xp=G.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Sp=G.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Cp=G.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,wp=G.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Tp=G.div`
    color: var(--text-muted);
    font-size: 11px;
`,Ep=G.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Dp=G.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Op=G.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,kp=G.button`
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
`,Ap=G(y)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,jp=G(Ne)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,Mp=G.div`
    display: flex;
    gap: 2px;
`,Np=G.button`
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
`,Pp=G.textarea`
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
`,Fp=G.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,Ip=G.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Lp=G.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,Rp=G.button`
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
`,zp=G.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Bp=G.div`
    display: contents;
`,Vp=G.div`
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
`,Hp=G.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Up=G.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Wp=G.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Gp=G.label`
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
`,Kp=G.span`
    font-family: var(--font-mono);
`,qp=G.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Jp=G.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Yp=G.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Xp=G.button`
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
`,Zp=G.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Qp=G.span`
    color: var(--text-muted);
    font-size: 11px;
`,$p=G(y)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,em=G.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,tm=G.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,nm=G.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,rm=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,im=G.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,am=G.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,om=G(Ri)`
    align-items: center;
    padding: 10px 14px;
`,sm=G.div`
    flex: 1;
`,cm=G.button`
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
`,lm=G(Le)`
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
`,um=`yafm.conflicts.last`;function dm(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function fm({conflicts:e,move:t,defaultAction:r,remember:i,onResolve:a,title:o,subtitle:s}){let c=W(),l=(i?dm(wi(um)):null)??dm(r),[u,d]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,X.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return to({onCancel:()=>a(null),initialFocus:f}),(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&a(null)},children:(0,$.jsxs)(mm,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(hm,{children:[(0,$.jsx)(gm,{children:o??c(`copy_conflicts`)}),(0,$.jsx)(_m,{children:s??(0,$.jsxs)($.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(Cm,{children:[(0,$.jsx)(wm,{children:c(`apply_to_all`)}),(0,$.jsx)(Nm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Nm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,$.jsx)(Nm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,$.jsx)(vm,{children:e.map(e=>{let t=u[e.source],r=e.targetModified>0&&e.sourceModified===e.targetModified,i=e.targetCreated>0&&e.sourceCreated===e.targetCreated,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,o=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)(ym,{children:[(0,$.jsxs)(bm,{children:[(0,$.jsxs)(xm,{title:e.source,children:[(0,$.jsx)(pm,{directory:e.directory,path:e.source}),(0,$.jsx)(Tm,{children:e.name})]}),(0,$.jsx)(Sm,{children:`→`}),(0,$.jsxs)(xm,{title:e.destination,children:[(0,$.jsx)(pm,{directory:e.directory,path:e.destination}),(0,$.jsx)(Tm,{children:e.name})]}),e.samePath?(0,$.jsx)(Dm,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(Em,{$older:!1,$newer:!1}):(0,$.jsx)(Em,{$older:a,$newer:o,children:c(a?`source_is_older`:o?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(Om,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(km,{children:c(`source`)}),(0,$.jsx)(km,{children:c(`destination`)}),(0,$.jsxs)(Am,{children:[c(`modified`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(jm,{$new:o,children:n(e.sourceModified)}),(0,$.jsx)(jm,{$new:a,children:e.targetModified>0?n(e.targetModified):`—`}),(0,$.jsxs)(Am,{children:[c(`created`),i&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(jm,{$new:s,children:n(e.sourceCreated)}),(0,$.jsx)(jm,{$new:l,children:e.targetCreated>0?n(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Am,{children:c(`size`)}),(0,$.jsx)(jm,{$new:e.sourceSize>e.targetSize,children:O(e.sourceSize)}),(0,$.jsx)(jm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?O(e.targetSize):`—`})]})]}),(0,$.jsxs)(Mm,{children:[(0,$.jsx)(Nm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(Nm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,$.jsx)(Nm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(Pm,{children:[(0,$.jsx)(Fm,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(Im,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(Dm,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(Lm,{children:[(0,$.jsx)(Rm,{}),(0,$.jsx)(zm,{onClick:()=>a(null),type:`button`,children:c(`cancel`)}),(0,$.jsx)(Bm,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(i&&t.size===1){let[e]=[...t];vi(um,e)}a(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function pm({path:e,directory:t}){let n=ar(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(at,{size:22}):(0,$.jsx)(en,{size:22})}var mm=G(Ii)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,hm=G.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,gm=G.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,_m=G.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,vm=G.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,ym=G.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,bm=G.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,xm=G.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Sm=G.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Cm=G.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,wm=G.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Tm=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Em=G.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Dm=G.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Om=G.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,km=G.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Am=G.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,jm=G.span`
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
`,Mm=G.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,Nm=G.button`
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
`,Pm=G.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,Fm=G(y)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,Im=G(Ne)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,Lm=G(Ri)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,Rm=G.div`
    flex: 1;
`,zm=G(Le)`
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
`,Bm=G(zm)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function Vm(){let e=W(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Yi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&U.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(bo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Hm(){let e=W(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(Na((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Na(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(to({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,$.jsxs)(Um,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Fi,{children:e(`archive_password`)}),(0,$.jsx)(Wm,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Gm,{title:t.archive,children:t.archive}),(0,$.jsx)(Km,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,$.jsxs)(qm,{children:[(0,$.jsx)(Le,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,$.jsx)(be,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Um=G(Ii)`
    width: min(430px, 100%);
`,Wm=G.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Gm=G.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Km=G(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,qm=G(Ri)`
    margin-top: 16px;
`;function Jm({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=W(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(Ym,{children:[(0,$.jsx)($e,{}),(0,$.jsx)(Xm,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Zm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Qm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)(Ze,{size:12})}),(0,$.jsx)(Qm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})}),(0,$.jsx)(Qm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(ut,{size:12})})]}),(0,$.jsx)($m,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)($m,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(eh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(ot,{size:12}):(0,$.jsx)(nt,{size:12})}),(0,$.jsx)(Qm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(et,{size:12})})]})}var Ym=G.div`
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
    ${Pt}
`,Xm=G.input`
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
`,Zm=G.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Qm=G.button`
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
`,$m=G.button`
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
`,eh=G($m)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function th({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=W(),s=_a(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,m]=(0,X.useState)([]),[h,g]=(0,X.useState)(0),[_,v]=(0,X.useState)(null),[y,b]=(0,X.useState)(null),x=Zd(),C=(0,X.useRef)(null),w=(0,X.useRef)(null),ee=(0,X.useRef)(0),T=S(e),te=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==ee.current&&(ee.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&C.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){m([]);return}let e=ah(u);if(!e){m([]);return}let t=new AbortController,n=window.setTimeout(()=>{Nn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));m(i),g(0)},()=>{t.signal.aborted||m([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=w.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(dh,{onPointerDown:e=>e.stopPropagation(),ref:w,children:[(0,$.jsxs)(hh,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),g(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),g(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(h,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(h,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?m([]):l(!1))},ref:C,spellCheck:!1,value:u}),(0,$.jsx)(p,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(et,{size:12})}),(0,$.jsx)(p,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)(Ze,{size:14})})]}),f.length>0&&_&&(0,eo.createPortal)((0,$.jsx)(fh,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:f.map((e,t)=>(0,$.jsxs)(ph,{$active:t===h,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(Ac,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(mh,{children:e.name})]},e.path))}),document.body)]});let ne=t?[{label:t,path:e,icon:n}]:nh(e,te)??ih(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(oh,{onClick:E,title:o(`click_to_type_a_path`),children:ne.map((t,n)=>(0,$.jsxs)(sh,{$last:n===ne.length-1,children:[n>0&&(0,$.jsx)(lh,{children:(0,$.jsx)(ut,{size:9})}),(0,$.jsxs)(uh,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(ch,{children:(0,$.jsx)(As,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(ch,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(Ni,{items:[{label:o(`open`),icon:(0,$.jsx)(Ot,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(ft,{size:14}),separatorBefore:!0,onSelect:()=>void Oi(y.path)},...tf(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(vt,{size:14}),onSelect:()=>void Vr(y.path)},{label:o(`properties`),icon:(0,$.jsx)(xt,{size:14}),onSelect:()=>void pr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function nh(e,t){let n=S(e);if(!n)return null;let r=Fe(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(Qe,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function rh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function ih(e,t){let n=rh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>N(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function ah(e){if(tf(e)||m(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var oh=G.div`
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
`,sh=G.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,ch=G.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,lh=G.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,uh=G.button`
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
`,dh=G.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,fh=G.div`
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
`,ph=G.button`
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
`,mh=G.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hh=G(R)`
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
`;function gh({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:u=[],asideRef:d,onNavigate:f,onOpenView:p}){let[m,h]=(0,X.useState)([]),g=W(),[_,v]=(0,X.useState)(null),y=_a();(0,X.useEffect)(()=>{kn().then(e=>{v(e),h(ri(e,o).filter(e=>e.pinned))},()=>{v(null),h([])})},[s,o]),(0,X.useEffect)(()=>{if(!U.available)return;let e=m.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return U.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>U.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[m,o]);let b=a===`files`;return(0,$.jsxs)(wh,{ref:d,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(Th,{children:[!l.includes(`home`)&&(0,$.jsxs)(Ah,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>p(`home`,oi(e)),title:g(`overview`),type:`button`,children:[(0,$.jsx)(Ft,{}),(0,$.jsx)(Mh,{children:g(`overview`)})]}),!l.includes(`recycle`)&&(0,$.jsxs)(Ah,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>p(`recycle`,oi(e)),title:g(`recycle_bin`),type:`button`,children:[(0,$.jsx)(st,{}),(0,$.jsx)(Mh,{children:g(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,$.jsxs)(Ah,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>p(`gallery`,oi(e)),title:g(`gallery`),type:`button`,children:[(0,$.jsx)(Dt,{}),(0,$.jsx)(Mh,{children:g(`gallery`)})]}),!l.includes(`history`)&&(0,$.jsxs)(Ah,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>p(`history`,oi(e)),title:g(`history`),type:`button`,children:[(0,$.jsx)(H,{}),(0,$.jsx)(Mh,{children:g(`history`)})]})]}),m.filter(e=>!u.includes(e.kind)).map(a=>(0,$.jsxs)(Dh,{children:[(0,$.jsxs)(Ah,{as:`div`,$active:!1,children:[(0,$.jsx)(jh,{children:(0,$.jsx)(Kr,{panel:a,size:16})}),(0,$.jsx)(Mh,{children:g(a.title)})]}),(0,$.jsx)(Oh,{children:(0,$.jsxs)(kh,{"data-scrollbar":`none`,children:[a.kind===`quick`&&qr(a,e,_).map(e=>(0,$.jsxs)(Ah,{$active:b&&N(i,e.path),"data-sidebar-active":b&&N(i,e.path)?`true`:void 0,onClick:t=>f(e.path,oi(t)),title:e.path,type:`button`,children:[(0,$.jsx)(As,{place:e}),(0,$.jsx)(Mh,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=va(y,e.path);return(0,$.jsxs)(Ah,{$active:b&&N(i,e.path),onClick:t=>e.isDirectory?f(e.path,oi(t)):void K(e.path),title:e.path,type:`button`,children:[t&&y.useIcons?(0,$.jsx)(As,{place:t}):(0,$.jsx)(Ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mh,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)(yh,{historyVersion:c,onNavigate:f}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(Ah,{$active:b&&N(i,e.name),onClick:t=>f(e.name,oi(t)),title:e.name,type:`button`,children:[(0,$.jsx)(rt,{}),(0,$.jsxs)(Mh,{children:[se(e),(0,$.jsxs)(Nh,{children:[O(e.freeSpace),` free`]}),(0,$.jsx)(Ph,{duration:130,ratio:t,tone:de(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(xh,{favorites:_?.favorites??[],onNavigate:f}),a.kind===`share`&&(0,$.jsx)(bh,{onNavigate:f}),a.kind===`folder`&&(0,$.jsx)(Sh,{onNavigate:f,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,$.jsx)(Eh,{children:(0,$.jsxs)(Ah,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>p(`settings`,oi(e)),title:g(`settings`),type:`button`,children:[(0,$.jsx)(xt,{}),(0,$.jsx)(Mh,{children:g(`settings`)})]})})]})}var _h=10,vh=40;function yh({historyVersion:e=0,onNavigate:t}){let n=W(),[r,i]=(0,X.useState)(null),a=_a();return(0,X.useEffect)(()=>{Un().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=va(a,e.path);return(0,$.jsxs)(Ah,{$active:!1,onClick:n=>t(e.path,oi(n)),title:le(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,$.jsx)(As,{place:r}):(0,$.jsx)(Ac,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mh,{children:r?.name||e.name})]},e.path)})}function bh({onNavigate:e}){let t=W(),[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{ui().then(r,()=>r([]))},[]),(0,X.useEffect)(()=>U.on(e=>{e.type===`share.peers`&&ui().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(Ah,{as:`div`,$active:!1,children:(0,$.jsx)(Mh,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(Ah,{$active:!1,onClick:r=>e(Fe(t.id,n.id),oi(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(Qe,{size:16}),(0,$.jsxs)(Mh,{children:[n.name,(0,$.jsx)(Nh,{children:t.name})]})]},`${t.id}:${n.id}`))})}function xh({favorites:e,onNavigate:t}){let n=W(),r=_a();return e.length===0?(0,$.jsx)(Ah,{as:`div`,$active:!1,children:(0,$.jsx)(Mh,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=va(r,e.path);return(0,$.jsxs)(Ah,{$active:!1,onClick:n=>e.isDirectory?t(e.path,oi(n)):void K(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(As,{place:n}):(0,$.jsx)(Ac,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(Mh,{children:n?.name||e.name})]},e.path)})})}function Sh({path:e,onNavigate:t}){let[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(r(null),tr(e,!1).then(r,()=>r(null)))},[e]),(0,X.useEffect)(()=>{if(e&&U.available)return Yi(`fs.changed`,t=>{typeof t?.path==`string`&&N(t.path,e)&&tr(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,_h),o=i.filter(e=>!e.isDirectory).slice(0,vh);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(Ch,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(Ch,{entry:e,onNavigate:t},e.fullPath))]})}function Ch({entry:e,onNavigate:t}){let n=_a(),r=va(n,e.fullPath);return(0,$.jsxs)(Ah,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,oi(n)):void K(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(As,{place:r}):(0,$.jsx)(Ac,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(Mh,{children:r?.name||e.name})]})}var wh=G.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Nh},
    &:not(:hover):not(:focus-within) ${()=>Ph} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Th=G.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Eh=G(Th)`
    margin-top: auto;
`,Dh=G.div`
    display: flex;
    flex-direction: column;
`,Oh=G.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${wh}:hover ${Dh}:hover > &,
    ${wh}:focus-within ${Dh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,kh=G.div`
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
`,Ah=G.button`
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
`,jh=G.span`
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
`,Mh=G.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nh=G.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Ph=G(Ae)`
    margin-top: 1px;
`;function Fh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=W(),o=cf(),s=(0,X.useRef)(null),c=r;return xe(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(Ih,{ref:s,children:[(0,$.jsx)(he,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Ye,{size:15})}),n&&(0,$.jsxs)(Ce,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(Ye,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(L,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),e.length===0?(0,$.jsx)(Vh,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(I,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=rf(n);return(0,$.jsxs)(Lh,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(of,{location:n}),(0,$.jsxs)(Rh,{children:[(0,$.jsx)(zh,{children:o(n)}),(0,$.jsx)(Bh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var Ih=G.div`
    position: relative;
    display: flex;
`,Lh=G.button`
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
`,Rh=G.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,zh=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bh=G.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vh=G.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Hh({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=W(),l=(0,X.useRef)(null),u=s;return xe(l,()=>u(!1),{enabled:o}),(0,$.jsxs)(Wh,{ref:l,children:[(0,$.jsx)(he,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,$.jsx)(lt,{size:15})}),o&&(0,$.jsxs)(Ce,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(lt,{size:12}),c(`all_tabs`)]}),(0,$.jsx)(L,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(I,{children:[(0,$.jsx)(Gh,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Kh,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(qh,{children:(0,$.jsx)(Uh,{tab:e})}),(0,$.jsxs)(Jh,{children:[(0,$.jsxs)(Yh,{children:[e.pinned&&(0,$.jsx)(Xh,{children:(0,$.jsx)(pn,{size:9})}),e.title]}),(0,$.jsxs)(Qh,{children:[n&&(0,$.jsxs)($h,{children:[(0,$.jsx)(eg,{$color:n.color}),n.name]}),(0,$.jsx)(Zh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Gh,{children:c(`saved_groups`)}),n.length===0?(0,$.jsx)(ng,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Kh,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(qh,{children:(0,$.jsx)(tg,{$color:e.color})}),(0,$.jsxs)(Jh,{children:[(0,$.jsx)(Yh,{children:e.name}),(0,$.jsx)(Zh,{children:le(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(rg,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,$.jsx)(H,{size:14}),c(`history`)]})]})]})}function Uh({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(rn,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(st,{size:13});case`gallery`:return(0,$.jsx)(Dt,{size:13});case`history`:return(0,$.jsx)(H,{size:13});default:return e.archive?(0,$.jsx)(dn,{size:13}):(0,$.jsx)(at,{size:13})}}var Wh=G.div`
    position: relative;
    display: flex;
`,Gh=G.span`
    padding: 9px 12px 5px;
    ${Ve}
    font-size: 9px;
`,Kh=G.button`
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
`,qh=G.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Jh=G.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Yh=G.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xh=G.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Zh=G.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qh=G.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,$h=G.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,eg=G.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,tg=G.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,ng=G.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,rg=G.button`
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
`,ig=G.span`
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
`;function ag({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=W(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return xe(s,()=>i(!1),{enabled:r}),(0,$.jsxs)(sg,{ref:s,children:[(0,$.jsxs)(cg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?le(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,$.jsx)(ct,{size:13}),l>0&&(0,$.jsx)(ig,{children:l>9?`9+`:l})]}),r&&(0,$.jsxs)(Ce,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(lg,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(ct,{size:12}),o(`status_center`)]}),(0,$.jsxs)(ug,{children:[(0,$.jsx)(dg,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,$.jsx)(L,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]})]}),e.length===0?(0,$.jsx)(fg,{children:o(`no_operations_yet`)}):(0,$.jsx)(I,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(og,{onCancel:n,task:e},e.id))})]})]})}function og({task:e,onCancel:t}){let n=W(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,$.jsxs)(pg,{children:[(0,$.jsxs)(mg,{children:[(0,$.jsx)(hg,{$state:e.state,children:e.state===`done`?(0,$.jsx)(Ze,{size:10}):e.state===`failed`?(0,$.jsx)(et,{size:10}):(0,$.jsx)(ye,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(gg,{title:e.label,children:e.label}),s&&(0,$.jsx)(_g,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,$.jsxs)(_g,{children:[O(e.bytesDone),` / `,O(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(_g,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,$.jsx)(vg,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(et,{size:9})})]}),o&&(0,$.jsx)(yg,{children:(0,$.jsx)(bg,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(xg,{children:e.error})]})}var sg=G.div`
    position: relative;
    display: flex;
`,cg=G(he)`
    position: relative;
`,lg=G(je)`
    gap: 10px;
`,ug=G.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,dg=G.button`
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
`,fg=G.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,pg=G.div`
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
`,mg=G.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,hg=G.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,gg=G.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_g=G.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,vg=G.button`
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
`,yg=G.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,bg=G.div`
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
`,xg=G.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Sg(){if(!U.available)return[];try{return(await Cn.readBlock(`/history`)).rows.map(e=>{let t=wg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await U.request(`fs.history.list`)).entries}}async function Cg(e){return U.available?(await U.request(`fs.history.undoTo`,{id:e})).ok:!1}function wg(e){return typeof e==`string`?e:``}function Tg({open:e,onOpenChange:t,shortcut:n=``}){let r=W(),[i,a]=(0,X.useState)([]),[o,s]=(0,X.useState)(!1),c=(0,X.useRef)(null),l=t,u=()=>void Sg().then(a,()=>a([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),xe(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await Cg(e),u()}finally{s(!1)}};return(0,$.jsxs)(Og,{ref:c,children:[(0,$.jsx)(he,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(H,{size:14})}),e&&(0,$.jsxs)(Ce,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(H,{size:12}),r(`history`)]}),(0,$.jsx)(L,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),i.length===0?(0,$.jsx)(Ig,{children:r(`no_operations_yet`)}):(0,$.jsx)(I,{children:i.map(e=>(0,$.jsxs)(kg,{children:[(0,$.jsxs)(Ag,{children:[(0,$.jsxs)(jg,{children:[(0,$.jsx)(Dg,{label:e.label}),Eg(r,e.label)]}),(0,$.jsx)(Mg,{children:Oe(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(Ng,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(Pg,{children:(0,$.jsx)(Fg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function Eg(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Dg({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(st,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(ft,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(gn,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(dn,{size:13}):e.startsWith(`new`)?(0,$.jsx)(Xe,{size:13}):(0,$.jsx)(Ot,{size:13})}var Og=G.div`
    position: relative;
    display: flex;
`,kg=G.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Ag=G.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,jg=G.span`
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
`,Mg=G.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Ng=G.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pg=G.div`
    display: flex;
    justify-content: flex-end;
`,Fg=G(Ne)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,Ig=G.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Lg=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Lg||{}),Rg=[0,1],zg=[1,0],Bg=[2,3],Vg=[3,2],Hg={L:Rg,M:zg,Q:Bg,H:Vg},Ug=/^\d*$/,Wg=/^[A-Z0-9 $%*+./:-]*$/,Gg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Kg=1,qg=40,Jg=3,Yg=3,Xg=40,Zg=10,Qg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],$g=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],e_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Kg||e>qg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Lg.Timing),this.setFunctionModule(e,6,e%2==0,Lg.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,n_(r,e));this.setFunctionModule(8,7,n_(r,6)),this.setFunctionModule(8,8,n_(r,7)),this.setFunctionModule(7,8,n_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,n_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,n_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,n_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=n_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Lg.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Lg.Alignment)}setFunctionModule(e,t,n,r=Lg.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==__(t,n))throw RangeError(`Invalid argument`);let r=$g[n[0]][t],i=Qg[n[0]][t],a=Math.floor(g_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=v_(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=y_(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(g_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=n_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Jg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Xg),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Xg}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Jg:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Xg),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Xg}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Yg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Zg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function t_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function n_(e,t){return!!(e>>>t&1)}var r_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},i_=[1,10,12,14],a_=[2,9,11,13],o_=[4,8,16,16];function s_(e,t){return e[Math.floor((t+7)/17)+1]}function c_(e){let t=[];for(let n of e)t_(n,8,t);return new r_(o_,e.length,t)}function l_(e){if(!f_(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);t_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new r_(i_,e.length,t)}function u_(e){if(!p_(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Gg.indexOf(e.charAt(n))*45;r+=Gg.indexOf(e.charAt(n+1)),t_(r,11,t)}return n<e.length&&t_(Gg.indexOf(e.charAt(n)),6,t),new r_(a_,e.length,t)}function d_(e){return e===``?[]:f_(e)?[l_(e)]:p_(e)?[u_(e)]:[c_(h_(e))]}function f_(e){return Ug.test(e)}function p_(e){return Wg.test(e)}function m_(e,t){let n=0;for(let r of e){let e=s_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function h_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function g_(e){if(e<Kg||e>qg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function __(e,t){return Math.floor(g_(e)/8)-Qg[t[0]][e]*$g[t[0]][e]}function v_(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=b_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=b_(n,2)}return t}function y_(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=b_(t,e))}return n}function b_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function x_(e,t,n=1,r=40,i=-1,a=!0){if(!(Kg<=n&&n<=r&&r<=qg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=__(o,t)*8,i=m_(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[zg,Bg,Vg])a&&s<=__(o,e)*8&&(t=e);let c=[];for(let t of e){t_(t.mode[0],4,c),t_(t.numChars,s_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=__(o,t)*8;t_(0,Math.min(4,l-c.length),c),t_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)t_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new e_(o,t,u,i)}function S_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?d_(e):Array.isArray(e)?[c_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=x_(c,Hg[n],i,a,o,r),u=C_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function C_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Lg.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function w_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function T_(e,t={}){let n=S_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${w_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${w_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function E_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=W(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||pi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),xe(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>N(t.path,e))??!1;return(0,$.jsxs)(D_,{ref:l,children:[(0,$.jsxs)(O_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(Qe,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(ig,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(Ce,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsx)(dt,{size:12}),i(`share`)]}),(0,$.jsx)(L,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsxs)(I,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(k_,{children:[(0,$.jsx)(St,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(P_,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(F_,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(I_,{children:[(0,$.jsxs)(L_,{children:[(0,$.jsx)(R_,{title:e.path,children:e.name}),(0,$.jsx)(B_,{disabled:s,onClick:()=>void d(()=>li(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(et,{size:10})})]}),(0,$.jsx)(z_,{title:e.path,children:e.path}),(0,$.jsxs)(V_,{children:[(0,$.jsxs)(H_,{$active:e.mode===`client`,onClick:()=>void d(()=>_i(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(St,{size:11}),i(`app`)]}),(0,$.jsxs)(H_,{$active:e.mode===`web`,onClick:()=>void d(()=>_i(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(qe,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(U_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>mi(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(Xe,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(W_,{children:[(0,$.jsxs)(G_,{children:[(0,$.jsx)(qe,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(j_,{children:[(0,$.jsx)(M_,{children:a.urls.map(e=>(0,$.jsx)(K_,{onClick:()=>void bt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(A_,{value:a.preferredUrl})]}),(0,$.jsx)(P_,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var D_=G.div`
    position: relative;
    display: flex;
`,O_=G(he)`
    position: relative;
`,k_=G.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${sn}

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
`;function A_({value:e}){let t=W(),n=(0,X.useMemo)(()=>T_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(N_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var j_=G.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,M_=G.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,N_=G.div`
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
`,P_=G.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,F_=G.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,I_=G.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${sn}
`,L_=G.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,R_=G.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,z_=G.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,B_=G.button`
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
`,V_=G.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,H_=G.button`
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
`,U_=G.button`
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
`,W_=G.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,G_=G.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,K_=G.button`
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
`,q_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),J_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Y_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),X_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),Z_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Q_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function $_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:ee,shortcuts:T,currentFolder:te,groups:E=[],selectedTabs:D,onToggleGroup:O,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:k,onReorderGroup:ie,onReorderToEnd:A,onReorderGroupToEnd:ae,savedGroups:oe=[],onRestoreSavedGroup:j,onOpenHistory:se}){let M=W(),N=nn(),ce=Et(),[le,ue]=(0,X.useState)({left:!1,right:!1}),[de,fe]=(0,X.useState)(null),[P,pe]=(0,X.useState)(null),[me,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),[ve,F]=(0,X.useState)(`before`),[ye,be]=(0,X.useState)(null),[I,xe]=(0,X.useState)(null),Se=(0,X.useRef)(null),Ce=(0,X.useRef)(null),we=(0,X.useRef)(null),Te=e.find(e=>e.id===t)?.kind,Ee=Te===`files`||Te===`recycle`||Te===`gallery`,De=(0,X.useCallback)(()=>{let e=Ce.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;ue(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{De();let e=Ce.current;if(!e)return;let t=new ResizeObserver(De);return t.observe(e),()=>t.disconnect()},[De,e.length]),(0,X.useEffect)(()=>()=>{Se.current&&window.clearTimeout(Se.current.timer)},[]),(0,X.useEffect)(()=>{we.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Oe=e=>Ce.current?.scrollBy({left:e,behavior:`smooth`}),ke=()=>{Se.current&&window.clearTimeout(Se.current.timer),Se.current=null,_e(null)},Ae=(0,X.useRef)(void 0),je=()=>{window.clearTimeout(Ae.current),Ae.current=void 0,he(null)},Me=()=>{ye||(window.clearTimeout(Ae.current),Ae.current=window.setTimeout(()=>he(null),160))},Ne=()=>{window.clearTimeout(Ae.current),Ae.current=void 0},Pe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();he({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(Ae.current),[]),(0,X.useEffect)(()=>{me&&!E.find(e=>e.id===me.id)?.collapsed&&he(null)},[E,me]);let L=e=>e.groupId?E.find(t=>t.id===e.groupId):void 0,R=[],Fe=new Map;for(let n of e){let e=L(n);if(!e){R.push({kind:`tab`,tab:n});continue}let r=Fe.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Fe.set(e.id,r),R.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let Le=e=>(0,$.jsxs)(gv,{$active:e.id===t,$dragging:de===e.id,$dropTarget:ge===e.id,$dropAfter:ve===`after`,$pinned:!!e.pinned,$selected:D?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Nc(t.dataTransfer)||!ev(e)||(t.preventDefault(),Se.current?.id===e.id))return;ke(),_e(e.id);let n=window.setTimeout(()=>{i(e.id),Se.current=null},500);Se.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Se.current?.id===e.id||ge===e.id)&&ke()},onDragEnd:()=>{fe(null),ke()},onDragOver:t=>{if(P||de){if(e.id!==de&&e.groupId!==P){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ge!==e.id||ve!==r)&&(_e(e.id),F(r))}t.preventDefault()}else Nc(t.dataTransfer)&&ev(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>fe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(P)ie?.(P,e.id,r),pe(null);else if(de)s(de,e.id,r,e.groupId??null);else if(ev(e)&&Nc(t.dataTransfer)){let{paths:n,move:r}=Pc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}fe(null),ke()},onClick:t=>{k?k(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?we:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(tv,{tab:e}),!e.pinned&&(0,$.jsx)(_v,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(vv,{children:`|`}),(0,$.jsx)(nv,{place:e.partner.place}),(0,$.jsx)(_v,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)(yv,{"data-shortcut":Yr(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:M(`close_tab`),children:(0,$.jsx)(Y_,{})})]},e.id),Re={onDragOver:e=>{(de||P)&&e.preventDefault()},onDrop:e=>{(de||P)&&(e.preventDefault(),P?(ae?.(P),pe(null)):de&&(A?.(de),fe(null),ke()))}};return(0,$.jsxs)(rv,{children:[(0,$.jsx)(iv,{children:(0,$.jsx)(St,{size:19})}),(0,$.jsxs)(av,{children:[le.left&&(0,$.jsx)(hv,{onClick:()=>Oe(-180),title:M(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(q_,{})}),(0,$.jsx)(ov,{"data-scrollbar":`none`,onScroll:De,onWheel:e=>{let t=Ce.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Ce,children:R.map(t=>t.kind===`group`?(0,$.jsxs)(sv,{$color:t.group.color,children:[(0,$.jsxs)(cv,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{je(),O?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),je(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>pe(null),onDragOver:e=>{(P&&P!==t.group.id||de)&&e.preventDefault()},onDragStart:e=>{pe(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(P){if(P===t.group.id)return;n.preventDefault(),o&&ie?.(P,o.id,a),pe(null)}else de&&!r.some(e=>e.id===de)&&(n.preventDefault(),o&&s(de,o.id,a,t.group.id),fe(null))},onPointerEnter:e=>Pe(t.group,e.currentTarget),onPointerLeave:Me,title:t.group.collapsed?M(`expand_group`):M(`collapse_group`),type:`button`,children:[(0,$.jsx)(lv,{style:{background:t.group.color}}),(0,$.jsx)(uv,{children:t.group.name}),(0,$.jsx)(dv,{children:t.group.count}),(0,$.jsx)(fv,{$collapsed:t.group.collapsed,children:(0,$.jsx)(J_,{})})]}),t.tabs.map(Le)]},`group-${t.group.id}`):Le(t.tab))}),le.right&&(0,$.jsx)(hv,{onClick:()=>Oe(180),title:M(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(J_,{})}),(0,$.jsx)(xv,{"data-shortcut":Yr(T.newTab),onClick:o,title:M(`new_tab`),type:`button`,children:(0,$.jsx)(Xe,{size:13})}),(0,$.jsx)(bv,{...Re})]}),me&&(()=>{let t=E.find(e=>e.id===me.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,eo.createPortal)((0,$.jsx)(pv,{onPointerEnter:Ne,onPointerLeave:Me,style:{left:me.left,top:me.top},children:n.map(e=>(0,$.jsxs)(mv,{$drop:I?.id===e.id?I.after?`after`:`before`:null,$dragging:ye===e.id,draggable:!0,onClick:()=>{je(),i(e.id)},onDragEnd:()=>{be(null),xe(null)},onDragOver:t=>{if(!ye||ye===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(I?.id!==e.id||I.after!==r)&&xe({id:e.id,after:r}),Ne()},onDragStart:t=>{be(e.id),t.dataTransfer.effectAllowed=`move`,Ne()},onDrop:n=>{if(!ye||ye===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(ye,e.id,n.clientY>r.top+r.height/2,t.id),be(null),xe(null),Ne()},type:`button`,children:[(0,$.jsx)(tv,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(Sv,{...ce,...Re}),(0,$.jsxs)(Cv,{children:[(0,$.jsx)(Tv,{$active:b,"data-shortcut":Yr(T.splitView),disabled:!x,onClick:S,title:M(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(Wt,{size:15})}),(0,$.jsx)(Tv,{$active:C,"data-shortcut":Yr(T.detailsPanel),disabled:!w,onClick:ee,title:M(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Bt,{size:15})}),(0,$.jsxs)(wv,{$active:v,"data-shortcut":Yr(T.fileTray),onClick:y,title:M(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)($t,{size:14}),_>0&&(0,$.jsx)(ig,{children:_>9?`9+`:_})]}),(0,$.jsx)(Hh,{tabs:e,groups:E,savedGroups:oe,onSelect:e=>i(e),onRestoreGroup:e=>j?.(e),onOpenHistory:e=>se?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(Fh,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Yr(T.closedTabsPanel)}),(0,$.jsx)(Tg,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Yr(T.historyPanel)}),(0,$.jsx)(E_,{currentFolder:te,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Yr(T.sharePanel)}),(0,$.jsx)(ag,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Yr(T.statusCenter)}),(0,$.jsx)(Ie,{...l,disabled:!Ee,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Yr(T.viewMenu)}),(0,$.jsx)(Ev,{onClick:N.minimize,title:M(`minimize`),type:`button`,children:(0,$.jsx)(X_,{})}),(0,$.jsx)(Ev,{onClick:N.toggleMaximize,title:N.maximized?M(`restore`):M(`maximize`),type:`button`,children:N.maximized?(0,$.jsx)(Q_,{}):(0,$.jsx)(Z_,{})}),(0,$.jsx)(Dv,{onClick:N.close,title:M(`close`),type:`button`,children:(0,$.jsx)(Y_,{})})]})]})}function ev(e){return e.kind===`files`&&(!E(e.path)||w(e.path))}function tv({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)(rn,{size:13});case`settings`:return(0,$.jsx)(xt,{size:13});case`recycle`:return(0,$.jsx)(st,{size:13});default:return e.archive?(0,$.jsx)(dn,{size:13}):(0,$.jsx)(nv,{place:e.place})}}function nv({place:e}){return e?(0,$.jsx)(As,{place:e,size:13}):(0,$.jsx)(at,{size:13})}var rv=G.header`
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
`,iv=G.span`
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
`,av=G.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,ov=G.div`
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
`,sv=G.div`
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
`,cv=G.button`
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
`,lv=G.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,uv=G.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,dv=G.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,fv=G.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,pv=G.div`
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
    ${an}
`,mv=G.button`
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
`,hv=G.button`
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
`,gv=G.button`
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
`,_v=G.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vv=G.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,yv=G.span`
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
`,bv=G.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,xv=G.button`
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
`,Sv=G.div`
    flex: 1;
    min-width: 28px;
`,Cv=G.div`
    display: flex;
    flex-shrink: 0;
`,wv=G.button`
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
`,Tv=G.button`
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
`,Ev=G.button`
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
`,Dv=G(Ev)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Ov(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,eo.createPortal)((0,$.jsx)(kv,{tooltip:e}),document.body):null}function kv({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(Av,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(jv,{children:e.text}),e.shortcut&&(0,$.jsx)(Mv,{children:e.shortcut})]})}var Av=G.div`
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
`,jv=G.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,Mv=G.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,Nv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function Pv(e){return`"${e.replaceAll(`"`,``)}"`}function Fv(e){let t=document.documentElement.style;for(let n of Nv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${Pv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function Iv(){return U.available?(await U.request(`app.fonts`)).fonts??[]:[]}var Lv=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],Rv=`yafm.recycle.columns`,zv=`yafm.recycle.preview`,Bv=`yafm.recycle.mode`,Vv=`yafm.recycle.gridSize`,Hv=`yafm.recycle.iconSize`;function Uv(){let e=wi(Rv),t=Lv.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Wv(e){vi(Rv,e)}function Gv(){return wi(zv)??!0}function Kv(e){vi(zv,e)}function qv(){return wi(Bv)===`grid`?`grid`:`list`}function Jv(e){vi(Bv,e)}function Yv(){return bi(Vv,148)}function Xv(e){Ci(Vv,e)}function Zv(){return bi(Hv,18)}function Qv(e){Ci(Hv,e)}function $v({deviceName:t,code:n,onAccept:r,onReject:i}){let a=W(),o=(0,X.useRef)(null);return to({onCancel:i,onConfirm:r,initialFocus:o}),(0,eo.createPortal)((0,$.jsx)(Li,{$zIndex:4500,children:(0,$.jsxs)(ey,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(ty,{children:[(0,$.jsx)(Qe,{size:15}),a(`pair_for_sharing`)]}),(0,$.jsx)(ny,{children:a(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:t})}),(0,$.jsx)(ry,{children:n}),(0,$.jsx)(iy,{children:a(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(ay,{children:[(0,$.jsx)(e,{onClick:i,type:`button`,children:a(`reject`)}),(0,$.jsx)(oy,{onClick:r,ref:o,type:`button`,children:a(`accept`)})]})]})}),document.body)}var ey=G(Ii)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,ty=G(Fi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,ny=G.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,ry=G.div`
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
`,iy=G.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,ay=G(Ri)`
    margin-top: 4px;
`,oy=G(be)`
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
`,sy=new Map;function cy(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function ly(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function uy(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=cy(e,t);if(r.length===0)return;let i=sy.get(n);i||(i=new Map,sy.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function dy(e){sy.delete(e)}function fy(e,t){let n=sy.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=ly(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var py=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function my(e){return e?e instanceof HTMLInputElement?!py.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function hy(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(my(t))return t;return null}function gy(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function _y(e){e.focus(),document.execCommand(`delete`)}function vy(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function yy(){let e=W(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=hy(e.target)??hy(document.activeElement),r=t?gy(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(it,{size:14}),disabled:!t.cuttable,onSelect:()=>{Oi(t.text),r&&_y(r)}},{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),disabled:!i,onSelect:()=>void Oi(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Lt,{size:14}),onSelect:()=>void ta().then(e=>{r&&e&&vy(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>void Oi(t.text)}];return(0,$.jsx)(Ni,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var by=G.button`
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
`,xy=G.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Sy=`modulepreload`,Cy=function(e){return`/`+e},wy={},Ty=function(e){return e.pathname.endsWith(`.css`)},Ey=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Dy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Cy(t,n);let r=s(t),i=Ty(r);return Ey(wy,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Sy,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Oy=(0,X.lazy)(()=>Dy(()=>import(`./OverviewView-Bk_e7-Md.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),ky=(0,X.lazy)(()=>Dy(()=>import(`./SettingsView-CWoL0bk9.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),Ay=(0,X.lazy)(()=>Dy(()=>import(`./GalleryView-CjyhNwWR.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),jy=(0,X.lazy)(()=>Dy(()=>import(`./RecycleView-ca53KXU0.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),My=(0,X.lazy)(()=>Dy(()=>import(`./HistoryView-CYnsZRpE.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),Ny=0,Py=new Set;function Fy(e){Py.add(e),U.send({type:`app.navigate.done`,payload:{path:e}})}var Iy=20,Ly=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Ry=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function zy(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var By=4e3,Vy=2e4,Hy=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Uy(e){return e.history[e.index]??nf(`home`)}function Wy(e){return rf(Uy(e))??`files`}function Gy(e){let t=Uy(e);return rf(t)?``:e.listing?.path||t}function Ky(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Wy(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function qy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Jy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Kn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Kn().gridSize,sort:e.view?.sort??Kn().sort,sortDescending:e.view?.sortDescending??Kn().sortDescending,columns:t.columns??Kn().columns??[]}}function Yy(e=nf(`home`)){return Ny+=1,{id:`tab-${Ny}`,listing:null,loading:!rf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Xy(e){let t=o(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Zy(e){return E(e)?nr(e):void 0}function Qy(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return le(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:O(n)})}function $y(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function eb(e,t,n){if(!e||!N(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>A(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(A(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=A(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(A(e.fullPath));if(!t){o.push(e);continue}let n=$y(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function tb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function nb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function rb(){let e=W(),[t,n]=(0,X.useState)(()=>[Yy()]),[r,i]=(0,X.useState)(()=>t[0].id),[a,s]=(0,X.useState)(()=>new Set([t[0].id])),c=(0,X.useRef)(t[0].id),[l,d]=(0,X.useState)([]),[f,p]=(0,X.useState)([]),[h,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),[x,S]=(0,X.useState)(null),[C,ee]=(0,X.useState)(()=>{let e=bi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[T,te]=(0,X.useState)(!1),[D,O]=(0,X.useState)(!1),[ne,k]=(0,X.useState)(!1),ie=(0,X.useRef)(null),ae=(0,X.useRef)(null),[j,se]=(0,X.useState)([]),[M,ce]=(0,X.useState)([]),[de,fe]=(0,X.useState)(null),[P,pe]=(0,X.useState)(null),[me,he]=(0,X.useState)(null),_e=Ht(),ve=gr(),[ye,be]=(0,X.useState)(null);(0,X.useEffect)(()=>(ur(e=>be(e)),()=>ur(null)),[]),(0,X.useEffect)(()=>{if(!ye)return;let t=null,n=!0;return ua(ye.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:da(e)},()=>void 0),()=>{n=!1,da(t)}},[ye]);let[I,xe]=(0,X.useState)(Ti),[Se,Ce]=(0,X.useState)(0),[Te,Ee]=(0,X.useState)(0),[De,Oe]=(0,X.useState)(0),[ke,Ae]=(0,X.useState)(null),je=(0,X.useRef)(0),[Me,Ne]=(0,X.useState)(Ti),[Pe,L]=(0,X.useState)(0),[R,Fe]=(0,X.useState)(0),[Ie,Le]=(0,X.useState)(0),[Re,ze]=(0,X.useState)(0),Be=(0,X.useRef)(Re);Be.current=Re;let[Ve,He]=(0,X.useState)([]),[Ue,We]=(0,X.useState)(10),[z,Ke]=(0,X.useState)(null),Je=Nt(ge(z?.themeMode)),Ye=(0,X.useMemo)(()=>(z?.favorites??[]).map(e=>A(e.path)),[z?.favorites]),[Ze,Qe]=(0,X.useState)(0),[V,tt]=(0,X.useState)(()=>ai()),[nt,rt]=(0,X.useState)(0),[it,at]=(0,X.useState)(0),[ot,ct]=(0,X.useState)(0),[lt,dt]=(0,X.useState)(!0),[pt,mt]=(0,X.useState)(()=>{let e=bi(`yafm.preview.width`,320);return e>=220?e:320}),[ht,gt]=(0,X.useState)(null),[vt,bt]=(0,X.useState)(null),[St,Ct]=(0,X.useState)({kind:null,info:null}),[wt,Tt]=(0,X.useState)(`primary`),[Et,kt]=(0,X.useState)(null),[jt,Mt]=(0,X.useState)(null),[Pt,It]=(0,X.useState)(null),[Lt,Rt]=(0,X.useState)(null),[zt,Bt]=(0,X.useState)(null),[Vt,Ut]=(0,X.useState)(null),[Wt,Kt]=(0,X.useState)({primary:0,secondary:0}),[Yt,Xt]=(0,X.useState)({primary:null,secondary:null}),[Zt,Qt]=(0,X.useState)(null),[en,tn]=(0,X.useState)([]),[nn,rn]=(0,X.useState)({}),[an,on]=(0,X.useState)(!1),[sn,cn]=(0,X.useState)(null),ln=(0,X.useRef)(null),[G,hn]=(0,X.useState)(null),[_n,vn]=(0,X.useState)(null),bn=(0,X.useRef)([]),Cn=(0,X.useRef)([]),[On,An]=(0,X.useState)([]),[jn,Mn]=(0,X.useState)([]),[Nn,Rn]=(0,X.useState)(!1),[zn,Vn]=(0,X.useState)(Uv),[Un,qn]=(0,X.useState)(Gv),[Xn,er]=(0,X.useState)(qv),[ar,sr]=(0,X.useState)(Yv),[dr,fr]=(0,X.useState)(Zv),pr=(0,X.useCallback)(e=>{Vn(e),Wv(e)},[]),mr=(0,X.useCallback)(e=>{qn(e),Kv(e)},[]),hr=(0,X.useCallback)(e=>{e.mode&&(er(e.mode),Jv(e.mode)),e.gridSize!==void 0&&(sr(e.gridSize),Xv(e.gridSize)),e.iconSize!==void 0&&(fr(e.iconSize),Qv(e.iconSize))},[]),_r=(0,X.useMemo)(()=>Nn?new Set(jn.map(e=>e.path)):new Set,[jn,Nn]),[vr,br]=(0,X.useState)(!1),[xr,Sr]=(0,X.useState)([]),[Cr,wr]=(0,X.useState)(null),Dr=(0,X.useRef)(0),[Or,Mr]=(0,X.useState)(()=>{let e=wi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?qy({x:e.x,y:e.y}):qy({x:Math.max(20,window.innerWidth-340),y:110})}),Pr=(0,X.useCallback)(()=>{Mr(e=>qy(e)),br(!0)},[]),q=t.find(e=>e.id===r)??t[0],J=Wy(q),Fr=Uy(q),Ir=Gy(q),Vr=J===`files`?q.listing?.parent??B(Ir):null,Hr=q.splitWith?t.find(e=>e.id===q.splitWith):void 0,Wr=J===`files`&&Hr!==void 0,Kr=T||D,qr=Hr?Gy(Hr):``,Jr=Hr?Hr.listing?.parent??B(qr):null,Zr=Wr&&Hr&&wt===`secondary`?Hr:q,$r=z?.defaultView??Kn(),ei=Jy(Zr,$r);(0,X.useEffect)(()=>{we(z?.accentColor,z?.secondaryColor,Je)},[z?.accentColor,z?.secondaryColor,Je]),(0,X.useEffect)(()=>{Fv(z?.fonts)},[z?.fonts]),(0,X.useEffect)(()=>{Ge(z?.timeFormat,z?.timeFormatPattern),F(z?.relativeTime,z?.relativeTimeWindowMinutes)},[z?.timeFormat,z?.timeFormatPattern,z?.relativeTime,z?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!z?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[z?.backgroundSource]),(0,X.useEffect)(()=>(Pn(e=>new Promise(t=>{wr({id:++Dr.current,prompt:e,resolve:t})})),()=>Pn(null)),[]),(0,X.useEffect)(()=>{Tt(`primary`)},[r]),(0,X.useEffect)(()=>{Ne(Ti),Fe(0),Le(0)},[J]),(0,X.useEffect)(()=>{Fe(0)},[Me.query,Me.matchCase,Me.regex]),(0,X.useEffect)(()=>{Fe(e=>Ie===0?0:Math.min(e,Ie-1))},[Ie]);let ti=ei.columns.includes(`linkCount`),ni=(0,X.useMemo)(()=>{let e={},t=ri(z),n={};for(let[e,t]of Object.entries(z?.placeNames??{}))n[A(e)]=t;for(let t of j)e[A(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=A(t),i=j.find(e=>A(e.path)===r);e[r]={name:n[r]??i?.name??(o(t)||t),path:t,kind:`folder`,icon:i?.icon??z?.placeIcons?.[t]??null}}return e},[j,z]),li=Zd(),ui=(0,X.useMemo)(()=>({places:ni,useIcons:z?.systemIcons===!1}),[ni,z?.systemIcons]),fi=z?.defaultView?.showImages??Kn().showImages,pi=z?.defaultView?.imageStripHeight??Kn().imageStripHeight,mi=J===`home`?(0,$.jsx)(Ft,{size:13}):J===`settings`?(0,$.jsx)(xt,{size:13}):J===`recycle`?(0,$.jsx)(st,{size:13}):J===`gallery`?(0,$.jsx)(Dt,{size:13}):J===`history`?(0,$.jsx)(H,{size:13}):void 0,gi=I.open&&I.query.length>0,_i=(0,X.useDeferredValue)(I),yi=(0,X.useMemo)(()=>gi&&Zr.listing?Zr.listing.entries.filter(e=>xi(e.isDirectory?ya(ui,e.fullPath,e.name):e.name,_i)).map(e=>e.fullPath):[],[gi,_i,Zr.listing,ui]);(0,X.useEffect)(()=>{Ce(0)},[I.query,I.matchCase,I.regex,Zr.listing?.path]);let Si=yi.length===0?-1:Math.min(Se,yi.length-1);(0,X.useEffect)(()=>{s(e=>e.has(r)?e:new Set([r]))},[r]);let Ei=(0,X.useRef)(null),Di=(0,X.useRef)(Zr.id);Di.current=Zr.id;let Oi=Zr.id,ki=Uy(Zr);(0,X.useEffect)(()=>{let e=Ei.current;if(!e)return;let t=t=>uy(e,t.target,Di.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Ai=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Ai.current;Ai.current={id:Oi,location:ki},e&&e.id===Oi&&e.location!==ki&&dy(Oi)},[Oi,ki]),(0,X.useEffect)(()=>{let e=Ei.current;if(e)return fy(e,Oi)},[Oi,ki]);let ji=(0,X.useCallback)(()=>{xe(e=>({...e,open:!1,query:``})),Ce(0)},[]),Mi=(0,X.useCallback)(()=>{xe(e=>({...e,open:!0})),Ee(e=>e+1)},[]),Pi=(0,X.useCallback)(()=>{Ne(e=>({...e,open:!0})),L(e=>e+1)},[]),Fi=(0,X.useCallback)(()=>{Ne(Ti),Fe(0),Le(0)},[]),Ii=(0,X.useCallback)(e=>{Fe(t=>Ie===0?0:(Math.min(t,Ie-1)+e+Ie)%Ie)},[Ie]),Li=(0,X.useCallback)(e=>{xe(t=>({...t,open:!0,query:t.open?t.query+e:e})),Ee(e=>e+1)},[]),Ri=(0,X.useCallback)(e=>{Ce(t=>yi.length===0?0:(Math.min(t,yi.length-1)+e+yi.length)%yi.length)},[yi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:wt});Z.current={tabs:t,activeId:r,activePane:wt};let zi=(0,X.useRef)(z);zi.current=z;let Bi=(0,X.useRef)(!1),Ui=(0,X.useRef)([]),Wi=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Gi=(0,X.useRef)(new Map),Ki=(0,X.useCallback)(e=>{let t=(Gi.current.get(e)??0)+1;return Gi.current.set(e,t),()=>Gi.current.get(e)===t},[]),qi=(0,X.useRef)(new Map),Ji=(0,X.useRef)(new Map),Xi=(0,X.useRef)(new Map),Zi=(0,X.useCallback)((e,t)=>{let n=Xi.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Qi=(0,X.useCallback)(e=>{let t=qi.current.get(e.path),n=Ji.current.get(e.path),r=Zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Zi]),$i=(0,X.useCallback)((e,t)=>{U.available&&t&&e===Ky(Z.current)&&U.send({type:`fs.focus`,payload:{path:t}})},[]),ea=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&m(t)))try{let r=(await Zn(t,ti)).listing;if(!n()||!r)return;Wi(e,e=>e.loading?{listing:Qi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ti,Wi,Qi]),ta=(0,X.useRef)(new Map),na=(0,X.useCallback)(async(e,t,n=!1)=>{let r=Ki(e);ji(),$i(e,t);let i=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Wi(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&N(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&ea(e,t,r);let o=t&&m(t)?await hi(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await tr(t,!0,ti,Be.current,t?Zy(t):void 0,e,n);if(!r())return;if(o.unchanged){Wi(e,()=>({loading:!1}));return}Wi(e,e=>({listing:Qi(n&&e.listing?eb(e.listing,o,Jy(e,$r)):o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!m(o.path)&&yn(o.path).then(()=>Qe(e=>e+1))}catch(i){if(!r())return;let a=Z.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?Gy(a):``,s=B(o),c=u(i);if(o&&Qn(c)){let i=oe(o),a=await Pa(i,!!nr(i));if(a){Gn(i,a),r()&&Q(e,t,n);return}}Wi(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[Ki,ti,Wi,$i,ji,ea,$r,Qi]),Q=(0,X.useCallback)((e,t,n=!1)=>{let r=na(e,t,n).finally(()=>{ta.current.get(e)===r&&ta.current.delete(e)});return ta.current.set(e,r),r},[na]),ra=(0,X.useRef)(new Set),ia=(0,X.useRef)(new Set),aa=(0,X.useCallback)((e,t,n)=>ia.current.has(e)?Hi(t,n):t,[]),oa=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||Wy(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||ma.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ra.current.add(i))try{let i=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Wi(e,a=>{let o=a.listing;if(!o||!N(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Zi(o.path,i.entries)],c=i.total,l=aa(e,s,Jy(t,$r));return c>0&&l.length>=c&&ia.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ra.current.delete(i)}},[Zi,Wi,aa,$r]),ma=(0,X.useRef)(new Set),ha=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&Wy(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&ma.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(By,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Zi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Wi(e,r=>{let a=r.listing;return!a||!N(a.path,n.path)||a.entries.length!==n.entries.length?{}:(ia.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{ma.current.delete(e)}},[Zi,Wi]),_a=(0,X.useCallback)(async e=>{await ha(e)},[ha]),ba=Zr.id,xa=Wy(Zr),Sa=Zr.listing?.entries.length??0,Ca=Zr.listing?.total??0;(0,X.useEffect)(()=>{I.open&&I.query.length!==0&&(xa!==`files`||Sa>=Ca||ha(ba))},[I.open,I.query,ba,xa,Sa,Ca,ha]),(0,X.useEffect)(()=>{if(ei.mode!==`grid`||xa!==`files`||Sa>=Ca||Ca>Vy||m(Zr.listing?.path??``))return;let e=window.setTimeout(()=>void ha(ba),300);return()=>window.clearTimeout(e)},[ei.mode,ba,xa,Sa,Ca,ha,Zr.listing?.path]);let wa=(0,X.useCallback)((e,t)=>{let n=af(t);n&&(rf(n)?(ji(),Ki(e),Wi(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[Ki,Q,Wi,ji]),Ta=(0,X.useCallback)(async(e,t,n)=>{if(ji(),rf(t)){Ki(e),Wi(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=Ki(e);$i(e,t),Wi(e,()=>({index:n,listing:null,loading:!0,error:null}));try{m(t)||ea(e,t,r);let n=m(t)?await hi(t):await tr(t,!0,ti,Be.current,Zy(t),e);if(!r())return;Wi(e,()=>({listing:Qi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=u(i);if(Qn(a)){let i=oe(t),a=await Pa(i,!!nr(i));if(a){Gn(i,a),r()&&Ta(e,t,n);return}}Wi(e,()=>({listing:{path:t,parent:B(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:u(i)}))}},[Ki,ti,Wi,$i,ji,ea,Qi]),Ea=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:a,activeId:o}=Z.current,s=(r?a.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...Yy(e??nf(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&i(c.id),e&&!rf(e)&&Q(c.id,e),c.id},[Q]),Da=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)Wy(t)===`files`&&N(Gy(t),e)&&Q(t.id,e,!0)},[Q]),Oa=(0,X.useCallback)((e,t)=>{let n=o(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>N(t.fullPath,e))&&Wi(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>N(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Wi]),ka=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&E(t)&&e.add(A(oe(t)))}let n=ka.current.filter(t=>!e.has(t));ka.current=[...e],n.length>0&&Jn(n)},[t]);let Aa=(0,X.useCallback)((e,t=!1)=>{t?Ea(nf(e)):wa(Z.current.activeId,nf(e))},[Ea,wa]),ja=(0,X.useCallback)(()=>{let e=ln.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Na=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,a=new Set(e);for(let e of t)a.has(e.id)&&e.splitWith&&a.add(e.splitWith);let o=t.filter(e=>a.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Cn.current.push(Uy(e)),Cn.current.length>Iy&&Cn.current.shift());s&&An([...Cn.current]);let c=t.filter(e=>!a.has(e.id));if(c.length===0){let e=Yy();n([e]),i(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),a.has(r)&&i(c[Math.min(l,c.length-1)].id)},[]),Fa=(0,X.useCallback)(e=>Na([e]),[Na]),Ia=(0,X.useCallback)(()=>{let e=Cn.current.pop();if(!e)return;An([...Cn.current]);let t={...Yy(e),fresh:!1};n(e=>[...e,t]),i(t.id),Wy(t)===`files`&&Q(t.id,Gy(t))},[Q]),La=(0,X.useCallback)(e=>{let t=Cn.current,r=t[e];if(!r)return;t.splice(e,1),An([...t]);let a={...Yy(r),fresh:!1};n(e=>[...e,a]),i(a.id),Wy(a)===`files`&&Q(a.id,Gy(a))},[Q]),Ra=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...Yy(Uy(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),i(r.id),Wy(r)===`files`&&Q(r.id,Gy(r),!0)},[Q]),za=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),i(e);return}}s(new Set([e])),c.current=e,i(e)}},Ba=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Va=(t,n)=>{let r={id:zy(),name:t.trim()||e(`group`),color:n??Ly[l.length%Ly.length],collapsed:!1};return d(e=>[...e,r]),r},Ha=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Ua=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Wa=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ga=e=>{d(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ka=e=>{d(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},qa=e=>{let t=Z.current.tabs.filter(t=>t.group===e);d(t=>t.filter(t=>t.id!==e)),t.length>0&&Na(t.map(e=>e.id))},Ja=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let a={id:zy(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...Yy(Uy(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:a.id}));d(e=>[...e,a]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),i(o[0].id);for(let e of o)Wy(e)===`files`&&Q(e.id,Gy(e),!0)},Ya=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(p(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Uy)}]),d(t=>t.filter(t=>t.id!==e)),Na(n.map(e=>e.id)))},Xa=e=>{let t=f[e];if(!t)return;let r={id:zy(),name:t.name,color:t.color,collapsed:!1},a=t.tabs.map(e=>({...Yy(e),fresh:!1,group:r.id}));if(a.length!==0){d(e=>[...e,r]),n(e=>[...e,...a]),p(t=>t.filter((t,n)=>n!==e)),i(a[0].id);for(let e of a){if(Wy(e)!==`files`)continue;let t=Gy(e);Q(e.id,t,!0),rf(t)||yn(t).then(()=>Qe(e=>e+1))}}},Qa=(e,t)=>{if(!f[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Uy);r.length!==0&&(p(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Na(t))},$a=e=>{let t={...Yy(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),d(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),i(t.id)},eo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},to=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},no=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},ro=(e,t)=>{let n=v;y(null),n&&(n.kind===`rename-group`?Ua(n.group,e):Ha(n.tabs,Va(e,t).id))},io=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let o=r.filter(e=>a.has(e.id)).map(e=>e.id),s=o.includes(n)&&o.length>1?o:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),d=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>y({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,$.jsx)(ob,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ha(s,e.id)}))];d.length>0&&p.push({label:e(`remove_from_group`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>Ha(s,null)}),f.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(sb,{$color:t.color}),onSelect:()=>Qa(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>Ra(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(pn,{size:14}),onSelect:()=>Ba(s,!u)}),m.push({label:e(`group`),icon:(0,$.jsx)($t,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)Fa(e)}}),m},ao=(e,t,n)=>{a.has(e)||(s(new Set([e])),c.current=e),_({x:t,y:n,tab:e})},oo=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(Xe,{size:14}),onSelect:()=>$a(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(ft,{size:14}),onSelect:()=>Ja(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(dn,{size:14}),onSelect:()=>Ya(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(gn,{size:14}),separatorBefore:!0,onSelect:()=>y({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(ut,{size:12}),onSelect:()=>Ga(n.id)},{label:e(`color`),icon:(0,$.jsx)(qt,{size:16}),children:Ly.map((t,r)=>({label:e(Ry[r]),icon:(0,$.jsx)(ob,{style:{background:t}}),checked:n.color===t,onSelect:()=>Wa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>Ka(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(st,{size:14}),danger:!0,onSelect:()=>qa(n.id)}]:[]},co=(0,X.useCallback)((e,t=!1)=>{t?Ea(e):wa(Ky(Z.current),e??nf(`home`))},[wa,Ea]),lo=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let a=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;i(r[a].id)},[]),uo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),Wi(e,()=>({splitWith:void 0})),Tt(`primary`))},[Wi]),fo=(0,X.useCallback)(()=>{ie.current!==null&&window.clearTimeout(ie.current),ie.current=null,ae.current=null,O(!1)},[]),po=(0,X.useCallback)(()=>{let e=ae.current;fo(),e&&uo(e.hostId,e.paneId)},[fo,uo]);(0,X.useEffect)(()=>()=>{ie.current!==null&&window.clearTimeout(ie.current),ie.current=null,ae.current=null},[]),(0,X.useEffect)(()=>{if(!T)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>te(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[T]);let mo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||Wy(r)!==`files`)return;if(ae.current?.hostId===t){fo(),te(!0);return}ae.current&&po();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(At()){uo(t,i.id);return}ae.current={hostId:t,paneId:i.id},O(!0),ie.current=window.setTimeout(()=>{ie.current=null,ae.current=null,uo(t,i.id),O(!1)},200);return}let a=Gy(r),o={...Yy(a),hidden:!0};O(!1),te(!At()),n(e=>[...e,o]),Wi(t,()=>({splitWith:o.id})),Q(o.id,a),Tt(`primary`)},[fo,po,Q,Wi,uo]),ho=(0,X.useCallback)(e=>{mt(e)},[]),go=(0,X.useCallback)(e=>{Ci(`yafm.preview.width`,e)},[]),_o=(0,X.useCallback)((e,t,n)=>Ct(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),vo=(0,X.useCallback)((e,t)=>_o(`gallery`,e,t),[_o]),yo=(0,X.useCallback)((e,t)=>_o(`recycle`,e,t),[_o]),bo=(0,X.useCallback)(e=>vn({tabId:r,kind:J,text:e}),[r,J]),xo=Wr?wt===`secondary`?vt??ht:ht??vt:ht,So=Wr&&wt===`secondary`?Wt.secondary:Wt.primary,wo=J===`files`?xo:St.kind===J?St.info:null,To=J===`files`?So>1?le(e,So,`k_1_item_selected`,`count_items_selected`):void 0:St.kind===J?St.note:void 0,Eo=(0,X.useMemo)(()=>J===`files`&&q.listing?Qy(e,q.listing):_n?.tabId===r&&_n.kind===J?_n.text:``,[J,q.listing,r,e,_n]),Do=J===`files`?q.listing?.git??null:null,Oo=(0,X.useRef)(null),ko=e=>{e.preventDefault();let t=Oo.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);k(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&ee(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(ee(i),Ci(`yafm.split.ratio`,i)),k(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Ao=(e,t,n)=>{t&&kt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},jo=(0,X.useCallback)((e,t)=>{Kt(n=>n[e]===t?n:{...n,[e]:t})},[]),Mo=(0,X.useCallback)(e=>jo(`primary`,e),[jo]),No=(0,X.useCallback)(e=>jo(`secondary`,e),[jo]);(0,X.useEffect)(()=>{J!==`files`&&Kt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[J]);let Po=(e,t)=>{Wt[e]!==0&&Xt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Fo=async(e,t=!1)=>{let n=Et;if(kt(null),!n)return;let r=e===null?await kr(n.directory,t):await Ar(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;ji(),Qt(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Io=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ky(Z.current));t&&t.index>0&&Ta(t.id,t.history[t.index-1],t.index-1)},[Ta]),Lo=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ky(Z.current));t&&t.index<t.history.length-1&&Ta(t.id,t.history[t.index+1],t.index+1)},[Ta]),Ro=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ky(Z.current));t&&Wy(t)===`files`&&t.listing?.parent&&co(t.listing.parent)},[co]),zo=(0,X.useRef)(null),Bo=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Vo=(0,X.useCallback)(e=>{e.length!==0&&(Sr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Pr())},[Pr]),Ho=(0,X.useCallback)(async e=>{let t=await Br(e);t.length!==0&&Vo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Vo]),Uo=(0,X.useCallback)(e=>{let t=new Set(e);Sr(e=>e.filter(e=>!t.has(e.path)))},[]),Wo=(0,X.useCallback)(async e=>{let t=zi.current;if(!t)return;let n=await Br(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>A(e.path))),i=n.filter(e=>!r.has(A(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Ke(a),await rr(a),rt(e=>e+1)},[]),Go=(0,X.useCallback)(async e=>{let t=zi.current;if(!t)return;let n=new Set(e.map(A)),r=(t.favorites??[]).filter(e=>!n.has(A(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Ke(i),await rr(i),rt(e=>e+1)},[]),Ko=(0,X.useCallback)(()=>Sr([]),[]),qo=(0,X.useRef)(-1),Jo=(0,X.useCallback)(e=>{Mn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Rn(e.move),e.entries.length>0&&Pr()},[Pr]),Yo=(0,X.useCallback)(async()=>{if(U.available)try{let e=await Er();qo.current=e.sequence,Jo(e)}catch{}},[Jo]),Xo=(0,X.useCallback)(async e=>{e.length!==0&&await jr(e,!1)&&await Yo()},[Yo]),Zo=(0,X.useRef)(xr);Zo.current=xr;let Qo=(0,X.useRef)(vr);Qo.current=vr;let $o=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=z?.trayAutoShow??Dn().trayAutoShow,t=t=>{e&&Nc(t)&&(Qo.current||($o.current=!0),Pr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{$o.current&&window.setTimeout(()=>{$o.current&&Zo.current.length===0&&br(!1),$o.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Pr,z?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Mr(e=>qy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let es=(0,X.useCallback)(async()=>{let e=Zo.current;if(e.length>0){let t=await Br(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Sr(e=>e.filter(e=>n.has(e.path)))}await Yo()},[Yo]),ts=(0,X.useCallback)(()=>{es(),ct(e=>e+1),Bo()},[es,Bo]),ns=(0,X.useCallback)(e=>{Mr(qy(e))},[]),rs=(0,X.useCallback)(e=>{vi(`yafm.tray.position`,qy(e))},[]),is=(0,X.useCallback)(()=>{$o.current=!1,vr?br(!1):Pr()},[Pr,vr]),as=(0,X.useCallback)(async(t,n,r)=>{let i=await yr(t,n,r);if(i.cancelled)return;if(!i.ok){Ma(i.error??e(`the_files_could_not_be_transferred`));return}r&&Uo(t),ct(e=>e+1),Bo(),Yo();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===Ky({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&N(Gy(c),n)&&(je.current+=1,Ae({directory:n,paths:i.created,token:je.current}))},[Bo,Yo,Uo]);(0,X.useEffect)(()=>{if(!U.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await sa(),t=n&&e.some(e=>{let t=bn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});bn.current=e,tn(e),t&&on(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),U.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let os=(0,X.useCallback)(()=>{ca().then(()=>sa().then(e=>{bn.current=e,tn(e)},()=>void 0))},[]),ss=(0,X.useCallback)(e=>{la(e)},[]);(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>{fa().then(rn,()=>void 0)};return e(),Yi(`fs.busy.changed`,t=>{t?.entries?rn(pa(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await Er();if(!e||t.sequence===qo.current)return;qo.current=t.sequence,Jo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Jo]);let cs=(0,X.useCallback)(async e=>{let t=e?await Nr():await Ur();t.ok?(ct(e=>e+1),Bo()):t.error&&!t.error.startsWith(`Nothing to`)&&Ma(t.error)},[Bo]),ls=(0,X.useRef)(ti);(0,X.useEffect)(()=>{ls.current!==ti&&(ls.current=ti,Bo())},[ti,Bo]);let us=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||Wy(r)!==`files`)return;let i=Gy(r),a=zi.current?.defaultView??Kn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Kn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Kn().gridSize,sort:r.view?.sort??Kn().sort,sortDescending:r.view?.sortDescending??Kn().sortDescending,...t};Wi(e,()=>({view:o})),zo.current!==null&&window.clearTimeout(zo.current),zo.current=window.setTimeout(()=>{zo.current=null,wn(i,o)},250)},[Wi]),fs=(0,X.useCallback)(e=>{us(Ky(Z.current),e)},[us]),ps=(0,X.useCallback)(e=>{let t=zi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Kn(),columns:e}};Ke(n),rr(n)},[]),ms=(0,X.useCallback)(e=>{let t=zi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Kn(),showImages:e}};Ke(n),rr(n)},[]),hs=(0,X.useCallback)(e=>{let t=zi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Kn(),imageStripHeight:e}};Ke(n),rr(n)},[]),gs=(0,X.useCallback)(e=>{let t=zi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Kn(),gridSize:e.gridSize}};Ke(n),rr(n)},[]),_s=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||Wy(i)!==`files`||!i.listing)return;let a=Gy(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Wi(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),Tn(a,t,n,r)},[Wi]),vs=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=Jy(n,zi.current?.defaultView??Kn());us(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,Gy(n),!0)},[us,Q]),ys=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),bs=(0,X.useCallback)(()=>{In().then(se,()=>se([]))},[]),xs=(0,X.useCallback)(e=>{p(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(af).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),a=t.map((t,n)=>e.restoreTabs||r.has(n));if(!a.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>a[e]),s=o.map(e=>({...Yy(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),d(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),f=s[u].group;if(f&&l.some(e=>e.id===f&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}i(s[u].id);let m=s[u];return(Wy(m)===`files`?Q(m.id,Gy(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&Wy(e)===`files`&&Q(e.id,Gy(e),!0)}),!0},[Q]),Ss=(0,X.useCallback)(e=>{let t=Ui.current;if(Ui.current=[],t.length===0)return;let n=t.filter(e=>!Py.has(e));for(let e of t)n.includes(e)||Fy(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){wa(r[0].id,n[0]),Fy(n[0]);for(let e of n.slice(1))Ea(e,!0,!1),Fy(e);return}let a=n.map(e=>{let t=Ea(e,!0,!1);return Fy(e),t}).at(-1);a&&setTimeout(()=>i(a),0)},[Ea,wa]),Cs=(0,X.useCallback)(()=>{kn().then(e=>{Ke(e),We(e.recentLimit);let t=Qr(e.shortcuts);tt(t),di(Xr(t,`openInNewTab`)),rt(e=>e+1),Bi.current||(Bi.current=!0,Ss(xs(e)))},()=>{We(10),Bi.current=!0,Ss(!1)})},[Ss,xs]),ws=(0,X.useCallback)(()=>{cr().then(He,()=>He([]))},[]),Ts=(0,X.useCallback)(()=>{Wn().then(ce,()=>ce([]))},[]),Es=t.filter(e=>!e.hidden),Ds=Es.map(Uy),Os=Math.max(Es.findIndex(e=>e.id===r),0),ks=Es.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),As=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Es.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),js=JSON.stringify([Ds,Os,ks,As,f]);(0,X.useEffect)(()=>{if(!z)return;let e=(z.pinnedTabs?.length??0)>0||(z.tabGroups?.length??0)>0||(z.savedTabGroups?.length??0)>0;if(!z.restoreTabs&&!e&&ks.length===0&&As.length===0&&f.length===0)return;let t=setTimeout(()=>void Sn(Ds,Os,ks,As,f),700);return()=>clearTimeout(t)},[js,z?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&Wy(n)===`files`&&Q(n.id,Gy(n),!0),bs(),Cs(),Ts(),_t().then(fe,()=>fe(null))},[Q,bs,Cs,Ts]),(0,X.useEffect)(()=>{if(yt().then(pe,()=>pe(null)),U.available)return Yi(`update.checked`,()=>{yt().then(pe,()=>pe(null))})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let t=Yi(`share.pair.request`,e=>{e.requestId&&e.code&&S({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Yi(`share.pair.code`,t=>{t.code&&Ma(e(`pairing_code_code`,{code:t.code}))}),r=Yi(`share.pair.result`,t=>{t.ok===!1&&Ma(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Ts()},3e4);return()=>clearInterval(e)},[Ts]),(0,X.useEffect)(()=>{J===`home`&&(ws(),Ts())},[J,q.id,ws,Ts]),(0,X.useEffect)(()=>{if(U.available)return Yi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;En(t).then(e=>{Object.keys(e).length!==0&&(nb(Xi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!U.available)return;let e=U.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>U.send({type:`app.ready`}),200)});return U.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(U.available)return Yi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&Py.has(t)?Fy(t):r&&!Bi.current?Ui.current.includes(t)||Ui.current.push(t):(r&&n.length===1&&n[0].fresh?wa(n[0].id,t):rf(t)?wa(Ky(Z.current),t):Ea(t,!0,!1),r&&Fy(t))})},[wa,Ea]),(0,X.useEffect)(()=>{if(U.available)return Yi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Bn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(tb(qi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(tb(Ji.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(ii(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Io();return}if(e.key===`BrowserForward`){e.preventDefault(),Lo();return}if(e.key===`Escape`&&I.open){e.preventDefault(),ji();return}let t=Gr(e);if(Y(V,`closeTab`,t)&&(e.preventDefault(),Fa(Ky(Z.current))),Y(V,`newTab`,t)&&(e.preventDefault(),Ea()),Y(V,`reopenTab`,t)&&(e.preventDefault(),Ia()),Y(V,`goBack`,t)&&(e.preventDefault(),Io()),Y(V,`goForward`,t)&&(e.preventDefault(),Lo()),Y(V,`goUp`,t)&&(e.preventDefault(),Ro()),Y(V,`find`,t)&&(e.preventDefault(),J===`files`?Mi():Pi()),Y(V,`location`,t)&&(e.preventDefault(),at(e=>e+1)),Y(V,`home`,t)){e.preventDefault();let t=j.find(e=>e.kind===`home`)?.path;t&&co(t)}Y(V,`iconsView`,t)&&(e.preventDefault(),J===`files`&&fs({mode:`grid`})),Y(V,`detailsView`,t)&&(e.preventDefault(),J===`files`&&fs({mode:`list`})),Y(V,`nextTab`,t)&&(e.preventDefault(),lo(1)),Y(V,`previousTab`,t)&&(e.preventDefault(),lo(-1)),Y(V,`hidden`,t)&&(e.preventDefault(),xn().then(()=>{ct(e=>e+1),Bo()})),Y(V,`undo`,t)&&(e.preventDefault(),cs(!0)),Y(V,`redo`,t)&&(e.preventDefault(),cs(!1)),Y(V,`statusCenter`,t)&&(e.preventDefault(),cn(null),on(e=>!e)),Y(V,`historyPanel`,t)&&(e.preventDefault(),on(!1),cn(e=>e===`history`?null:`history`)),Y(V,`sharePanel`,t)&&(e.preventDefault(),on(!1),cn(e=>e===`share`?null:`share`)),Y(V,`closedTabsPanel`,t)&&(e.preventDefault(),on(!1),cn(e=>e===`closedTabs`?null:`closedTabs`)),Y(V,`viewMenu`,t)&&(e.preventDefault(),J===`files`&&(on(!1),cn(e=>e===`view`?null:`view`))),Y(V,`fileTray`,t)&&(e.preventDefault(),is()),Y(V,`detailsPanel`,t)&&(e.preventDefault(),(J===`files`||J===`recycle`||J===`gallery`)&&dt(e=>!e)),Y(V,`overview`,t)&&(e.preventDefault(),cn(null),on(!1),Aa(`home`)),Y(V,`recycleBin`,t)&&(e.preventDefault(),cn(null),on(!1),Aa(`recycle`)),Y(V,`gallery`,t)&&(e.preventDefault(),cn(null),on(!1),Aa(`gallery`)),Y(V,`settings`,t)&&(e.preventDefault(),cn(null),on(!1),Aa(`settings`)),Y(V,`sidebar`,t)&&(e.preventDefault(),ja()),Y(V,`splitView`,t)?(e.preventDefault(),mo()):Object.keys(V).some(e=>e!==`openInNewTab`&&Y(V,e,t))||J!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Li(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[V,J,I.open,Fa,Ia,Ea,Io,Lo,Ro,Mi,Pi,ji,Li,fs,lo,co,j,Bo,cs,mo,Aa,ja,is]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Io()):(e.button===4||e.button===9)&&(e.preventDefault(),Lo())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Io,Lo]),(0,X.useEffect)(()=>{if(U.available)return Yi(`app.navigation`,e=>{switch(e?.direction){case`back`:Io();break;case`forward`:Lo()}})},[Io,Lo]);let Ms=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(Wy(n)!==`files`)continue;let t=Gy(n);if(t&&!m(t)){if(E(t)){let n=B(oe(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Ns=Ms.join(`\0`);(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>U.send({type:`fs.watch`,payload:{paths:Ms,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Ns,r]);let Ps=Wy(Zr)===`files`?Gy(Zr):``;(0,X.useEffect)(()=>{U.available&&U.send({type:`fs.focus`,payload:{path:Ps||null}})},[Ps]);let Fs=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Wy(n)!==`files`||n.loading)return;let r=Gy(n);r&&Q(n.id,r,!0)},[Q]),Is=(0,X.useRef)(new Map),Ls=(0,X.useRef)(r);(0,X.useEffect)(()=>{if(Ls.current===r)return;Ls.current=r;let e=Date.now();e-(Is.current.get(r)??0)<1e3||(Is.current.set(r,e),Fs())},[r,Fs]),(0,X.useEffect)(()=>{if(!U.available)return;let e=()=>{document.visibilityState===`visible`&&Fs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Fs]),(0,X.useEffect)(()=>{if(!U.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(Wy(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Gy(r);t&&m(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let Rs=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(Wy(r)!==`files`||!i||!N(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>N(t.fullPath,e.path)))){n=!1;continue}let a=Jy(r,$r);Wi(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>N(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Vi(i,l,a),0,l),(n.total??0)>i.length&&ia.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Wi,$r]);(0,X.useEffect)(()=>{if(U.available)return Yi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Rs(t,e.entries))return;let n=Z.current.tabs.filter(e=>Wy(e)===`files`&&N(Gy(e),t)),r=Z.current.tabs.filter(e=>{let n=Gy(e);return Wy(e)===`files`&&n.length>0&&E(n)&&N(oe(n),t)});if(n.length!==0||r.length!==0){Fn(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?Gy(n):``;n&&Wy(n)===`files`&&!n.loading&&E(r)&&N(oe(r),t)&&Q(e.id,r,!0)}n.length!==0&&(or(t),tr(t,!0,ti,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=ta.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&Wy(r)===`files`&&r.listing&&N(r.listing.path,e.path)&&Wi(t,()=>({listing:Qi(eb(r.listing,e,Jy(r,$r)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ti,Q,Wi,Rs,$r,Qi]);let zs=q.index>0,Bs=q.index<q.history.length-1,Vs=(e,t)=>{let n=Jy(e,$r),r=e.listing?.path??e.history[e.index]??``,i=E(r),a=i&&w(r);return(0,$.jsx)(dl,{platform:de?.platform,busyPaths:nn,confirmDelete:z?.confirmDelete??Dn().confirmDelete,cutPaths:_r,previewVideoAudio:z?.previewVideoAudio??Dn().previewVideoAudio,previewVideoAutoplay:z?.previewVideoAutoplay??Dn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?gt:bt,onActivate:()=>Tt(t?`primary`:`secondary`),enableShortcuts:!Wr||(t?wt===`primary`:wt===`secondary`),error:e.error,find:e.id===Zr.id?{...I,currentPath:Si<0?null:yi[Si]}:void 0,selectMatchesToken:e.id===Zr.id?De:0,selectRequest:e.id===Zr.id?ke:null,imageStripHeight:pi,listing:e.listing,loading:e.loading,onImageStripHeight:hs,readOnly:i&&!a||m(e.listing?.path??``),onOpen:(t,n)=>{n?Ea(t):Q(e.id,t)},onOpenFile:(t,n)=>{m(t)?ci(t).catch(e=>void Ma(u(e))):re(t)?z?.archiveHandler??Dn().archiveHandler?n?Ea(t):Q(e.id,t):K(t):E(t)?(async()=>{let e=await Ln(t,Be.current,Zy(t));if(!e.path&&Qn(e.error)){let n=oe(t),r=nr(n);r&&Hn(n);let i=await Pa(n,!!r);i&&(Gn(n,i),e=await Ln(t,Be.current,i))}e.path?K(e.path):e.error&&Ma(e.error)})():K(t)},onRefresh:()=>{let t=e.listing?.path;t&&Da(t)},onLoadMore:()=>void oa(e.id),onLoadRest:()=>void ha(e.id),onEnsureComplete:()=>void _a(e.id),onRename:Oa,onSelectionCountChange:t?Mo:No,onSetTags:(t,n,r)=>_s(e.id,t,n,r),selectionMenuRequest:t?Yt.primary:Yt.secondary,onSort:t=>vs(e.id,t),onPaste:ts,onClipboardChanged:()=>void Yo(),onTransfer:as,onAddToTray:e=>void Ho(e),onAddFavorite:e=>void Wo(e),onRemoveFavorite:e=>void Go(e),favoritePaths:Ye,onExtractArchive:(e,t)=>void Ys(e,t),onOpenAsArchive:e=>void Qs(e),onAddToStartMenu:(e,t,n)=>void Zs(e,t,n),openOnSingleClick:z?.openOnSingleClick??Dn().openOnSingleClick,pendingRename:Zt&&t===(wt===`primary`)&&N(Zt.directory,e.listing?.path??``)?Zt.path:null,pendingRenameToken:Zt?.token??0,refreshToken:ot,shortcuts:V,showCheckboxes:z?.showCheckboxes??Dn().showCheckboxes,showImages:fi,view:n})},Hs=I.open&&(0,$.jsx)(Jm,{current:Si,focusToken:Te,matchCase:I.matchCase,mode:I.mode,onClose:ji,onMatchCase:()=>xe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>xe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ri(1),onPrevious:()=>Ri(-1),onQuery:e=>xe(t=>({...t,query:e})),onRegex:()=>xe(e=>({...e,regex:!e.regex})),query:I.query,regex:I.regex,total:yi.length,onSelectMatches:yi.length>0?()=>Oe(e=>e+1):void 0}),Us=J===`files`&&E(Ir),Ws=Us&&w(Ir),Gs=Us&&q.listing?.archiveEncrypted===!0,Ks=async(e,t,n)=>{let r=oe(e),i=await ir(r,t,Be.current,Zy(r),n.deleteAfter,n);if(!i.ok&&Qn(i.error)){let e=nr(r);e&&Hn(r);let a=await Pa(r,!!e);a&&(Gn(r,a),i=await ir(r,t,Be.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},qs=async(e,t)=>{let n=B(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=N(e,Ir)?q.listing?.entries??[]:(await tr(e,!1,!1,Be.current,Zy(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${Xy(e)}`:n},Js=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let s=await Ks(e,a,n);i.push(...s.nested),s.error!==null&&r.push(s.error.length>0&&t.length>1?`${o(e)}: ${s.error}`:s.error)}$n();for(let e of new Set([...t.map(e=>e.target),Ir]))Da(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}\n${i.join(`
`)}`),a.length>0&&Ma(a.join(`

`)),r.length>0)return;let s=n.deleteAfter&&E(Ir)?t.find(e=>N(oe(Ir),e.archive)):void 0;if(s){let e=B(s.archive)??Ir;Wi(q.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(q.id,e,!0)}},Ys=async(e,t)=>{let n=e.map(oe),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await qs(n[0],`here`):null;if(!t)return;It({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??z?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await qs(e,t.base);n&&i.push({archive:e,target:n})}await Js(i,r)},Xs=async(e,t)=>{await Ys([e],t)},Zs=async(t,n,r)=>{let i=await zr(t,n,r);i.ok?r&&!i.pinned&&Ma(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ma(i.error??e(`could_not_add_the_shortcut`))},Qs=async t=>{await Yn(t)?(g(t),Q(q.id,t)):Ma(e(`this_file_could_not_be_opened_as_an_archive`))},$s=async e=>{Us&&await Xs(Ir,e)},ec=async()=>{Us&&await Xs(Ir,{base:`choose`})},tc=e=>{let t=Number(e);ze(t),Be.current=t,Us&&Q(q.id,Ir,!0)},nc=J===`home`&&!!z?.overviewBanner,rc=(0,$.jsxs)(ub,{children:[(0,$.jsx)(fb,{"data-shortcut":Yr(V.goBack),disabled:!zs,onClick:e=>{q.index>0&&oi(e)?Ea(q.history[q.index-1]):Io()},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goForward),disabled:!Bs,onClick:e=>{q.index<q.history.length-1&&oi(e)?Ea(q.history[q.index+1]):Lo()},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Ot,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goUp),disabled:J!==`files`||!Vr,onClick:e=>{Vr&&(oi(e)?Ea(Vr):co(Vr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(th,{focusToken:it,icon:mi,label:J===`files`?void 0:e(Qd[J]),onContextMenu:J===`files`?(e,t,n)=>Bt({x:t,y:n,path:e}):void 0,onNavigate:co,path:J===`files`?Ir:Fr}),J===`files`&&(!Us||Ws)&&(0,$.jsx)(fb,{onClick:e=>Ao(e,Ir,()=>void Q(q.id,Ir,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Xe,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.find),onClick:()=>J===`files`?Mi():Pi(),title:e(`search`),type:`button`,children:(0,$.jsx)($e,{})}),J===`files`&&Wt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xy,{}),(0,$.jsx)(fb,{onClick:e=>Po(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(un,{})})]}),(0,$.jsx)(`span`,{ref:hn,style:{display:`contents`}}),Us&&(0,$.jsxs)(pb,{children:[(0,$.jsx)(xy,{}),Gs&&(0,$.jsxs)(mb,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Gt,{size:12}),e(`encrypted`)]}),(0,$.jsx)(fb,{onClick:()=>void ec(),onContextMenu:e=>{e.preventDefault(),Mt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(dn,{})}),(0,$.jsx)(ue,{icon:(0,$.jsx)(qe,{size:15}),onChange:tc,options:Hy.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Hy.find(e=>e.value===String(Re))?.label??`auto`)}`,value:String(Re)})]})]}),ic=Me.open?{...Me,index:R}:null,ac=t=>{let n=rf(t);return n?e(Qd[n]):b(t,li)??ya(ui,t,sf(t)||e(`files`))},oc=(0,X.useMemo)(()=>({columns:zn,gridSize:ar,iconSize:dr,mode:Xn,sort:`name`,sortDescending:!1}),[zn,ar,dr,Xn]),sc=(0,X.useMemo)(()=>({...ei,columns:[],mode:`grid`}),[ei]),cc=(0,X.useMemo)(()=>J===`recycle`?{columnList:Lv,columns:zn,defaults:Kn(),global:!1,onChange:hr,onColumns:pr,onShowImages:mr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Un,view:oc}:J===`gallery`?{columnsPanel:!1,defaults:Kn(),listIconSize:!1,modeSwitch:!1,onChange:gs,view:sc}:{defaults:Kn(),onChange:fs,onColumns:ps,onShowImages:ms,showImages:fi,view:ei},[J,zn,Un,oc,pr,mr,hr,sc,gs,ei,fs,ps,fi,ms]);return(0,$.jsx)(ga,{value:ui,children:(0,$.jsxs)(ib,{$rounded:_e,children:[(0,$.jsx)(Sf,{settings:z,theme:Je}),(0,$.jsx)($_,{activeId:q.id,closedTabs:On,groups:l.map(e=>({...e,count:Es.filter(t=>t.group===e.id).length})),selectedTabs:a,onClose:Fa,onGroupContextMenu:(e,t,n)=>_({x:t,y:n,group:e}),onNewTab:()=>Ea(),onReorder:ys,onReorderGroup:eo,onReorderGroupToEnd:no,onReorderToEnd:to,savedGroups:f.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Xa,onOpenHistory:e=>Aa(`history`,e),onRestoreClosed:La,onTabContextMenu:ao,onTabSelect:za,onToggleGroup:Ga,onTransferToTab:as,onSelect:i,viewMenu:cc,tasks:en,onClearTasks:os,onCancelTask:ss,activityOpen:an,onActivityOpenChange:on,panel:sn,onPanelChange:cn,trayCount:xr.length+jn.length,trayVisible:vr,onToggleTray:is,split:Wr,canSplit:J===`files`,onToggleSplit:mo,details:lt,canDetails:J===`files`||J===`recycle`||J===`gallery`,onToggleDetails:()=>dt(e=>!e),currentFolder:J===`files`&&!m(Ir)?Ir:``,shortcuts:V,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Wy(n),i=Gy(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,s=a?Gy(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${s}`:i,place:r===`files`?va(ui,i):void 0,archive:r===`files`&&E(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?b(i,li)??ya(ui,i,o(i)||e(`files`)):e(Qd[r]),partner:a?{title:b(s,li)??ya(ui,s,o(s)||e(`files`)),place:va(ui,s)}:void 0}})}),(0,$.jsxs)(ab,{children:[(0,$.jsx)(gh,{activeKind:J,asideRef:ln,currentPath:J===`files`?Fr:``,drives:M,historyVersion:Ze,onNavigate:co,onOpenView:Aa,homePath:j.find(e=>e.kind===`home`)?.path??``,places:j,recent:Ve,recentLimit:Ue,version:nt}),(0,$.jsxs)(cb,{ref:Ei,children:[(0,$.jsxs)(bb,{children:[(0,$.jsxs)(xb,{children:[J!==`files`&&(nc?(0,$.jsx)(db,{children:rc}):rc),(0,$.jsx)(lb,{children:(0,$.jsxs)(X.Suspense,{fallback:null,children:[J!==`files`&&Me.open&&(0,$.jsx)(Jm,{current:R,focusToken:Pe,matchCase:Me.matchCase,mode:Me.mode,onClose:Fi,onMatchCase:()=>Ne(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ne(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Ii(1),onPrevious:()=>Ii(-1),onQuery:e=>Ne(t=>({...t,query:e})),onRegex:()=>Ne(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Me.query,regex:Me.regex,total:Ie,onSelectMatches:J===`gallery`||J===`recycle`?()=>Oe(e=>e+1):void 0}),J===`files`?Wr&&Hr?(0,$.jsxs)(gb,{ref:Oo,children:[(0,$.jsxs)(_b,{$eased:!ne,style:{flex:Kr?1:C},children:[(0,$.jsxs)(hb,{$active:wt===`primary`,onPointerDown:()=>Tt(`primary`),children:[(0,$.jsx)(fb,{"data-shortcut":Yr(V.goBack),disabled:!zs,onClick:e=>{let t=q.index-1;t<0||(oi(e)?Ea(q.history[t]):Ta(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goForward),disabled:!Bs,onClick:e=>{let t=q.index+1;t>=q.history.length||(oi(e)?Ea(q.history[t]):Ta(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Ot,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goUp),disabled:!Vr,onClick:e=>{Vr&&(oi(e)?Ea(Vr):Q(q.id,Vr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(th,{focusToken:wt===`primary`?it:void 0,onContextMenu:(e,t,n)=>Bt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ea(e):void Q(q.id,e),path:Ir}),(0,$.jsx)(fb,{onClick:e=>Ao(e,Ir,()=>void Q(q.id,Ir,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Xe,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.find),onClick:Mi,title:e(`search`),type:`button`,children:(0,$.jsx)($e,{})}),Wt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xy,{}),(0,$.jsx)(fb,{onClick:e=>Po(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(un,{})})]})]}),Vs(q,!0),wt===`primary`&&Hs]}),(0,$.jsx)(vb,{$closing:D,onDoubleClick:()=>ee(.5),onPointerDown:ko,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(_b,{$eased:!ne,$folded:Kr,style:{flex:Kr?0:1-C},children:[(0,$.jsxs)(hb,{$active:wt===`secondary`,onPointerDown:()=>Tt(`secondary`),children:[(0,$.jsx)(fb,{"data-shortcut":Yr(V.goBack),disabled:Hr.index<=0,onClick:e=>{let t=Hr.index-1;t<0||(oi(e)?Ea(Hr.history[t]):Ta(Hr.id,Hr.history[t],t))},onContextMenu:e=>{Hr.index<=0||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:Hr,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(mn,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goForward),disabled:Hr.index>=Hr.history.length-1,onClick:e=>{let t=Hr.index+1;t>=Hr.history.length||(oi(e)?Ea(Hr.history[t]):Ta(Hr.id,Hr.history[t],t))},onContextMenu:e=>{Hr.index>=Hr.history.length-1||(e.preventDefault(),Rt({x:e.clientX,y:e.clientY,tab:Hr,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Ot,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.goUp),disabled:!Jr,onClick:e=>{Jr&&(oi(e)?Ea(Jr):Q(Hr.id,Jr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(fn,{})}),(0,$.jsx)(th,{focusToken:wt===`secondary`?it:void 0,onContextMenu:(e,t,n)=>Bt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ea(e):void Q(Hr.id,e),path:qr}),(0,$.jsx)(fb,{onClick:e=>Ao(e,qr,()=>void Q(Hr.id,qr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(Xe,{})}),(0,$.jsx)(fb,{"data-shortcut":Yr(V.find),onClick:Mi,title:e(`search`),type:`button`,children:(0,$.jsx)($e,{})}),Wt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(xy,{}),(0,$.jsx)(fb,{onClick:e=>Po(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(un,{})})]})]}),Vs(Hr,!1),wt===`secondary`&&Hs]})]}):(0,$.jsxs)($.Fragment,{children:[rc,(0,$.jsxs)(yb,{children:[Vs(q,!0),Hs]})]}):J===`home`?(0,$.jsx)(Oy,{platform:de?.platform,drives:M,find:ic,historyVersion:Ze,onSearchMatches:Le,homePath:j.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Ts,onHistoryChanged:()=>Qe(e=>e+1),onAddToTray:e=>void Ho(e),onAddFavorite:e=>void Wo(e),onRemoveFavorite:e=>void Go(e),favoritePaths:Ye,onExtractArchive:(e,t)=>void Ys(e,t),onOpenAsArchive:e=>void Qs(e),onAddToStartMenu:(e,t,n)=>void Zs(e,t,n),settingsVersion:nt,theme:Je,onOpen:co,onLayoutChanged:Cs,onPlacesChanged:se,onRecentCleared:ws,places:j,recent:Ve,recentLimit:Ue,visibilityVersion:ot}):J===`settings`?(0,$.jsx)(ky,{appInfo:de,find:ic,focusSection:me,onSearchMatches:Le,onSettingsChanged:Cs}):J===`gallery`?(0,$.jsx)(Ay,{platform:de?.platform,toolbarSlot:G,onStatusChange:bo,confirmDelete:z?.confirmDelete??Dn().confirmDelete,find:ic,onSearchMatches:Le,openOnSingleClick:z?.openOnSingleClick??Dn().openOnSingleClick,onAddToTray:e=>void Ho(e),onAddFavorite:e=>void Wo(e),onRemoveFavorite:e=>void Go(e),favoritePaths:Ye,onExtractArchive:(e,t)=>void Ys(e,t),onOpenAsArchive:e=>void Qs(e),onAddToStartMenu:(e,t,n)=>void Zs(e,t,n),shortcuts:V,showCheckboxes:z?.showCheckboxes??Dn().showCheckboxes,selectMatchesToken:De,onPreviewChange:vo,view:ei}):J===`history`?(0,$.jsx)(My,{onOpen:(e,t)=>t?Ea(e):co(e),onStatusChange:bo,toolbarSlot:G}):(0,$.jsx)(jy,{find:ic,toolbarSlot:G,columns:zn,gridSize:ar,iconSize:dr,imageStripHeight:pi,mode:Xn,onImageStripHeight:hs,onStatusChange:bo,onOpenLocation:co,onShowDetails:()=>dt(!0),platform:de?.platform,selectMatchesToken:De,showPreview:Un,onPreviewChange:yo})]})},J)]}),(J===`files`||J===`gallery`||J===`recycle`)&&(0,$.jsx)(ds,{emptyNote:e(`nothing_selected`),info:wo,onWidth:ho,onWidthCommit:go,open:lt,selectionNote:To,videoAudio:z?.previewVideoAudio??Dn().previewVideoAudio,videoAutoplay:z?.previewVideoAutoplay??Dn().previewVideoAutoplay,width:pt})]}),(0,$.jsxs)(Eb,{children:[(0,$.jsx)(`span`,{children:Eo}),de?(0,$.jsxs)(Sb,{children:[(0,$.jsx)(Td,{}),Do&&(0,$.jsx)(Ru,{git:Do}),(0,$.jsxs)(`span`,{children:[`v`,de.version,` · `,de.platform]}),de.debug&&(0,$.jsx)(Tb,{children:`debug`}),P?.available&&(0,$.jsxs)(Cb,{onClick:e=>{he(`updates`),Aa(`settings`,oi(e))},title:e(`version_version_is_available`,{version:P.latest}),type:`button`,children:[(0,$.jsx)(wb,{}),e(`update_available`)]})]}):(0,$.jsxs)(Sb,{children:[Do&&(0,$.jsx)(Ru,{git:Do}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(zc,{clipboardItems:jn,clipboardMove:Nn,currentDirectory:J===`files`?Fr:``,items:xr,onAdd:e=>void Ho(e),onClear:Ko,onClose:()=>br(!1),onCopyToClipboard:e=>void Xo(e),onPosition:ns,onPositionCommit:rs,onRemove:Uo,onTransfer:as,position:Or,visible:vr}),Et&&(0,$.jsx)(Za,{creationOnly:!0,directory:Et.directory,menu:{x:Et.x,y:Et.y,paths:[],background:!0},onClose:()=>kt(null),onCreateFile:e=>void Fo(e),onCreateFolder:e=>void Fo(null,e),shortcuts:V}),zt&&(0,$.jsx)(Za,{allowCompression:!0,directory:B(zt.path)??zt.path,menu:{x:zt.x,y:zt.y,paths:[zt.path]},onAddToTray:e=>void Ho(e),onAddFavorite:e=>void Wo(e),onRemoveFavorite:e=>void Go(e),favoritePaths:Ye,onExtractArchive:(e,t)=>void Ys(e,t),onOpenAsArchive:e=>void Qs(e),onAddToStartMenu:(e,t,n)=>void Zs(e,t,n),onArchiveCreated:e=>{e&&Da(B(zt.path)??zt.path)},onClose:()=>Bt(null),onCompressTo:(e,t)=>Ut({paths:e,name:t}),onCopy:(e,t)=>void jr(e,t),onDelete:e=>void Rr(e,!1).then(()=>Da(B(zt.path)??zt.path)),onOpen:(e,t)=>t?Ea(e):void Q(q.id,e),onOpenFile:e=>void K(e),onPaste:e=>void Tr(e).then(t=>{t.ok&&Da(e)}),onRefresh:()=>Da(zt.path),shortcuts:V,target:{path:zt.path,isDirectory:!0}}),Vt&&(0,$.jsx)(so,{initialDirectory:B(zt?.path??Ir)??Ir,initialName:Vt.name,onCancel:()=>Ut(null),onCompress:async e=>{let t=await Lr(Vt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ma(t.error),t.ok)}}),Lt&&(0,$.jsx)(Ni,{items:[{label:ac(Lt.tab.history[Lt.tab.index]??``),icon:(0,$.jsx)(of,{location:Lt.tab.history[Lt.tab.index]??``}),tooltip:Lt.tab.history[Lt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Lt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Lt.direction===`back`?e<Lt.tab.index:e>Lt.tab.index).sort((e,t)=>Lt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:ac(e),icon:(0,$.jsx)(of,{location:e}),tooltip:e,onSelect:()=>{let n=Lt.tab;Rt(null),Ta(n.id,e,t)}}))],onClose:()=>Rt(null),x:Lt.x,y:Lt.y}),h&&`tab`in h&&(0,$.jsx)(Ni,{items:io(h.tab),onClose:()=>_(null),x:h.x,y:h.y}),h&&`group`in h&&(0,$.jsx)(Ni,{items:oo(h.group),onClose:()=>_(null),x:h.x,y:h.y}),v&&(0,$.jsx)(Co,{colors:v.kind===`new-group`?Ly.map((t,n)=>({value:t,label:e(Ry[n])})):void 0,confirmLabel:e(`ok`),initial:v.kind===`rename-group`?v.value:e(`group`),initialColor:v.kind===`new-group`?Ly[l.length%Ly.length]:void 0,onCancel:()=>y(null),onConfirm:ro,title:v.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)(yy,{}),jt&&(0,$.jsx)(Ni,{items:[{label:e(`extract_here`),onSelect:()=>void $s({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void $s({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void $s({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void $s({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void $s({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void $s({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void $s({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void $s({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void $s({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void $s({base:`choose`})}],onClose:()=>Mt(null),x:jt.x,y:jt.y}),Pt&&(0,$.jsx)(lf,{count:Pt.count,destination:Pt.destination,inPlace:Pt.inPlace||Pt.deleteAfter,nested:Pt.nested,onCancel:()=>It(null),onExtract:e=>{let t=Pt.paths;It(null),Js(t.map(t=>({archive:oe(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Cr&&(0,$.jsx)(Cf,{action:Cr.prompt.action,delaySeconds:Cr.prompt.delaySeconds,hits:Cr.prompt.hits,onCancel:()=>{Cr.resolve(!1),wr(null)},onConfirm:()=>{Cr.resolve(!0),wr(null)},permanent:Cr.prompt.permanent},Cr.id),(0,$.jsx)(Lf,{}),(0,$.jsx)(Hm,{}),(0,$.jsx)(Vm,{}),ve&&(0,$.jsx)(Wf,{request:ve}),ye&&(0,$.jsx)(fm,{conflicts:ye.conflicts,move:ye.move,defaultAction:z?.conflictDefaultAction??Dn().conflictDefaultAction,remember:z?.conflictRememberChoice??Dn().conflictRememberChoice,onResolve:e=>{ye.resolve(e),be(null)}}),x&&(0,$.jsx)($v,{code:x.code,deviceName:x.deviceName,onAccept:()=>{si(x.requestId,!0),S(null)},onReject:()=>{si(x.requestId,!1),S(null)}}),(0,$.jsx)(Ov,{}),(0,$.jsx)(Jt,{})]})})}var ib=G.div`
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
`,ab=G.div`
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
`,ob=G.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,sb=G.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,cb=G.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,lb=G.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${kt}
`,ub=G.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Tt}
`,db=G.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,fb=by,pb=G.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,mb=G.span`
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
`,hb=G.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Tt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Ct`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,gb=G.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,_b=G.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&It}
    ${({$folded:e})=>e&&Qt}
`,vb=G.div`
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
        ${({$closing:e})=>e?Rt:Kt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,yb=G.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,bb=G.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,xb=G.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Sb=G.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Cb=G.button`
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
`,wb=G.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Tb=G.span`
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
`,Eb=G.footer`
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
`;async function Db(){return U.available?await U.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=Je()?`dark`:`light`;var Ob=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Ob),ze(),Me(),window.addEventListener(`pagehide`,Ei);var kb=document.getElementById(`root`),Ab=new URLSearchParams(window.location.search).get(`picker`),jb=Ab===`folder`||Ab===`file`||Ab===`save`?(0,X.lazy)(()=>Dy(()=>import(`./PickerWindow-E-9tbj1g.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,Mb=jb===null?Promise.resolve(null):Db().catch(()=>null);if(kb){let e=e=>{Si(),(0,Z.createRoot)(kb).render((0,$.jsx)(X.StrictMode,{children:(0,$.jsx)(Zt,{children:jb===null?(0,$.jsx)(rb,{}):(0,$.jsx)(X.Suspense,{fallback:null,children:(0,$.jsx)(jb,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Ab===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Ab===`save`})})})}))};Promise.all([bn().catch(()=>null),Mb]).then(([t,n])=>{t!==null&&(ni(t.shortcuts),Ge(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Zi as A,bo as C,va as D,xa as E,ra as F,oa as I,Qi as L,aa as M,ea as N,_a as O,$i as P,Yi as R,As as S,Ma as T,dl as _,Iv as a,Zs as b,Jm as c,Bf as d,Lf as f,rf as g,cf as h,Nv as i,Q as j,na as k,Vm as l,of as m,by as n,gh as o,Cf as p,xy as r,th as s,Dy as t,fm as u,Ac as v,Za as w,Hs as x,_c as y};