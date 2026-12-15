const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-YdUMV9EF.js","assets/panel-CuJdu0_t.js","assets/files-B4ZeBLnS.js","assets/scrollbars-64j_7wAh.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-Ba3t-SpE.js","assets/storage-Bw09vLxq.js","assets/share-D6CuDBNv.js","assets/grouping-B7MWTERS.js","assets/operations-7dPnDt8p.js","assets/SettingsView-uOqOgtVT.js","assets/GalleryView-Bmkn2Dic.js","assets/RecycleView-B6tQWBEH.js","assets/HistoryView-Cm1J1i3r.js","assets/PickerWindow-D-k7ewLu.js","assets/dialog-DNs5fECs.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as ee,Mt as T,N as te,Nt as E,O as ne,Ot as re,P as ie,Pt as ae,Q as D,R as oe,Rt as O,S as se,St as ce,T as k,Tt as le,U as A,Ut as j,V as ue,Vt as de,W as fe,Wt as pe,X as me,Xt as M,Y as he,Yt as ge,_ as _e,_t as ve,a as ye,b as be,bt as N,ct as xe,et as Se,f as P,ft as Ce,g as we,h as Te,ht as Ee,it as De,j as Oe,k as ke,kt as Ae,l as je,lt as Me,m as Ne,n as Pe,nt as Fe,ot as Ie,p as F,q as I,qt as Le,r as Re,rt as ze,st as Be,t as Ve,u as He,ut as Ue,v as We,vt as Ge,w as Ke,xt as qe,y as L,z as Je,zt as R}from"./scrollbars-64j_7wAh.js";import{$ as Ye,$t as Xe,A as Ze,Ct as Qe,D as $e,Dt as et,E as z,Et as tt,F as nt,Ft as rt,G as it,H as at,I as ot,J as st,K as ct,Lt as lt,Mt as ut,Nt as dt,O as ft,Ot as pt,P as mt,Q as ht,Sn as gt,St as _t,Tt as vt,Ut as yt,W as bt,Wt as xt,Xt as St,Z as Ct,_ as wt,_n as Tt,_t as Et,a as Dt,an as Ot,at as kt,b as At,c as jt,d as Mt,dn as Nt,dt as Pt,en as Ft,f as It,ft as Lt,g as Rt,gt as zt,h as Bt,hn as Vt,ht as Ht,i as Ut,in as Wt,jt as Gt,k as Kt,kt as qt,lt as Jt,m as Yt,mn as B,mt as Xt,nn as Zt,nt as Qt,o as $t,on as en,p as tn,pt as nn,q as V,r as rn,rn as an,rt as on,s as sn,st as cn,t as ln,tt as H,u as un,un as U,ut as dn,v as fn,vn as W,x as pn,xt as mn,y as hn,yn as gn,yt as _n,z as vn}from"./panel-CuJdu0_t.js";import{C as yn,D as bn,H as xn,I as Sn,K as Cn,L as wn,M as Tn,N as En,Q as Dn,R as On,T as kn,U as An,W as jn,X as Mn,Y as Nn,_ as Pn,_t as Fn,at as In,b as Ln,c as Rn,ct as zn,dt as Bn,et as Vn,f as Hn,ft as Un,g as Wn,h as Gn,ht as Kn,i as qn,it as Jn,k as Yn,l as Xn,lt as Zn,m as Qn,mt as $n,nt as er,ot as tr,p as nr,pt as rr,q as ir,s as ar,st as or,u as sr,ut as cr,w as lr,x as ur,y as dr}from"./files-B4ZeBLnS.js";import{A as fr,C as pr,D as mr,E as hr,F as gr,I as _r,L as vr,M as yr,N as br,O as xr,P as Sr,S as Cr,T as wr,_ as Tr,a as Er,b as Dr,c as Or,d as kr,f as Ar,g as jr,h as Mr,i as Nr,j as Pr,k as Fr,l as Ir,m as G,n as K,o as q,p as Lr,r as Rr,s as zr,t as Br,u as Vr,v as Hr,w as Ur,x as Wr,y as Gr}from"./operations-7dPnDt8p.js";import{B as Kr,C as qr,D as Jr,F as Yr,G as Xr,H as Zr,I as Qr,K as $r,L as ei,N as ti,P as ni,R as ri,T as ii,U as ai,V as oi,Z as si,_ as ci,d as li,m as ui,o as di,q as fi,r as pi,s as mi,t as hi,u as gi,w as _i,y as vi,z as J}from"./share-D6CuDBNv.js";import{a as yi,c as bi,i as xi,l as Si,n as Ci,o as wi,r as Ti,s as Ei,t as Di,u as Oi}from"./storage-Bw09vLxq.js";import{c as ki,i as Ai,l as ji,n as Mi,r as Ni,s as Pi,t as Fi}from"./grouping-B7MWTERS.js";import{i as Ii,n as Li,r as Y,t as Ri}from"./dialog-DNs5fECs.js";var X=gt(gn(),1),zi=ge();function Bi(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Vi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Bi(c(e.name),c(t.name)):Bi(e.name,t.name);return i===0&&n!==`name`&&(i=Bi(e.name,t.name)),r?-i:i}function Hi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Vi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Ui(e,t){return[...e].sort((e,n)=>Vi(e,n,t.sort,t.sortDescending))}var Wi=new Map,Gi=new Map,Ki=new Set,qi=new Set,Ji=new Map;async function Yi(e){if(B.available){if(Ki.has(e))qi.add(e);else{Ki.add(e);try{let t=Gi.get(e)??0,n=await B.request(`app.ping.pending`,{type:e,since:t});Gi.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Wi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Ki.delete(e),qi.delete(e)&&Yi(e)}}}}function Xi(e,t){let n=Wi.get(e);n||(n=new Set,Wi.set(e,n));let r=e=>t(e);return n.add(r),!Ji.has(e)&&B.available&&Ji.set(e,B.on(t=>{t.type===e&&Yi(e)})),n.size===1&&Yi(e),()=>{n.delete(r),n.size>0||(Wi.delete(e),Ji.get(e)?.(),Ji.delete(e))}}var Zi={managed:0,private:0,workingSet:0,available:0};async function Qi(){return B.available?await B.request(`app.memory`):Zi}async function $i(){return B.available?await B.request(`app.memory.trim`):Zi}async function ea(){return B.available?(await B.request(`app.memory.webview`)).ok===!0:!1}async function ta(){B.available&&await B.request(`app.openCrashDumps`)}async function na(){return B.available?(await B.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var ra={registered:!1,pathMatches:!1,registeredPath:null};async function Z(){return B.available?await B.request(`app.scheme`):ra}async function ia(e){return B.available?await B.request(`app.scheme.set`,{enabled:e}):ra}var aa={supported:!1,mode:`none`,active:!1,error:null};async function oa(){return B.available?await B.request(`app.startup`):aa}async function sa(e){return B.available?await B.request(`app.startup.set`,{mode:e}):aa}async function ca(){return B.available?(await B.request(`app.tasks`)).tasks:[]}async function la(){B.available&&await B.request(`app.tasks.clear`)}async function ua(e){return B.available?(await B.request(`app.tasks.cancel`,{id:e})).ok:!1}async function da(e,t){return B.available?(await B.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function fa(e,t=null){B.available&&e&&await B.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function pa(){return B.available?ma((await B.request(`fs.busy`)).entries??[]):{}}function ma(e){let t={};for(let n of e)t[O(n.path)]=n.kind;return t}function ha(e,t){let n=O(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=R(n);if(r===null)return null;n=O(r)}return null}var ga=(0,X.createContext)({places:{},useIcons:!1}),_a=ga.Provider;function va(){return(0,X.useContext)(ga)}function ya(e,t){return e.places[O(t)]}function ba(e,t,n){return ya(e,t)?.name||n}var xa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(xa[ei(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Ca=Date.now(),wa=new Set,Ta=null,Ea=()=>{Ca=Date.now();for(let e of wa)e()};function Da(e){return wa.add(e),Ta===null&&(Ta=window.setInterval(Ea,1e3)),()=>{wa.delete(e),wa.size===0&&Ta!==null&&(window.clearInterval(Ta),Ta=null)}}function Oa(){return Ca}var Q=Nt();function $({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa);return(0,Q.jsx)(Q.Fragment,{children:T(e,t)})}var ka=null,Aa=null;function ja(e){ka=e}function Ma(e){return ka?ka(e):Promise.resolve()}function Na(e){Aa=e}function Pa(e,t=!1){return Aa?Aa(e,t):Promise.resolve(null)}async function Fa(e,t){if(!B.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await B.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:u(e)}}}async function Ia(e,t=0,n=50){if(!B.available)throw Error(`Git is unavailable in the browser preview.`);return await B.request(`git.log`,{path:e,skip:t,limit:n})}async function La(e,t){if(!B.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await B.request(e,t)}catch(e){return{ok:!1,message:u(e)}}}async function Ra(e){return await La(`git.fetch`,{path:e})}async function za(e){return await La(`git.pull`,{path:e})}async function Ba(e){return await La(`git.push`,{path:e})}async function Va(e,t,n){return await La(`git.commit`,{path:e,message:t,paths:n})}var Ha=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ua=null,Wa=0,Ga=new Set;function Ka(){Wa+=1;for(let e of Ga)e()}function qa(e){return Ga.add(e),()=>Ga.delete(e)}function Ja(){return Wa}function Ya(e){Ua=e,Ka()}function Xa(){return(0,X.useSyncExternalStore)(qa,Ja,Ja),Ua}function Za({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:s,onOpen:c,onOpenFile:l,onSelectEntry:u,onOpenExternally:d,onRename:f,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:ee,onAddToStartMenu:T,allowCompression:te=!1,platform:ne,onCompressTo:re,onArchiveCreated:ie,gitEntries:D,gitRepository:oe,onGitChanged:se,onGitCommit:ce}){let k=U(),le=Xa(),A=E(t),j=new Set((0,X.useSyncExternalStore)(Mn,jn)?.contextMenuHidden??[]),ue=ne===`windows`,[de,fe]=(0,X.useState)({verbs:[],covered:0,total:0,loading:!1}),[pe,me]=(0,X.useState)({recommended:[],other:[],loading:!1}),[M,he]=(0,X.useState)(null),ge=(0,X.useRef)(0),_e=(0,X.useRef)(0),ve=e?.paths.length===1,ye=e?.background?t?[t]:[]:e?.paths??[],be=e?.background?t||null:ve&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){fe({verbs:[],covered:0,total:0,loading:!1}),me({recommended:[],other:[],loading:!1});return}let t=++ge.current,r=ue&&!A?K(ye):null;fe(r?{...r,loading:!1}:{verbs:[],covered:0,total:0,loading:ue&&ye.length>0&&!A}),!r&&ue&&ye.length>0&&!A&&G(ye).then(e=>{ge.current===t&&fe({...e,loading:!1})},()=>{ge.current===t&&fe({verbs:[],covered:0,total:0,loading:!1})});let i=++_e.current;!A&&ve&&n&&ue?(me({recommended:[],other:[],loading:!0}),Lr(n.path).then(e=>{_e.current===i&&me({...e,loading:!1})},()=>{_e.current===i&&me({recommended:[],other:[],loading:!1})})):me({recommended:[],other:[],loading:!1})},[e,ve,n?.path,n?.isDirectory,ye.length,A]),(0,X.useEffect)(()=>{if(!e||A||!be){he(null);return}let t=!0;return Ar(be).then(e=>{t&&he(e)},()=>{t&&he(null)}),()=>{t=!1}},[e,be,A]),!e)return null;let N=[],xe=[],Se=()=>v||u?N:ti(N,j),P=new Set((C??[]).map(O)),Ce=e.background?t?[t]:[]:e.paths,we=Ce.length>0&&Ce.every(e=>P.has(O(e))),Te=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&ae(e.path)).map(e=>e.path),Ee=()=>n?De(n.path,n.isDirectory):`Archive`,De=(e,t)=>{let n=o(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Oe=async(e,n=Ee())=>{let r=await Rr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ie?.(r.path,!0):Ma(r.error??k(`could_not_create_the_archive`)))},ke=e=>ki(e.join(`
`)),Ae=new Map(Object.entries(D??{}).map(([e,t])=>[e.toLowerCase(),t])),je=e=>Ae.get(o(e).toLowerCase())??null,Me=async(e,t)=>{let n=await Fa(e,t);n.ok?se?.():Ma(n.error??k(`git_index_change_failed`))},Ne=async e=>{let t=await e;t.ok?se?.():Ma(t.message??k(`git_operation_failed`))},Pe=e=>{let n=[],r=[];for(let t of e){let e=je(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:k(`git_commit`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>ce?.(e)},{label:k(`git_fetch`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(Ra(t))},{label:k(`git_pull`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Ne(za(t))},{label:k(`git_push`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Ne(Ba(t))}];return r.length>0&&i.push({label:k(`git_stage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Me(r,!1)}),n.length>0&&i.push({label:k(`git_unstage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:r.length===0,onSelect:()=>void Me(n,!0)}),i},Fe=async()=>{if(!be||M===null)return;let e=await pr(be,!M);e.ok?(he(e.enabled),y?.()):Ma(e.error??k(`could_not_change_the_case_sensitivity`))},Ie=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await Er(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await Er(e,t,`${a}\\${$a(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?y?.():Ma(o.error??k(`could_not_create_the_link`))},F=async e=>{if(!n)return;let r=await Yr(t);r&&await Ie(e,n.path,r,o(n.path),e.endsWith(`-copy`))},I=async e=>{let n=le?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),s=O(a)===O(t);await Ie(n,r.path,t,o(r.path),i&&!s)}},Le=async e=>{let t=null;for(let n of e)t??=(await q(n)).error;t?Ma(t):y?.()},Re=async e=>{let n=e===`file`?await ni():await Yr();if(!n)return;let r=await q(n,t);r.ok?y?.():Ma(r.error??k(`could_not_create_the_shortcut`))},ze=async()=>{let t=(await Vr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ya({paths:t})},Be=()=>{let e=le?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(nt,{size:14}),onSelect:()=>Ya(null)},...t?[{label:k(`hard_link`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:k(`symbolic_link`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...ue?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(g&&xe.push({label:k(`new_folder`),icon:(0,Q.jsx)(Qe,{size:16}),shortcut:Xr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:k(`folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>g(!1)}),!A&&ue&&e.push({label:k(`case_sensitive_folder`),icon:(0,Q.jsx)(z,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Ha.map((e,t)=>({label:`${k(e.label)} (${e.extension})`,icon:(0,Q.jsx)(V,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!A&&ue&&e.push({label:k(`shortcut_to_a_file`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Re(`file`)},{label:k(`shortcut_to_a_folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void Re(`folder`)}),N.push({id:`new`,label:k(`new`),icon:(0,Q.jsx)(Qe,{size:14}),children:e,onSelect:()=>void 0})}if(A||N.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)(pt,{size:14}),disabled:!le,children:Be(),onSelect:()=>void 0}),v)return(0,Q.jsx)(Pi,{items:Se(),onClose:s,quick:xe,x:e.x,y:e.y});!A&&c&&N.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>c(t,!0)}),N.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void ke([t])}),b&&N.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>b([t])}),!A&&(we?S:x)&&N.push({id:`add_to_favorites`,label:k(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,Q.jsx)(Qt,{size:14}):(0,Q.jsx)(H,{size:14}),onSelect:()=>we?S?.([t]):x?.([t])}),!A&&M!==null&&N.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:M,onSelect:()=>void Fe()}),!A&&se&&oe&&N.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:Pe([]),onSelect:()=>void 0}),!A&&te&&(N.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(rt,{size:14}),onSelect:()=>void Tr(t)}),N.push({id:`show_in_explorer`,label:k(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void wr(t)})),h&&xe.push({label:k(`paste`),icon:(0,Q.jsx)(zt,{size:16}),disabled:!a,shortcut:Xr(i.paste),onSelect:()=>h(t)}),A||xe.push({label:k(`properties`),icon:(0,Q.jsx)(Ct,{size:16}),shortcut:Xr(i.properties),onSelect:()=>void hr([t])})}else{if(u&&N.push({label:k(`choose`),icon:(0,Q.jsx)($e,{size:14}),onSelect:()=>{u(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),c&&N.push({id:`open`,label:k(`open`),icon:(0,Q.jsx)(At,{size:14}),onSelect:()=>{n?.isDirectory?c(n.path):n&&(d??l)?.(n.path)}}),n?.isDirectory&&(c&&N.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>c(n.path,!0)}),h&&N.push({id:`paste_into_folder`,label:k(`paste_into_folder`),icon:(0,Q.jsx)(zt,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),A||N.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(rt,{size:14}),onSelect:()=>void Tr(n.path)})),!A&&ve&&n&&!n.isDirectory&&ee&&N.push({id:`open_as_archive`,label:k(`open_as_archive`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>ee(n.path)}),!A&&se&&oe&&N.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:Pe(e.paths),onSelect:()=>void 0}),!A&&Te.length>0&&w&&N.push({id:`extract_archive`,label:k(`extract_archive`),icon:(0,Q.jsx)(fn,{size:14}),separatorBefore:!0,children:[{label:k(`extract_here`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`here`})},{label:k(`extract_here_and_free_the_archive_s_space`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:k(`extract_here_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`here`,nested:!0})},{label:k(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:k(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(fn,{size:14}),separatorBefore:!0,onSelect:()=>w(Te,{base:`named`})},{label:k(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`auto`})},{label:k(`extract_here_and_delete`),icon:(0,Q.jsx)(fn,{size:14}),separatorBefore:!0,onSelect:()=>w(Te,{base:`here`,deleteAfter:!0})},{label:k(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`named`,deleteAfter:!0})},{label:k(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>w(Te,{base:`auto`,deleteAfter:!0})},{label:k(`extract_to`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>w(Te,{base:`choose`})}],onSelect:()=>void 0}),ne===`windows`&&!A&&ve&&n&&T&&N.push({id:`add_to_start_menu`,label:k(`add_to_start_menu`),icon:(0,Q.jsx)(Gt,{size:14}),separatorBefore:!0,children:[{label:k(`add_to_user_start_menu`),icon:(0,Q.jsx)(Gt,{size:14}),onSelect:()=>T(n.path,`user`,!1)},{label:k(`pin_to_user_start_menu`),icon:(0,Q.jsx)(mn,{size:14}),onSelect:()=>T(n.path,`user`,!0)},{label:k(`add_to_global_start_menu`),icon:(0,Q.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>T(n.path,`machine`,!1)},{label:k(`pin_to_global_start_menu`),icon:(0,Q.jsx)(mn,{size:14}),onSelect:()=>T(n.path,`machine`,!0)}],onSelect:()=>void 0}),!A&&ue&&ve&&n){let e=[];if(pe.loading)e.push({label:k(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of pe.recommended)e.push({label:t.name,group:k(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(bt,{size:14}),onSelect:()=>void Gr(n.path,t.path).then(e=>{e||Hr(n.path)})});for(let t of pe.other)e.push({label:t.name,group:k(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(bt,{size:14}),onSelect:()=>void Gr(n.path,t.path).then(e=>{e||Hr(n.path)})})}e.push({label:k(`choose_another_app`),icon:(0,Q.jsx)(bt,{size:14}),separatorBefore:!0,onSelect:()=>void Hr(n.path)}),N.push({id:`open_with_2`,label:k(`open_with_2`),icon:(0,Q.jsx)(bt,{size:14}),children:e,onSelect:()=>void Hr(n.path)})}if(!A&&ne===`windows`&&e.paths.length>0&&N.push({id:`share`,label:k(`share`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Ur(e.paths).then(e=>{e.ok||Ma(e.error??k(`could_not_open_the_share_sheet`))})}),A||N.push({id:`compress`,label:k(`compress`),icon:(0,Q.jsx)(fn,{size:14}),separatorBefore:!0,children:[{label:k(`compress_to_zip`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>void Oe(e.paths)},{label:k(`compress_to`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>re?.(e.paths,Ee())}],onSelect:()=>void 0}),!A&&(e?.paths.length??0)>0){let e=[{label:k(`select_link_source`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void ze()},...le?[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(nt,{size:14}),onSelect:()=>Ya(null)}]:[],...ve&&n?n.isDirectory?[{label:k(`symbolic_link`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void F(`symbolic-folder`)},...ue?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void F(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void F(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void F(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void F(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void F(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void F(`symbolic-copy`)}]:[{label:k(`symbolic_link`),icon:(0,Q.jsx)(V,{size:14}),separatorBefore:!0,onSelect:()=>void F(`symbolic-file`)},{label:k(`hard_link`),icon:(0,Q.jsx)(V,{size:14}),onSelect:()=>void F(`hard`)}]:[]];N.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)(pt,{size:14}),children:e,onSelect:()=>void 0})}!A&&ue&&e.paths.length>0&&N.push({id:`create_shortcut`,label:k(`create_shortcut`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Le(e.paths)}),!A&&n?.isDirectory&&M!==null&&N.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:M,onSelect:()=>void Fe()}),N.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void ke(e.paths)}),b&&N.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)(nn,{size:14}),onSelect:()=>b(e.paths)}),!A&&(we?S:x)&&N.push({id:`add_to_favorites`,label:k(we?`remove_from_favorites`:`add_to_favorites`),icon:we?(0,Q.jsx)(Qt,{size:14}):(0,Q.jsx)(H,{size:14}),onSelect:()=>we?S?.(Ce):x?.(Ce)}),A||N.push({id:`show_in_explorer`,label:k(ue?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void wr(Ce[0])}),m&&xe.push({label:k(`cut`),icon:(0,Q.jsx)(ot,{size:16}),shortcut:Xr(i.cut),onSelect:()=>m(e.paths,!0)},{label:k(`copy`),icon:(0,Q.jsx)(mt,{size:16}),shortcut:Xr(i.copy),onSelect:()=>m(e.paths,!1)}),ve&&n&&f&&xe.push({label:k(`rename`),icon:(0,Q.jsx)(_n,{size:16}),shortcut:Xr(i.rename),onSelect:()=>f(n.path)}),p&&xe.push({label:k(`delete`),icon:(0,Q.jsx)(lt,{size:16}),danger:!0,shortcut:Xr(i.delete),onSelect:()=>p(e.paths)}),A||xe.push({label:k(`properties`),icon:(0,Q.jsx)(Ct,{size:16}),shortcut:Xr(i.properties),onSelect:()=>void hr(e.paths)})}if(de.loading)N.push({id:`more_actions`,label:k(`more_actions`),icon:(0,Q.jsx)(bt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(de.verbs.length>0){let e={items:[],children:new Map};for(let t of de.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(Qa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void kr(ye,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(Qa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=de.total>de.covered?` (${de.covered}/${de.total})`:``;N.push({id:`more_actions`,label:`${k(`more_actions`)}${r}`,icon:(0,Q.jsx)(bt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(Pi,{items:Se(),onClose:s,quick:xe,x:e.x,y:e.y})}function Qa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(At,{size:14});case`document`:return(0,Q.jsx)(vn,{size:14});case`cut`:return(0,Q.jsx)(ot,{size:14});case`copy`:return(0,Q.jsx)(mt,{size:14});case`paste`:return(0,Q.jsx)(zt,{size:14});case`trash`:return(0,Q.jsx)(lt,{size:14});case`pencil`:return(0,Q.jsx)(_n,{size:14});case`gear`:return(0,Q.jsx)(Ct,{size:14});case`star`:return(0,Q.jsx)(Gt,{size:14});case`pin`:return(0,Q.jsx)(mn,{size:14});case`executable`:return(0,Q.jsx)(bt,{size:14});case`share`:return(0,Q.jsx)(pt,{size:14});case`arrow`:return(0,Q.jsx)(At,{size:14});default:return(0,Q.jsx)(wt,{size:14})}}function $a(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var eo=M();function to({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var no=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ro=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ao=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],oo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function so({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=U(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,p]=(0,X.useState)(`5`),[m,h]=(0,X.useState)(`default`),[g,_]=(0,X.useState)(`none`),[v,y]=(0,X.useState)(``),[b,x]=(0,X.useState)(`0`),[S,C]=(0,X.useState)(!1);to({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let w=no.find(e=>e.value===u)??no[0],ee=u===`zip`||u===`zipx`,T=g!==`none`,te=ee||u===`7z`,E=u===`zip`||u===`7z`,ne=async()=>{if(S||!c.trim()||!o||T&&v.length===0)return;C(!0);let e=r({directory:o,name:c.trim(),format:u,level:w.level?Number(f):0,method:ee?m:null,encryption:te?g:`none`,password:T?v:void 0,splitSize:E?Number(b):0});n(),await e};return(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!S&&n()},children:(0,Q.jsxs)(co,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(lo,{children:i(`compress_to`)}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`archive_name`)}),(0,Q.jsx)(po,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,Q.jsx)(mo,{children:w.extension})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`format`)}),(0,Q.jsx)(fe,{onChange:e=>d(e),options:no.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`method`)}),(0,Q.jsx)(fe,{disabled:!ee,onChange:h,options:ro.map(e=>({...e,label:i(e.label)})),value:ee?m:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`encryption`)}),(0,Q.jsx)(fe,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:io.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),T&&(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`password`)}),(0,Q.jsx)(po,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`split_volumes`)}),(0,Q.jsx)(fe,{disabled:!E,onChange:x,options:ao.map(e=>({...e,label:i(e.label)})),value:E?b:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`compression_level`)}),(0,Q.jsx)(fe,{disabled:!w.level,onChange:p,options:oo.map(e=>({...e,label:i(e.label)})),value:w.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{$stack:!0,children:[(0,Q.jsx)(fo,{children:i(`destination`)}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{title:o,children:o}),(0,Q.jsx)(vo,{disabled:S,onClick:()=>void Yr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(_o,{children:[(0,Q.jsx)(vo,{disabled:S,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(yo,{disabled:S||!c.trim()||T&&v.length===0,onClick:()=>void ne(),type:`button`,children:i(S?`compressing`:`compress`)})]})]})}),document.body)}var co=W(Li)`
    width: min(490px, 100%);
    padding: 18px;
`,lo=W(Ii)`
    margin: 0 0 18px;
`,uo=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,fo=W.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,po=W(y)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mo=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,ho=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,go=W.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_o=W(Ri)`
    margin-top: 20px;
`,vo=W(ze)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yo=W(Se)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bo({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=U(),c=(0,X.useRef)(null);if(to({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?D:ze;return(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(xo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:t}),(0,Q.jsx)(So,{children:n}),(0,Q.jsxs)(Ri,{children:[(0,Q.jsx)(ze,{onClick:o,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var xo=W(Li)`
    width: min(420px, 100%);
`,So=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Co({title:t,initial:n,confirmLabel:r,colors:i,initialColor:a,onCancel:o,onConfirm:s}){let c=U(),[l,u]=(0,X.useState)(n),[d,f]=(0,X.useState)(a??i?.[0]?.value),p=(0,X.useRef)(null);to({onCancel:o,initialFocus:p,stopOtherKeys:!1}),(0,X.useEffect)(()=>{p.current?.select()},[]);let m=()=>{let e=l.trim();e.length>0&&s(e,d)};return(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,Q.jsxs)(wo,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(To,{as:`h3`,children:t}),(0,Q.jsx)(Eo,{"aria-label":t,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),m())},ref:p,value:l}),i&&i.length>0&&(0,Q.jsx)(Do,{children:i.map(e=>(0,Q.jsx)(Oo,{"aria-label":e.label,"aria-pressed":e.value===d,$active:e.value===d,$color:e.value,onClick:()=>f(e.value),title:e.label,type:`button`},e.value))}),(0,Q.jsxs)(ko,{children:[(0,Q.jsx)(e,{onClick:o,type:`button`,children:c(`cancel`)}),(0,Q.jsx)(Ao,{disabled:l.trim().length===0,onClick:m,type:`button`,children:r})]})]})}),document.body)}var wo=W(Li)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,To=W(Ii)`
    margin-bottom: 14px;
    font-size: 13px;
`,Eo=W(x)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Do=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,Oo=W.button`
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
`,ko=W(Ri)`
    margin-top: 18px;
`,Ao=W(Se)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function jo({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=U(),o=(0,X.useRef)(null);return to({onCancel:r,initialFocus:o}),(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,Q.jsxs)(No,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:a(`the_program_is_running`)}),(0,Q.jsx)(Po,{children:t}),(0,Q.jsx)(Fo,{children:e.map(e=>(0,Q.jsx)(Mo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(Ri,{children:[(0,Q.jsx)(ze,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,Q.jsx)(D,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Mo({program:e,title:t}){let n=or(e.path,!1,!0);return(0,Q.jsxs)(Io,{title:e.path,children:[(0,Q.jsx)(Lo,{children:n?(0,Q.jsx)(Ro,{alt:``,src:n}):(0,Q.jsx)(zo,{})}),(0,Q.jsxs)(Bo,{children:[(0,Q.jsx)(Vo,{children:e.name}),(0,Q.jsx)(Ho,{children:t})]})]})}var No=W(Li)`
    width: min(520px, 100%);
`,Po=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Fo=W.div`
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
`,Io=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,Lo=W.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Ro=W.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,zo=W.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Bo=W.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Vo=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ho=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`;function Uo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Wo=W.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,Go=W(Wo)`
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
`,Ko=W.button`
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
`,qo=W.div`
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
`,Jo=W.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,Yo=W.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,Xo=W.button`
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
`,Zo=W.div`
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
`,Qo=W.span`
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
`;function $o({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,Q.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function es({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function ts({src:e,autoplay:t}){let n=U(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(!1);(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]);let h=()=>{let e=r.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return p?(0,Q.jsxs)(Zo,{children:[(0,Q.jsx)(rs,{"aria-hidden":!0,children:(0,Q.jsx)(Pt,{size:76})}),(0,Q.jsx)(Qo,{children:n(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(ns,{onClick:h,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,Q.jsx)(`audio`,{autoPlay:t,onCanPlay:e=>{t&&!i.current&&(i.current=!0,e.currentTarget.play().catch(()=>void 0))},onDurationChange:e=>u(e.currentTarget.duration||0),onEnded:()=>{o(!1),f(l)},onError:e=>{e.currentTarget.error?.code!==1&&m(!0)},onLoadedMetadata:e=>{u(e.currentTarget.duration||0),f(e.currentTarget.currentTime)},onPause:()=>o(!1),onPlay:()=>o(!0),onTimeUpdate:e=>f(e.currentTarget.currentTime),preload:`metadata`,ref:r,src:e},e),(0,Q.jsx)(rs,{"aria-hidden":!0,children:(0,Q.jsx)(Pt,{size:76})}),(0,Q.jsx)(Ko,{$play:!a,$visible:!a||s,"aria-label":n(a?`pause`:`play`),onClick:e=>{e.stopPropagation(),h()},title:n(a?`pause`:`play`),type:`button`,children:a?(0,Q.jsx)(Et,{size:24}):(0,Q.jsx)(_t,{size:28})}),(0,Q.jsxs)(qo,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Jo,{children:[(0,Q.jsx)(`span`,{children:Uo(d)}),(0,Q.jsx)(`span`,{children:Uo(l)})]}),(0,Q.jsx)(he,{$fill:me(d,0,l||0),"aria-label":n(`seek`),max:l||0,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l||0)})]})]})}var ns=W(Wo)`
    cursor: pointer;
`,rs=W.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,is=.08,as=24;function os({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=U(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(n),[_,v]=(0,X.useState)(!1),y=(0,X.useRef)(null),b=(0,X.useRef)(null),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(!1),w=(0,X.useRef)(!1),ee=(0,X.useRef)(!1),T=(0,X.useRef)(0),te=(0,X.useRef)(r),E=(0,X.useRef)(n),ne=(0,X.useRef)(null),re=(0,X.useRef)(null),ie=(0,X.useRef)([]),ae=(0,X.useRef)(0),D=(0,X.useRef)(null),oe=(0,X.useRef)(!1),O=(0,X.useRef)([]),se=(0,X.useRef)(null),ce=(0,X.useRef)(0);te.current=r;let k=()=>{O.current=[],se.current=null;let e=ie.current;ie.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}ae.current=0},le=()=>{let e=ne.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=+!!E.current,t.connect(e.destination),ne.current=e,re.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},A=(e,t)=>{if(!E.current||e.length===0)return;let n=le(),r=re.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+is,ae.current);a.start(o),ae.current=o+i.duration,ie.current.push(a),a.onended=()=>{ie.current=ie.current.filter(e=>e!==a)}},j=e=>{if(!E.current)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}A(r,i)},ue=e=>{oe.current=!0,se.current=null;let t=D.current;D.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...O.current]:O.current;O.current=[];for(let e of n)j(e.buffer)},de=()=>{let e=D.current;if(!e||se.current)return;let t=O.current.shift();if(!t)return;let n=++ce.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),se.current={id:n,ptsMs:t.ptsMs}}catch{ue(t)}},fe=e=>{let t=se.current;t&&t.id===e.id&&(se.current=null,A(e.left,e.right),de())},pe=()=>{if(oe.current)return null;if(D.current)return D.current;if(typeof Worker>`u`)return oe.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return oe.current=!0,null}return e.onmessage=e=>fe(e.data),e.onerror=()=>ue(),D.current=e,e},M=(e,t)=>{if(!E.current)return;if(!pe()){j(e);return}let n=O.current;n.length>=as&&n.shift(),n.push({buffer:e,ptsMs:t}),de()},ge=e=>{let t=x.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}};(0,X.useEffect)(()=>{E.current=n,g(n);let e=re.current;e&&(e.gain.value=+!!n),n||k()},[e,n]),(0,X.useEffect)(()=>()=>{let e=D.current;D.current=null,O.current=[],se.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),v(!1),C.current=!1,w.current=!1,ee.current=!1,T.current=0,S.current=null,k();let n=()=>x.current,r=y.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||w.current)return;w.current=!0,c(!1),o(`error`),k();let e=x.current;if(x.current=null,e)try{e.close()}catch{}},l=0,d=null,p=null,h=()=>{l=0;let e=d;if(d=null,!t||!e)return;let n=new DataView(e.buffer),r=n.getInt32(9,!0),i=n.getInt32(13,!0),a=r*i*4;if(r<=0||i<=0||e.buffer.byteLength<17+a)return;let o=b.current;if(!o)return;(o.width!==r||o.height!==i)&&(o.width=r,o.height=i,S.current=new ImageData(r,i));let s=S.current??=new ImageData(r,i);s.data.set(new Uint8Array(e.buffer,17,a)),p??=o.getContext(`2d`),p?.putImageData(s,0,0),C.current||(C.current=!0,v(!0)),m(e.ptsMs/1e3)},g=e=>{if(e.byteLength<3)return;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<17)return;d={buffer:e,ptsMs:Number(t.getBigInt64(1,!0))},l===0&&(l=requestAnimationFrame(h))}else if(n===2){if(e.byteLength<13)return;let n=t.getInt32(9,!0);if(n<=0||e.byteLength<13+n)return;M(e.slice(13,13+n),Number(t.getBigInt64(1,!0)))}},_=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=b.current;r&&e>0&&n>0&&(r.width=e,r.height=n,S.current=new ImageData(e,n));let i=typeof t.duration==`number`&&Number.isFinite(t.duration)?t.duration:0;T.current=i,f(i),o(`ready`),te.current&&(ee.current=!1,le(),ge({type:`play`}),c(!0));break}case`end`:ee.current=!0,c(!1),m(T.current),k();break;case`error`:s()}};return(async()=>{let n=await yn();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,x.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?_(e.data):e.data instanceof ArrayBuffer&&g(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,l!==0&&(cancelAnimationFrame(l),l=0),d=null;let e=n();if(x.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}k();let r=ne.current;ne.current=null,re.current=null,r&&r.close().catch(()=>void 0)}},[e]);let _e=()=>{a===`ready`&&(s?(c(!1),ge({type:`pause`}),k()):(ee.current&&(ee.current=!1,m(0),ge({type:`seek`,t:0})),le(),ge({type:`play`}),c(!0)))},ve=()=>{let e=!h;E.current=e,g(e);let t=re.current;t&&(t.gain.value=+!!e),e?le():k()},ye=e=>{if(a!==`ready`)return;let t=Math.max(0,Math.min(e,d||e));ee.current=!1,m(t),k(),ge({type:`seek`,t})};return a===`error`?(0,Q.jsxs)(Zo,{children:[t?(0,Q.jsx)(`img`,{alt:``,src:t}):(0,Q.jsx)(V,{size:64}),(0,Q.jsx)(Qo,{children:i(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(Go,{onClick:_e,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:y,children:[!_&&(t?(0,Q.jsx)(Zo,{children:(0,Q.jsx)(`img`,{alt:``,src:t})}):(0,Q.jsx)(V,{size:64})),(0,Q.jsx)(`canvas`,{ref:b}),a===`ready`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ko,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),_e()},title:i(`play`),type:`button`,children:(0,Q.jsx)(_t,{size:28})}),(0,Q.jsxs)(qo,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Jo,{children:[(0,Q.jsx)(`span`,{children:Uo(p)}),(0,Q.jsx)(`span`,{children:Uo(d)})]}),(0,Q.jsxs)(Yo,{children:[(0,Q.jsx)(he,{$fill:me(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>ye(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,Q.jsx)(Xo,{"aria-label":i(h?`mute`:`unmute`),onClick:e=>{e.stopPropagation(),ve()},title:i(h?`mute`:`unmute`),type:`button`,children:h?(0,Q.jsx)($o,{size:15}):(0,Q.jsx)(es,{size:15})})]})]})]})]})}var ss=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),cs=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),ls=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),us=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),ds=new Set([...ls,...us]),fs=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ps({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,videoAudio:a,videoAutoplay:o,selectionNote:s,emptyNote:c}){let l=U(),u=(0,X.useSyncExternalStore)(Mn,jn,jn)?.previewAudioAutoplay??!1,[d,f]=(0,X.useState)(null),[p,m]=(0,X.useState)(a),[h,g]=(0,X.useState)(!1),[_,v]=(0,X.useState)(!1),[y,b]=(0,X.useState)(0),[x,S]=(0,X.useState)(0),[C,w]=(0,X.useState)(null),[ee,T]=(0,X.useState)(!1),[te,ne]=(0,X.useState)(!1),re=(0,X.useRef)(null),ie=(0,X.useRef)(null),ae=(0,X.useRef)(null),D=(0,X.useRef)(null),oe=(0,X.useRef)(n);oe.current=n;let O=(0,X.useRef)(r);O.current=r;let[se,ce]=(0,X.useState)(()=>{let e=xi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{ae.current?.frame&&cancelAnimationFrame(ae.current.frame),D.current?.frame&&cancelAnimationFrame(D.current.frame),ae.current=null,D.current=null},[]);let k=i?e?.path??null:null,le=tr(k),A=k?E(k)?le:k:null,j=e?ms(e.name):``,ue=!!e&&!e.isDirectory&&ss.has(j),de=!!e&&!e.isDirectory&&cs.has(j),fe=!!e&&!e.isDirectory&&ds.has(j),pe=!!e&&!e.isDirectory&&fs.has(j),M=!!e&&!e.isDirectory&&j===`pdf`,ge=Bn(ue?A:null,512,e?.modified??0),_e=fe&&ls.has(j),ve=Bn(fe&&!_e?A:null,1024,e?.modified??0),ye=Zn(_e?A:null,e?.modified??0,j),be=Zn(ue||de?A:null,e?.modified??0,j),N=cr(M?A:null,e?.modified??0),xe=or(!ue&&!de&&!fe&&!pe&&!M?A:null,e?.isDirectory??!1);if((0,X.useEffect)(()=>{f(null),g(!1),v(!1),b(0),S(0)},[be]),(0,X.useEffect)(()=>{f(null),m(a),ne(!1)},[k,a]),(0,X.useEffect)(()=>{if(!A||!pe){w(null),T(!1);return}let e=!0;return T(!0),w(null),kn(A).then(t=>{e&&(w(t),T(!1))},()=>{e&&(w({text:null,truncated:!1,error:l(`could_not_read_this_file`)}),T(!1))}),()=>{e=!1}},[A,pe]),!e&&!c)return null;let Se=()=>{n(320),r?.(320)},P=e=>{let n=ie.current?.getBoundingClientRect().width??t;ae.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ce=e=>{let t=ae.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,oe.current(t.latest))})))},we=e=>{let t=ae.current;ae.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,oe.current(t.latest)),t.moved&&O.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Te=e=>{D.current={y:e.clientY,height:se,latest:se,applied:se,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ee=e=>{let t=D.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,ce(t.latest))})))},De=e=>{let t=D.current;D.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,ce(t.latest)),t.moved&&wi(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(hs,{$open:i,children:[i&&(0,Q.jsx)(gs,{onPointerDown:P,onPointerMove:Ce,onPointerUp:we,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(_s,{$open:i,ref:ie,style:{width:i?t:0},children:(0,Q.jsxs)(vs,{children:[(0,Q.jsx)(st,{size:56}),(0,Q.jsx)(`span`,{children:c})]})})]});let Oe=()=>{let e=re.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(hs,{$open:i,children:[i&&(0,Q.jsx)(gs,{onPointerDown:P,onPointerMove:Ce,onPointerUp:we,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(_s,{$open:i,ref:ie,style:{width:i?t:0},children:[(0,Q.jsx)(ys,{style:{height:se},children:ue?be?d===be?(0,Q.jsx)(os,{path:A,poster:ge,videoAudio:a,videoAutoplay:o},be):(0,Q.jsxs)(Go,{onPointerEnter:()=>v(!0),onPointerLeave:()=>v(!1),children:[(0,Q.jsx)(`video`,{autoPlay:o,controls:!1,muted:!p,onClick:Oe,onDurationChange:e=>b(e.currentTarget.duration||0),onError:e=>{e.currentTarget.error?.code!==1&&f(be)},onLoadedMetadata:e=>{e.currentTarget.muted=!p,b(e.currentTarget.duration||0),S(e.currentTarget.currentTime)},onPause:()=>g(!1),onPlay:()=>g(!0),onTimeUpdate:e=>S(e.currentTarget.currentTime),playsInline:!0,poster:ge??void 0,preload:`metadata`,ref:re,src:be},be),(0,Q.jsx)(Ko,{$play:!0,$visible:!h,onClick:Oe,title:l(`play`),type:`button`,children:(0,Q.jsx)(_t,{size:28})}),(0,Q.jsxs)(qo,{$visible:_,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(Jo,{children:[(0,Q.jsx)(`span`,{children:Uo(x)}),(0,Q.jsx)(`span`,{children:Uo(y)})]}),(0,Q.jsxs)(Yo,{children:[(0,Q.jsx)(he,{$fill:me(x,0,y||0),"aria-label":l(`seek`),max:y||0,min:0,onChange:e=>{let t=re.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,S(n)},step:.1,type:`range`,value:Math.min(x,y||0)}),(0,Q.jsx)(Xo,{"aria-label":l(p?`mute`:`unmute`),onClick:()=>{let e=re.current,t=!p;e&&(e.muted=!t),m(t)},title:l(p?`mute`:`unmute`),type:`button`,children:p?(0,Q.jsx)($o,{size:15}):(0,Q.jsx)(es,{size:15})})]})]})]}):ge?(0,Q.jsx)(`img`,{alt:``,src:ge}):(0,Q.jsx)(V,{size:64}):de?be?(0,Q.jsx)(ts,{autoplay:u,src:be}):(0,Q.jsx)(V,{size:64}):fe&&(ye??ve)?(0,Q.jsx)(bs,{children:(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ye??ve})}):M&&N&&!te?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ne(!0),src:N}):M?(0,Q.jsx)(V,{size:64}):pe?(0,Q.jsx)(Ss,{children:ee||!C?(0,Q.jsx)(ws,{children:l(`loading`)}):C.error?(0,Q.jsx)(ws,{children:C.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Cs,{children:C.text}),C.truncated&&(0,Q.jsx)(ws,{children:l(`showing_the_first_256_kb`)})]})}):xe?(0,Q.jsx)(`img`,{alt:``,src:xe}):e.isDirectory?(0,Q.jsx)(st,{size:64}):(0,Q.jsx)(V,{size:64})}),(0,Q.jsx)(xs,{onDoubleClick:()=>{ce(210),wi(`yafm.preview.media.height`,210)},onPointerDown:Te,onPointerMove:Ee,onPointerUp:De,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Ts,{children:[(0,Q.jsx)(Es,{title:e.path,children:e.name}),s&&(0,Q.jsx)(Ds,{children:s}),(0,Q.jsx)(Os,{children:e.fields.map(e=>(0,Q.jsxs)(ks,{children:[(0,Q.jsx)(As,{children:e.label}),(0,Q.jsx)(js,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)($,{value:e.time})})]},e.label))})]})]})]})}function ms(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var hs=W.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,gs=W.div`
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
`,_s=W.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Ut}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,vs=W.div`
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
`,ys=W.div`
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
`,bs=W.div`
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
`,xs=W.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Ss=W.div`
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
`,Cs=W.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ws=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Ts=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Es=W.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Ds=W.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Os=W.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,ks=W.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,As=W.span`
    color: var(--text-muted);
`,js=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function Ms({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=zn(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&_i[e.icon]?(0,Q.jsx)(Q.Fragment,{children:_i[e.icon](t)}):(0,Q.jsx)(st,{size:t})}var Ns=`yafm.colors.saved`,Ps=`yafm.colors.history`,Fs=24,Is=16,Ls=0,Rs=new Set;function zs(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Bs(e,t){let n=Ti(e),r=new Set,i=[];for(let e of n??[]){let n=zs(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function Vs(){return Bs(Ns,Fs)}function Hs(){return Bs(Ps,Is)}function Us(){Ls+=1;for(let e of Rs)e()}function Ws(e){let t=zs(e);if(!t)return;let n=[t,...Hs().filter(e=>e!==t)].slice(0,Is);yi(Ps,n),Us()}function Gs(e){let t=zs(e);if(!t)return;let n=[t,...Vs().filter(e=>e!==t)].slice(0,Fs);yi(Ns,n),Us()}function Ks(e){let t=zs(e);t&&(yi(Ns,Vs().filter(e=>e!==t)),Us())}function qs(e){return Rs.add(e),()=>{Rs.delete(e)}}function Js(){let e=(0,X.useSyncExternalStore)(qs,()=>Ls);return(0,X.useMemo)(()=>({saved:Vs(),history:Hs()}),[e])}function Ys(e){let t=zs(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Xs({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Zs({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Qs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function $s({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=U(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=Ys(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>Zs(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=Js(),C=Xs(Qs(_)),w=Qs(_),[ee,T]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),te=(0,X.useRef)(C);te.current=C;let E=(0,X.useCallback)(()=>{p(!1),d.current&&=(Ws(te.current),!1)},[]),ne=e=>{v(e);let n=Xs(Qs(e));b(n),d.current=!0,t(n)},re=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ne(Zs({...w,[e]:n}))},ie=e=>T(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=Ys(e);t&&(v(Zs(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{T({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let ae=()=>{if(n)return;if(f){E();return}let t=Ys(e);t&&(v(Zs(t)),b(e)),p(!0)},D=(0,X.useRef)(0),oe=(0,X.useRef)(null),O=(0,X.useRef)(ne);O.current=ne;let se=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));O.current({h:n,s:i,v:a})},ce=e=>{oe.current={x:e.clientX,y:e.clientY,h:_.h},D.current===0&&(D.current=requestAnimationFrame(()=>{D.current=0;let e=oe.current;oe.current=null,e&&se(e.x,e.y,e.h)}))},k=()=>{D.current!==0&&(cancelAnimationFrame(D.current),D.current=0);let e=oe.current;oe.current=null,e&&se(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{D.current!==0&&cancelAnimationFrame(D.current),D.current=0,oe.current=null},[]);let le=e=>{let n=Ys(e);n&&(v(Zs(n)),b(e),te.current=e,d.current=!1,t(e),Ws(e),p(!1))},A=zs(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ec,{$variant:a,"aria-label":i??r,disabled:n,onClick:ae,ref:s,title:r,type:`button`,children:(0,Q.jsx)(tc,{$color:A})}),f&&m&&(0,eo.createPortal)((0,Q.jsxs)(nc,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(rc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,ce(e)},onPointerMove:e=>{u.current&&ce(e)},onPointerUp:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,k(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(ic,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:A}})}),(0,Q.jsx)(ac,{$fill:me(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ne({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(oc,{children:[(0,Q.jsx)(sc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=zs(n),i=r?Ys(r):null;i&&(v(Zs(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(fc,{onClick:()=>Gs(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(Qe,{size:11})})]}),(0,Q.jsx)(cc,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(lc,{children:[(0,Q.jsx)(uc,{children:e.toUpperCase()}),(0,Q.jsx)(dc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ie(e),onChange:t=>re(e,t.target.value),value:ee[e]})]},e))}),x.length>0&&(0,Q.jsxs)(pc,{children:[(0,Q.jsx)(mc,{children:o(`saved_colors`)}),(0,Q.jsx)(hc,{children:x.map(e=>(0,Q.jsxs)(gc,{children:[(0,Q.jsx)(_c,{$color:e,onClick:()=>le(e),title:e,type:`button`}),(0,Q.jsx)(vc,{onClick:t=>{t.stopPropagation(),Ks(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(nt,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(pc,{children:[(0,Q.jsx)(mc,{children:o(`color_history`)}),(0,Q.jsx)(hc,{children:S.map(e=>(0,Q.jsx)(_c,{$color:e,onClick:()=>le(e),title:e,type:`button`},e))})]})]}),document.body)]})}var ec=W.button`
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
`,tc=W.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,nc=W.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${rn}
    ${un}
`,rc=W.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,ic=W.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,ac=W(he)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,oc=W.div`
    display: flex;
    gap: 5px;
`,sc=W(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,cc=W.div`
    display: flex;
    gap: 5px;
`,lc=W.label`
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
`,uc=W.span`
    color: var(--text-muted);
    font-size: 9px;
`,dc=W.input`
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
`,fc=W.button`    display: grid;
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
`,pc=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,mc=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,hc=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,gc=W.div`
    position: relative;
`,_c=W.button`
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
`,vc=W.button`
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

    ${gc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,yc=`#64748b`;function bc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function xc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=U(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);Ce(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,eo.createPortal)((0,Q.jsxs)(Sc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(Cc,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(wc,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:11})})]}),(0,Q.jsxs)(Tc,{children:[p.length===0&&(0,Q.jsx)(Oc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Ec,{children:[(0,Q.jsx)($s,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(Dc,{$color:t,$ink:bc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)($e,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(kc,{children:[(0,Q.jsx)($s,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(Ac,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(jc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Sc=W.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${un}
`,Cc=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,wc=W.button`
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
`,Tc=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Ec=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Dc=W.button`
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
`,Oc=W.span`
    font-size: 11px;
    color: var(--text-muted);
`,kc=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Ac=W(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,jc=W.button`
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
`;function Mc({path:e,name:t,isDirectory:n,size:r=18}){let i=or(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(st,{size:r}):(0,Q.jsx)(Qr,{name:ei(t),size:r})}var Nc=`application/x-yafm-paths`,Pc=[Nc,`text/uri-list`];function Fc(e){return e?.types.some(e=>Pc.includes(e.toLowerCase()))??!1}function Ic(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Nc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(Rc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var Lc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function Rc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return Lc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function zc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Bc(e,t,n=!0){e.dataTransfer.setData(Nc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(zc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function Vc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:a,currentDirectory:o,onPosition:s,onPositionCommit:c,onAdd:l,onRemove:u,onClear:d,onClose:f,onCopyToClipboard:p,onTransfer:m}){let h=U(),[g,_]=(0,X.useState)(()=>new Set),[v,y]=(0,X.useState)(!1),b=(0,X.useRef)(null),x=(0,X.useRef)(0),S=(0,X.useRef)(null),C=(0,X.useMemo)(()=>e.filter(e=>g.has(e.path)),[e,g]),w=(0,X.useMemo)(()=>t.filter(e=>g.has(e.path)),[t,g]),ee=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=ee.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Fc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Ic(t);n.length!==0&&(t.preventDefault(),l(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,l]),(0,X.useEffect)(()=>()=>{x.current!==0&&cancelAnimationFrame(x.current),x.current=0,S.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),te=T.size>0&&[...T].every(e=>g.has(e)),E=T.size,ne=e=>{_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},re=()=>{_(te?new Set:T)},ie=e=>{b.current={x:e.clientX,y:e.clientY,left:a.x,top:a.y},e.currentTarget.setPointerCapture(e.pointerId),y(!0)},ae=e=>{let t=b.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));S.current={x:n,y:r},x.current===0&&(x.current=requestAnimationFrame(()=>{x.current=0,S.current&&s(S.current)}))},D=e=>{if(b.current){if(b.current=null,x.current!==0&&(cancelAnimationFrame(x.current),x.current=0),S.current){let e=S.current;S.current=null,s(e),c?.(e)}y(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},oe=()=>{let e=C.map(e=>e.path);e.length!==0&&(u(e),_(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},O=()=>{let e=C.map(e=>e.path);e.length!==0&&p(e)},se=()=>{let e=new Map;for(let t of C)e.set(t.path,!0);for(let t of w)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&m(t,o,!0),r.length>0&&m(r,o,!1),_(new Set)},ce=(e,t)=>{let n=g.has(e.path);return(0,Q.jsxs)(Qc,{$checked:n,draggable:!0,onClick:()=>ne(e.path),onDragStart:r=>{Bc(r,n&&g.size>0?[...new Set([...C,...w].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,Q.jsx)($c,{$checked:n,onClick:t=>{t.stopPropagation(),ne(e.path)},type:`button`,children:n&&(0,Q.jsx)($e,{size:8})}),(0,Q.jsx)(Mc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,Q.jsxs)(el,{children:[(0,Q.jsx)(tl,{children:e.name}),(0,Q.jsx)(nl,{children:i(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},k=e=>{Fc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(Hc,{$dragging:v,"data-tray":`true`,ref:ee,style:{left:a.x,top:a.y},onDragEnter:k,onDragOver:k,onDrop:e=>{let{paths:t}=Ic(e);t.length>0&&(e.preventDefault(),l(t))},children:[(0,Q.jsxs)(Uc,{onPointerDown:ie,onPointerMove:ae,onPointerUp:D,children:[(0,Q.jsxs)(Wc,{children:[(0,Q.jsx)(nn,{size:12}),h(`tray`),(0,Q.jsx)(De,{filled:!0,padding:`0 5px`,tone:`count`,children:E})]}),(0,Q.jsxs)(Gc,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(Kc,{onClick:re,title:h(te?`select_none`:`select_all`),type:`button`,children:h(te?`none`:`all`)}),(0,Q.jsx)(Kc,{onClick:d,title:h(`remove_everything_from_the_tray`),type:`button`,children:h(`clear`)}),(0,Q.jsx)(qc,{onClick:f,title:h(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]})]}),(0,Q.jsxs)(Jc,{children:[(0,Q.jsxs)(Xc,{children:[h(`in_this_app`),(0,Q.jsx)(De,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,Q.jsx)(Yc,{children:h(`drag_files_or_folders_here`)}),e.map(e=>ce(e,!0)),t.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Xc,{$clipboard:!0,children:[h(`clipboard`),(0,Q.jsx)(De,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,Q.jsx)(Zc,{children:h(`cut`)})]}),t.map(e=>ce(e,n))]})]}),(0,Q.jsxs)(rl,{children:[(0,Q.jsx)(il,{$plain:!0,disabled:C.length===0,onClick:O,title:h(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:h(`to_clipboard`)}),(0,Q.jsx)(il,{disabled:g.size===0||!o,onClick:se,type:`button`,children:h(`move_here`)}),(0,Q.jsx)(il,{$danger:!0,disabled:C.length===0,onClick:oe,type:`button`,children:h(`remove`)})]})]})}var Hc=W.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${rn}
    ${un}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Uc=W.div`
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
`,Wc=W.span`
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
`,Gc=W.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,Kc=W.button`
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
`,qc=W.button`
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
`,Jc=W.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Yc=W.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Xc=W.div`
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
`,Zc=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Qc=W.div`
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
`,$c=W.button`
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
`,el=W.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,tl=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,nl=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,rl=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,il=W.button`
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
`,al=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function ol(e,t){return Si(e,t)}function sl(e,t){return!!e&&(t===`modified`||t===`created`)}function cl(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function ll(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:al.compare(String(t),String(r));return i?-a:a}function ul(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function dl(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function fl(e){return{labels:e.labels,fields:dl(e)}}function pl(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function ml(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!ol(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(sl(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=cl(t,o,n.sort));s.sort((t,r)=>ll(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function hl(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!ol(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(sl(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=cl(t,r,i.sort)}for(let e of l)d[e]=cl(t,e,i.sort);l.sort((e,t)=>ll(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];ll(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function gl(e,t){return e.isDirectory?ba(t,e.fullPath,e.name):e.name}function _l(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return vl(a,e,0,e.length,t,n,r,i),a}function vl(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ba(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Sa(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function yl(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=gl(e[r],t);return n}function bl(e,t,n,r,i){for(let a=n;a<r;a++)e.push(gl(t[a],i))}var xl=null,Sl=!1,Cl=1,wl=new Map;function Tl(){return!Sl&&typeof Worker<`u`}function El(){Sl=!0;let e=xl;if(xl=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...wl.values()];wl.clear();for(let e of t)e.onFailed()}function Dl(){if(xl)return xl;if(Sl||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CR0E55-Z.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=wl.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(wl.delete(t.client),n.onFailed()))},e.onerror=()=>El(),e.onmessageerror=()=>El(),xl=e,e}catch{return Sl=!0,null}}function Ol(e,t){if(!Dl())return null;let n=Cl++;wl.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{xl?.postMessage(e)}catch{El()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,wl.delete(n),xl)){let e={type:`dispose`,client:n};try{xl.postMessage(e)}catch{}}}}}var kl=200,Al=3e3,jl=new Set,Ml={},Nl=`yafm.columnWidths`,Pl=64,Fl=720,Il=160;function Ll({listing:e,loading:t,error:r,find:i=bi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:g,onSelectEntry:_,onOpenExternally:v,showCheckboxes:y=!0,openOnSingleClick:b=!1,shortcuts:x=oi(),enableShortcuts:S=!0,refreshToken:C=0,onRefresh:w,onRename:T,onClipboardChanged:E,cutPaths:ae=jl,onTransfer:D,onAddToTray:oe,platform:O,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onPaste:pe,confirmDelete:me=!1,previewVideoAudio:M=!1,previewVideoAutoplay:he=!1,showDetails:ge=!0,onPreviewInfo:_e,onActivate:ve,groupOf:ye,onGridScroll:N,gridFooter:xe,allowBackgroundMenu:Se=!0,readOnly:P=!1,onSelectionChange:Ce,onSelectionCountChange:we,selectionMenuRequest:Te,selectionMenuId:Ee,singleSelect:De=!1,pendingRename:Ae=null,pendingRenameToken:je=0,selectMatchesToken:Me=0,selectRequest:Ne=null,onLoadMore:Pe,onLoadRest:Fe,onEnsureComplete:Ie,busyPaths:F=Ml}){let I=U(),Le=va(),Re=(0,X.useRef)(null),ze=(0,X.useRef)(null),Be=(0,X.useRef)(null),Ve=(0,X.useRef)(0),He=(0,X.useRef)(null),Ue=(0,X.useRef)(null),Ge=(0,X.useRef)(0),Ke=(0,X.useRef)(null),[qe,Je]=(0,X.useState)({top:0,height:640}),R=(0,X.useRef)(null),Ye=(0,X.useRef)(!1),Xe=(0,X.useRef)(!1),Ze=(0,X.useRef)(null),Qe=(0,X.useRef)(null),[et,z]=(0,X.useState)(null),tt=be(l,u),[nt,rt]=(0,X.useState)(kl),[it,at]=(0,X.useState)(()=>new Set),[ot,st]=(0,X.useState)(()=>Ti(Nl)??{}),ct=(0,X.useRef)(it),lt=(0,X.useRef)([]);ct.current=it,(0,X.useEffect)(()=>Ce?.([...it]),[it,Ce]),(0,X.useEffect)(()=>we?.(it.size),[it,we]),(0,X.useEffect)(()=>{let e=Te;if(!e||e.token===ft.current)return;ft.current=e.token;let t=[...ct.current].filter(e=>!ha(F,e));t.length!==0&&(dt({x:e.x,y:e.y,paths:t,background:!1}),Ir().then(kt,()=>kt(!1)))},[F,Te]);let[ut,dt]=(0,X.useState)(null),ft=(0,X.useRef)(0),[pt,mt]=(0,X.useState)(null),[ht,gt]=(0,X.useState)(null),[_t,vt]=(0,X.useState)(null),[yt,bt]=(0,X.useState)(null),xt=(0,X.useRef)(yt);xt.current=yt;let St=(0,X.useRef)(0),Ct=(0,X.useRef)(ve);Ct.current=ve;let[wt,Tt]=(0,X.useState)(()=>{let e=xi(`yafm.preview.width`,320);return e>=220?e:320}),Et=(0,X.useCallback)(e=>{Tt(e)},[]),Dt=(0,X.useCallback)(e=>{wi(`yafm.preview.width`,e)},[]),[Ot,kt]=(0,X.useState)(!1),At=(0,X.useCallback)((e,t)=>{let n=[...ct.current];n.length!==0&&(dt({x:e,y:t,paths:n,background:!1}),Ir().then(kt,()=>kt(!1)))},[]);(0,X.useEffect)(()=>{if(Ee)return Ai(Ee,it.size>0?At:null),()=>Ai(Ee,null)},[Ee,it,At]),(0,X.useEffect)(()=>{at(new Set),bt(null),dt(null),R.current=null},[e?.path]),(0,X.useEffect)(()=>{at(new Set),bt(null),R.current=null},[C]);let jt=i.query.length>0,Mt=(0,X.useMemo)(()=>L.filter(e=>s.columns?.includes(e.id)),[s.columns]),Nt=s.columns?.includes(`linkTarget`)??!1,Pt=(0,X.useCallback)(e=>Math.min(Fl,Math.max(Pl,ot[e.id]??e.width)),[ot]),Ft=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${Mt.map(e=>`${Pt(e)}px`).join(` `)}`.trim(),[Mt,Pt]),It=(0,X.useRef)(null),Lt=(0,X.useRef)(null),Rt=()=>Math.floor(Lt.current?.getBoundingClientRect().width??Il),zt=e=>{let t=Mt[0];t&&(e.preventDefault(),e.stopPropagation(),It.current={left:{id:t.id,start:Pt(t)},startX:e.clientX,nameStart:Rt()})},Bt=(e,t)=>{let n=Mt[t],r=Mt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),It.current={left:{id:n.id,start:Pt(n)},right:{id:r.id,start:Pt(r)},startX:e.clientX,nameStart:0})},Vt=e=>st(t=>{let n={...t};return delete n[e],yi(Nl,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=It.current;if(!n)return;let r=t-n.startX;st(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Il),i=Math.min(Math.min(Fl,n.left.start+t),Math.max(Pl,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Fl,Math.max(Pl,n.left.start+r)),a=Math.min(Math.min(Fl,t-Pl),Math.max(Math.max(Pl,t-Fl),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{It.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{It.current&&(e!==0&&(cancelAnimationFrame(e),n()),It.current=null,st(e=>(yi(Nl,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>st(()=>(yi(Nl,{}),{}));return window.addEventListener(We,e),()=>window.removeEventListener(We,e)},[]);let Ht=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Ut=i?.mode??`dim`,Wt=(0,X.useDeferredValue)(Ht),Gt=(0,X.useMemo)(()=>({searching:jt,query:Wt,mode:Ut,sort:s.sort,descending:s.sortDescending,ordered:e?.ordered??!1}),[jt,Wt,Ut,s.sort,s.sortDescending,e?.ordered]),Kt=(0,X.useMemo)(()=>ul(Gt),[Gt]),[qt,Jt]=(0,X.useState)(!1),[Yt,B]=(0,X.useState)(null),Xt=(0,X.useRef)(null),Zt=(0,X.useRef)(0),Qt=(0,X.useRef)(``),$t=(0,X.useRef)(null),en=(0,X.useRef)(0),tn=(0,X.useRef)(null),nn=(e?.entries.length??0)>8e3&&!qt&&Tl(),V=(0,X.useMemo)(()=>{if(!e)return null;let t=s.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,Le,I],r=tn.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),a=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&a&&(!t||r.types))return e.entries.length>r.entries.length&&vl(r.data,e.entries,r.entries.length,e.entries.length,e,Le,I,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let o=t||(r?.types??!1),c=_l(e.entries,e,Le,I,o),l=++en.current;return tn.current={shape:n,entries:e.entries,data:c,generation:l,types:o},{data:c,generation:l,count:e.entries.length,types:o}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,s.sort===`type`,Le,I]),rn=(0,X.useRef)(V);rn.current=V,(0,X.useEffect)(()=>{if(!nn||Xt.current)return;let e=Ol(e=>{e.generation===rn.current?.generation&&e.request===Zt.current&&B({...e,specKey:Qt.current})},()=>Jt(!0));e?(Xt.current=e,$t.current=null,B(null)):Jt(!0)},[nn]),(0,X.useEffect)(()=>{let e=Xt.current;if(!nn||!e||!V)return;let t=$t.current;!t||t.generation!==V.generation?(e.snapshot(V.generation,fl(V.data)),$t.current={generation:V.generation,length:V.count}):t.length<V.count?(e.append(V.generation,pl(V.data,t.length,V.count)),$t.current={generation:V.generation,length:V.count}):t.length>V.count&&(e.snapshot(V.generation,fl(V.data)),$t.current={generation:V.generation,length:V.count})},[nn,V?.generation,V?.count]),(0,X.useEffect)(()=>{let e=Xt.current;if(!nn||!e||!V)return;let t=++Zt.current;Qt.current=Kt,e.query(V.generation,t,Gt)},[nn,V?.generation,V?.count,Gt,Kt]),(0,X.useEffect)(()=>()=>{Xt.current?.dispose(),Xt.current=null,$t.current=null},[]);let an=(0,X.useRef)(null),on=(0,X.useMemo)(()=>{if(!V||nn)return null;let e=an.current,t=V.data;if(e&&e.generation===V.generation&&e.specKey===Kt&&e.matched.length<=V.count){if(e.matched.length<V.count){let n=hl(t.labels,t,e,e.matched.length,Gt);return an.current={generation:V.generation,specKey:Kt,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=ml(t.labels,t,Gt);return an.current={generation:V.generation,specKey:Kt,order:n.order,matched:n.matched},n},[V,nn,Gt,Kt]),sn=nn&&!(Yt&&V&&Yt.generation===V.generation&&Yt.specKey===Kt&&Yt.matched.length===V.count),cn=(0,X.useRef)(null),ln=(0,X.useRef)(!1),H=(0,X.useMemo)(()=>{if(!e||!V)return ln.current=!1,[];let t=Yt,n=nn&&t!==null&&t.generation===V.generation&&t.specKey===Kt&&t.matched.length===V.count;if(nn&&!n){let t=cn.current,n=t!==null&&t.path===e.path&&t.entries.length<=e.entries.length&&(t.entries===e.entries||t.entries.length===0||t.entries[0]===e.entries[0]&&t.entries[t.entries.length-1]===e.entries[t.entries.length-1]);return ln.current=!n,n&&t?t.rows:[]}let r=nn?t===null?null:{order:t.order,matched:t.matched}:on;if(!r)return ln.current=!1,[];ln.current=!1;let i=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=e.repositories?new Set(e.repositories):null,o=[e.path,e.signature,e.tags,e.git,e.repositories,Le,ae,Gt.searching,Gt.query],s=(t,n)=>{let o=t.isDirectory?ya(Le,t.fullPath):void 0,s=o?.name||t.name;return{entry:t,place:o,label:s,ranges:Gt.searching&&r.matched[n]===1?Oi(s,Gt.query):null,tags:e.tags[t.name]??[],git:i?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(a?.has(t.name)??!1),cut:ae.has(t.fullPath)}},c=cn.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=e.entries.length&&(c.entries.length===0||c.entries[0]===e.entries[0]&&c.entries[c.entries.length-1]===e.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(e.entries.length),f=Array(r.order.length);for(let t=0;t<r.order.length;t++){let n=r.order[t],i=d[n];i||(i=s(e.entries[n],n),d[n]=i),f[t]=i}return cn.current={shape:o,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,Le,ae,Gt,Kt,V,nn,Yt,on]),un=ln.current,dn=t&&!e||un;lt.current=H,(0,X.useEffect)(()=>{Me!==0&&at(new Set(lt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Me]);let fn=Math.max(40,s.iconSize+20),W=(Pe!==void 0||Fe!==void 0)&&!jt?Math.max(H.length,e?.total??0):H.length,pn=Math.min(Math.max(0,Math.floor(qe.top/fn)-4),W),mn=Math.min(W,pn+Math.ceil(qe.height/fn)+10),hn=Math.min(mn,H.length),gn=(0,X.useMemo)(()=>H.slice(Math.min(pn,H.length),hn),[H,pn,hn]),_n=Math.max(0,mn-Math.max(pn,H.length));(0,X.useEffect)(()=>{sn||H.length===0||W<=H.length||(pn>=H.length?Fe?Fe():Pe?.():mn>=H.length&&Pe?.())},[Pe,Fe,H.length,W,pn,mn,sn]),(0,X.useEffect)(()=>{let e=Ue.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Je({top:0,height:e.clientHeight});let t=()=>Je(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,X.useEffect)(()=>{Je(e=>({...e,top:0})),Ue.current&&Ue.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(s.mode===`list`){let e=H.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ue.current;if(e<0||!t)return;let n=e*fn;(n<t.scrollTop||n+fn>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Re.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,s.mode,H,fn]);let[vn,yn]=(0,X.useState)({section:0,line:0}),[bn,xn]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),Sn=(0,X.useRef)(null),Cn=s.mode===`grid`,wn=(0,X.useMemo)(()=>{if(!Cn)return[];if(!ye)return Ni(H,Fi,e=>e.entry);let e=[];for(let t of H){let n=ye(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[H,Cn,ye]);(0,X.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:bn.margin;xn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Tn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Ze.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>Tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let En=(0,X.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,bn.columns),{header:n,gap:r,margin:i}=bn,a=0;return{items:wn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===wn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[wn,bn,s.gridSize]),Dn=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=En;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(vn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(vn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[En,vn]),On=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Ze.current,t=Sn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=$l(En,Math.max(0,r-e.clientHeight/2));yn(e=>e.section===i.section&&e.line===i.line?e:i)},[En.columns,En.tile,En.header,En.gap,En.margin]),(0,X.useLayoutEffect)(()=>{let e=On.current,t=Ze.current,n=Sn.current;if(On.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[vn]);let kn=(0,X.useRef)(0),An=(0,X.useCallback)(e=>{kn.current===0&&(kn.current=requestAnimationFrame(()=>{kn.current=0;let t=Sn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Dn;if(r<a-2||r+i*1.5>a+o){let e=$l(En,Math.max(0,r-i));yn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Pe?.()}))},[En,Dn,Pe]);(0,X.useEffect)(()=>()=>{Ge.current!==0&&cancelAnimationFrame(Ge.current),kn.current!==0&&cancelAnimationFrame(kn.current)},[]);let jn=(0,X.useCallback)(e=>{for(let t=0;t<En.items.length;t++){let n=En.items[t].section.items.findIndex(t=>j(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/En.columns),i=En.items[t].start+(r>0?En.header+r*(En.tile+En.gap):0);return On.current={top:i},yn({section:t,line:r}),!0}return!1},[En]),Mn=(0,X.useCallback)(e=>{let t=e.filter(e=>H.some(t=>j(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=H.findIndex(e=>j(e.entry.fullPath,n));return at(new Set(t)),R.current=n,s.mode===`list`&&Ue.current&&r>=0?Ue.current.scrollTo({top:Math.max(0,r*fn-Ue.current.clientHeight/2),behavior:`instant`}):jn(n),!0},[H,fn,s.mode,jn]);(0,X.useEffect)(()=>{let e=ze.current;e&&e.length!==0&&Mn(e)&&(ze.current=null)},[Mn]);let Nn=(0,X.useRef)(0);(0,X.useEffect)(()=>{Ne&&j(Ne.directory,e?.path??``)&&Ne.token!==Nn.current&&Mn(Ne.paths)&&(Nn.current=Ne.token)},[Ne,e?.path,Mn]),(0,X.useEffect)(()=>{On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{vn.section<wn.length||(On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[wn.length,vn.section]),(0,X.useEffect)(()=>{i.currentPath&&s.mode===`grid`&&jn(i.currentPath)},[i.currentPath,jn,s.mode]);let Pn=(0,X.useMemo)(()=>c?H.filter(e=>!e.entry.isDirectory&&ji(e.entry.name)):[],[H,c]),Fn=Pn.length,In=(0,X.useMemo)(()=>Pn.map(e=>e.entry.fullPath),[Pn]),Ln=(0,X.useMemo)(()=>Pn.slice(0,nt),[Pn,nt]),Rn=(0,X.useMemo)(()=>c?Ni(Ln,Mi,e=>e.entry):[],[Ln,c]),zn=(0,X.useMemo)(()=>Rn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Rn]),Bn=In.filter(e=>it.has(e)).length,Vn=In.length>0&&Bn===In.length,Hn=Bn>0&&!Vn;(0,X.useEffect)(()=>{rt(kl),Be.current=null,window.clearTimeout(Ve.current)},[e?.path]),(0,X.useEffect)(()=>{c&&s.mode===`list`||(Ye.current=!1)},[c,s.mode]);let Un=(0,X.useMemo)(()=>H.map(e=>e.entry.fullPath),[H]),Wn=(0,X.useMemo)(()=>Cn?wn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Un,[Un,Cn,wn]),Gn=H.length>0&&it.size>=H.length,Kn=it.size>0&&!Gn,qn=!Ie||jt||(e?.entries.length??0)>=(e?.total??0),Jn=e=>{if(De)return;if(!qn){Be.current=e,Ie?.(),window.clearTimeout(Ve.current),Ve.current=window.setTimeout(()=>{Be.current&&(Be.current=null,at(new Set(lt.current.map(e=>e.entry.fullPath))))},Al);return}let t=e===`rows`?Un:In;window.clearTimeout(Ve.current),Be.current=null,at(new Set(t)),R.current=t[0]??null};(0,X.useEffect)(()=>{let e=Be.current;if(!e||!qn)return;window.clearTimeout(Ve.current),Be.current=null;let t=e===`rows`?H.map(e=>e.entry.fullPath):In;at(new Set(t)),R.current=t[0]??null},[In,H,qn]);let Yn=()=>{De||(Gn?nr():Jn(`rows`))},Xn=(0,X.useCallback)((e,t)=>{De||e.length===0||(at(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(R.current=e[0]??null))},[De]),Zn=e?.path??``,Qn=(0,X.useCallback)((e,t)=>{if(De){R.current=t,at(new Set([t]));return}let n=e.ctrlKey||e.metaKey;at(r=>{if(e.shiftKey&&R.current!==null){let e=Un.indexOf(R.current),i=Un.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Un[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),R.current=t,e}return R.current=t,new Set([t])})},[Un,De]),$n=(0,X.useCallback)((e,t)=>{Xe.current=!1,Qn(e,t)},[Qn]),er=(0,X.useCallback)((e,t)=>{Xe.current=!0,Qn(e,t)},[Qn]),tr=(0,X.useCallback)(e=>{De?(R.current=e,at(new Set([e]))):(R.current=e,at(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[De]),nr=(0,X.useCallback)(()=>{R.current=null,Xe.current=!1,Be.current=null,window.clearTimeout(Ve.current),at(new Set)},[]);(0,X.useEffect)(()=>{if(je===0||!Ae||St.current===je||!e?.entries.some(e=>e.fullPath===Ae))return;St.current=je,R.current=Ae,at(new Set([Ae])),bt({path:Ae,value:o(Ae)});let t=H.findIndex(e=>e.entry.fullPath===Ae),n=Ue.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*fn;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(Ae)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ue,e,Ae,je,fn,H,s.mode]),(0,X.useEffect)(()=>{if(!yt)return;let e=H.findIndex(e=>e.entry.fullPath===yt.path),t=Ue.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*fn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ue,yt,fn,H,s.mode]);let rr=(0,X.useCallback)(()=>dt(null),[]),ir=(0,X.useCallback)((e,t)=>{ha(F,e.fullPath)||(e.isDirectory?p(e.fullPath,si(t)):g?.(e.fullPath,si(t)))},[F,p,g]),ar=(0,X.useCallback)((e,t,n)=>{ha(F,e.fullPath)||z({entry:e,x:t,y:n})},[F]),or=(0,X.useRef)(null),sr=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=it.has(n)?[...it]:[n];r.some(e=>ha(F,e))?e.preventDefault():Bc(e,r)},[F,it]),cr=(0,X.useCallback)(e=>{if(!Fc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);or.current=t?.dataset.directory===`true`?t.dataset.path??Zn:Zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Zn]),lr=(0,X.useCallback)(e=>{if(P)return;let{paths:t,move:n}=Ic(e),r=or.current??Zn;or.current=null,t.length!==0&&D&&(e.preventDefault(),D(t,r,!e.ctrlKey&&n))},[Zn,D,P]),ur=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),P||ha(F,t??Zn)||!t&&!Se||t&&ha(F,t))return;let n=ct.current;t&&!n.has(t)&&at(new Set([t])),t&&(R.current=t);let r=t?n.has(t)?[...n]:[t]:[];dt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Ir().then(kt,()=>kt(!1))},[Se,F,Zn]),dr=(0,X.useCallback)(()=>w?.(),[w]),fr=(e,t)=>{R.current=e,at(new Set([e])),t&&bt({path:e,value:o(e)}),dr()},pr=pt&&(0,Q.jsx)(so,{initialDirectory:Zn,initialName:pt.name,onCancel:()=>mt(null),onCompress:async e=>{let t=await Rr(pt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ma(t.error??I(`could_not_create_the_archive`)),!1):(fr(t.path,!1),!0)}}),mr=ht&&(0,Q.jsx)(Co,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>gt(null),onConfirm:e=>{let t=ht;gt(null),Va(Zn,e,t).then(e=>{e.ok?dr():Ma(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),gr=async(e,t=!1)=>{let n=e.filter(e=>!ha(F,e));if(n.length===0)return;let r=t;if(e.some(m)){let t=[];for(let n of e)if(!m(n))t.push(n);else{if(lt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ma(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await pi(n))}catch(e){Ma(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await Nr(n,r)&&(kt(!0),E?.())},_r=async e=>{if(!e||ha(F,e))return;let t=await Dr(e);t.cancelled||(t.ok?(ze.current=t.created,dr(),pe?.()):Ma(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},vr=async(e,t=!1)=>{if(!Zn)return;let n=e===null?await jr(Zn,t):await Mr(Zn,e);!n.ok||n.path===null?Ma(n.error??I(`could_not_create_the_item`)):(R.current=n.path,at(new Set([n.path])),bt({path:n.path,value:o(n.path)}),dr())},yr=e=>{ha(F,e.fullPath)||(at(new Set([e.fullPath])),R.current=e.fullPath,bt({path:e.fullPath,value:e.name}))},br=(0,X.useCallback)(e=>bt(t=>t&&{...t,value:e}),[]),Sr=(0,X.useCallback)(()=>bt(null),[]),wr=(0,X.useCallback)(async()=>{let e=xt.current;if(bt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=lt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ha(F,e.path))return;let r=await Cr(e.path,t);r.ok?(nr(),r.path&&T?.(e.path,r.path),dr(),window.setTimeout(()=>dr(),250)):Ma(r.error??I(`could_not_rename_the_entry`))},[F,nr,T,dr,I]),Er=async(e,t=!1)=>{let n=e.filter(e=>!ha(F,e));if(n.length===0||(t||me)&&!await Or(n,t))return;let r=t,i=await zr(n,r);if(!i.ok&&i.needsPermanent){if(!await Or(n,!0))return;r=!0,i=await zr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await kr(n,r,i.running??[],!1))return;i=await zr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await kr(n,r,i.running??[],!0);else if(i.ok)nr(),dr();else{if(i.cancelled){dr();return}Ma(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Or=(0,X.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),kr=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Ar=(0,X.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),Pr=(0,X.useCallback)(()=>Xe.current&&Qe.current!==null,[]),Fr=(0,X.useCallback)(()=>Pr()?zn:Wn,[Pr,zn,Wn]),G=(0,X.useCallback)(e=>{let t=Pr(),n=t?Qe.current:s.mode===`grid`?Ze.current:Ue.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=Fr();if(r.length===0)return;let i=R.current&&r.includes(R.current)?R.current:it.size===1?[...it][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:zl(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(at(new Set([u])),R.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[Fr,it,Pr,s.mode]);(0,X.useEffect)(()=>{if(!S||ut)return;let e=e=>{if(ai(e.target))return;Ct.current?.();let t=Kr(e),n=[...it],r=n.length===1?H.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),G(t.slice(5));else if(t===`home`||t===`end`){let n=Fr();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];at(new Set([r])),R.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(x,`copy`,t)&&i(()=>{n.length>0&&gr(n)}),!P&&J(x,`duplicate`,t)&&i(()=>{n.length!==0&&Zn&&xr(n,Zn,!1).then(e=>{e.ok&&(e.created.length>0&&at(new Set(e.created)),dr())})}),J(x,`cut`,t)&&i(()=>{n.length>0&&gr(n,!0)}),!P&&J(x,`paste`,t)&&i(()=>void _r(Zn)),!P&&J(x,`delete`,t)&&i(()=>{n.length>0&&Er(n)}),!P&&J(x,`deletePermanently`,t)&&i(()=>{n.length>0&&Er(n,!0)}),J(x,`selectAll`,t)&&i(()=>{Jn(Ye.current&&c&&In.length>0?`previews`:`rows`)}),J(x,`invertSelection`,t)&&i(()=>{at(new Set(Un.filter(e=>!it.has(e)))),R.current=Un[0]??null}),!P&&J(x,`rename`,t)&&r&&i(()=>void yr(r)),J(x,`open`,t)&&r&&!ha(F,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):g?.(r.fullPath)}),!P&&J(x,`newFolder`,t)&&i(()=>void vr(null)),!P&&J(x,`terminal`,t)&&i(()=>void Tr(Zn)),!P&&J(x,`properties`,t)&&i(()=>void hr(n.length>0?n:Zn?[Zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Un,F,gr,vr,Zn,S,ut,p,g,Fr,_r,In,P,Er,yr,H,it,x,c,G]);let K=_t?.running?(0,Q.jsx)(jo,{confirmLabel:_t.permanent?I(`delete`):I(`move`),message:_t.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:nu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`programs_are_using_target_continue`,{programs:nu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>Ar(!1),onConfirm:_t.blocked?void 0:()=>Ar(!0),programs:_t.programs??[]}):_t?(0,Q.jsx)(bo,{confirmLabel:_t.permanent?I(`delete`):I(`move`),danger:_t.permanent,message:_t.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>Ar(!1),onConfirm:()=>Ar(!0),open:!0,title:_t.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,q=(0,X.useMemo)(()=>{if(!e||it.size===0)return null;let t=Un.find(e=>it.has(e));return t?H.find(e=>e.entry.fullPath===t)?.entry??null:null},[Un,e,H,it]),Lr=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:o(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:re(t)},{label:I(`items`),value:de(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),Br=(0,X.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,r=e.tags[q.name]??[],i=q.name.lastIndexOf(`.`),a=i>0&&i<q.name.length-1?q.name.slice(i+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:I(`type`),value:Sa(q.name,q.isDirectory,q.linkTarget,I)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...q.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:q.isDirectory?`—`:a},{label:I(`location`),value:e.path},{label:I(`full_path`),value:q.fullPath},{label:I(`size`),value:q.isDirectory?t===void 0?`—`:re(t):re(q.size)},...q.isDirectory?[{label:I(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:I(`modified`),value:n(q.modified),time:q.modified},{label:I(`created`),value:n(q.created),time:q.created},{label:I(`link_status`),value:q.linkTarget==null?q.linkCount>1?I(`hard_link`):`—`:q.linkValid?`ok`:I(`broken`)},...q.linkTarget?[{label:I(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:I(`links`),value:String(q.linkCount)}]:[],{label:I(`attributes`),value:[q.isHidden?I(`hidden`):``,q.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...r.length>0?[{label:I(`tags`),value:r.join(`, `)}]:[]]}},[e,q,I]),Vr=ut?.paths.length===1?ut.paths[0]:null,Hr=Vr?H.find(e=>e.entry.fullPath===Vr)?.entry:void 0,Ur=Hr?{path:Hr.fullPath,isDirectory:Hr.isDirectory}:null,Wr=(0,X.useMemo)(()=>{let e=new Map(H.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ut?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ut,H]),Gr=Br??Lr,qr=(0,X.useRef)(_e);qr.current=_e,(0,X.useEffect)(()=>{qr.current?.(Gr)},[_e,Gr]);let Jr=ge&&Gr&&(0,Q.jsx)(ps,{info:Gr,onWidth:Et,onWidthCommit:Dt,selectionNote:it.size>1?de(I,it.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:M,videoAutoplay:he,width:wt});return r&&!e?(0,Q.jsx)(Qu,{children:(0,Q.jsx)(Hl,{error:r,t:I})}):!e&&!t?(0,Q.jsx)(Xu,{children:(0,Q.jsx)(Zu,{children:I(`nothing_selected`)})}):s.mode===`grid`?(0,Q.jsxs)(yu,{onPointerDown:ve,children:[(0,Q.jsxs)(bu,{children:[(0,Q.jsxs)(a,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;N?.(t),An(t)},children:[y&&H.length>0&&(0,Q.jsxs)(ne,{children:[(0,Q.jsx)(ke,{$checked:!De&&Gn,$partial:!De&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)($e,{size:10}):Kn?(0,Q.jsx)(se,{}):null}),(0,Q.jsx)(`span`,{children:I(Gn?`select_none`:`select_all`)})]}),dn?(0,Q.jsx)(h,{$size:s.gridSize,children:(0,Q.jsx)(su,{size:s.gridSize})}):(0,Q.jsxs)(`div`,{ref:Sn,children:[(0,Q.jsx)(wu,{"aria-hidden":`true`,style:{height:Dn.top}}),(0,Q.jsx)(lu,{busyPaths:F,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Dn.parts,gridSize:s.gridSize,innerRef:Re,onContextMenu:ur,onOpen:p,onOpenFile:g,onRenameCancel:Sr,onRenameChange:br,onRenameCommit:wr,onSelect:$n,onToggle:tr,onTogglePaths:De?void 0:Xn,openOnSingleClick:b,renaming:yt,searching:jt,selected:it,showCheckboxes:y,showTarget:Nt}),(0,Q.jsx)(wu,{"aria-hidden":`true`,style:{height:Math.max(0,Dn.total-Dn.top-Dn.height)}})]}),!t&&!un&&e&&H.length===0&&(r?(0,Q.jsx)(Qu,{children:(0,Q.jsx)(Hl,{error:r,t:I})}):(0,Q.jsx)(Yu,{children:(0,Q.jsx)(Zu,{children:jt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})})),xe]}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:O,allowCompression:!0,menu:ut,onAddToTray:oe,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Er,onOpen:p,onOpenFile:g,onPaste:_r,onRefresh:dr,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&yr(t)},shortcuts:x,target:Ur,targets:Wr}),pr,mr,K]}),Jr]}):(0,Q.jsxs)(yu,{onPointerDown:ve,children:[(0,Q.jsxs)(bu,{children:[(0,Q.jsxs)(xu,{"data-scrollbar":`none`,onScroll:e=>{Ue.current&&Ue.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ue.current.scrollLeft=e.currentTarget.scrollLeft)},ref:He,style:{gridTemplateColumns:Ft},children:[(0,Q.jsxs)(mu,{ref:Lt,children:[y&&(0,Q.jsx)(ke,{$checked:!De&&Gn,$partial:!De&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)($e,{size:10}):Kn?(0,Q.jsx)(se,{}):null}),(0,Q.jsxs)(Su,{onClick:()=>d(`name`),type:`button`,children:[I(`name`),Rl(s,`name`)]}),(0,Q.jsx)(gu,{"aria-label":I(`resize_column`),onDoubleClick:()=>Mt[0]&&Vt(Mt[0].id),onPointerDown:zt,role:`separator`})]}),Mt.map((e,t)=>(0,Q.jsxs)(hu,{children:[(0,Q.jsxs)(Su,{onClick:()=>d(e.id),type:`button`,children:[I(e.label),Rl(s,e.id)]}),t<Mt.length-1&&(0,Q.jsx)(gu,{"aria-label":I(`resize_column`),onDoubleClick:()=>Vt(e.id),onPointerDown:e=>Bt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(Cu,{onClick:e=>{e.target===e.currentTarget&&nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;He.current&&He.current.scrollLeft!==t.scrollLeft&&(He.current.scrollLeft=t.scrollLeft),Ke.current=t,Ge.current===0&&(Ge.current=requestAnimationFrame(()=>{Ge.current=0;let e=Ke.current;e&&Je(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ue,children:[dn?(0,Q.jsx)(au,{template:Ft,columns:Mt.length}):(0,Q.jsxs)(Q.Fragment,{children:[pn>0&&(0,Q.jsx)(`div`,{style:{height:pn*fn}}),gn.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(du,{busy:ha(F,n),current:jt&&n===i.currentPath,dim:jt&&t.ranges===null,height:fn,iconSize:s.iconSize,innerRef:Re,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ur,onOpen:ir,onRenameCancel:Sr,onRenameChange:br,onRenameCommit:wr,onSelect:$n,onTagEdit:ar,onToggle:tr,openOnSingleClick:b,renaming:yt?.path===n?{value:yt.value}:null,row:t,selected:it.has(n),showCheckboxes:y,showTarget:Nt,template:Ft,visible:Mt},n)}),_n>0&&Array.from({length:_n},(e,t)=>(0,Q.jsx)(ou,{height:fn},`pending-${t}`)),mn<W&&(0,Q.jsx)(`div`,{style:{height:(W-mn)*fn}})]}),!t&&!un&&e&&H.length===0&&(r?(0,Q.jsx)(Qu,{children:(0,Q.jsx)(Hl,{error:r,t:I})}):(0,Q.jsx)(Xu,{children:(0,Q.jsx)(Zu,{children:jt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})}))]}),c&&Pn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Oe,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(ee,{onPointerEnter:()=>{Ye.current=!0},onPointerLeave:()=>{Ye.current=!1},style:{height:tt.height},children:[(0,Q.jsxs)(ie,{children:[y&&!De&&In.length>0&&(0,Q.jsx)(ke,{$checked:Vn,$partial:Hn,"aria-label":I(Vn?`select_none`:`select_all`),disabled:De,onClick:e=>{e.stopPropagation(),Vn?(Be.current=null,Xn(In,!1)):Jn(`previews`)},title:I(Vn?`select_none`:`select_all`),type:`button`,children:Vn?(0,Q.jsx)($e,{size:10}):Hn?(0,Q.jsx)(se,{}):null}),I(`preview`),(0,Q.jsx)(te,{children:Fn>nt?`${Ln.length} / ${Fn}`:Fn})]}),(0,Q.jsx)(a,{ref:Qe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<Fn?Math.min(Fn,e+kl):e)},children:(0,Q.jsx)(lu,{busyPaths:F,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Rn,gridSize:s.gridSize,onContextMenu:ur,onOpen:p,onOpenFile:g,onSelect:er,onToggle:tr,onTogglePaths:De?void 0:Xn,openOnSingleClick:b,searching:jt,selected:it,showCheckboxes:y,showTarget:Nt})})]})]}),et&&e&&(0,Q.jsx)(xc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(et.entry.name,e,t),onClose:()=>z(null),tags:e.tags[et.entry.name]??[],x:et.x,y:et.y}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:O,allowCompression:!0,menu:ut,onAddToTray:oe,onAddFavorite:ce,onRemoveFavorite:k,favoritePaths:le,onExtractArchive:A,onOpenAsArchive:ue,onAddToStartMenu:fe,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Er,onOpen:p,onOpenExternally:v,onOpenFile:g,onSelectEntry:_,onPaste:_r,onRefresh:dr,onRename:e=>{let t=H.find(t=>t.entry.fullPath===e)?.entry;t&&yr(t)},shortcuts:x,target:Ur,targets:Wr}),pr,mr,K]}),Jr]})}function Rl(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function zl(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function Bl(e,t){return e(t===`move`?`moving`:`deleting`)}function Vl(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function Hl({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,Q.jsxs)($u,{role:`alert`,children:[(0,Q.jsx)(ed,{children:t(`could_not_open_this_folder`)}),(0,Q.jsx)(td,{children:n.trim()}),i.length>0&&(0,Q.jsx)(nd,{children:i})]})}function Ul(e,t,r,i,a){switch(e){case`type`:return Sa(t.name,t.isDirectory,t.linkTarget,a);case`size`:return ru(t,r);case`modified`:return n(t.modified);case`created`:return n(t.created);case`items`:return t.isDirectory?i[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:a(`broken`);default:return``}}function Wl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function Gl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(Wl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function Kl(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ql(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function Jl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(Wl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ql(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ql(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function Yl(e,t){return`${e(`git_changes_inside`)}\n${Jl(e,t)}`}function Xl({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(Ju,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var Zl=new Map;function Ql(e){let t=Zl.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},Zl.set(e,t)}return t}function $l(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function eu(e,t,n){let r=Ql(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function tu(e,t,n){return eu(e,e=>{e&&t()},n)}function nu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function ru(e,t){if(!e.isDirectory)return re(e.size);let n=t[e.name];return n===void 0?`—`:re(n)}function iu({entry:e,size:t=18}){let n=U(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||Jn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return tu(e,()=>a(!0),o)}},[i,o]);let s=or(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=zn(c);return(0,Q.jsxs)(fu,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:e.iconSource.slice(5),size:t}):l?(0,Q.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,Q.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,Q.jsx)(st,{size:t}):(0,Q.jsx)(Qr,{name:ei(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(pu,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(Jt,{size:Math.max(8,Math.round(t*.52))})})]})}function au({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(Tu,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(ku,{children:[(0,Q.jsx)(Du,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Du,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(Du,{style:{width:t%2==0?44:92}},t))]},r))})}function ou({height:e}){return(0,Q.jsxs)(Eu,{style:{height:e},children:[(0,Q.jsx)(Du,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Du,{style:{width:`34%`}})]})}function su({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(d,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(oe,{children:(0,Q.jsx)(Du,{style:{height:e,width:e}})}),(0,Q.jsx)(_,{children:(0,Q.jsx)(Du,{style:{height:9,width:`${t}%`}})})]},n))})}var cu=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:f,renaming:p,onRenameChange:m,onRenameCommit:h,onRenameCancel:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onOpenFile:x}){let S=U(),w=va(),ee=!e.entry.isDirectory&&ji(e.entry.name),T=(0,X.useRef)(null),[te,E]=(0,X.useState)(!1),[ne,ie]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!ee)return;let e=T.current;if(!e)return;if(!(`IntersectionObserver`in window)){E(!0),ie(!0);return}let t=eu(e,E,`300px`),n=eu(e,ie,`0px`);return()=>{t(),n()}},[ee]);let ae=Bn(ee&&te?e.entry.fullPath:null,192,e.entry.modified,+!ne),[D,O]=(0,X.useState)(null),[se,ce]=(0,X.useState)(null);(0,X.useEffect)(()=>{te||(O(null),ce(null))},[te]);let k=ee?ae:null,le=k!==null&&D!==k&&se===k,A=e.entry.fullPath,j=n=>{t||(e.entry.isDirectory?b(A,si(n)):x?.(A,si(n)))};return(0,Q.jsxs)(d,{$busy:t!==null,$current:n,$dim:i,$image:le,$selected:l,onClick:e=>{_(e,A),f&&j(e)},onContextMenu:e=>y(e,A),onDoubleClick:e=>{f||j(e)},ref:e=>{T.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":A,draggable:!p&&!t,children:[u&&(0,Q.jsx)(_u,{$checked:l,onClick:e=>{e.stopPropagation(),v(A)},onDoubleClick:e=>e.stopPropagation(),title:S(l?`deselect`:`select`),type:`button`,children:l&&(0,Q.jsx)($e,{size:10})}),(0,Q.jsxs)(oe,{children:[k!==null&&D!==k&&(0,Q.jsx)(ue,{$shown:le,alt:``,decoding:`async`,onError:()=>O(k),onLoad:()=>ce(k),src:k}),!le&&(0,Q.jsx)(C,{children:e.place&&w.useIcons?(0,Q.jsx)(Ms,{place:e.place,size:a}):(0,Q.jsx)(iu,{entry:e.entry,size:a})}),e.git&&(0,Q.jsx)(Iu,{code:e.git,mark:!0,title:e.entry.isDirectory?Yl(S,e.git):Jl(S,e.git)}),e.repository&&(0,Q.jsx)(Mu,{title:S(`git_repository`),children:(0,Q.jsx)(ht,{size:9})})]}),(0,Q.jsxs)(vu,{children:[p?(0,Q.jsx)(uu,{onCancel:()=>g?.(),onChange:e=>m?.(e),onCommit:()=>h?.(),value:p.value}):(0,Q.jsx)(r,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(Xl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ie,{tone:`amber`,title:S(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Jt,{size:9}),S(`encrypted`)]}),t&&(0,Q.jsxs)(Ie,{gap:4,tone:`danger`,title:Vl(S,t),children:[(0,Q.jsx)(ju,{}),Bl(S,t)]}),e.cut&&(0,Q.jsxs)(Bu,{tone:`accent`,title:S(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(ot,{size:9}),S(`cut`)]}),(0,Q.jsx)(Je,{children:e.entry.isDirectory?o===void 0?Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S):S(`type_count_items`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),count:o}):S(`type_size`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,S),size:re(e.entry.size)})}),s&&e.entry.linkTarget&&(0,Q.jsxs)(Hu,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(cn,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function lu({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:a,currentPath:o,innerRef:c,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:p,onSelect:m,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:x,onRenameCommit:S,onRenameCancel:C}){let w=U();return(0,Q.jsx)(Q.Fragment,{children:t.map(t=>{let ee=t.items.map(e=>e.entry.fullPath),T=ee.filter(e=>u.has(e)).length,te=ee.length>0&&T===ee.length,E=T>0&&!te,ne=t.total!==void 0&&t.items.length<t.total;return(0,Q.jsxs)(s,{children:[t.headerShown!==!1&&(0,Q.jsxs)(k,{children:[d&&_&&!ne&&ee.length>0&&(0,Q.jsx)(ke,{$checked:te,$partial:E,"aria-label":w(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(ee,!te)},title:w(te?`select_none`:`select_all`),type:`button`,children:te?(0,Q.jsx)($e,{size:10}):E?(0,Q.jsx)(se,{}):null}),w(t.label),(0,Q.jsx)(Ke,{children:t.total??t.items.length}),(0,Q.jsx)(l,{})]}),(0,Q.jsx)(h,{$size:n,children:t.items.map(t=>(0,Q.jsx)(cu,{busy:ha(e,t.entry.fullPath),current:a&&t.entry.fullPath===o,dim:a&&t.ranges===null,iconSize:A(n),innerRef:c,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:m,onToggle:g,openOnSingleClick:f,onRenameCancel:C,onRenameChange:x,onRenameCommit:S,renaming:p?.path===t.entry.fullPath?p:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function uu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(Vu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var du=(0,X.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onTagEdit:S,onRenameChange:C,onRenameCommit:w,onRenameCancel:ee}){let T=U(),te=va(),E=e.entry.fullPath;return(0,Q.jsxs)(Ou,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,E),c&&!n&&x(e.entry,t)},onContextMenu:e=>b(e,E),onDoubleClick:t=>{!c&&!n&&x(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!_&&!n,children:[(0,Q.jsxs)(ku,{children:[o&&(0,Q.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(E)},onDoubleClick:e=>e.stopPropagation(),title:T(a?`deselect`:`select`),type:`button`,children:a&&(0,Q.jsx)($e,{size:10})}),e.place&&te.useIcons?(0,Q.jsx)(fu,{children:(0,Q.jsx)(Ms,{place:e.place,size:l})}):(0,Q.jsx)(iu,{entry:e.entry,size:l}),_?(0,Q.jsx)(uu,{onCancel:ee,onChange:C,onCommit:w,value:_.value}):(0,Q.jsx)(Au,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(Xl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ie,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Jt,{size:9}),T(`encrypted`)]}),n&&(0,Q.jsxs)(Ie,{gap:4,tone:`danger`,title:Vl(T,n),children:[(0,Q.jsx)(ju,{}),Bl(T,n)]}),e.git&&(0,Q.jsx)(Iu,{code:e.git,title:e.entry.isDirectory?Yl(T,e.git):Jl(T,e.git)}),e.repository&&(0,Q.jsxs)(Ie,{tone:`violet`,title:T(`git_repository`),children:[(0,Q.jsx)(ht,{size:9}),T(`git`)]}),e.cut&&(0,Q.jsxs)(Bu,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(ot,{size:9}),T(`cut`)]}),s&&e.entry.linkTarget&&(0,Q.jsxs)(Hu,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(cn,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,Q.jsx)(Uu,{children:t.id===`tags`?(0,Q.jsx)(Wu,{onClick:t=>{t.stopPropagation(),S(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,Q.jsx)(Gu,{$color:t,$ink:bc(t),children:e},e)}):(0,Q.jsx)(Ku,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(qu,{children:T(`broken`)}):t.id===`modified`?(0,Q.jsx)($,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)($,{value:e.entry.created}):Ul(t.id,e.entry,p,m,T)},t.id))]})}),fu=W.span`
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
`,pu=W.span`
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
`,mu=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,hu=W.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,gu=W.span`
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
`,_u=W(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,vu=W(_)`
    user-select: none;
`,yu=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,bu=W.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,xu=W.div`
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
`,Su=W.button`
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
`,Cu=W.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,wu=W.div`
    flex: none;
`,Tu=W.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Eu=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Du=W.span`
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
`,Ou=W.div`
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
`,ku=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Au=W.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function ju(){return(0,Q.jsx)(xe,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Mu=W.span`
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
`;function Nu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Pu(e){return`color-mix(in srgb, ${Nu(e)} 62%, var(--text-primary))`}function Fu(e,t){return`color-mix(in srgb, ${Nu(e)} ${t}%, transparent)`}function Iu({code:e,title:t,mark:n=!1}){let r=n?zu:Ru;return(0,Q.jsx)(Lu,{$mark:n,title:t,children:Gl(e).map(t=>(0,Q.jsx)(r,{$tone:Kl(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var Lu=W.span`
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
`,Ru=W.span`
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
`,zu=W.span`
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
`,Bu=W(Ie)`
    opacity: 0.85;
`,Vu=W.input`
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
`,Hu=W.span`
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
`,Uu=W.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wu=W.button`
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
`,Gu=W.span`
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
`,Ku=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,qu=W.span`
    color: #fca5a5;
`,Ju=W.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,Yu=W.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,Xu=W.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,Zu=W.p`
    font-size: 13px;
    color: var(--text-muted);
`,Qu=W.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,$u=W.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${rn}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`,ed=W.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,td=W.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,nd=W.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,rd=50,id=160;function ad({git:e}){let t=U(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[g,_]=(0,X.useState)(null),v=od(e),y=e.detached?t(`git_detached`):e.branch||t(`git`),b=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),_(null);try{let t=await Ia(e,n,rd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&_(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,b(e.root,0,!0))},S=(0,X.useCallback)(()=>s(!1),[]),C=(0,X.useCallback)(()=>{f&&!a.current&&b(e.root,u.length,!1)},[u.length,e.root,f,b]);Ce(n,S,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&C()},[o,u.length,f,m,C]);let w=v===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(v===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(pd,{$open:o,$state:v,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?S():x(),ref:n,title:[y,w,e.changed>0?de(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(ht,{size:11}),(0,Q.jsx)(md,{children:y}),v===`synced`&&(0,Q.jsx)(gd,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)($e,{size:9})}),v===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(gd,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(gd,{$state:`pending`,children:[`↓`,e.behind]})]}),v===`local`&&(0,Q.jsx)(hd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(_d,{children:e.changed})]}),o&&c&&(0,eo.createPortal)((0,Q.jsxs)(vd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(yd,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(ht,{size:12}),t(`git`)]}),(0,Q.jsx)(F,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),(0,Q.jsx)(bd,{title:e.root,children:e.root}),(0,Q.jsxs)(xd,{children:[(0,Q.jsxs)(Sd,{title:y,children:[(0,Q.jsx)(ht,{size:10}),y]}),e.upstream&&(0,Q.jsxs)(Cd,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(wd,{$state:v,children:[v===`synced`&&(0,Q.jsx)($e,{size:9}),w]})]}),e.changed>0&&(0,Q.jsxs)(Td,{children:[(0,Q.jsx)(Ed,{}),de(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(Dd,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(Od,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(kd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-id&&C()},ref:r,children:[u.length===0&&!g&&(0,Q.jsx)(zd,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(cd,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(Hd,{children:t(`git_loading_commits`)}),g&&(0,Q.jsxs)(Bd,{children:[(0,Q.jsx)(`span`,{children:g}),(0,Q.jsx)(Vd,{onClick:()=>void b(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function od(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function sd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function cd({commit:e}){let t=sd(e),n=t.slice(0,2);return(0,Q.jsxs)(Ad,{children:[(0,Q.jsxs)(jd,{children:[(0,Q.jsx)(Md,{title:e.hash,children:e.short}),(0,Q.jsx)(Nd,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Pd,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(Fd,{children:`·`}),(0,Q.jsx)($,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Id,{children:[n.map(e=>(0,Q.jsx)(Ld,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(Rd,{children:[`+`,t.length-n.length]})]})]})]})}function ld(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function ud(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var dd=`#58c982`,fd=`#e7b341`,pd=W.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?ud(dd,50):ud(fd,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?ud(dd,10):ud(fd,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>ld(e===`synced`?dd:fd)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?ud(dd,70):ud(fd,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,md=W.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,hd=W.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${ld(fd)};
`,gd=W.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>ld(e===`synced`?dd:fd)};
`,_d=W.span`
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
`,vd=W(Te)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,yd=W(Ne)`
    gap: 10px;
    padding: 10px 12px;
`,bd=W.div`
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
`,xd=W.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Sd=W.span`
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
`,Cd=W.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wd=W.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?ud(dd,50):ud(fd,55)};
    background: ${({$state:e})=>e===`synced`?ud(dd,10):ud(fd,12)};
    color: ${({$state:e})=>ld(e===`synced`?dd:fd)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Td=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Ed=W.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Dd=W.div`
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
`,Od=W.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,kd=W(P)`
    flex: 1;
    padding: 0 6px;
`,Ad=W.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,jd=W.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Md=W.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Nd=W.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pd=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Fd=W.span`
    opacity: 0.6;
`,Id=W.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Ld=W.span`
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
`,Rd=W.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,zd=W.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Bd=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,Vd=W.button`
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
`,Hd=W.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,Ud=1500,Wd=40;function Gd(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function Kd(){let e=U(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||Hn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,Ud);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return Ce(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(Xd,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(Zd,{$busy:f.length>0,children:(0,Q.jsx)(ut,{size:11})}),(0,Q.jsx)(Qd,{children:h>9?`9+`:h})]}),i&&o&&(0,eo.createPortal)((0,Q.jsxs)($d,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Ne,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(ut,{size:12}),e(`background_tasks`),(0,Q.jsx)(De,{filled:!0,tone:`count`,children:h})]}),(0,Q.jsx)(F,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),(0,Q.jsxs)(P,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,Q.jsx)(qd,{busy:!0,glyph:(0,Q.jsx)(af,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Q.jsx)(qd,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Q.jsx)(qd,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Q.jsx)(qd,{glyph:(0,Q.jsx)(ut,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Q.jsx)(qd,{glyph:(0,Q.jsx)(Kt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Q.jsx)(uf,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function qd({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Q.jsxs)(ef,{children:[(0,Q.jsxs)(tf,{children:[(0,Q.jsxs)(nf,{$active:r===`active`,children:[n,e]}),(0,Q.jsx)(rf,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,Wd).map(e=>(0,Q.jsx)(Jd,{busy:i,path:e},e)),t.length>Wd&&(0,Q.jsxs)(lf,{children:[`+`,t.length-Wd]})]})}function Jd({path:e,busy:t=!1}){let{name:n,parent:r}=Gd(e);return(0,Q.jsxs)(of,{$busy:t,title:e,children:[(0,Q.jsx)(sf,{children:n}),r&&(0,Q.jsx)(cf,{children:r})]})}var Yd=Vt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,Xd=W.button`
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
`,Zd=W.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,Qd=W.span`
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
`,$d=W(Te)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,ef=W.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${ln}
`,tf=W.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,nf=W(Be)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,rf=W(De)`
    margin-left: auto;
`,af=W.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${Yd} 1.35s ease-in-out infinite;
`,of=W.div`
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
`,sf=W.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cf=W.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lf=W.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,uf=W.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,df={},ff=!1,pf=new Set;function mf(e){df=e;for(let e of pf)e()}async function hf(){let e=await di(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};mf(t)}function gf(){ff||(ff=!0,hf().catch(()=>void 0),B.on(e=>{e.type===`share.peers`&&hf().catch(()=>void 0)}))}function _f(e){return gf(),pf.add(e),()=>{pf.delete(e)}}var vf=()=>df;function yf(){return(0,X.useSyncExternalStore)(_f,vf)}var bf={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},xf=`yafm://`,Sf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Cf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function wf(e){return`${xf}${e===`home`?`overview`:e}`}function Tf(e){return Cf(e)?Sf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Ef(e){let t=e.trim();if(t.length===0)return null;if(!Cf(t))return t;let n=Sf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?wf(n):null}function Df({location:e,size:t=13}){switch(Tf(e)){case`home`:return(0,Q.jsx)(on,{size:t});case`settings`:return(0,Q.jsx)(Ct,{size:t});case`recycle`:return(0,Q.jsx)(lt,{size:t});case`gallery`:return(0,Q.jsx)(st,{size:t});default:return E(e)?(0,Q.jsx)(fn,{size:t}):(0,Q.jsx)(st,{size:t})}}function Of(e){return o(e)}function kf(){let e=U(),t=yf();return n=>{let r=Tf(n);return r?e(bf[r]):b(n,t)??Of(n)}}function Af({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=U(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);to({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(jf,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:o(`extract_archive`)}),t>1&&(0,Q.jsx)(zf,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,Q.jsxs)(Mf,{children:[(0,Q.jsx)(Nf,{children:o(`destination`)}),(0,Q.jsxs)(Pf,{children:[(0,Q.jsx)(Ff,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,Q.jsx)(Vf,{onClick:()=>void Yr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,Q.jsxs)(Lf,{children:[(0,Q.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,Q.jsx)(Rf,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,Q.jsxs)(If,{children:[(0,Q.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,Q.jsxs)(Lf,{children:[(0,Q.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,Q.jsx)(Rf,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,Q.jsxs)(Bf,{children:[(0,Q.jsx)(Vf,{onClick:i,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(Hf,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var jf=W(Li)`
    width: min(520px, 100%);
    padding: 18px;
`,Mf=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Nf=W.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Pf=W.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,Ff=W(x)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,If=W.label`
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
`,Lf=W.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,Rf=W.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,zf=W.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Bf=W(Ri)`
    margin-top: 18px;
`,Vf=W(ze)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,Hf=W(Se)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function Uf({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):f(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Zn(i),o=n?.startsWith(`builtin:`)?je(n,t):r??a,s=r===null?i===null?n!==null&&He(n):v(i):v(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??On().backgroundBlur,l=e?.backgroundSaturation??On().backgroundSaturation,u=e?.backgroundBrightness??On().backgroundBrightness;return(0,Q.jsx)(ye,{blur:c,brightness:u,saturation:l,url:o,video:s})}function Wf({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=U(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return to({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(Jf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:o(`protected_folder`)}),(0,Q.jsx)(Yf,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(Xf,{children:t.map(e=>(0,Q.jsxs)(Zf,{children:[(0,Q.jsx)(Qf,{children:e.path}),(0,Q.jsx)($f,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(ep,{children:Gf(o,u,r??!1)}),(0,Q.jsx)(tp,{children:Kf(o,u)}),(0,Q.jsx)(np,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(Ri,{children:[(0,Q.jsx)(ze,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(rp,{disabled:c>0,onClick:a,type:`button`,children:c>0?qf(o,u,c):qf(o,u,0)})]})]})}),document.body)}function Gf(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function Kf(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function qf(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var Jf=W(Li)`
    width: min(560px, 100%);
`,Yf=W.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Xf=W.div`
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
`,Zf=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Qf=W.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,$f=W.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,ep=W.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,tp=W.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,np=W.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,rp=W(D)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function ip(){let e=U(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(ja(e=>new Promise(t=>{r.current=t,n(e)})),()=>ja(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return to({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(ap,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:e(`notice`)}),(0,Q.jsx)(op,{children:t}),(0,Q.jsx)(Ri,{children:(0,Q.jsx)(ze,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var ap=W(Li)`
    width: min(440px, 100%);
`,op=W.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function sp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=U(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,eo.createPortal)((0,Q.jsxs)(cp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(_i).map(n=>(0,Q.jsx)(lp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:_i[n](16)},n)),(0,Q.jsx)(lp,{onClick:async()=>{let e=await ni(Ge);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(Qe,{size:13})}),r&&(0,Q.jsx)(lp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(nt,{size:12})})]}),document.body)]})}var cp=W.div`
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
    ${sn}
    transform-origin: top left;
`,lp=W.button`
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
`,up=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function dp({request:e}){let t=U(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,X.useState)(`general`),[c,l]=(0,X.useState)(e.items[0]),[u,d]=(0,X.useState)(c.name),[f,p]=(0,X.useState)(Sp(c,`ReadOnly`)),[m,h]=(0,X.useState)(Sp(c,`Hidden`)),[g,_]=(0,X.useState)(Sp(c,`Archive`)),[v,y]=(0,X.useState)(c.unixModeValue??0),[b,x]=(0,X.useState)(!1),[S,C]=(0,X.useState)(null),[w,ee]=(0,X.useState)(null),[T,te]=(0,X.useState)(!1),E=(0,X.useRef)(!1),[ne,ie]=(0,X.useState)(null),[ae,D]=(0,X.useState)(0),[oe,O]=(0,X.useState)(``),[se,ce]=(0,X.useState)([]),[k,le]=(0,X.useState)({}),[A,j]=(0,X.useState)(!1),[ue,de]=(0,X.useState)(!1),[fe,pe]=(0,X.useState)(!1),me=(0,X.useRef)(!1),M=r&&!c.error,he=r&&!c.directory&&!c.error,ge=M&&u.trim()!==c.name,_e=M&&i&&(f!==Sp(c,`ReadOnly`)||m!==Sp(c,`Hidden`)||!c.directory&&g!==Sp(c,`Archive`)),ve=M&&!i&&v!==(c.unixModeValue??0),ye=M&&!i&&(ve||A&&c.directory),be=ne!==null&&!_p(se,ne.tags),N=ne!==null&&ae!==ne.rating,xe=ne!==null&&oe!==(ne.comment??``),Se=ne!==null&&!vp(k,ne.colors),P=be||N||xe||Se,Ce=ge||_e||ye||P,we=e=>{l(e),d(e.name),p(Sp(e,`ReadOnly`)),h(Sp(e,`Hidden`)),_(Sp(e,`Archive`)),y(e.unixModeValue??0)},Te=async()=>{if(!Ce||b)return!0;x(!0),C(null);try{let e=c.path;if(ge){let n=await Cr(e,u.trim());if(!n.ok)return C(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(_e||ye){let n=await Pr({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?A:void 0});if(!n.ok)return C(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(we(n.info),e=n.info.path)}if(P){if(!await _r({path:e,tags:be?se:void 0,rating:N?ae:void 0,comment:xe?oe:void 0,colors:Se?k:void 0}))return C(t(`could_not_change_the_properties`)),!1;ie({tags:[...se],rating:ae,comment:oe.length>0?oe:null,editable:!0,allTags:(ne?.allTags??[]).map(e=>({...e,color:k[e.name]??e.color})),colors:{...k}})}if(ge&&!_e&&!ve){let t=await gr(e);t&&we(t)}return!0}finally{x(!1)}},Ee=()=>yr(),De=async()=>{await Te()&&Ee()};(0,X.useEffect)(()=>{a===`hashes`&&!E.current&&he&&(E.current=!0,te(!0),Sr(c.path).then(e=>ee(e),()=>ee({items:[]})).finally(()=>te(!1)))},[a,he,c.path]),(0,X.useEffect)(()=>{a===`details`&&!me.current&&r&&(me.current=!0,br(c.path).then(e=>{e&&(ie(e),D(e.rating),O(e.comment??``),ce(e.tags),le(e.colors))},()=>void 0))},[a,r,c.path]);let Oe=async()=>{let e=await gr(c.path);e&&we(e)},ke=async e=>{if(pe(!1),!M)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=o(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Nn(n,r,i)?(l(e=>({...e,iconSource:i})),er()):C(t(`could_not_change_the_properties`))};return to({onCancel:yr,initialFocus:n}),(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&Ee()},children:(0,Q.jsxs)(wp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(Tp,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Dp,{disabled:!M,onClick:()=>pe(e=>!e),title:M?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(xp,{info:c})}),fe&&(0,Q.jsx)(sp,{allowDefault:!0,onClose:()=>pe(!1),onPick:e=>void ke(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,Q.jsxs)(Op,{children:[(0,Q.jsx)(Ap,{"aria-label":t(`name`),disabled:!M,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&De()},spellCheck:!1,value:u}),(0,Q.jsx)(jp,{children:Sa(c.name,c.directory,c.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Dp,{children:(0,Q.jsx)(st,{size:30})}),(0,Q.jsxs)(Op,{children:[(0,Q.jsx)(kp,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(jp,{children:t(`selection`)})]})]})}),(0,Q.jsx)(Mp,{}),r&&(0,Q.jsxs)(Np,{role:`tablist`,children:[(0,Q.jsx)(Pp,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(Pp,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),he&&(0,Q.jsx)(Pp,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(Pp,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(Fp,{children:[r?c.error?(0,Q.jsx)(Em,{children:c.error}):a===`general`?(0,Q.jsx)(fp,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:M,onRefresh:()=>void Oe(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,Q.jsx)(pp,{info:c,editable:M&&ne!==null,allTags:ne?.allTags??[],tags:se,colors:k,rating:ae,comment:oe,onTags:ce,onColors:le,onRating:D,onComment:O}):a===`hashes`?(0,Q.jsx)(mp,{hashes:w,hashing:T}):(0,Q.jsx)(hp,{info:c,mode:v,recursive:A,advanced:ue,onAdvanced:de,onRecursive:j,onChange:y}):(0,Q.jsx)(Sm,{children:e.items.map(e=>(0,Q.jsxs)(Cm,{children:[(0,Q.jsx)(wm,{title:e.path,children:e.name}),(0,Q.jsx)(Tm,{children:e.error?e.error:e.directory?t(`folder`):re(e.size)})]},e.path))}),S&&(0,Q.jsx)(Em,{children:S})]}),(0,Q.jsx)(Mp,{}),(0,Q.jsxs)(Dm,{children:[i&&(0,Q.jsx)(km,{onClick:()=>void mr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Om,{}),(0,Q.jsx)(Am,{disabled:b,onClick:()=>void De(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Am,{disabled:b,onClick:Ee,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Am,{disabled:b||!Ce,onClick:()=>void Te(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function fp({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=U(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,Q.jsxs)(Lp,{children:[(0,Q.jsxs)(Rp,{children:[(0,Q.jsx)(zp,{children:u(`general`)}),(0,Q.jsx)(Bp,{onClick:o,title:u(`refresh`),type:`button`,children:(0,Q.jsx)(vt,{size:12})})]}),(0,Q.jsxs)(Ip,{children:[(0,Q.jsx)(yp,{label:u(`type`),value:Sa(e.name,e.directory,e.linkTarget,u)}),(0,Q.jsx)(yp,{label:u(`location`),value:d,wrap:!0}),(0,Q.jsx)(yp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:re(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(yp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(yp,{label:u(`size_on_disk`),value:re(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(yp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(yp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(yp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,Q.jsx)(yp,{label:u(`attributes`),value:(0,Q.jsxs)(dm,{children:[(0,Q.jsx)(bp,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,Q.jsx)(bp,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,Q.jsx)(bp,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,Q.jsx)(yp,{label:u(`attributes`),value:e.attributes.map(e=>Cp(u,e)).join(`, `)||`—`}),(0,Q.jsx)(yp,{label:u(`created`),value:(0,Q.jsx)(gp,{value:e.created})}),(0,Q.jsx)(yp,{label:u(`modified`),value:(0,Q.jsx)(gp,{value:e.modified})}),(0,Q.jsx)(yp,{label:u(`accessed`),value:(0,Q.jsx)(gp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(Hp,{children:[(0,Q.jsxs)(Up,{children:[(0,Q.jsx)(`span`,{children:u(`free_space`)}),(0,Q.jsxs)(`span`,{children:[re(e.volumeFree),` / `,re(e.volumeTotal)]})]}),(0,Q.jsx)(Me,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:pe(p),track:`var(--bg-input)`}),(0,Q.jsxs)(Wp,{children:[Math.round((1-p)*100),`%`]})]})]})}function pp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=U(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)(Lp,{children:[(0,Q.jsx)(Rp,{children:(0,Q.jsx)(zp,{children:d(`details`)})}),(0,Q.jsxs)(Ip,{children:[(0,Q.jsx)(yp,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(yp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(yp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(yp,{label:d(`permissions`),value:(0,Q.jsx)(pm,{children:e.unixMode})})]}),(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(Kp,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(Jp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(Yp,{children:[(0,Q.jsx)($s,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(Xp,{$color:n,$ink:bc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)($e,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(qp,{children:[(0,Q.jsx)($s,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)(Zp,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(Qp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(Qe,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(Kp,{children:d(`rating`)}),(0,Q.jsx)($p,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(em,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(Gt,{size:16})},e))})]}),(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(Kp,{children:d(`comment`)}),(0,Q.jsx)(tm,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function mp({hashes:e,hashing:t}){let n=U(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,Q.jsxs)(mm,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Em,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(Ip,{children:a.map(e=>(0,Q.jsx)(yp,{label:e.name,value:(0,Q.jsxs)(hm,{children:[(0,Q.jsx)(gm,{children:e.value}),(0,Q.jsx)(_m,{onClick:()=>void ki(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(mt,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(vm,{children:[(0,Q.jsx)(ym,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(bm,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(xm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function hp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=U(),c=(0,X.useMemo)(()=>up.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>up.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=up.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)(Lp,{children:[(0,Q.jsx)(Rp,{children:(0,Q.jsx)(zp,{children:s(`permissions`)})}),(0,Q.jsxs)(Ip,{children:[(0,Q.jsx)(yp,{label:s(`permissions`),value:(0,Q.jsx)(pm,{children:c})}),e.owner&&(0,Q.jsx)(yp,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(yp,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(Gp,{children:[(0,Q.jsx)(Kp,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(nm,{children:[(0,Q.jsx)(rm,{children:s(e)}),(0,Q.jsx)(im,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(Gp,{children:[(0,Q.jsxs)(am,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(om,{children:[(0,Q.jsx)(cm,{}),(0,Q.jsx)(cm,{children:s(`read`)}),(0,Q.jsx)(cm,{children:s(`write`)}),(0,Q.jsx)(cm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(sm,{children:[(0,Q.jsx)(cm,{children:s(e)}),up.filter(t=>t.group===e).map(e=>(0,Q.jsx)(cm,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(Gp,{children:(0,Q.jsx)(bp,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function gp({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa),r=n(e),i=T(e,t);return(0,Q.jsxs)(`span`,{children:[r,i!==r&&(0,Q.jsxs)(Vp,{children:[` · `,i]})]})}function _p(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function vp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function yp({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(lm,{children:e}),(0,Q.jsx)(um,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function bp({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(fm,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function xp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=zn(n),i=or(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(Qr,{name:t.slice(5),size:30}):r?(0,Q.jsx)(Ep,{alt:``,src:r}):i?(0,Q.jsx)(Ep,{alt:``,src:i}):e.directory?(0,Q.jsx)(st,{size:30}):(0,Q.jsx)(V,{size:30})}function Sp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function Cp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var wp=W(Li)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Tp=W.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Ep=W.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Dp=W.button`    display: grid;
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
`,Op=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,kp=W.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ap=W(y)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,jp=W.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mp=W.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Np=W.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Pp=W.button`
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
`,Fp=W.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Ip=W.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Lp=W.div`
    display: flex;
    flex-direction: column;
`,Rp=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,zp=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,Bp=W.button`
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
`,Vp=W.span`
    color: var(--text-muted);
`,Hp=W.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,Up=W.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,Wp=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,Gp=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Kp=W.div`
    color: var(--text-muted);
    font-size: 11px;
`,qp=W.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,Jp=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,Yp=W.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,Xp=W.button`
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
`,Zp=W(y)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,Qp=W(Fe)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,$p=W.div`
    display: flex;
    gap: 2px;
`,em=W.button`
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
`,tm=W.textarea`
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
`,nm=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,rm=W.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,im=W.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,am=W.button`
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
`,om=W.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,sm=W.div`
    display: contents;
`,cm=W.div`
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
`,lm=W.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,um=W.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,dm=W.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,fm=W.label`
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
`,pm=W.span`
    font-family: var(--font-mono);
`,mm=W.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,hm=W.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,gm=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,_m=W.button`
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
`,vm=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,ym=W.span`
    color: var(--text-muted);
    font-size: 11px;
`,bm=W(y)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,xm=W.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Sm=W.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Cm=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,wm=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tm=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Em=W.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Dm=W(Ri)`
    align-items: center;
    padding: 10px 14px;
`,Om=W.div`
    flex: 1;
`,km=W.button`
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
`,Am=W(ze)`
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
`,jm=`yafm.conflicts.last`;function Mm(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Nm({conflicts:e,move:t,defaultAction:r,remember:i,onResolve:a,title:o,subtitle:s}){let c=U(),l=(i?Mm(Ti(jm)):null)??Mm(r),[u,d]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,X.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return to({onCancel:()=>a(null),initialFocus:f}),(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&a(null)},children:(0,Q.jsxs)(Fm,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(Im,{children:[(0,Q.jsx)(Lm,{children:o??c(`copy_conflicts`)}),(0,Q.jsx)(Rm,{children:s??(0,Q.jsxs)(Q.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(Wm,{children:[(0,Q.jsx)(Gm,{children:c(`apply_to_all`)}),(0,Q.jsx)(eh,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,Q.jsx)(eh,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,Q.jsx)(eh,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,Q.jsx)(zm,{children:e.map(e=>{let t=u[e.source],r=e.targetModified>0&&e.sourceModified===e.targetModified,i=e.targetCreated>0&&e.sourceCreated===e.targetCreated,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,o=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(Bm,{children:[(0,Q.jsxs)(Vm,{children:[(0,Q.jsxs)(Hm,{title:e.source,children:[(0,Q.jsx)(Pm,{directory:e.directory,path:e.source}),(0,Q.jsx)(Km,{children:e.name})]}),(0,Q.jsx)(Um,{children:`→`}),(0,Q.jsxs)(Hm,{title:e.destination,children:[(0,Q.jsx)(Pm,{directory:e.directory,path:e.destination}),(0,Q.jsx)(Km,{children:e.name})]}),e.samePath?(0,Q.jsx)(Jm,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(qm,{$older:!1,$newer:!1}):(0,Q.jsx)(qm,{$older:a,$newer:o,children:c(a?`source_is_older`:o?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(Ym,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(Xm,{children:c(`source`)}),(0,Q.jsx)(Xm,{children:c(`destination`)}),(0,Q.jsxs)(Zm,{children:[c(`modified`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,Q.jsx)(Qm,{$new:o,children:n(e.sourceModified)}),(0,Q.jsx)(Qm,{$new:a,children:e.targetModified>0?n(e.targetModified):`—`}),(0,Q.jsxs)(Zm,{children:[c(`created`),i&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,Q.jsx)(Qm,{$new:s,children:n(e.sourceCreated)}),(0,Q.jsx)(Qm,{$new:l,children:e.targetCreated>0?n(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Zm,{children:c(`size`)}),(0,Q.jsx)(Qm,{$new:e.sourceSize>e.targetSize,children:re(e.sourceSize)}),(0,Q.jsx)(Qm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?re(e.targetSize):`—`})]})]}),(0,Q.jsxs)($m,{children:[(0,Q.jsx)(eh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,Q.jsx)(eh,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,Q.jsx)(eh,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(th,{children:[(0,Q.jsx)(nh,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(rh,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(Jm,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(ih,{children:[(0,Q.jsx)(ah,{}),(0,Q.jsx)(oh,{onClick:()=>a(null),type:`button`,children:c(`cancel`)}),(0,Q.jsx)(sh,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(i&&t.size===1){let[e]=[...t];yi(jm,e)}a(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function Pm({path:e,directory:t}){let n=or(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(st,{size:22}):(0,Q.jsx)(V,{size:22})}var Fm=W(Li)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Im=W.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Lm=W.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Rm=W.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,zm=W.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,Bm=W.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,Vm=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Hm=W.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,Um=W.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,Wm=W.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,Gm=W.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,Km=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qm=W.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,Jm=W.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,Ym=W.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,Xm=W.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,Zm=W.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Qm=W.span`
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
`,$m=W.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,eh=W.button`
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
`,th=W.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,nh=W(y)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,rh=W(Fe)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,ih=W(Ri)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,ah=W.div`
    flex: 1;
`,oh=W(ze)`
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
`,sh=W(oh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function ch(){let e=U(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Xi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&B.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(bo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function lh(){let e=U(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(Na((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Na(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(to({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(uh,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Ii,{children:e(`archive_password`)}),(0,Q.jsx)(dh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(fh,{title:t.archive,children:t.archive}),(0,Q.jsx)(ph,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(mh,{children:[(0,Q.jsx)(ze,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(Se,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var uh=W(Li)`
    width: min(430px, 100%);
`,dh=W.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,fh=W.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ph=W(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,mh=W(Ri)`
    margin-top: 16px;
`;function hh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=U(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(gh,{children:[(0,Q.jsx)(tt,{}),(0,Q.jsx)(_h,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(vh,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(yh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)($e,{size:12})}),(0,Q.jsx)(yh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(ft,{size:12})}),(0,Q.jsx)(yh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(ft,{size:12})})]}),(0,Q.jsx)(bh,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(bh,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(xh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(ct,{size:12}):(0,Q.jsx)(it,{size:12})}),(0,Q.jsx)(yh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(nt,{size:12})})]})}var gh=W.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${rn}
    color: var(--text-muted);
    ${It}
`,_h=W.input`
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
`,vh=W.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,yh=W.button`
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
`,bh=W.button`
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
`,xh=W(bh)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Sh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=U(),s=va(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,m]=(0,X.useState)([]),[h,g]=(0,X.useState)(0),[_,v]=(0,X.useState)(null),[y,b]=(0,X.useState)(null),x=yf(),C=(0,X.useRef)(null),w=(0,X.useRef)(null),ee=(0,X.useRef)(0),T=S(e),te=T?x[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==ee.current&&(ee.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&C.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let E=()=>{d(e.replace(/\\/g,`/`)),l(!0)},ne=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){m([]);return}let e=Eh(u);if(!e){m([]);return}let t=new AbortController,n=window.setTimeout(()=>{Pn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));m(i),g(0)},()=>{t.signal.aborted||m([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let re=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=w.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(Mh,{onPointerDown:e=>e.stopPropagation(),ref:w,children:[(0,Q.jsxs)(Ih,{children:[(0,Q.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),g(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),g(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(h,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?re(f[Math.min(h,f.length-1)],e.ctrlKey||e.metaKey):ne(e):e.key===`Escape`&&(f.length>0?m([]):l(!1))},ref:C,spellCheck:!1,value:u}),(0,Q.jsx)(p,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(nt,{size:12})}),(0,Q.jsx)(p,{$apply:!0,onClick:ne,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)($e,{size:14})})]}),f.length>0&&_&&(0,eo.createPortal)((0,Q.jsx)(Nh,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:f.map((e,t)=>(0,Q.jsxs)(Ph,{$active:t===h,onClick:t=>re(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,Q.jsx)(Mc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(Fh,{children:e.name})]},e.path))}),document.body)]});let ie=t?[{label:t,path:e,icon:n}]:Ch(e,te)??Th(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Dh,{onClick:E,title:o(`click_to_type_a_path`),children:ie.map((t,n)=>(0,Q.jsxs)(Oh,{$last:n===ie.length-1,children:[n>0&&(0,Q.jsx)(Ah,{children:(0,Q.jsx)(ft,{size:9})}),(0,Q.jsxs)(jh,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(kh,{children:(0,Q.jsx)(Ms,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(kh,{children:t.icon}),t.label]})]},t.path))}),y&&(0,Q.jsx)(Pi,{items:[{label:o(`open`),icon:(0,Q.jsx)(At,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(mt,{size:14}),separatorBefore:!0,onSelect:()=>void ki(y.path)},...Cf(y.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(bt,{size:14}),onSelect:()=>void Hr(y.path)},{label:o(`properties`),icon:(0,Q.jsx)(Ct,{size:14}),onSelect:()=>void hr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function Ch(e,t){let n=S(e);if(!n)return null;let r=Le(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(et,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function wh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Th(e,t){let n=wh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>j(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Eh(e){if(Cf(e)||m(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Dh=W.div`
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
`,Oh=W.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,kh=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Ah=W.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,jh=W.button`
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
`,Mh=W.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Nh=W.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${rn}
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
`,Ph=W.button`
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
`,Fh=W.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ih=W(I)`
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
`;function Lh({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:u=[],asideRef:d,onNavigate:f,onOpenView:p}){let[m,h]=(0,X.useState)([]),g=U(),[_,v]=(0,X.useState)(null),y=va();(0,X.useEffect)(()=>{An().then(e=>{v(e),h(ii(e,o).filter(e=>e.pinned))},()=>{v(null),h([])})},[s,o]),(0,X.useEffect)(()=>{if(!B.available)return;let e=m.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return B.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>B.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[m,o]);let b=a===`files`;return(0,Q.jsxs)(Gh,{ref:d,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(Kh,{children:[!l.includes(`home`)&&(0,Q.jsxs)(Zh,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>p(`home`,si(e)),title:g(`overview`),type:`button`,children:[(0,Q.jsx)(Lt,{}),(0,Q.jsx)($h,{children:g(`overview`)})]}),!l.includes(`recycle`)&&(0,Q.jsxs)(Zh,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>p(`recycle`,si(e)),title:g(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(lt,{}),(0,Q.jsx)($h,{children:g(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,Q.jsxs)(Zh,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>p(`gallery`,si(e)),title:g(`gallery`),type:`button`,children:[(0,Q.jsx)(kt,{}),(0,Q.jsx)($h,{children:g(`gallery`)})]}),!l.includes(`history`)&&(0,Q.jsxs)(Zh,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>p(`history`,si(e)),title:g(`history`),type:`button`,children:[(0,Q.jsx)(Kt,{}),(0,Q.jsx)($h,{children:g(`history`)})]})]}),m.filter(e=>!u.includes(e.kind)).map(a=>(0,Q.jsxs)(Jh,{children:[(0,Q.jsxs)(Zh,{as:`div`,$active:!1,children:[(0,Q.jsx)(Qh,{children:(0,Q.jsx)(qr,{panel:a,size:16})}),(0,Q.jsx)($h,{children:g(a.title)})]}),(0,Q.jsx)(Yh,{children:(0,Q.jsxs)(Xh,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Jr(a,e,_).map(e=>(0,Q.jsxs)(Zh,{$active:b&&j(i,e.path),"data-sidebar-active":b&&j(i,e.path)?`true`:void 0,onClick:t=>f(e.path,si(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Ms,{place:e}),(0,Q.jsx)($h,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ya(y,e.path);return(0,Q.jsxs)(Zh,{$active:b&&j(i,e.path),onClick:t=>e.isDirectory?f(e.path,si(t)):void lr(e.path),title:e.path,type:`button`,children:[t&&y.useIcons?(0,Q.jsx)(Ms,{place:t}):(0,Q.jsx)(Mc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)($h,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,Q.jsx)(Bh,{historyVersion:c,onNavigate:f}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)(Zh,{$active:b&&j(i,e.name),onClick:t=>f(e.name,si(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(at,{}),(0,Q.jsxs)($h,{children:[le(e),(0,Q.jsxs)(eg,{children:[re(e.freeSpace),` free`]}),(0,Q.jsx)(tg,{duration:130,ratio:t,tone:pe(t)})]})]},e.name)}),a.kind===`favorites`&&(0,Q.jsx)(Hh,{favorites:_?.favorites??[],onNavigate:f}),a.kind===`share`&&(0,Q.jsx)(Vh,{onNavigate:f}),a.kind===`folder`&&(0,Q.jsx)(Uh,{onNavigate:f,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,Q.jsx)(qh,{children:(0,Q.jsxs)(Zh,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>p(`settings`,si(e)),title:g(`settings`),type:`button`,children:[(0,Q.jsx)(Ct,{}),(0,Q.jsx)($h,{children:g(`settings`)})]})})]})}var Rh=10,zh=40;function Bh({historyVersion:e=0,onNavigate:t}){let n=U(),[r,i]=(0,X.useState)(null),a=va();return(0,X.useEffect)(()=>{Wn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ya(a,e.path);return(0,Q.jsxs)(Zh,{$active:!1,onClick:n=>t(e.path,si(n)),title:de(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Ms,{place:r}):(0,Q.jsx)(Mc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)($h,{children:r?.name||e.name})]},e.path)})}function Vh({onNavigate:e}){let t=U(),[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{di().then(r,()=>r([]))},[]),(0,X.useEffect)(()=>B.on(e=>{e.type===`share.peers`&&di().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)(Zh,{as:`div`,$active:!1,children:(0,Q.jsx)($h,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)(Zh,{$active:!1,onClick:r=>e(Le(t.id,n.id),si(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(et,{size:16}),(0,Q.jsxs)($h,{children:[n.name,(0,Q.jsx)(eg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function Hh({favorites:e,onNavigate:t}){let n=U(),r=va();return e.length===0?(0,Q.jsx)(Zh,{as:`div`,$active:!1,children:(0,Q.jsx)($h,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=ya(r,e.path);return(0,Q.jsxs)(Zh,{$active:!1,onClick:n=>e.isDirectory?t(e.path,si(n)):void lr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Ms,{place:n}):(0,Q.jsx)(Mc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)($h,{children:n?.name||e.name})]},e.path)})})}function Uh({path:e,onNavigate:t}){let[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(r(null),nr(e,!1).then(r,()=>r(null)))},[e]),(0,X.useEffect)(()=>{if(e&&B.available)return Xi(`fs.changed`,t=>{typeof t?.path==`string`&&j(t.path,e)&&nr(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,Rh),o=i.filter(e=>!e.isDirectory).slice(0,zh);return(0,Q.jsxs)(Q.Fragment,{children:[a.map(e=>(0,Q.jsx)(Wh,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,Q.jsx)(Wh,{entry:e,onNavigate:t},e.fullPath))]})}function Wh({entry:e,onNavigate:t}){let n=va(),r=ya(n,e.fullPath);return(0,Q.jsxs)(Zh,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,si(n)):void lr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Ms,{place:r}):(0,Q.jsx)(Mc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)($h,{children:r?.name||e.name})]})}var Gh=W.aside`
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

    &:not(:hover):not(:focus-within) ${()=>eg},
    &:not(:hover):not(:focus-within) ${()=>tg} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,Kh=W.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,qh=W(Kh)`
    margin-top: auto;
`,Jh=W.div`
    display: flex;
    flex-direction: column;
`,Yh=W.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Gh}:hover ${Jh}:hover > &,
    ${Gh}:focus-within ${Jh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Xh=W.div`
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
`,Zh=W.button`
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
`,Qh=W.span`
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
`,$h=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,eg=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,tg=W(Me)`
    margin-top: 1px;
`;function ng({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=U(),o=kf(),s=(0,X.useRef)(null),c=r;return Ce(s,()=>c(!1),{enabled:n}),(0,Q.jsxs)(rg,{ref:s,children:[(0,Q.jsx)(_e,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(Ze,{size:15})}),n&&(0,Q.jsxs)(Te,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Ne,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(Ze,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(F,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),e.length===0?(0,Q.jsx)(cg,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(P,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Tf(n);return(0,Q.jsxs)(ig,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(Df,{location:n}),(0,Q.jsxs)(ag,{children:[(0,Q.jsx)(og,{children:o(n)}),(0,Q.jsx)(sg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var rg=W.div`
    position: relative;
    display: flex;
`,ig=W.button`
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
`,ag=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,og=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sg=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cg=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function lg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=U(),l=(0,X.useRef)(null),u=s;return Ce(l,()=>u(!1),{enabled:o}),(0,Q.jsxs)(dg,{ref:l,children:[(0,Q.jsx)(_e,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Q.jsx)(dt,{size:15})}),o&&(0,Q.jsxs)(Te,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Q.jsxs)(Ne,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(dt,{size:12}),c(`all_tabs`)]}),(0,Q.jsx)(F,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),(0,Q.jsxs)(P,{children:[(0,Q.jsx)(fg,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Q.jsxs)(pg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(mg,{children:(0,Q.jsx)(ug,{tab:e})}),(0,Q.jsxs)(hg,{children:[(0,Q.jsxs)(gg,{children:[e.pinned&&(0,Q.jsx)(_g,{children:(0,Q.jsx)(mn,{size:9})}),e.title]}),(0,Q.jsxs)(yg,{children:[n&&(0,Q.jsxs)(bg,{children:[(0,Q.jsx)(xg,{$color:n.color}),n.name]}),(0,Q.jsx)(vg,{children:e.path})]})]})]},e.id)}),(0,Q.jsx)(fg,{children:c(`saved_groups`)}),n.length===0?(0,Q.jsx)(Cg,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Q.jsxs)(pg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Q.jsx)(mg,{children:(0,Q.jsx)(Sg,{$color:e.color})}),(0,Q.jsxs)(hg,{children:[(0,Q.jsx)(gg,{children:e.name}),(0,Q.jsx)(vg,{children:de(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Q.jsxs)(wg,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Q.jsx)(Kt,{size:14}),c(`history`)]})]})]})}function ug({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(on,{size:13});case`settings`:return(0,Q.jsx)(Ct,{size:13});case`recycle`:return(0,Q.jsx)(lt,{size:13});case`gallery`:return(0,Q.jsx)(kt,{size:13});case`history`:return(0,Q.jsx)(Kt,{size:13});default:return e.archive?(0,Q.jsx)(fn,{size:13}):(0,Q.jsx)(st,{size:13})}}var dg=W.div`
    position: relative;
    display: flex;
`,fg=W.span`
    padding: 9px 12px 5px;
    ${Ue}
    font-size: 9px;
`,pg=W.button`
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
`,mg=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,hg=W.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,gg=W.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_g=W.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,vg=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yg=W.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,bg=W.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,xg=W.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Sg=W.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Cg=W.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,wg=W.button`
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
`,Tg=W.span`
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
`;function Eg({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=U(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Ce(s,()=>i(!1),{enabled:r}),(0,Q.jsxs)(Og,{ref:s,children:[(0,Q.jsxs)(kg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?de(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Q.jsx)(ut,{size:13}),l>0&&(0,Q.jsx)(Tg,{children:l>9?`9+`:l})]}),r&&(0,Q.jsxs)(Te,{$maxHeight:`396px`,$width:`348px`,children:[(0,Q.jsxs)(Ag,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(ut,{size:12}),o(`status_center`)]}),(0,Q.jsxs)(jg,{children:[(0,Q.jsx)(Mg,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Q.jsx)(F,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]})]}),e.length===0?(0,Q.jsx)(Ng,{children:o(`no_operations_yet`)}):(0,Q.jsx)(P,{$padding:`4px`,children:e.map(e=>(0,Q.jsx)(Dg,{onCancel:n,task:e},e.id))})]})]})}function Dg({task:e,onCancel:t}){let n=U(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Q.jsxs)(Pg,{children:[(0,Q.jsxs)(Fg,{children:[(0,Q.jsx)(Ig,{$state:e.state,children:e.state===`done`?(0,Q.jsx)($e,{size:10}):e.state===`failed`?(0,Q.jsx)(nt,{size:10}):(0,Q.jsx)(xe,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Q.jsx)(Lg,{title:e.label,children:e.label}),s&&(0,Q.jsx)(Rg,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Q.jsxs)(Rg,{children:[re(e.bytesDone),` / `,re(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(Rg,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Q.jsx)(zg,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Q.jsx)(nt,{size:9})})]}),o&&(0,Q.jsx)(Bg,{children:(0,Q.jsx)(Vg,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Q.jsx)(Hg,{children:e.error})]})}var Og=W.div`
    position: relative;
    display: flex;
`,kg=W(_e)`
    position: relative;
`,Ag=W(Ne)`
    gap: 10px;
`,jg=W.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Mg=W.button`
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
`,Ng=W.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Pg=W.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${$t}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Fg=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Ig=W.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,Lg=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rg=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,zg=W.button`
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
`,Bg=W.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,Vg=W.div`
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
`,Hg=W.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function Ug(){if(!B.available)return[];try{return(await wn.readBlock(`/history`)).rows.map(e=>{let t=Gg(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await B.request(`fs.history.list`)).entries}}async function Wg(e){return B.available?(await B.request(`fs.history.undoTo`,{id:e})).ok:!1}function Gg(e){return typeof e==`string`?e:``}function Kg({open:e,onOpenChange:t,shortcut:n=``}){let r=U(),[i,a]=(0,X.useState)([]),[o,s]=(0,X.useState)(!1),c=(0,X.useRef)(null),l=t,u=()=>void Ug().then(a,()=>a([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||u()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),Ce(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await Wg(e),u()}finally{s(!1)}};return(0,Q.jsxs)(Yg,{ref:c,children:[(0,Q.jsx)(_e,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,Q.jsx)(Kt,{size:14})}),e&&(0,Q.jsxs)(Te,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Ne,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(Kt,{size:12}),r(`history`)]}),(0,Q.jsx)(F,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),i.length===0?(0,Q.jsx)(r_,{children:r(`no_operations_yet`)}):(0,Q.jsx)(P,{children:i.map(e=>(0,Q.jsxs)(Xg,{children:[(0,Q.jsxs)(Zg,{children:[(0,Q.jsxs)(Qg,{children:[(0,Q.jsx)(Jg,{label:e.label}),qg(r,e.label)]}),(0,Q.jsx)($g,{children:Ae(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(e_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(t_,{children:(0,Q.jsx)(n_,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function qg(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function Jg({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(lt,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(mt,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(_n,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(fn,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(Qe,{size:13}):(0,Q.jsx)(At,{size:13})}var Yg=W.div`
    position: relative;
    display: flex;
`,Xg=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,Zg=W.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,Qg=W.span`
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
`,$g=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,e_=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,t_=W.div`
    display: flex;
    justify-content: flex-end;
`,n_=W(Fe)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,r_=W.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,i_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(i_||{}),a_=[0,1],o_=[1,0],s_=[2,3],c_=[3,2],l_={L:a_,M:o_,Q:s_,H:c_},u_=/^\d*$/,d_=/^[A-Z0-9 $%*+./:-]*$/,f_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,p_=1,m_=40,h_=3,g_=3,__=40,v_=10,y_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],b_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],x_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<p_||e>m_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,i_.Timing),this.setFunctionModule(e,6,e%2==0,i_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,C_(r,e));this.setFunctionModule(8,7,C_(r,6)),this.setFunctionModule(8,8,C_(r,7)),this.setFunctionModule(7,8,C_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,C_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,C_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,C_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=C_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,i_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,i_.Alignment)}setFunctionModule(e,t,n,r=i_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==R_(t,n))throw RangeError(`Invalid argument`);let r=b_[n[0]][t],i=y_[n[0]][t],a=Math.floor(L_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=z_(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=B_(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(L_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=C_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=h_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*__),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*__}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=h_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*__),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*__}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=g_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*v_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function S_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function C_(e,t){return!!(e>>>t&1)}var w_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},T_=[1,10,12,14],E_=[2,9,11,13],D_=[4,8,16,16];function O_(e,t){return e[Math.floor((t+7)/17)+1]}function k_(e){let t=[];for(let n of e)S_(n,8,t);return new w_(D_,e.length,t)}function A_(e){if(!N_(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);S_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new w_(T_,e.length,t)}function j_(e){if(!P_(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=f_.indexOf(e.charAt(n))*45;r+=f_.indexOf(e.charAt(n+1)),S_(r,11,t)}return n<e.length&&S_(f_.indexOf(e.charAt(n)),6,t),new w_(E_,e.length,t)}function M_(e){return e===``?[]:N_(e)?[A_(e)]:P_(e)?[j_(e)]:[k_(I_(e))]}function N_(e){return u_.test(e)}function P_(e){return d_.test(e)}function F_(e,t){let n=0;for(let r of e){let e=O_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function I_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function L_(e){if(e<p_||e>m_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function R_(e,t){return Math.floor(L_(e)/8)-y_[t[0]][e]*b_[t[0]][e]}function z_(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=V_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=V_(n,2)}return t}function B_(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=V_(t,e))}return n}function V_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function H_(e,t,n=1,r=40,i=-1,a=!0){if(!(p_<=n&&n<=r&&r<=m_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=R_(o,t)*8,i=F_(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[o_,s_,c_])a&&s<=R_(o,e)*8&&(t=e);let c=[];for(let t of e){S_(t.mode[0],4,c),S_(t.numChars,O_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=R_(o,t)*8;S_(0,Math.min(4,l-c.length),c),S_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)S_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new x_(o,t,u,i)}function U_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?M_(e):Array.isArray(e)?[k_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=H_(c,l_[n],i,a,o,r),u=W_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function W_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=i_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function G_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function K_(e,t={}){let n=U_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${G_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${G_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function q_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=U(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||mi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),Ce(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>j(t.path,e))??!1;return(0,Q.jsxs)(J_,{ref:l,children:[(0,Q.jsxs)(Y_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,Q.jsx)(et,{size:15}),a&&a.shares.length>0&&(0,Q.jsx)(Tg,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,Q.jsxs)(Te,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Q.jsxs)(Ne,{children:[(0,Q.jsxs)(we,{children:[(0,Q.jsx)(pt,{size:12}),i(`share`)]}),(0,Q.jsx)(F,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),(0,Q.jsxs)(P,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Q.jsxs)(X_,{children:[(0,Q.jsx)(wt,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,Q.jsx)(tv,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,Q.jsx)(nv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,Q.jsxs)(rv,{children:[(0,Q.jsxs)(iv,{children:[(0,Q.jsx)(av,{title:e.path,children:e.name}),(0,Q.jsx)(sv,{disabled:s,onClick:()=>void d(()=>ui(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,Q.jsx)(nt,{size:10})})]}),(0,Q.jsx)(ov,{title:e.path,children:e.path}),(0,Q.jsxs)(cv,{children:[(0,Q.jsxs)(lv,{$active:e.mode===`client`,onClick:()=>void d(()=>vi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(wt,{size:11}),i(`app`)]}),(0,Q.jsxs)(lv,{$active:e.mode===`web`,onClick:()=>void d(()=>vi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(Ye,{size:11}),i(`web`)]})]})]},e.id)),(0,Q.jsxs)(uv,{disabled:s||e.length===0||f,onClick:()=>void d(()=>hi(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(Qe,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,Q.jsxs)(dv,{children:[(0,Q.jsxs)(fv,{children:[(0,Q.jsx)(Ye,{size:12}),i(`browser_access`)]}),(0,Q.jsxs)(Q_,{children:[(0,Q.jsx)($_,{children:a.urls.map(e=>(0,Q.jsx)(pv,{onClick:()=>void St(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,Q.jsx)(Z_,{value:a.preferredUrl})]}),(0,Q.jsx)(tv,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var J_=W.div`
    position: relative;
    display: flex;
`,Y_=W(_e)`
    position: relative;
`,X_=W.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${ln}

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
`;function Z_({value:e}){let t=U(),n=(0,X.useMemo)(()=>K_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(ev,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var Q_=W.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,$_=W.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,ev=W.div`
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
`,tv=W.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,nv=W.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,rv=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${ln}
`,iv=W.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,av=W.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ov=W.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sv=W.button`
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
`,cv=W.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,lv=W.button`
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
`,uv=W.button`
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
`,dv=W.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,fv=W.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,pv=W.button`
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
`,mv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),hv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),gv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),_v=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),vv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),yv=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function bv({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:ee,shortcuts:T,currentFolder:te,groups:E=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:ie,onGroupContextMenu:ae,onTabSelect:D,onReorderGroup:oe,onReorderToEnd:O,onReorderGroupToEnd:se,savedGroups:ce=[],onRestoreSavedGroup:k,onOpenHistory:le}){let A=U(),j=an(),ue=Ot(),[de,fe]=(0,X.useState)({left:!1,right:!1}),[pe,me]=(0,X.useState)(null),[M,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),[ve,ye]=(0,X.useState)(null),[be,N]=(0,X.useState)(`before`),[xe,Se]=(0,X.useState)(null),[P,Ce]=(0,X.useState)(null),we=(0,X.useRef)(null),Te=(0,X.useRef)(null),Ee=(0,X.useRef)(null),De=e.find(e=>e.id===t)?.kind,Oe=De===`files`||De===`recycle`||De===`gallery`,ke=(0,X.useCallback)(()=>{let e=Te.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;fe(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{ke();let e=Te.current;if(!e)return;let t=new ResizeObserver(ke);return t.observe(e),()=>t.disconnect()},[ke,e.length]),(0,X.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,X.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ae=e=>Te.current?.scrollBy({left:e,behavior:`smooth`}),je=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,ye(null)},Me=(0,X.useRef)(void 0),Ne=()=>{window.clearTimeout(Me.current),Me.current=void 0,_e(null)},Pe=()=>{xe||(window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>_e(null),160))},Fe=()=>{window.clearTimeout(Me.current),Me.current=void 0},Ie=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();_e({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(Me.current),[]),(0,X.useEffect)(()=>{ge&&!E.find(e=>e.id===ge.id)?.collapsed&&_e(null)},[E,ge]);let F=e=>e.groupId?E.find(t=>t.id===e.groupId):void 0,I=[],Le=new Map;for(let n of e){let e=F(n);if(!e){I.push({kind:`tab`,tab:n});continue}let r=Le.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Le.set(e.id,r),I.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,Q.jsxs)(Lv,{$active:e.id===t,$dragging:pe===e.id,$dropTarget:ve===e.id,$dropAfter:be===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Fc(t.dataTransfer)||!xv(e)||(t.preventDefault(),we.current?.id===e.id))return;je(),ye(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||ve===e.id)&&je()},onDragEnd:()=>{me(null),je()},onDragOver:t=>{if(M||pe){if(e.id!==pe&&e.groupId!==M){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(ve!==e.id||be!==r)&&(ye(e.id),N(r))}t.preventDefault()}else Fc(t.dataTransfer)&&xv(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>me(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(M)oe?.(M,e.id,r),he(null);else if(pe)s(pe,e.id,r,e.groupId??null);else if(xv(e)&&Fc(t.dataTransfer)){let{paths:n,move:r}=Ic(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}me(null),je()},onClick:t=>{D?D(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ie?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(Sv,{tab:e}),!e.pinned&&(0,Q.jsx)(Rv,{children:e.title}),!e.pinned&&e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(zv,{children:`|`}),(0,Q.jsx)(Cv,{place:e.partner.place}),(0,Q.jsx)(Rv,{children:e.partner.title})]}),!e.pinned&&(0,Q.jsx)(Bv,{"data-shortcut":Xr(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:A(`close_tab`),children:(0,Q.jsx)(gv,{})})]},e.id),Be={onDragOver:e=>{(pe||M)&&e.preventDefault()},onDrop:e=>{(pe||M)&&(e.preventDefault(),M?(se?.(M),he(null)):pe&&(O?.(pe),me(null),je()))}};return(0,Q.jsxs)(wv,{children:[(0,Q.jsx)(Tv,{children:(0,Q.jsx)(wt,{size:19})}),(0,Q.jsxs)(Ev,{children:[de.left&&(0,Q.jsx)(Iv,{onClick:()=>Ae(-180),title:A(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(mv,{})}),(0,Q.jsx)(Dv,{"data-scrollbar":`none`,onScroll:ke,onWheel:e=>{let t=Te.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Te,children:I.map(t=>t.kind===`group`?(0,Q.jsxs)(Ov,{$color:t.group.color,children:[(0,Q.jsxs)(kv,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ne(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ne(),ae?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>he(null),onDragOver:e=>{(M&&M!==t.group.id||pe)&&e.preventDefault()},onDragStart:e=>{he(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(M){if(M===t.group.id)return;n.preventDefault(),o&&oe?.(M,o.id,a),he(null)}else pe&&!r.some(e=>e.id===pe)&&(n.preventDefault(),o&&s(pe,o.id,a,t.group.id),me(null))},onPointerEnter:e=>Ie(t.group,e.currentTarget),onPointerLeave:Pe,title:t.group.collapsed?A(`expand_group`):A(`collapse_group`),type:`button`,children:[(0,Q.jsx)(Av,{style:{background:t.group.color}}),(0,Q.jsx)(jv,{children:t.group.name}),(0,Q.jsx)(Mv,{children:t.group.count}),(0,Q.jsx)(Nv,{$collapsed:t.group.collapsed,children:(0,Q.jsx)(hv,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),de.right&&(0,Q.jsx)(Iv,{onClick:()=>Ae(180),title:A(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(hv,{})}),(0,Q.jsx)(Hv,{"data-shortcut":Xr(T.newTab),onClick:o,title:A(`new_tab`),type:`button`,children:(0,Q.jsx)(Qe,{size:13})}),(0,Q.jsx)(Vv,{...Be})]}),ge&&(()=>{let t=E.find(e=>e.id===ge.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,eo.createPortal)((0,Q.jsx)(Pv,{onPointerEnter:Fe,onPointerLeave:Pe,style:{left:ge.left,top:ge.top},children:n.map(e=>(0,Q.jsxs)(Fv,{$drop:P?.id===e.id?P.after?`after`:`before`:null,$dragging:xe===e.id,draggable:!0,onClick:()=>{Ne(),i(e.id)},onDragEnd:()=>{Se(null),Ce(null)},onDragOver:t=>{if(!xe||xe===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(P?.id!==e.id||P.after!==r)&&Ce({id:e.id,after:r}),Fe()},onDragStart:t=>{Se(e.id),t.dataTransfer.effectAllowed=`move`,Fe()},onDrop:n=>{if(!xe||xe===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(xe,e.id,n.clientY>r.top+r.height/2,t.id),Se(null),Ce(null),Fe()},type:`button`,children:[(0,Q.jsx)(Sv,{tab:e}),(0,Q.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Q.jsx)(Uv,{...ue,...Be}),(0,Q.jsxs)(Wv,{children:[(0,Q.jsx)(Kv,{$active:b,"data-shortcut":Xr(T.splitView),disabled:!x,onClick:S,title:A(b?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(qt,{size:15})}),(0,Q.jsx)(Kv,{$active:C,"data-shortcut":Xr(T.detailsPanel),disabled:!w,onClick:ee,title:A(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(Ht,{size:15})}),(0,Q.jsxs)(Gv,{$active:v,"data-shortcut":Xr(T.fileTray),onClick:y,title:A(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)(nn,{size:14}),_>0&&(0,Q.jsx)(Tg,{children:_>9?`9+`:_})]}),(0,Q.jsx)(lg,{tabs:e,groups:E,savedGroups:ce,onSelect:e=>i(e),onRestoreGroup:e=>k?.(e),onOpenHistory:e=>le?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Q.jsx)(ng,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Xr(T.closedTabsPanel)}),(0,Q.jsx)(Kg,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Xr(T.historyPanel)}),(0,Q.jsx)(q_,{currentFolder:te,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Xr(T.sharePanel)}),(0,Q.jsx)(Eg,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Xr(T.statusCenter)}),(0,Q.jsx)(Re,{...l,disabled:!Oe,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Xr(T.viewMenu)}),(0,Q.jsx)(qv,{onClick:j.minimize,title:A(`minimize`),type:`button`,children:(0,Q.jsx)(_v,{})}),(0,Q.jsx)(qv,{onClick:j.toggleMaximize,title:j.maximized?A(`restore`):A(`maximize`),type:`button`,children:j.maximized?(0,Q.jsx)(yv,{}):(0,Q.jsx)(vv,{})}),(0,Q.jsx)(Jv,{onClick:j.close,title:A(`close`),type:`button`,children:(0,Q.jsx)(gv,{})})]})]})}function xv(e){return e.kind===`files`&&(!E(e.path)||w(e.path))}function Sv({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(on,{size:13});case`settings`:return(0,Q.jsx)(Ct,{size:13});case`recycle`:return(0,Q.jsx)(lt,{size:13});default:return e.archive?(0,Q.jsx)(fn,{size:13}):(0,Q.jsx)(Cv,{place:e.place})}}function Cv({place:e}){return e?(0,Q.jsx)(Ms,{place:e,size:13}):(0,Q.jsx)(st,{size:13})}var wv=W.header`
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
`,Tv=W.span`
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
`,Ev=W.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Dv=W.div`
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
`,Ov=W.div`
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
`,kv=W.button`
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
`,Av=W.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,jv=W.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mv=W.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Nv=W.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Pv=W.div`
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
    ${sn}
`,Fv=W.button`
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
`,Iv=W.button`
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
`,Lv=W.button`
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
`,Rv=W.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zv=W.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,Bv=W.span`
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
`,Vv=W.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,Hv=W.button`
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
`,Uv=W.div`
    flex: 1;
    min-width: 28px;
`,Wv=W.div`
    display: flex;
    flex-shrink: 0;
`,Gv=W.button`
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
`,Kv=W.button`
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
`,qv=W.button`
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
`,Jv=W(qv)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function Yv(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,eo.createPortal)((0,Q.jsx)(Xv,{tooltip:e}),document.body):null}function Xv({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(Zv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(Qv,{children:e.text}),e.shortcut&&(0,Q.jsx)($v,{children:e.shortcut})]})}var Zv=W.div`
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
    ${$t}
`,Qv=W.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,$v=W.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,ey=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function ty(e){return`"${e.replaceAll(`"`,``)}"`}function ny(e){let t=document.documentElement.style;for(let n of ey){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${ty(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function ry(){return B.available?(await B.request(`app.fonts`)).fonts??[]:[]}var iy=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],ay=`yafm.recycle.columns`,oy=`yafm.recycle.preview`,sy=`yafm.recycle.mode`,cy=`yafm.recycle.gridSize`,ly=`yafm.recycle.iconSize`;function uy(){let e=Ti(ay),t=iy.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function dy(e){yi(ay,e)}function fy(){return Ti(oy)??!0}function py(e){yi(oy,e)}function my(){return Ti(sy)===`grid`?`grid`:`list`}function hy(e){yi(sy,e)}function gy(){return xi(cy,148)}function _y(e){wi(cy,e)}function vy(){return xi(ly,18)}function yy(e){wi(ly,e)}function by({deviceName:t,code:n,onAccept:r,onReject:i}){let a=U(),o=(0,X.useRef)(null);return to({onCancel:i,onConfirm:r,initialFocus:o}),(0,eo.createPortal)((0,Q.jsx)(Y,{$zIndex:4500,children:(0,Q.jsxs)(xy,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(Sy,{children:[(0,Q.jsx)(et,{size:15}),a(`pair_for_sharing`)]}),(0,Q.jsx)(Cy,{children:a(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:t})}),(0,Q.jsx)(wy,{children:n}),(0,Q.jsx)(Ty,{children:a(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Ey,{children:[(0,Q.jsx)(e,{onClick:i,type:`button`,children:a(`reject`)}),(0,Q.jsx)(Dy,{onClick:r,ref:o,type:`button`,children:a(`accept`)})]})]})}),document.body)}var xy=W(Li)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Sy=W(Ii)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Cy=W.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,wy=W.div`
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
`,Ty=W.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Ey=W(Ri)`
    margin-top: 4px;
`,Dy=W(Se)`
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
`,Oy=new Map;function ky(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ay(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function jy(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=ky(e,t);if(r.length===0)return;let i=Oy.get(n);i||(i=new Map,Oy.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function My(e){Oy.delete(e)}function Ny(e,t){let n=Oy.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ay(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Py=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Fy(e){return e?e instanceof HTMLInputElement?!Py.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Iy(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Fy(t))return t;return null}function Ly(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Ry(e){e.focus(),document.execCommand(`delete`)}function zy(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function By(){let e=U(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Iy(e.target)??Iy(document.activeElement),r=t?Ly(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,Q.jsx)(ot,{size:14}),disabled:!t.cuttable,onSelect:()=>{ki(t.text),r&&Ry(r)}},{label:e(`copy`),icon:(0,Q.jsx)(mt,{size:14}),disabled:!i,onSelect:()=>void ki(t.text)},{label:e(`paste`),icon:(0,Q.jsx)(zt,{size:14}),onSelect:()=>void na().then(e=>{r&&e&&zy(r,e)})}]:[{label:e(`copy`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void ki(t.text)}];return(0,Q.jsx)(Pi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var Vy=W.button`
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
`,Hy=W.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,Uy=`modulepreload`,Wy=function(e){return`/`+e},Gy={},Ky=function(e){return e.pathname.endsWith(`.css`)},qy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Jy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Wy(t,n);let r=s(t),i=Ky(r);return qy(Gy,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Uy,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Yy=(0,X.lazy)(()=>Jy(()=>import(`./OverviewView-YdUMV9EF.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),Xy=(0,X.lazy)(()=>Jy(()=>import(`./SettingsView-uOqOgtVT.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),Zy=(0,X.lazy)(()=>Jy(()=>import(`./GalleryView-Bmkn2Dic.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),Qy=(0,X.lazy)(()=>Jy(()=>import(`./RecycleView-B6tQWBEH.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),$y=(0,X.lazy)(()=>Jy(()=>import(`./HistoryView-Cm1J1i3r.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),eb=0,tb=new Set;function nb(e){tb.add(e),B.send({type:`app.navigate.done`,payload:{path:e}})}var rb=20,ib=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],ab=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function ob(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var sb=4e3,cb=2e4,lb=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function ub(e){return e.history[e.index]??wf(`home`)}function db(e){return Tf(ub(e))??`files`}function fb(e){let t=ub(e);return Tf(t)?``:e.listing?.path||t}function pb(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||db(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function mb(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function hb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||qn().iconSize,gridSize:e.view?.gridSize||t.gridSize||qn().gridSize,sort:e.view?.sort??qn().sort,sortDescending:e.view?.sortDescending??qn().sortDescending,columns:t.columns??qn().columns??[]}}function gb(e=wf(`home`)){return eb+=1,{id:`tab-${eb}`,listing:null,loading:!Tf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function _b(e){let t=o(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function vb(e){return E(e)?rr(e):void 0}function yb(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return de(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:re(n)})}function bb(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function xb(e,t,n){if(!e||!j(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>O(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(O(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=O(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(O(e.fullPath));if(!t){o.push(e);continue}let n=bb(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function Sb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Cb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function wb(){let e=U(),[t,n]=(0,X.useState)(()=>[gb()]),[r,i]=(0,X.useState)(()=>t[0].id),[a,s]=(0,X.useState)(()=>new Set([t[0].id])),c=(0,X.useRef)(t[0].id),[l,d]=(0,X.useState)([]),[f,p]=(0,X.useState)([]),[h,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),[x,S]=(0,X.useState)(null),[C,ee]=(0,X.useState)(()=>{let e=xi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[T,te]=(0,X.useState)(!1),[ne,re]=(0,X.useState)(!1),[ie,D]=(0,X.useState)(!1),oe=(0,X.useRef)(null),se=(0,X.useRef)(null),[k,le]=(0,X.useState)([]),[A,ue]=(0,X.useState)([]),[pe,me]=(0,X.useState)(null),[M,he]=(0,X.useState)(null),[ge,_e]=(0,X.useState)(null),ye=Wt(),be=vr(),[xe,Se]=(0,X.useState)(null);(0,X.useEffect)(()=>(fr(e=>Se(e)),()=>fr(null)),[]),(0,X.useEffect)(()=>{if(!xe)return;let t=null,n=!0;return da(xe.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:fa(e)},()=>void 0),()=>{n=!1,fa(t)}},[xe]);let[P,Ce]=(0,X.useState)(Ei),[we,Te]=(0,X.useState)(0),[De,Oe]=(0,X.useState)(0),[ke,Ae]=(0,X.useState)(0),[je,Me]=(0,X.useState)(null),Ne=(0,X.useRef)(0),[Pe,Fe]=(0,X.useState)(Ei),[Ie,F]=(0,X.useState)(0),[I,Le]=(0,X.useState)(0),[Re,ze]=(0,X.useState)(0),[Be,Ve]=(0,X.useState)(0),He=(0,X.useRef)(Be);He.current=Be;let[Ue,We]=(0,X.useState)([]),[Ge,Ke]=(0,X.useState)(10),[L,Je]=(0,X.useState)(null),Xe=Ft(ve(L?.themeMode)),Ze=(0,X.useMemo)(()=>(L?.favorites??[]).map(e=>O(e.path)),[L?.favorites]),[$e,et]=(0,X.useState)(0),[z,rt]=(0,X.useState)(()=>oi()),[it,at]=(0,X.useState)(0),[ot,st]=(0,X.useState)(0),[ct,ut]=(0,X.useState)(0),[dt,pt]=(0,X.useState)(!0),[ht,gt]=(0,X.useState)(()=>{let e=xi(`yafm.preview.width`,320);return e>=220?e:320}),[_t,vt]=(0,X.useState)(null),[bt,St]=(0,X.useState)(null),[wt,Tt]=(0,X.useState)({kind:null,info:null}),[Et,Dt]=(0,X.useState)(`primary`),[Ot,jt]=(0,X.useState)(null),[Nt,Pt]=(0,X.useState)(null),[It,Rt]=(0,X.useState)(null),[zt,Bt]=(0,X.useState)(null),[Vt,Ht]=(0,X.useState)(null),[Ut,Gt]=(0,X.useState)(null),[qt,Yt]=(0,X.useState)({primary:0,secondary:0}),[Qt,$t]=(0,X.useState)({primary:null,secondary:null}),[en,tn]=(0,X.useState)(null),[V,rn]=(0,X.useState)([]),[an,on]=(0,X.useState)({}),[sn,cn]=(0,X.useState)(!1),[ln,H]=(0,X.useState)(null),un=(0,X.useRef)(null),[W,gn]=(0,X.useState)(null),[vn,yn]=(0,X.useState)(null),xn=(0,X.useRef)([]),wn=(0,X.useRef)([]),[kn,jn]=(0,X.useState)([]),[Mn,Nn]=(0,X.useState)([]),[Pn,zn]=(0,X.useState)(!1),[Bn,Hn]=(0,X.useState)(uy),[Wn,Jn]=(0,X.useState)(fy),[Zn,tr]=(0,X.useState)(my),[or,cr]=(0,X.useState)(gy),[pr,mr]=(0,X.useState)(vy),hr=(0,X.useCallback)(e=>{Hn(e),dy(e)},[]),gr=(0,X.useCallback)(e=>{Jn(e),py(e)},[]),_r=(0,X.useCallback)(e=>{e.mode&&(tr(e.mode),hy(e.mode)),e.gridSize!==void 0&&(cr(e.gridSize),_y(e.gridSize)),e.iconSize!==void 0&&(mr(e.iconSize),yy(e.iconSize))},[]),yr=(0,X.useMemo)(()=>Pn?new Set(Mn.map(e=>e.path)):new Set,[Mn,Pn]),[br,Sr]=(0,X.useState)(!1),[Cr,wr]=(0,X.useState)([]),[Tr,Er]=(0,X.useState)(null),kr=(0,X.useRef)(0),[Ar,Pr]=(0,X.useState)(()=>{let e=Ti(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?mb({x:e.x,y:e.y}):mb({x:Math.max(20,window.innerWidth-340),y:110})}),Ir=(0,X.useCallback)(()=>{Pr(e=>mb(e)),Sr(!0)},[]),G=t.find(e=>e.id===r)??t[0],K=db(G),q=ub(G),Lr=fb(G),Hr=K===`files`?G.listing?.parent??R(Lr):null,Ur=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Gr=K===`files`&&Ur!==void 0,qr=T||ne,Jr=Ur?fb(Ur):``,Yr=Ur?Ur.listing?.parent??R(Jr):null,Qr=Gr&&Ur&&Et===`secondary`?Ur:G,ei=L?.defaultView??qn(),ti=hb(Qr,ei);(0,X.useEffect)(()=>{Ee(L?.accentColor,L?.secondaryColor,Xe)},[L?.accentColor,L?.secondaryColor,Xe]),(0,X.useEffect)(()=>{ny(L?.fonts)},[L?.fonts]),(0,X.useEffect)(()=>{qe(L?.timeFormat,L?.timeFormatPattern),N(L?.relativeTime,L?.relativeTimeWindowMinutes)},[L?.timeFormat,L?.timeFormatPattern,L?.relativeTime,L?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!L?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[L?.backgroundSource]),(0,X.useEffect)(()=>(Fn(e=>new Promise(t=>{Er({id:++kr.current,prompt:e,resolve:t})})),()=>Fn(null)),[]),(0,X.useEffect)(()=>{Dt(`primary`)},[r]),(0,X.useEffect)(()=>{Fe(Ei),Le(0),ze(0)},[K]),(0,X.useEffect)(()=>{Le(0)},[Pe.query,Pe.matchCase,Pe.regex]),(0,X.useEffect)(()=>{Le(e=>Re===0?0:Math.min(e,Re-1))},[Re]);let ni=ti.columns.includes(`linkCount`),ri=(0,X.useMemo)(()=>{let e={},t=ii(L),n={};for(let[e,t]of Object.entries(L?.placeNames??{}))n[O(e)]=t;for(let t of k)e[O(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=O(t),i=k.find(e=>O(e.path)===r);e[r]={name:n[r]??i?.name??(o(t)||t),path:t,kind:`folder`,icon:i?.icon??L?.placeIcons?.[t]??null}}return e},[k,L]),ui=yf(),di=(0,X.useMemo)(()=>({places:ri,useIcons:L?.systemIcons===!1}),[ri,L?.systemIcons]),pi=L?.defaultView?.showImages??qn().showImages,mi=L?.defaultView?.imageStripHeight??qn().imageStripHeight,hi=K===`home`?(0,Q.jsx)(Lt,{size:13}):K===`settings`?(0,Q.jsx)(Ct,{size:13}):K===`recycle`?(0,Q.jsx)(lt,{size:13}):K===`gallery`?(0,Q.jsx)(kt,{size:13}):K===`history`?(0,Q.jsx)(Kt,{size:13}):void 0,_i=P.open&&P.query.length>0,vi=(0,X.useDeferredValue)(P),bi=Qr.listing,[Si,Ci]=(0,X.useState)(!1),[Di,Oi]=(0,X.useState)(null),ki=(0,X.useRef)(null),Ai=(0,X.useRef)(0),ji=(0,X.useRef)(``),Mi=(0,X.useRef)(null),Ni=(0,X.useRef)(0),Fi=(0,X.useRef)(null),Ii=(0,X.useRef)(null),Li=_i&&(bi?.entries.length??0)>8e3&&!Si&&Tl(),Y=(0,X.useMemo)(()=>{if(!Li||!bi)return null;let e=[bi.path,bi.signature,di],t=Fi.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=bi.entries.length&&(t.entries.length===0||t.entries[0]===bi.entries[0]&&t.entries[t.entries.length-1]===bi.entries[t.entries.length-1]);if(t&&r)return bi.entries.length>t.entries.length&&bl(t.labels,bi.entries,t.entries.length,bi.entries.length,di),t.entries=bi.entries,{labels:t.labels,generation:t.generation,count:bi.entries.length};let i=yl(bi.entries,di),a=++Ni.current;return Fi.current={shape:e,entries:bi.entries,labels:i,generation:a},{labels:i,generation:a,count:bi.entries.length}},[Li,bi?.entries,bi?.path,bi?.signature,di]),Ri=(0,X.useMemo)(()=>({searching:!0,query:{query:vi.query,matchCase:vi.matchCase,regex:vi.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[vi.query,vi.matchCase,vi.regex]),zi=(0,X.useMemo)(()=>ul(Ri),[Ri]),Bi=(0,X.useRef)(Y);Bi.current=Y,(0,X.useEffect)(()=>{if(!Li||ki.current)return;let e=Ol(e=>{e.generation===Bi.current?.generation&&e.request===Ai.current&&Oi({generation:e.generation,request:e.request,specKey:ji.current,matched:e.matched})},()=>Ci(!0));e?(ki.current=e,Mi.current=null,Oi(null)):Ci(!0)},[Li]),(0,X.useEffect)(()=>{let e=ki.current;if(!Li||!e||!Y)return;let t=Mi.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,{labels:Y.labels}),Mi.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,{labels:Y.labels.slice(t.length,Y.count)}),Mi.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,{labels:Y.labels}),Mi.current={generation:Y.generation,length:Y.count})},[Li,Y?.generation,Y?.count]),(0,X.useEffect)(()=>{let e=ki.current;if(!Li||!e||!Y)return;let t=++Ai.current;ji.current=zi,e.query(Y.generation,t,Ri)},[Li,Y?.generation,Y?.count,Ri,zi]),(0,X.useEffect)(()=>()=>{ki.current?.dispose(),ki.current=null,Mi.current=null},[]),(0,X.useEffect)(()=>{_i||(Ii.current=null)},[_i]);let Vi=(0,X.useMemo)(()=>{if(!_i||!bi)return[];let e=bi.entries;if(Li){let t=Y,n=Di;if(t&&n&&n.generation===t.generation&&n.specKey===zi&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Ii.current={entries:e,generation:t.generation,hits:r},r}let r=Ii.current;return r!==null&&Y!==null&&r.generation===Y.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:vi.query,matchCase:vi.matchCase,regex:vi.regex},n=[];for(let r of e)ol(gl(r,di),t)&&n.push(r.fullPath);return n},[_i,vi,bi,di,Li,Y,zi,Di]);(0,X.useEffect)(()=>{Te(0)},[P.query,P.matchCase,P.regex,Qr.listing?.path]);let Wi=Vi.length===0?-1:Math.min(we,Vi.length-1);(0,X.useEffect)(()=>{s(e=>e.has(r)?e:new Set([r]))},[r]);let Gi=(0,X.useRef)(null),Ki=(0,X.useRef)(Qr.id);Ki.current=Qr.id;let qi=Qr.id,Ji=ub(Qr);(0,X.useEffect)(()=>{let e=Gi.current;if(!e)return;let t=t=>jy(e,t.target,Ki.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Yi=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Yi.current;Yi.current={id:qi,location:Ji},e&&e.id===qi&&e.location!==Ji&&My(qi)},[qi,Ji]),(0,X.useEffect)(()=>{let e=Gi.current;if(e)return Ny(e,qi)},[qi,Ji]);let Zi=(0,X.useCallback)(()=>{Ce(e=>({...e,open:!1,query:``})),Te(0)},[]),Qi=(0,X.useCallback)(()=>{Ce(e=>({...e,open:!0})),Oe(e=>e+1)},[]),$i=(0,X.useCallback)(()=>{Fe(e=>({...e,open:!0})),F(e=>e+1)},[]),ea=(0,X.useCallback)(()=>{Fe(Ei),Le(0),ze(0)},[]),ta=(0,X.useCallback)(e=>{Le(t=>Re===0?0:(Math.min(t,Re-1)+e+Re)%Re)},[Re]),na=(0,X.useCallback)(e=>{Ce(t=>({...t,open:!0,query:t.open?t.query+e:e})),Oe(e=>e+1)},[]),ra=(0,X.useCallback)(e=>{Te(t=>Vi.length===0?0:(Math.min(t,Vi.length-1)+e+Vi.length)%Vi.length)},[Vi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:Et});Z.current={tabs:t,activeId:r,activePane:Et};let ia=(0,X.useRef)(L);ia.current=L;let aa=(0,X.useRef)(!1),oa=(0,X.useRef)([]),sa=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ha=(0,X.useRef)(new Map),ga=(0,X.useCallback)(e=>{let t=(ha.current.get(e)??0)+1;return ha.current.set(e,t),()=>ha.current.get(e)===t},[]),va=(0,X.useRef)(new Map),xa=(0,X.useRef)(new Map),Sa=(0,X.useRef)(new Map),Ca=(0,X.useCallback)((e,t)=>{let n=Sa.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),wa=(0,X.useCallback)(e=>{let t=va.current.get(e.path),n=xa.current.get(e.path),r=Ca(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ca]),Ta=(0,X.useCallback)((e,t)=>{B.available&&t&&e===pb(Z.current)&&B.send({type:`fs.focus`,payload:{path:t}})},[]),Ea=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&m(t)))try{let r=(await Qn(t,ni)).listing;if(!n()||!r)return;sa(e,e=>e.loading?{listing:wa({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ni,sa,wa]),Da=(0,X.useRef)(new Map),Oa=(0,X.useCallback)(async(e,t,n=!1)=>{let r=ga(e);Zi(),Ta(e,t);let i=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;sa(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&j(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&Ea(e,t,r);let o=t&&m(t)?await gi(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await nr(t,!0,ni,He.current,t?vb(t):void 0,e,n);if(!r())return;if(o.unchanged){sa(e,()=>({loading:!1}));return}sa(e,e=>({listing:wa(n&&e.listing?xb(e.listing,o,hb(e,ei)):o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!m(o.path)&&bn(o.path).then(()=>et(e=>e+1))}catch(i){if(!r())return;let a=Z.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?fb(a):``,s=R(o),c=u(i);if(o&&$n(c)){let i=ce(o),a=await Pa(i,!!rr(i));if(a){Kn(i,a),r()&&$(e,t,n);return}}sa(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[ga,ni,sa,Ta,Zi,Ea,ei,wa]),$=(0,X.useCallback)((e,t,n=!1)=>{let r=Oa(e,t,n).finally(()=>{Da.current.get(e)===r&&Da.current.delete(e)});return Da.current.set(e,r),r},[Oa]),ka=(0,X.useRef)(new Set),Aa=(0,X.useRef)(new Set),ja=(0,X.useCallback)((e,t,n)=>Aa.current.has(e)?Ui(t,n):t,[]),Na=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||db(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Fa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ka.current.add(i))try{let i=await dr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);sa(e,a=>{let o=a.listing;if(!o||!j(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Ca(o.path,i.entries)],c=i.total,l=ja(e,s,hb(t,ei));return c>0&&l.length>=c&&Aa.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ka.current.delete(i)}},[Ca,sa,ja,ei]),Fa=(0,X.useRef)(new Set),Ia=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&db(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Fa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await dr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(sb,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Ca(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;sa(e,r=>{let a=r.listing;return!a||!j(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Aa.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Fa.current.delete(e)}},[Ca,sa]),La=(0,X.useCallback)(async e=>{await Ia(e)},[Ia]),Ra=Qr.id,za=db(Qr),Ba=Qr.listing?.entries.length??0,Va=Qr.listing?.total??0;(0,X.useEffect)(()=>{P.open&&P.query.length!==0&&(za!==`files`||Ba>=Va||Ia(Ra))},[P.open,P.query,Ra,za,Ba,Va,Ia]),(0,X.useEffect)(()=>{if(ti.mode!==`grid`||za!==`files`||Ba>=Va||Va>cb||m(Qr.listing?.path??``))return;let e=window.setTimeout(()=>void Ia(Ra),300);return()=>window.clearTimeout(e)},[ti.mode,Ra,za,Ba,Va,Ia,Qr.listing?.path]);let Ha=(0,X.useCallback)((e,t)=>{let n=Ef(t);n&&(Tf(n)?(Zi(),ga(e),sa(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):$(e,n))},[ga,$,sa,Zi]),Ua=(0,X.useCallback)(async(e,t,n)=>{if(Zi(),Tf(t)){ga(e),sa(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=ga(e);Ta(e,t),sa(e,()=>({index:n,listing:null,loading:!0,error:null}));try{m(t)||Ea(e,t,r);let n=m(t)?await gi(t):await nr(t,!0,ni,He.current,vb(t),e);if(!r())return;sa(e,()=>({listing:wa(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=u(i);if($n(a)){let i=ce(t),a=await Pa(i,!!rr(i));if(a){Kn(i,a),r()&&Ua(e,t,n);return}}sa(e,()=>({listing:{path:t,parent:R(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:u(i)}))}},[ga,ni,sa,Ta,Zi,Ea,wa]),Wa=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:a,activeId:o}=Z.current,s=(r?a.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...gb(e??wf(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&i(c.id),e&&!Tf(e)&&$(c.id,e),c.id},[$]),Ga=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)db(t)===`files`&&j(fb(t),e)&&$(t.id,e,!0)},[$]),Ka=(0,X.useCallback)((e,t)=>{let n=o(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>j(t.fullPath,e))&&sa(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>j(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[sa]),qa=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&E(t)&&e.add(O(ce(t)))}let n=qa.current.filter(t=>!e.has(t));qa.current=[...e],n.length>0&&Yn(n)},[t]);let Ja=(0,X.useCallback)((e,t=!1)=>{t?Wa(wf(e)):Ha(Z.current.activeId,wf(e))},[Wa,Ha]),Ya=(0,X.useCallback)(()=>{let e=un.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Xa=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,a=new Set(e);for(let e of t)a.has(e.id)&&e.splitWith&&a.add(e.splitWith);let o=t.filter(e=>a.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,wn.current.push(ub(e)),wn.current.length>rb&&wn.current.shift());s&&jn([...wn.current]);let c=t.filter(e=>!a.has(e.id));if(c.length===0){let e=gb();n([e]),i(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),a.has(r)&&i(c[Math.min(l,c.length-1)].id)},[]),Qa=(0,X.useCallback)(e=>Xa([e]),[Xa]),$a=(0,X.useCallback)(()=>{let e=wn.current.pop();if(!e)return;jn([...wn.current]);let t={...gb(e),fresh:!1};n(e=>[...e,t]),i(t.id),db(t)===`files`&&$(t.id,fb(t))},[$]),eo=(0,X.useCallback)(e=>{let t=wn.current,r=t[e];if(!r)return;t.splice(e,1),jn([...t]);let a={...gb(r),fresh:!1};n(e=>[...e,a]),i(a.id),db(a)===`files`&&$(a.id,fb(a))},[$]),to=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...gb(ub(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),i(r.id),db(r)===`files`&&$(r.id,fb(r),!0)},[$]),no=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),i(e);return}}s(new Set([e])),c.current=e,i(e)}},ro=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),io=(t,n)=>{let r={id:ob(),name:t.trim()||e(`group`),color:n??ib[l.length%ib.length],collapsed:!1};return d(e=>[...e,r]),r},ao=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},oo=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),co=(e,t)=>d(n=>n.map(n=>n.id===e?{...n,color:t}:n)),lo=e=>{d(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},uo=e=>{d(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},fo=e=>{let t=Z.current.tabs.filter(t=>t.group===e);d(t=>t.filter(t=>t.id!==e)),t.length>0&&Xa(t.map(e=>e.id))},po=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let a={id:ob(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...gb(ub(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:a.id}));d(e=>[...e,a]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),i(o[0].id);for(let e of o)db(e)===`files`&&$(e.id,fb(e),!0)},mo=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(p(e=>[...e,{name:t.name,color:t.color,tabs:n.map(ub)}]),d(t=>t.filter(t=>t.id!==e)),Xa(n.map(e=>e.id)))},ho=e=>{let t=f[e];if(!t)return;let r={id:ob(),name:t.name,color:t.color,collapsed:!1},a=t.tabs.map(e=>({...gb(e),fresh:!1,group:r.id}));if(a.length!==0){d(e=>[...e,r]),n(e=>[...e,...a]),p(t=>t.filter((t,n)=>n!==e)),i(a[0].id);for(let e of a){if(db(e)!==`files`)continue;let t=fb(e);$(e.id,t,!0),Tf(t)||bn(t).then(()=>et(e=>e+1))}}},go=(e,t)=>{if(!f[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(ub);r.length!==0&&(p(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Xa(t))},_o=e=>{let t={...gb(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),d(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),i(t.id)},vo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},yo=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},bo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},xo=(e,t)=>{let n=v;y(null),n&&(n.kind===`rename-group`?oo(n.group,e):ao(n.tabs,io(e,t).id))},So=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let o=r.filter(e=>a.has(e.id)).map(e=>e.id),s=o.includes(n)&&o.length>1?o:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),d=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>y({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,Q.jsx)(Db,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ao(s,e.id)}))];d.length>0&&p.push({label:e(`remove_from_group`),icon:(0,Q.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>ao(s,null)}),f.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,Q.jsx)(Ob,{$color:t.color}),onSelect:()=>go(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>to(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,Q.jsx)(mn,{size:14}),onSelect:()=>ro(s,!u)}),m.push({label:e(`group`),icon:(0,Q.jsx)(nn,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,Q.jsx)(nt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)Qa(e)}}),m},wo=(e,t,n)=>{a.has(e)||(s(new Set([e])),c.current=e),_({x:t,y:n,tab:e})},To=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>_o(n.id)},{label:e(`duplicate_group`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>po(n.id)},{label:e(`save_group`),icon:(0,Q.jsx)(fn,{size:14}),onSelect:()=>mo(n.id)},{label:e(`rename_group`),icon:(0,Q.jsx)(_n,{size:14}),separatorBefore:!0,onSelect:()=>y({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,Q.jsx)(ft,{size:12}),onSelect:()=>lo(n.id)},{label:e(`color`),icon:(0,Q.jsx)(Xt,{size:16}),children:ib.map((t,r)=>({label:e(ab[r]),icon:(0,Q.jsx)(Db,{style:{background:t}}),checked:n.color===t,onSelect:()=>co(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,Q.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>uo(n.id)},{label:e(`delete_group`),icon:(0,Q.jsx)(lt,{size:14}),danger:!0,onSelect:()=>fo(n.id)}]:[]},Eo=(0,X.useCallback)((e,t=!1)=>{t?Wa(e):Ha(pb(Z.current),e??wf(`home`))},[Ha,Wa]),Do=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let a=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;i(r[a].id)},[]),Oo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),sa(e,()=>({splitWith:void 0})),Dt(`primary`))},[sa]),ko=(0,X.useCallback)(()=>{oe.current!==null&&window.clearTimeout(oe.current),oe.current=null,se.current=null,re(!1)},[]),Ao=(0,X.useCallback)(()=>{let e=se.current;ko(),e&&Oo(e.hostId,e.paneId)},[ko,Oo]);(0,X.useEffect)(()=>()=>{oe.current!==null&&window.clearTimeout(oe.current),oe.current=null,se.current=null},[]),(0,X.useEffect)(()=>{if(!T)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>te(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[T]);let jo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||db(r)!==`files`)return;if(se.current?.hostId===t){ko(),te(!0);return}se.current&&Ao();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(Mt()){Oo(t,i.id);return}se.current={hostId:t,paneId:i.id},re(!0),oe.current=window.setTimeout(()=>{oe.current=null,se.current=null,Oo(t,i.id),re(!1)},200);return}let a=fb(r),o={...gb(a),hidden:!0};re(!1),te(!Mt()),n(e=>[...e,o]),sa(t,()=>({splitWith:o.id})),$(o.id,a),Dt(`primary`)},[ko,Ao,$,sa,Oo]),Mo=(0,X.useCallback)(e=>{gt(e)},[]),No=(0,X.useCallback)(e=>{wi(`yafm.preview.width`,e)},[]),Po=(0,X.useCallback)((e,t,n)=>Tt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Fo=(0,X.useCallback)((e,t)=>Po(`gallery`,e,t),[Po]),Io=(0,X.useCallback)((e,t)=>Po(`recycle`,e,t),[Po]),Lo=(0,X.useCallback)(e=>yn({tabId:r,kind:K,text:e}),[r,K]),Ro=Gr?Et===`secondary`?bt??_t:_t??bt:_t,zo=Gr&&Et===`secondary`?qt.secondary:qt.primary,Bo=K===`files`?Ro:wt.kind===K?wt.info:null,Vo=K===`files`?zo>1?de(e,zo,`k_1_item_selected`,`count_items_selected`):void 0:wt.kind===K?wt.note:void 0,Ho=(0,X.useMemo)(()=>K===`files`&&G.listing?yb(e,G.listing):vn?.tabId===r&&vn.kind===K?vn.text:``,[K,G.listing,r,e,vn]),Uo=K===`files`?G.listing?.git??null:null,Wo=(0,X.useRef)(null),Go=e=>{e.preventDefault();let t=Wo.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);D(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&ee(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(ee(i),wi(`yafm.split.ratio`,i)),D(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Ko=(e,t,n)=>{t&&jt({x:e.clientX,y:e.clientY,directory:t,refresh:n})},qo=(0,X.useCallback)((e,t)=>{Yt(n=>n[e]===t?n:{...n,[e]:t})},[]),Jo=(0,X.useCallback)(e=>qo(`primary`,e),[qo]),Yo=(0,X.useCallback)(e=>qo(`secondary`,e),[qo]);(0,X.useEffect)(()=>{K!==`files`&&Yt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let Xo=(e,t)=>{qt[e]!==0&&$t(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Zo=async(e,t=!1)=>{let n=Ot;if(jt(null),!n)return;let r=e===null?await jr(n.directory,t):await Mr(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Zi(),tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Qo=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===pb(Z.current));t&&t.index>0&&Ua(t.id,t.history[t.index-1],t.index-1)},[Ua]),$o=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===pb(Z.current));t&&t.index<t.history.length-1&&Ua(t.id,t.history[t.index+1],t.index+1)},[Ua]),es=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===pb(Z.current));t&&db(t)===`files`&&t.listing?.parent&&Eo(t.listing.parent)},[Eo]),ts=(0,X.useRef)(null),ns=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&$(e.id,e.listing.path,!0)},[$]),rs=(0,X.useCallback)(e=>{e.length!==0&&(wr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Ir())},[Ir]),is=(0,X.useCallback)(async e=>{let t=await Vr(e);t.length!==0&&rs(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[rs]),as=(0,X.useCallback)(e=>{let t=new Set(e);wr(e=>e.filter(e=>!t.has(e.path)))},[]),os=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=await Vr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>O(e.path))),i=n.filter(e=>!r.has(O(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Je(a),await ir(a),at(e=>e+1)},[]),ss=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=new Set(e.map(O)),r=(t.favorites??[]).filter(e=>!n.has(O(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Je(i),await ir(i),at(e=>e+1)},[]),cs=(0,X.useCallback)(()=>wr([]),[]),ls=(0,X.useRef)(-1),us=(0,X.useCallback)(e=>{Nn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),zn(e.move),e.entries.length>0&&Ir()},[Ir]),ds=(0,X.useCallback)(async()=>{if(B.available)try{let e=await Or();ls.current=e.sequence,us(e)}catch{}},[us]),fs=(0,X.useCallback)(async e=>{e.length!==0&&await Nr(e,!1)&&await ds()},[ds]),ms=(0,X.useRef)(Cr);ms.current=Cr;let hs=(0,X.useRef)(br);hs.current=br;let gs=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=L?.trayAutoShow??On().trayAutoShow,t=t=>{e&&Fc(t)&&(hs.current||(gs.current=!0),Ir())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{gs.current&&window.setTimeout(()=>{gs.current&&ms.current.length===0&&Sr(!1),gs.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Ir,L?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Pr(e=>mb(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let _s=(0,X.useCallback)(async()=>{let e=ms.current;if(e.length>0){let t=await Vr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));wr(e=>e.filter(e=>n.has(e.path)))}await ds()},[ds]),vs=(0,X.useCallback)(()=>{_s(),ut(e=>e+1),ns()},[_s,ns]),ys=(0,X.useCallback)(e=>{Pr(mb(e))},[]),bs=(0,X.useCallback)(e=>{yi(`yafm.tray.position`,mb(e))},[]),xs=(0,X.useCallback)(()=>{gs.current=!1,br?Sr(!1):Ir()},[Ir,br]),Ss=(0,X.useCallback)(async(t,n,r)=>{let i=await xr(t,n,r);if(i.cancelled)return;if(!i.ok){Ma(i.error??e(`the_files_could_not_be_transferred`));return}r&&as(t),ut(e=>e+1),ns(),ds();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===pb({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&j(fb(c),n)&&(Ne.current+=1,Me({directory:n,paths:i.created,token:Ne.current}))},[ns,ds,as]);(0,X.useEffect)(()=>{if(!B.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ca(),t=n&&e.some(e=>{let t=xn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});xn.current=e,rn(e),t&&cn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),B.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let Cs=(0,X.useCallback)(()=>{la().then(()=>ca().then(e=>{xn.current=e,rn(e)},()=>void 0))},[]),ws=(0,X.useCallback)(e=>{ua(e)},[]);(0,X.useEffect)(()=>{if(!B.available)return;let e=()=>{pa().then(on,()=>void 0)};return e(),Xi(`fs.busy.changed`,t=>{t?.entries?on(ma(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!B.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await Or();if(!e||t.sequence===ls.current)return;ls.current=t.sequence,us(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[us]);let Ts=(0,X.useCallback)(async e=>{let t=e?await Fr():await Wr();t.ok?(ut(e=>e+1),ns()):t.error&&!t.error.startsWith(`Nothing to`)&&Ma(t.error)},[ns]),Es=(0,X.useRef)(ni);(0,X.useEffect)(()=>{Es.current!==ni&&(Es.current=ni,ns())},[ni,ns]);let Ds=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||db(r)!==`files`)return;let i=fb(r),a=ia.current?.defaultView??qn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||qn().iconSize,gridSize:r.view?.gridSize||a.gridSize||qn().gridSize,sort:r.view?.sort??qn().sort,sortDescending:r.view?.sortDescending??qn().sortDescending,...t};sa(e,()=>({view:o})),ts.current!==null&&window.clearTimeout(ts.current),ts.current=window.setTimeout(()=>{ts.current=null,Tn(i,o)},250)},[sa]),Os=(0,X.useCallback)(e=>{Ds(pb(Z.current),e)},[Ds]),ks=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??qn(),columns:e}};Je(n),ir(n)},[]),As=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??qn(),showImages:e}};Je(n),ir(n)},[]),js=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??qn(),imageStripHeight:e}};Je(n),ir(n)},[]),Ms=(0,X.useCallback)(e=>{let t=ia.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??qn(),gridSize:e.gridSize}};Je(n),ir(n)},[]),Ns=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||db(i)!==`files`||!i.listing)return;let a=fb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));sa(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),En(a,t,n,r)},[sa]),Ps=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=hb(n,ia.current?.defaultView??qn());Ds(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),$(e,fb(n),!0)},[Ds,$]),Fs=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),Is=(0,X.useCallback)(()=>{Ln().then(le,()=>le([]))},[]),Ls=(0,X.useCallback)(e=>{p(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Ef).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),a=t.map((t,n)=>e.restoreTabs||r.has(n));if(!a.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>a[e]),s=o.map(e=>({...gb(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),d(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),f=s[u].group;if(f&&l.some(e=>e.id===f&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}i(s[u].id);let m=s[u];return(db(m)===`files`?$(m.id,fb(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&db(e)===`files`&&$(e.id,fb(e),!0)}),!0},[$]),Rs=(0,X.useCallback)(e=>{let t=oa.current;if(oa.current=[],t.length===0)return;let n=t.filter(e=>!tb.has(e));for(let e of t)n.includes(e)||nb(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ha(r[0].id,n[0]),nb(n[0]);for(let e of n.slice(1))Wa(e,!0,!1),nb(e);return}let a=n.map(e=>{let t=Wa(e,!0,!1);return nb(e),t}).at(-1);a&&setTimeout(()=>i(a),0)},[Wa,Ha]),zs=(0,X.useCallback)(()=>{An().then(e=>{Je(e),Ke(e.recentLimit);let t=$r(e.shortcuts);rt(t),fi(Zr(t,`openInNewTab`)),at(e=>e+1),aa.current||(aa.current=!0,Rs(Ls(e)))},()=>{Ke(10),aa.current=!0,Rs(!1)})},[Rs,Ls]),Bs=(0,X.useCallback)(()=>{ur().then(We,()=>We([]))},[]),Vs=(0,X.useCallback)(()=>{Gn().then(ue,()=>ue([]))},[]),Hs=t.filter(e=>!e.hidden),Us=Hs.map(ub),Ws=Math.max(Hs.findIndex(e=>e.id===r),0),Gs=Hs.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Ks=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Hs.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),qs=JSON.stringify([Us,Ws,Gs,Ks,f]);(0,X.useEffect)(()=>{if(!L)return;let e=(L.pinnedTabs?.length??0)>0||(L.tabGroups?.length??0)>0||(L.savedTabGroups?.length??0)>0;if(!L.restoreTabs&&!e&&Gs.length===0&&Ks.length===0&&f.length===0)return;let t=setTimeout(()=>void Cn(Us,Ws,Gs,Ks,f),700);return()=>clearTimeout(t)},[qs,L?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&db(n)===`files`&&$(n.id,fb(n),!0),Is(),zs(),Vs(),yt().then(me,()=>me(null))},[$,Is,zs,Vs]),(0,X.useEffect)(()=>{if(xt().then(he,()=>he(null)),B.available)return Xi(`update.checked`,()=>{xt().then(he,()=>he(null))})},[]),(0,X.useEffect)(()=>{if(!B.available)return;let t=Xi(`share.pair.request`,e=>{e.requestId&&e.code&&S({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Xi(`share.pair.code`,t=>{t.code&&Ma(e(`pairing_code_code`,{code:t.code}))}),r=Xi(`share.pair.result`,t=>{t.ok===!1&&Ma(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Vs()},3e4);return()=>clearInterval(e)},[Vs]),(0,X.useEffect)(()=>{K===`home`&&(Bs(),Vs())},[K,G.id,Bs,Vs]),(0,X.useEffect)(()=>{if(B.available)return Xi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Dn(t).then(e=>{Object.keys(e).length!==0&&(Cb(Sa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!B.available)return;let e=B.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>B.send({type:`app.ready`}),200)});return B.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(B.available)return Xi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&tb.has(t)?nb(t):r&&!aa.current?oa.current.includes(t)||oa.current.push(t):(r&&n.length===1&&n[0].fresh?Ha(n[0].id,t):Tf(t)?Ha(pb(Z.current),t):Wa(t,!0,!1),r&&nb(t))})},[Ha,Wa]),(0,X.useEffect)(()=>{if(B.available)return Xi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Vn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(Sb(va.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(Sb(xa.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(ai(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Qo();return}if(e.key===`BrowserForward`){e.preventDefault(),$o();return}if(e.key===`Escape`&&P.open){e.preventDefault(),Zi();return}let t=Kr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),Qa(pb(Z.current))),J(z,`newTab`,t)&&(e.preventDefault(),Wa()),J(z,`reopenTab`,t)&&(e.preventDefault(),$a()),J(z,`goBack`,t)&&(e.preventDefault(),Qo()),J(z,`goForward`,t)&&(e.preventDefault(),$o()),J(z,`goUp`,t)&&(e.preventDefault(),es()),J(z,`find`,t)&&(e.preventDefault(),K===`files`?Qi():$i()),J(z,`location`,t)&&(e.preventDefault(),st(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=k.find(e=>e.kind===`home`)?.path;t&&Eo(t)}J(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&Os({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&Os({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),Do(1)),J(z,`previousTab`,t)&&(e.preventDefault(),Do(-1)),J(z,`hidden`,t)&&(e.preventDefault(),Sn().then(()=>{ut(e=>e+1),ns()})),J(z,`undo`,t)&&(e.preventDefault(),Ts(!0)),J(z,`redo`,t)&&(e.preventDefault(),Ts(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),H(null),cn(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),cn(!1),H(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),cn(!1),H(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),cn(!1),H(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(cn(!1),H(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),xs()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&pt(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),H(null),cn(!1),Ja(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),H(null),cn(!1),Ja(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),H(null),cn(!1),Ja(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),H(null),cn(!1),Ja(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),Ya()),J(z,`splitView`,t)?(e.preventDefault(),jo()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),na(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,P.open,Qa,$a,Wa,Qo,$o,es,Qi,$i,Zi,na,Os,Do,Eo,k,ns,Ts,jo,Ja,Ya,xs]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qo()):(e.button===4||e.button===9)&&(e.preventDefault(),$o())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Qo,$o]),(0,X.useEffect)(()=>{if(B.available)return Xi(`app.navigation`,e=>{switch(e?.direction){case`back`:Qo();break;case`forward`:$o()}})},[Qo,$o]);let Js=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(db(n)!==`files`)continue;let t=fb(n);if(t&&!m(t)){if(E(t)){let n=R(ce(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Ys=Js.join(`\0`);(0,X.useEffect)(()=>{if(!B.available)return;let e=()=>B.send({type:`fs.watch`,payload:{paths:Js,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Ys,r]);let Xs=db(Qr)===`files`?fb(Qr):``;(0,X.useEffect)(()=>{B.available&&B.send({type:`fs.focus`,payload:{path:Xs||null}})},[Xs]);let Zs=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||db(n)!==`files`||n.loading)return;let r=fb(n);r&&$(n.id,r,!0)},[$]),Qs=(0,X.useRef)(new Map),$s=(0,X.useRef)(r);(0,X.useEffect)(()=>{if($s.current===r)return;$s.current=r;let e=Date.now();e-(Qs.current.get(r)??0)<1e3||(Qs.current.set(r,e),Zs())},[r,Zs]),(0,X.useEffect)(()=>{if(!B.available)return;let e=()=>{document.visibilityState===`visible`&&Zs()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Zs]),(0,X.useEffect)(()=>{if(!B.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(db(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=fb(r);t&&m(t)&&$(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[$]);let ec=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(db(r)!==`files`||!i||!j(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>j(t.fullPath,e.path)))){n=!1;continue}let a=hb(r,ei);sa(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>j(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Hi(i,l,a),0,l),(n.total??0)>i.length&&Aa.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[sa,ei]);(0,X.useEffect)(()=>{if(B.available)return Xi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&ec(t,e.entries))return;let n=Z.current.tabs.filter(e=>db(e)===`files`&&j(fb(e),t)),r=Z.current.tabs.filter(e=>{let n=fb(e);return db(e)===`files`&&n.length>0&&E(n)&&j(ce(n),t)});if(n.length!==0||r.length!==0){In(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?fb(n):``;n&&db(n)===`files`&&!n.loading&&E(r)&&j(ce(r),t)&&$(e.id,r,!0)}n.length!==0&&(sr(t),nr(t,!0,ni,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=Da.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&db(r)===`files`&&r.listing&&j(r.listing.path,e.path)&&sa(t,()=>({listing:wa(xb(r.listing,e,hb(r,ei)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ni,$,sa,ec,ei,wa]);let tc=G.index>0,nc=G.index<G.history.length-1,rc=(e,t)=>{let n=hb(e,ei),r=e.listing?.path??e.history[e.index]??``,i=E(r),a=i&&w(r);return(0,Q.jsx)(Ll,{platform:pe?.platform,busyPaths:an,confirmDelete:L?.confirmDelete??On().confirmDelete,cutPaths:yr,previewVideoAudio:L?.previewVideoAudio??On().previewVideoAudio,previewVideoAutoplay:L?.previewVideoAutoplay??On().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?vt:St,onActivate:()=>Dt(t?`primary`:`secondary`),enableShortcuts:!Gr||(t?Et===`primary`:Et===`secondary`),error:e.error,find:e.id===Qr.id?{...P,currentPath:Wi<0?null:Vi[Wi]}:void 0,selectMatchesToken:e.id===Qr.id?ke:0,selectRequest:e.id===Qr.id?je:null,imageStripHeight:mi,listing:e.listing,loading:e.loading,onImageStripHeight:js,readOnly:i&&!a||m(e.listing?.path??``),onOpen:(t,n)=>{n?Wa(t):$(e.id,t)},onOpenFile:(t,n)=>{m(t)?li(t).catch(e=>void Ma(u(e))):ae(t)?L?.archiveHandler??On().archiveHandler?n?Wa(t):$(e.id,t):lr(t):E(t)?(async()=>{let e=await Rn(t,He.current,vb(t));if(!e.path&&$n(e.error)){let n=ce(t),r=rr(n);r&&Un(n);let i=await Pa(n,!!r);i&&(Kn(n,i),e=await Rn(t,He.current,i))}e.path?lr(e.path):e.error&&Ma(e.error)})():lr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ga(t)},onLoadMore:()=>void Na(e.id),onLoadRest:()=>void Ia(e.id),onEnsureComplete:()=>void La(e.id),onRename:Ka,onSelectionCountChange:t?Jo:Yo,onSetTags:(t,n,r)=>Ns(e.id,t,n,r),selectionMenuRequest:t?Qt.primary:Qt.secondary,onSort:t=>Ps(e.id,t),onPaste:vs,onClipboardChanged:()=>void ds(),onTransfer:Ss,onAddToTray:e=>void is(e),onAddFavorite:e=>void os(e),onRemoveFavorite:e=>void ss(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void dc(e,t),onOpenAsArchive:e=>void mc(e),onAddToStartMenu:(e,t,n)=>void pc(e,t,n),openOnSingleClick:L?.openOnSingleClick??On().openOnSingleClick,pendingRename:en&&t===(Et===`primary`)&&j(en.directory,e.listing?.path??``)?en.path:null,pendingRenameToken:en?.token??0,refreshToken:ct,shortcuts:z,showCheckboxes:L?.showCheckboxes??On().showCheckboxes,showImages:pi,view:n})},ic=P.open&&(0,Q.jsx)(hh,{current:Wi,focusToken:De,matchCase:P.matchCase,mode:P.mode,onClose:Zi,onMatchCase:()=>Ce(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Ce(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ra(1),onPrevious:()=>ra(-1),onQuery:e=>Ce(t=>({...t,query:e})),onRegex:()=>Ce(e=>({...e,regex:!e.regex})),query:P.query,regex:P.regex,total:Vi.length,onSelectMatches:Vi.length>0?()=>Ae(e=>e+1):void 0}),ac=K===`files`&&E(Lr),oc=ac&&w(Lr),sc=ac&&G.listing?.archiveEncrypted===!0,cc=async(e,t,n)=>{let r=ce(e),i=await ar(r,t,He.current,vb(r),n.deleteAfter,n);if(!i.ok&&$n(i.error)){let e=rr(r);e&&Un(r);let a=await Pa(r,!!e);a&&(Kn(r,a),i=await ar(r,t,He.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},lc=async(e,t)=>{let n=R(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=j(e,Lr)?G.listing?.entries??[]:(await nr(e,!1,!1,He.current,vb(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${_b(e)}`:n},uc=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let s=await cc(e,a,n);i.push(...s.nested),s.error!==null&&r.push(s.error.length>0&&t.length>1?`${o(e)}: ${s.error}`:s.error)}er();for(let e of new Set([...t.map(e=>e.target),Lr]))Ga(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}\n${i.join(`
`)}`),a.length>0&&Ma(a.join(`

`)),r.length>0)return;let s=n.deleteAfter&&E(Lr)?t.find(e=>j(ce(Lr),e.archive)):void 0;if(s){let e=R(s.archive)??Lr;sa(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),$(G.id,e,!0)}},dc=async(e,t)=>{let n=e.map(ce),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await lc(n[0],`here`):null;if(!t)return;Rt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??L?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await lc(e,t.base);n&&i.push({archive:e,target:n})}await uc(i,r)},fc=async(e,t)=>{await dc([e],t)},pc=async(t,n,r)=>{let i=await Br(t,n,r);i.ok?r&&!i.pinned&&Ma(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ma(i.error??e(`could_not_add_the_shortcut`))},mc=async t=>{await Xn(t)?(g(t),$(G.id,t)):Ma(e(`this_file_could_not_be_opened_as_an_archive`))},hc=async e=>{ac&&await fc(Lr,e)},gc=async()=>{ac&&await fc(Lr,{base:`choose`})},_c=e=>{let t=Number(e);Ve(t),He.current=t,ac&&$(G.id,Lr,!0)},vc=K===`home`&&!!L?.overviewBanner,yc=(0,Q.jsxs)(jb,{children:[(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goBack),disabled:!tc,onClick:e=>{G.index>0&&si(e)?Wa(G.history[G.index-1]):Qo()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goForward),disabled:!nc,onClick:e=>{G.index<G.history.length-1&&si(e)?Wa(G.history[G.index+1]):$o()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(At,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goUp),disabled:K!==`files`||!Hr,onClick:e=>{Hr&&(si(e)?Wa(Hr):Eo(Hr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Sh,{focusToken:ot,icon:hi,label:K===`files`?void 0:e(bf[K]),onContextMenu:K===`files`?(e,t,n)=>Ht({x:t,y:n,path:e}):void 0,onNavigate:Eo,path:K===`files`?Lr:q}),K===`files`&&(!ac||oc)&&(0,Q.jsx)(Nb,{onClick:e=>Ko(e,Lr,()=>void $(G.id,Lr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Qe,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.find),onClick:()=>K===`files`?Qi():$i(),title:e(`search`),type:`button`,children:(0,Q.jsx)(tt,{})}),K===`files`&&qt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Hy,{}),(0,Q.jsx)(Nb,{onClick:e=>Xo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(dn,{})})]}),(0,Q.jsx)(`span`,{ref:gn,style:{display:`contents`}}),ac&&(0,Q.jsxs)(Pb,{children:[(0,Q.jsx)(Hy,{}),sc&&(0,Q.jsxs)(Fb,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Jt,{size:12}),e(`encrypted`)]}),(0,Q.jsx)(Nb,{onClick:()=>void gc(),onContextMenu:e=>{e.preventDefault(),Pt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Q.jsx)(fn,{})}),(0,Q.jsx)(fe,{icon:(0,Q.jsx)(Ye,{size:15}),onChange:_c,options:lb.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(lb.find(e=>e.value===String(Be))?.label??`auto`)}`,value:String(Be)})]})]}),bc=Pe.open?{...Pe,index:I}:null,xc=t=>{let n=Tf(t);return n?e(bf[n]):b(t,ui)??ba(di,t,Of(t)||e(`files`))},Sc=(0,X.useMemo)(()=>({columns:Bn,gridSize:or,iconSize:pr,mode:Zn,sort:`name`,sortDescending:!1}),[Bn,or,pr,Zn]),Cc=(0,X.useMemo)(()=>({...ti,columns:[],mode:`grid`}),[ti]),wc=(0,X.useMemo)(()=>K===`recycle`?{columnList:iy,columns:Bn,defaults:qn(),global:!1,onChange:_r,onColumns:hr,onShowImages:gr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Wn,view:Sc}:K===`gallery`?{columnsPanel:!1,defaults:qn(),listIconSize:!1,modeSwitch:!1,onChange:Ms,view:Cc}:{defaults:qn(),onChange:Os,onColumns:ks,onShowImages:As,showImages:pi,view:ti},[K,Bn,Wn,Sc,hr,gr,_r,Cc,Ms,ti,Os,ks,pi,As]);return(0,Q.jsx)(_a,{value:di,children:(0,Q.jsxs)(Tb,{$rounded:ye,children:[(0,Q.jsx)(Uf,{settings:L,theme:Xe}),(0,Q.jsx)(bv,{activeId:G.id,closedTabs:kn,groups:l.map(e=>({...e,count:Hs.filter(t=>t.group===e.id).length})),selectedTabs:a,onClose:Qa,onGroupContextMenu:(e,t,n)=>_({x:t,y:n,group:e}),onNewTab:()=>Wa(),onReorder:Fs,onReorderGroup:vo,onReorderGroupToEnd:bo,onReorderToEnd:yo,savedGroups:f.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ho,onOpenHistory:e=>Ja(`history`,e),onRestoreClosed:eo,onTabContextMenu:wo,onTabSelect:no,onToggleGroup:lo,onTransferToTab:Ss,onSelect:i,viewMenu:wc,tasks:V,onClearTasks:Cs,onCancelTask:ws,activityOpen:sn,onActivityOpenChange:cn,panel:ln,onPanelChange:H,trayCount:Cr.length+Mn.length,trayVisible:br,onToggleTray:xs,split:Gr,canSplit:K===`files`,onToggleSplit:jo,details:dt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>pt(e=>!e),currentFolder:K===`files`&&!m(Lr)?Lr:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=db(n),i=fb(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,s=a?fb(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${s}`:i,place:r===`files`?ya(di,i):void 0,archive:r===`files`&&E(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?b(i,ui)??ba(di,i,o(i)||e(`files`)):e(bf[r]),partner:a?{title:b(s,ui)??ba(di,s,o(s)||e(`files`)),place:ya(di,s)}:void 0}})}),(0,Q.jsxs)(Eb,{children:[(0,Q.jsx)(Lh,{activeKind:K,asideRef:un,currentPath:K===`files`?q:``,drives:A,historyVersion:$e,onNavigate:Eo,onOpenView:Ja,homePath:k.find(e=>e.kind===`home`)?.path??``,places:k,recent:Ue,recentLimit:Ge,version:it}),(0,Q.jsxs)(kb,{ref:Gi,children:[(0,Q.jsxs)(Vb,{children:[(0,Q.jsxs)(Hb,{children:[K!==`files`&&(vc?(0,Q.jsx)(Mb,{children:yc}):yc),(0,Q.jsx)(Ab,{children:(0,Q.jsxs)(X.Suspense,{fallback:null,children:[K!==`files`&&Pe.open&&(0,Q.jsx)(hh,{current:I,focusToken:Ie,matchCase:Pe.matchCase,mode:Pe.mode,onClose:ea,onMatchCase:()=>Fe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Fe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ta(1),onPrevious:()=>ta(-1),onQuery:e=>Fe(t=>({...t,query:e})),onRegex:()=>Fe(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:Pe.query,regex:Pe.regex,total:Re,onSelectMatches:K===`gallery`||K===`recycle`?()=>Ae(e=>e+1):void 0}),K===`files`?Gr&&Ur?(0,Q.jsxs)(Lb,{ref:Wo,children:[(0,Q.jsxs)(Rb,{$eased:!ie,style:{flex:qr?1:C},children:[(0,Q.jsxs)(Ib,{$active:Et===`primary`,onPointerDown:()=>Dt(`primary`),children:[(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goBack),disabled:!tc,onClick:e=>{let t=G.index-1;t<0||(si(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goForward),disabled:!nc,onClick:e=>{let t=G.index+1;t>=G.history.length||(si(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(At,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goUp),disabled:!Hr,onClick:e=>{Hr&&(si(e)?Wa(Hr):$(G.id,Hr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Sh,{focusToken:Et===`primary`?ot:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(G.id,e),path:Lr}),(0,Q.jsx)(Nb,{onClick:e=>Ko(e,Lr,()=>void $(G.id,Lr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Qe,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(tt,{})}),qt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Hy,{}),(0,Q.jsx)(Nb,{onClick:e=>Xo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(dn,{})})]})]}),rc(G,!0),Et===`primary`&&ic]}),(0,Q.jsx)(zb,{$closing:ne,onDoubleClick:()=>ee(.5),onPointerDown:Go,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Rb,{$eased:!ie,$folded:qr,style:{flex:qr?0:1-C},children:[(0,Q.jsxs)(Ib,{$active:Et===`secondary`,onPointerDown:()=>Dt(`secondary`),children:[(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goBack),disabled:Ur.index<=0,onClick:e=>{let t=Ur.index-1;t<0||(si(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goForward),disabled:Ur.index>=Ur.history.length-1,onClick:e=>{let t=Ur.index+1;t>=Ur.history.length||(si(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index>=Ur.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(At,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.goUp),disabled:!Yr,onClick:e=>{Yr&&(si(e)?Wa(Yr):$(Ur.id,Yr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Sh,{focusToken:Et===`secondary`?ot:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(Ur.id,e),path:Jr}),(0,Q.jsx)(Nb,{onClick:e=>Ko(e,Jr,()=>void $(Ur.id,Jr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(Qe,{})}),(0,Q.jsx)(Nb,{"data-shortcut":Xr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(tt,{})}),qt.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Hy,{}),(0,Q.jsx)(Nb,{onClick:e=>Xo(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(dn,{})})]})]}),rc(Ur,!1),Et===`secondary`&&ic]})]}):(0,Q.jsxs)(Q.Fragment,{children:[yc,(0,Q.jsxs)(Bb,{children:[rc(G,!0),ic]})]}):K===`home`?(0,Q.jsx)(Yy,{platform:pe?.platform,drives:A,find:bc,historyVersion:$e,onSearchMatches:ze,homePath:k.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Vs,onHistoryChanged:()=>et(e=>e+1),onAddToTray:e=>void is(e),onAddFavorite:e=>void os(e),onRemoveFavorite:e=>void ss(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void dc(e,t),onOpenAsArchive:e=>void mc(e),onAddToStartMenu:(e,t,n)=>void pc(e,t,n),settingsVersion:it,theme:Xe,onOpen:Eo,onLayoutChanged:zs,onPlacesChanged:le,onRecentCleared:Bs,places:k,recent:Ue,recentLimit:Ge,visibilityVersion:ct}):K===`settings`?(0,Q.jsx)(Xy,{appInfo:pe,find:bc,focusSection:ge,onSearchMatches:ze,onSettingsChanged:zs}):K===`gallery`?(0,Q.jsx)(Zy,{platform:pe?.platform,toolbarSlot:W,onStatusChange:Lo,confirmDelete:L?.confirmDelete??On().confirmDelete,find:bc,onSearchMatches:ze,openOnSingleClick:L?.openOnSingleClick??On().openOnSingleClick,onAddToTray:e=>void is(e),onAddFavorite:e=>void os(e),onRemoveFavorite:e=>void ss(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void dc(e,t),onOpenAsArchive:e=>void mc(e),onAddToStartMenu:(e,t,n)=>void pc(e,t,n),shortcuts:z,showCheckboxes:L?.showCheckboxes??On().showCheckboxes,selectMatchesToken:ke,onPreviewChange:Fo,view:ti}):K===`history`?(0,Q.jsx)($y,{onOpen:(e,t)=>t?Wa(e):Eo(e),onStatusChange:Lo,toolbarSlot:W}):(0,Q.jsx)(Qy,{find:bc,toolbarSlot:W,columns:Bn,gridSize:or,iconSize:pr,imageStripHeight:mi,mode:Zn,onImageStripHeight:js,onStatusChange:Lo,onOpenLocation:Eo,onShowDetails:()=>pt(!0),platform:pe?.platform,selectMatchesToken:ke,showPreview:Wn,onPreviewChange:Io})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)(ps,{emptyNote:e(`nothing_selected`),info:Bo,onWidth:Mo,onWidthCommit:No,open:dt,selectionNote:Vo,videoAudio:L?.previewVideoAudio??On().previewVideoAudio,videoAutoplay:L?.previewVideoAutoplay??On().previewVideoAutoplay,width:ht})]}),(0,Q.jsxs)(qb,{children:[(0,Q.jsx)(`span`,{children:Ho}),pe?(0,Q.jsxs)(Ub,{children:[(0,Q.jsx)(Kd,{}),Uo&&(0,Q.jsx)(ad,{git:Uo}),(0,Q.jsxs)(`span`,{children:[`v`,pe.version,` · `,pe.platform]}),pe.debug&&(0,Q.jsx)(Kb,{children:`debug`}),M?.available&&(0,Q.jsxs)(Wb,{onClick:e=>{_e(`updates`),Ja(`settings`,si(e))},title:e(`version_version_is_available`,{version:M.latest}),type:`button`,children:[(0,Q.jsx)(Gb,{}),e(`update_available`)]})]}):(0,Q.jsxs)(Ub,{children:[Uo&&(0,Q.jsx)(ad,{git:Uo}),(0,Q.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,Q.jsx)(Vc,{clipboardItems:Mn,clipboardMove:Pn,currentDirectory:K===`files`?q:``,items:Cr,onAdd:e=>void is(e),onClear:cs,onClose:()=>Sr(!1),onCopyToClipboard:e=>void fs(e),onPosition:ys,onPositionCommit:bs,onRemove:as,onTransfer:Ss,position:Ar,visible:br}),Ot&&(0,Q.jsx)(Za,{creationOnly:!0,directory:Ot.directory,menu:{x:Ot.x,y:Ot.y,paths:[],background:!0},onClose:()=>jt(null),onCreateFile:e=>void Zo(e),onCreateFolder:e=>void Zo(null,e),shortcuts:z}),Vt&&(0,Q.jsx)(Za,{allowCompression:!0,directory:R(Vt.path)??Vt.path,menu:{x:Vt.x,y:Vt.y,paths:[Vt.path]},onAddToTray:e=>void is(e),onAddFavorite:e=>void os(e),onRemoveFavorite:e=>void ss(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void dc(e,t),onOpenAsArchive:e=>void mc(e),onAddToStartMenu:(e,t,n)=>void pc(e,t,n),onArchiveCreated:e=>{e&&Ga(R(Vt.path)??Vt.path)},onClose:()=>Ht(null),onCompressTo:(e,t)=>Gt({paths:e,name:t}),onCopy:(e,t)=>void Nr(e,t),onDelete:e=>void zr(e,!1).then(()=>Ga(R(Vt.path)??Vt.path)),onOpen:(e,t)=>t?Wa(e):void $(G.id,e),onOpenFile:e=>void lr(e),onPaste:e=>void Dr(e).then(t=>{t.ok&&Ga(e)}),onRefresh:()=>Ga(Vt.path),shortcuts:z,target:{path:Vt.path,isDirectory:!0}}),Ut&&(0,Q.jsx)(so,{initialDirectory:R(Vt?.path??Lr)??Lr,initialName:Ut.name,onCancel:()=>Gt(null),onCompress:async e=>{let t=await Rr(Ut.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ma(t.error),t.ok)}}),zt&&(0,Q.jsx)(Pi,{items:[{label:xc(zt.tab.history[zt.tab.index]??``),icon:(0,Q.jsx)(Df,{location:zt.tab.history[zt.tab.index]??``}),tooltip:zt.tab.history[zt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...zt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>zt.direction===`back`?e<zt.tab.index:e>zt.tab.index).sort((e,t)=>zt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:xc(e),icon:(0,Q.jsx)(Df,{location:e}),tooltip:e,onSelect:()=>{let n=zt.tab;Bt(null),Ua(n.id,e,t)}}))],onClose:()=>Bt(null),x:zt.x,y:zt.y}),h&&`tab`in h&&(0,Q.jsx)(Pi,{items:So(h.tab),onClose:()=>_(null),x:h.x,y:h.y}),h&&`group`in h&&(0,Q.jsx)(Pi,{items:To(h.group),onClose:()=>_(null),x:h.x,y:h.y}),v&&(0,Q.jsx)(Co,{colors:v.kind===`new-group`?ib.map((t,n)=>({value:t,label:e(ab[n])})):void 0,confirmLabel:e(`ok`),initial:v.kind===`rename-group`?v.value:e(`group`),initialColor:v.kind===`new-group`?ib[l.length%ib.length]:void 0,onCancel:()=>y(null),onConfirm:xo,title:v.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,Q.jsx)(By,{}),Nt&&(0,Q.jsx)(Pi,{items:[{label:e(`extract_here`),onSelect:()=>void hc({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void hc({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void hc({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void hc({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void hc({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void hc({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void hc({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void hc({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void hc({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void hc({base:`choose`})}],onClose:()=>Pt(null),x:Nt.x,y:Nt.y}),It&&(0,Q.jsx)(Af,{count:It.count,destination:It.destination,inPlace:It.inPlace||It.deleteAfter,nested:It.nested,onCancel:()=>Rt(null),onExtract:e=>{let t=It.paths;Rt(null),uc(t.map(t=>({archive:ce(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Tr&&(0,Q.jsx)(Wf,{action:Tr.prompt.action,delaySeconds:Tr.prompt.delaySeconds,hits:Tr.prompt.hits,onCancel:()=>{Tr.resolve(!1),Er(null)},onConfirm:()=>{Tr.resolve(!0),Er(null)},permanent:Tr.prompt.permanent},Tr.id),(0,Q.jsx)(ip,{}),(0,Q.jsx)(lh,{}),(0,Q.jsx)(ch,{}),be&&(0,Q.jsx)(dp,{request:be}),xe&&(0,Q.jsx)(Nm,{conflicts:xe.conflicts,move:xe.move,defaultAction:L?.conflictDefaultAction??On().conflictDefaultAction,remember:L?.conflictRememberChoice??On().conflictRememberChoice,onResolve:e=>{xe.resolve(e),Se(null)}}),x&&(0,Q.jsx)(by,{code:x.code,deviceName:x.deviceName,onAccept:()=>{ci(x.requestId,!0),S(null)},onReject:()=>{ci(x.requestId,!1),S(null)}}),(0,Q.jsx)(Yv,{}),(0,Q.jsx)(Zt,{})]})})}var Tb=W.div`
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
`,Eb=W.div`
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
`,Db=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Ob=W.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,kb=W.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Ab=W.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${jt}
`,jb=W.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${Dt}
`,Mb=W.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Nb=Vy,Pb=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Fb=W.span`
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
`,Ib=W.div`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${Dt}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active:e})=>!e&&Tt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Lb=W.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Rb=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Rt}
    ${({$folded:e})=>e&&tn}
`,zb=W.div`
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
        ${({$closing:e})=>e?Bt:Yt}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,Bb=W.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Vb=W.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Hb=W.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ub=W.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,Wb=W.button`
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
`,Gb=W.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,Kb=W.span`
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
`,qb=W.footer`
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
`;async function Jb(){return B.available?await B.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=Xe()?`dark`:`light`;var Yb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,Yb),Ve(),Pe(),window.addEventListener(`pagehide`,Di);var Xb=document.getElementById(`root`),Zb=new URLSearchParams(window.location.search).get(`picker`),Qb=Zb===`folder`||Zb===`file`||Zb===`save`?(0,X.lazy)(()=>Jy(()=>import(`./PickerWindow-D-k7ewLu.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,$b=Qb===null?Promise.resolve(null):Jb().catch(()=>null);if(Xb){let e=e=>{Ci(),(0,zi.createRoot)(Xb).render((0,Q.jsx)(X.StrictMode,{children:(0,Q.jsx)(en,{children:Qb===null?(0,Q.jsx)(wb,{}):(0,Q.jsx)(X.Suspense,{fallback:null,children:(0,Q.jsx)(Qb,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:Zb===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:Zb===`save`})})})}))};Promise.all([xn().catch(()=>null),$b]).then(([t,n])=>{t!==null&&(ri(t.shortcuts),qe(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Qi as A,bo as C,ya as D,Sa as E,ia as F,sa as I,$i as L,oa as M,ta as N,va as O,ea as P,Xi as R,Ms as S,Ma as T,Ll as _,ry as a,$s as b,hh as c,sp as d,ip as f,Tf as g,kf as h,ey as i,Z as j,ra as k,ch as l,Df as m,Vy as n,Lh as o,Wf as p,Hy as r,Sh as s,Jy as t,Nm as u,Mc as v,Za as w,Ws as x,yc as y};