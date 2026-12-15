const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-BVkSjtA_.js","assets/panel-BdA7hLwv.js","assets/files-VJ5wyr_b.js","assets/scrollbars-Xjvn2h10.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-DRrkhTD1.js","assets/storage-BjM9bpSD.js","assets/share-4RAmcWkW.js","assets/grouping-JTvu2ALL.js","assets/operations-52uc2B8q.js","assets/SettingsView-Dv4vGjnS.js","assets/GalleryView-_4CcN3t-.js","assets/RecycleView-DRnmu8xz.js","assets/HistoryView-qX_pNNyr.js","assets/PickerWindow-BvixPF4K.js","assets/dialog-BGutcUP4.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,Jt as b,K as x,Kt as S,L as C,Lt as w,M as T,N as E,Nt as ee,O as D,Ot as O,P as te,Pt as ne,R as re,Rt as ie,St as ae,T as oe,U as k,Ut as se,V as A,Vt as ce,W as j,Wt as M,X as le,Xt as ue,Y as de,Yt as N,Z as fe,Zt as pe,_ as me,at as he,b as ge,ct as _e,d as P,dt as ve,et as ye,g as be,gt as xe,h as Se,i as Ce,it as F,j as we,jt as Te,k as Ee,kt as De,lt as Oe,m as ke,o as Ae,p as je,pt as Me,q as Ne,qt as Pe,r as I,rt as Fe,st as Ie,t as Le,tt as Re,u as ze,ut as Be,v as Ve,vt as He,w as Ue,wt as We,x as Ge,xt as Ke,y as qe,yt as L,z as Je,zt as R}from"./scrollbars-Xjvn2h10.js";import{$ as Ye,A as Xe,At as Ze,D as Qe,Dt as $e,E as z,Et as et,F as tt,G as nt,H as rt,Ht as it,I as at,It as ot,J as st,Jt as ct,K as lt,Mt as ut,O as dt,Ot as ft,P as pt,Pt as mt,Q as ht,Qt as gt,St as _t,Tt as vt,W as yt,Z as bt,Zt as xt,_ as St,_n as Ct,a as wt,at as Tt,b as Et,bn as Dt,bt as Ot,c as kt,cn as B,d as At,dt as jt,en as Mt,f as Nt,fn as V,ft as Pt,g as Ft,gn as H,gt as It,h as Lt,hn as Rt,ht as zt,i as Bt,in as Vt,jt as Ht,k as Ut,ln as Wt,lt as Gt,m as Kt,mt as qt,nn as Jt,nt as Yt,o as Xt,p as Zt,pn as Qt,pt as $t,q as en,r as tn,rn as U,rt as nn,s as rn,st as an,t as on,tn as sn,tt as cn,u as W,ut as ln,v as un,vt as dn,wt as fn,x as pn,xt as mn,y as hn,z as gn}from"./panel-BdA7hLwv.js";import{C as _n,D as vn,H as yn,I as bn,K as xn,L as Sn,M as Cn,N as wn,Q as Tn,R as En,T as Dn,U as On,W as kn,X as An,Y as jn,_ as Mn,_t as Nn,at as Pn,b as Fn,c as In,ct as Ln,dt as Rn,et as zn,f as Bn,ft as Vn,g as Hn,h as Un,ht as Wn,i as Gn,it as Kn,k as qn,l as Jn,lt as Yn,m as Xn,mt as Zn,nt as Qn,ot as $n,p as er,pt as tr,q as nr,s as rr,st as ir,u as ar,ut as or,w as sr,x as cr,y as lr}from"./files-VJ5wyr_b.js";import{A as ur,C as dr,D as fr,E as pr,F as mr,I as hr,L as gr,M as _r,N as vr,O as yr,P as br,S as xr,T as Sr,_ as Cr,a as wr,b as Tr,c as Er,d as Dr,f as Or,g as kr,h as Ar,i as jr,j as Mr,k as Nr,l as Pr,m as Fr,n as G,o as K,p as Ir,r as Lr,s as Rr,t as q,u as zr,v as Br,w as Vr,x as Hr,y as Ur}from"./operations-52uc2B8q.js";import{B as Wr,C as Gr,D as Kr,F as qr,G as Jr,H as Yr,I as Xr,K as Zr,L as Qr,N as $r,P as ei,R as ti,T as ni,U as ri,V as ii,Z as ai,_ as oi,d as si,m as ci,o as li,q as ui,r as di,s as fi,t as pi,u as mi,w as hi,y as gi,z as J}from"./share-4RAmcWkW.js";import{a as _i,c as vi,i as yi,l as bi,n as xi,o as Si,r as Ci,s as wi,t as Ti,u as Ei}from"./storage-BjM9bpSD.js";import{c as Di,i as Oi,l as ki,n as Ai,r as ji,s as Mi,t as Ni}from"./grouping-JTvu2ALL.js";import{i as Pi,n as Fi,r as Ii,t as Y}from"./dialog-BGutcUP4.js";var X=Dt(Ct(),1),Li=ue();function Ri(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function zi(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Ri(O(e.name),O(t.name)):Ri(e.name,t.name);return i===0&&n!==`name`&&(i=Ri(e.name,t.name)),r?-i:i}function Bi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;zi(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Vi(e,t){return[...e].sort((e,n)=>zi(e,n,t.sort,t.sortDescending))}var Hi=new Map,Ui=new Map,Wi=new Set,Gi=new Set,Ki=new Map;async function qi(e){if(V.available){if(Wi.has(e))Gi.add(e);else{Wi.add(e);try{let t=Ui.get(e)??0,n=await V.request(`app.ping.pending`,{type:e,since:t});Ui.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Hi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Wi.delete(e),Gi.delete(e)&&qi(e)}}}}function Ji(e,t){let n=Hi.get(e);n||(n=new Set,Hi.set(e,n));let r=e=>t(e);return n.add(r),!Ki.has(e)&&V.available&&Ki.set(e,V.on(t=>{t.type===e&&qi(e)})),n.size===1&&qi(e),()=>{n.delete(r),n.size>0||(Hi.delete(e),Ki.get(e)?.(),Ki.delete(e))}}var Yi=4e3;async function Xi(){return V.available?await V.request(`app.info`,void 0,Yi):{version:`dev`,platform:`web`,logDirectory:``,rounded:!1,debug:!1}}var Zi={managed:0,private:0,workingSet:0,available:0};async function Qi(){return V.available?await V.request(`app.memory`):Zi}async function $i(){return V.available?await V.request(`app.memory.trim`):Zi}async function ea(){return V.available?(await V.request(`app.memory.webview`)).ok===!0:!1}async function ta(){V.available&&await V.request(`app.openCrashDumps`)}async function na(){return V.available?(await V.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var ra={registered:!1,pathMatches:!1,registeredPath:null};async function Z(){return V.available?await V.request(`app.scheme`):ra}async function ia(e){return V.available?await V.request(`app.scheme.set`,{enabled:e}):ra}var aa={supported:!1,mode:`none`,active:!1,error:null};async function oa(){return V.available?await V.request(`app.startup`):aa}async function sa(e){return V.available?await V.request(`app.startup.set`,{mode:e}):aa}async function ca(){return V.available?(await V.request(`app.tasks`)).tasks:[]}async function la(){V.available&&await V.request(`app.tasks.clear`)}async function ua(e){return V.available?(await V.request(`app.tasks.cancel`,{id:e})).ok:!1}async function da(e,t){return V.available?(await V.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function fa(e,t=null){V.available&&e&&await V.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function pa(){return V.available?ma((await V.request(`fs.busy`)).entries??[]):{}}function ma(e){let t={};for(let n of e)t[R(n.path)]=n.kind;return t}function ha(e,t){let n=R(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=i(n);if(r===null)return null;n=R(r)}return null}var ga=(0,X.createContext)({places:{},useIcons:!1}),_a=ga.Provider;function va(){return(0,X.useContext)(ga)}function ya(e,t){return e.places[R(t)]}function ba(e,t,n){return ya(e,t)?.name||n}var xa={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function Sa(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=O(e),o=r(xa[Qr(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var Ca=Date.now(),wa=new Set,Ta=null,Ea=()=>{Ca=Date.now();for(let e of wa)e()};function Da(e){return wa.add(e),Ta===null&&(Ta=window.setInterval(Ea,1e3)),()=>{wa.delete(e),wa.size===0&&Ta!==null&&(window.clearInterval(Ta),Ta=null)}}function Oa(){return Ca}var Q=Wt();function $({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa);return(0,Q.jsx)(Q.Fragment,{children:ee(e,t)})}var ka=null,Aa=null;function ja(e){ka=e}function Ma(e){return ka?ka(e):Promise.resolve()}function Na(e){Aa=e}function Pa(e,t=!1){return Aa?Aa(e,t):Promise.resolve(null)}async function Fa(e,t){if(!V.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await V.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:c(e)}}}async function Ia(e,t=0,n=50){if(!V.available)throw Error(`Git is unavailable in the browser preview.`);return await V.request(`git.log`,{path:e,skip:t,limit:n})}async function La(e,t){if(!V.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await V.request(e,t)}catch(e){return{ok:!1,message:c(e)}}}async function Ra(e){return await La(`git.fetch`,{path:e})}async function za(e){return await La(`git.pull`,{path:e})}async function Ba(e){return await La(`git.push`,{path:e})}async function Va(e,t,n){return await La(`git.commit`,{path:e,message:t,paths:n})}var Ha=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],Ua=null,Wa=0,Ga=new Set;function Ka(){Wa+=1;for(let e of Ga)e()}function qa(e){return Ga.add(e),()=>Ga.delete(e)}function Ja(){return Wa}function Ya(e){Ua=e,Ka()}function Xa(){return(0,X.useSyncExternalStore)(qa,Ja,Ja),Ua}function Za({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:p,onCopy:m,onPaste:h,onCreateFolder:g,onCreateFile:_,creationOnly:v=!1,onRefresh:y,onAddToTray:b,onAddFavorite:x,onRemoveFavorite:S,favoritePaths:C,onExtractArchive:w,onOpenAsArchive:T,onAddToStartMenu:E,allowCompression:ee=!1,platform:D,onCompressTo:O,onArchiveCreated:te,gitEntries:re,gitRepository:ie,onGitChanged:ae,onGitCommit:oe}){let k=B(),se=Xa(),A=ne(t),ce=new Set((0,X.useSyncExternalStore)(An,kn)?.contextMenuHidden??[]),j=D===`windows`,[M,le]=(0,X.useState)({verbs:[],covered:0,total:0,loading:!1}),[ue,de]=(0,X.useState)({recommended:[],other:[],loading:!1}),[N,fe]=(0,X.useState)(null),pe=(0,X.useRef)(0),me=(0,X.useRef)(0),he=e?.paths.length===1,ge=e?.background?t?[t]:[]:e?.paths??[],_e=e?.background?t||null:he&&n?.isDirectory?n.path:null;if((0,X.useEffect)(()=>{if(!e){le({verbs:[],covered:0,total:0,loading:!1}),de({recommended:[],other:[],loading:!1});return}let t=++pe.current,r=j&&!A?G(ge):null;le(r?{...r,loading:!1}:{verbs:[],covered:0,total:0,loading:j&&ge.length>0&&!A}),!r&&j&&ge.length>0&&!A&&Fr(ge).then(e=>{pe.current===t&&le({...e,loading:!1})},()=>{pe.current===t&&le({verbs:[],covered:0,total:0,loading:!1})});let i=++me.current;!A&&he&&n&&j?(de({recommended:[],other:[],loading:!0}),Ir(n.path).then(e=>{me.current===i&&de({...e,loading:!1})},()=>{me.current===i&&de({recommended:[],other:[],loading:!1})})):de({recommended:[],other:[],loading:!1})},[e,he,n?.path,n?.isDirectory,ge.length,A]),(0,X.useEffect)(()=>{if(!e||A||!_e){fe(null);return}let t=!0;return Or(_e).then(e=>{t&&fe(e)},()=>{t&&fe(null)}),()=>{t=!1}},[e,_e,A]),!e)return null;let P=[],ve=[],ye=()=>v||l?P:$r(P,ce),be=new Set((C??[]).map(R)),xe=e.background?t?[t]:[]:e.paths,Se=xe.length>0&&xe.every(e=>be.has(R(e))),Ce=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&f(e.path)).map(e=>e.path),F=()=>n?we(n.path,n.isDirectory):`Archive`,we=(e,t)=>{let n=We(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},Te=async(e,n=F())=>{let r=await Lr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?te?.(r.path,!0):Ma(r.error??k(`could_not_create_the_archive`)))},Ee=e=>Di(e.join(`
`)),De=new Map(Object.entries(re??{}).map(([e,t])=>[e.toLowerCase(),t])),Oe=e=>De.get(We(e).toLowerCase())??null,ke=async(e,t)=>{let n=await Fa(e,t);n.ok?ae?.():Ma(n.error??k(`git_index_change_failed`))},Ae=async e=>{let t=await e;t.ok?ae?.():Ma(t.message??k(`git_operation_failed`))},je=e=>{let n=[],r=[];for(let t of e){let e=Oe(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:k(`git_commit`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>oe?.(e)},{label:k(`git_fetch`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Ae(Ra(t))},{label:k(`git_pull`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Ae(za(t))},{label:k(`git_push`),icon:(0,Q.jsx)(ht,{size:14}),onSelect:()=>void Ae(Ba(t))}];return r.length>0&&i.push({label:k(`git_stage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void ke(r,!1)}),n.length>0&&i.push({label:k(`git_unstage`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:r.length===0,onSelect:()=>void ke(n,!0)}),i},Me=async()=>{if(!_e||N===null)return;let e=await dr(_e,!N);e.ok?(fe(e.enabled),y?.()):Ma(e.error??k(`could_not_change_the_case_sensitivity`))},Ne=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await wr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await wr(e,t,`${a}\\${$a(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?y?.():Ma(o.error??k(`could_not_create_the_link`))},Pe=async e=>{if(!n)return;let r=await qr(t);r&&await Ne(e,n.path,r,We(n.path),e.endsWith(`-copy`))},I=async e=>{let n=se?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=R(a)===R(t);await Ne(n,r.path,t,We(r.path),i&&!o)}},Fe=async e=>{let t=null;for(let n of e)t??=(await K(n)).error;t?Ma(t):y?.()},Ie=async e=>{let n=e===`file`?await ei():await qr();if(!n)return;let r=await K(n,t);r.ok?y?.():Ma(r.error??k(`could_not_create_the_shortcut`))},Le=async()=>{let t=(await zr(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ya({paths:t})},Re=()=>{let e=se?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(tt,{size:14}),onSelect:()=>Ya(null)},...t?[{label:k(`hard_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:k(`symbolic_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...j?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(g&&ve.push({label:k(`new_folder`),icon:(0,Q.jsx)(_t,{size:16}),shortcut:Jr(i.newFolder),onSelect:g}),_||g){let e=[];g&&(e.push({label:k(`folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>g(!1)}),!A&&j&&e.push({label:k(`case_sensitive_folder`),icon:(0,Q.jsx)(z,{size:14}),onSelect:()=>g(!0)})),_&&e.push(...Ha.map((e,t)=>({label:`${k(e.label)} (${e.extension})`,icon:(0,Q.jsx)(en,{size:14}),separatorBefore:t===0,onSelect:()=>_(e.extension)}))),!A&&j&&e.push({label:k(`shortcut_to_a_file`),icon:(0,Q.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Ie(`file`)},{label:k(`shortcut_to_a_folder`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void Ie(`folder`)}),P.push({id:`new`,label:k(`new`),icon:(0,Q.jsx)(_t,{size:14}),children:e,onSelect:()=>void 0})}if(A||P.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)($e,{size:14}),disabled:!se,children:Re(),onSelect:()=>void 0}),v)return(0,Q.jsx)(Mi,{items:ye(),onClose:o,quick:ve,x:e.x,y:e.y});!A&&s&&P.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>s(t,!0)}),P.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Ee([t])}),b&&P.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)($t,{size:14}),onSelect:()=>b([t])}),!A&&(Se?S:x)&&P.push({id:`add_to_favorites`,label:k(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,Q.jsx)(Yt,{size:14}):(0,Q.jsx)(cn,{size:14}),onSelect:()=>Se?S?.([t]):x?.([t])}),!A&&N!==null&&P.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:N,onSelect:()=>void Me()}),!A&&ae&&ie&&P.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:je([]),onSelect:()=>void 0}),!A&&ee&&(P.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void Cr(t)}),P.push({id:`show_in_explorer`,label:k(j?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(t)})),h&&ve.push({label:k(`paste`),icon:(0,Q.jsx)(It,{size:16}),disabled:!a,shortcut:Jr(i.paste),onSelect:()=>h(t)}),A||ve.push({label:k(`properties`),icon:(0,Q.jsx)(bt,{size:16}),shortcut:Jr(i.properties),onSelect:()=>void pr([t])})}else{if(l&&P.push({label:k(`choose`),icon:(0,Q.jsx)(Qe,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&P.push({id:`open`,label:k(`open`),icon:(0,Q.jsx)(Et,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&P.push({id:`open_in_new_tab`,label:k(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>s(n.path,!0)}),h&&P.push({id:`paste_into_folder`,label:k(`paste_into_folder`),icon:(0,Q.jsx)(It,{size:14}),disabled:!a,onSelect:()=>h(n.path)}),A||P.push({id:`open_in_terminal`,label:k(`open_in_terminal`),icon:(0,Q.jsx)(mt,{size:14}),onSelect:()=>void Cr(n.path)})),!A&&he&&n&&!n.isDirectory&&T&&P.push({id:`open_as_archive`,label:k(`open_as_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>T(n.path)}),!A&&ae&&ie&&P.push({id:`git`,label:k(`git`),icon:(0,Q.jsx)(ht,{size:14}),separatorBefore:!0,children:je(e.paths),onSelect:()=>void 0}),!A&&Ce.length>0&&w&&P.push({id:`extract_archive`,label:k(`extract_archive`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,children:[{label:k(`extract_here`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`here`})},{label:k(`extract_here_and_free_the_archive_s_space`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:k(`extract_here_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`here`,nested:!0})},{label:k(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:k(`extract_to_a_folder_named_after_the_archive`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`named`})},{label:k(`auto_extract_to_the_current_folder`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`auto`})},{label:k(`extract_here_and_delete`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`here`,deleteAfter:!0})},{label:k(`extract_to_a_folder_and_delete_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`named`,deleteAfter:!0})},{label:k(`auto_extract_and_delete_archive`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>w(Ce,{base:`auto`,deleteAfter:!0})},{label:k(`extract_to`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>w(Ce,{base:`choose`})}],onSelect:()=>void 0}),D===`windows`&&!A&&he&&n&&E&&P.push({id:`add_to_start_menu`,label:k(`add_to_start_menu`),icon:(0,Q.jsx)(Ze,{size:14}),separatorBefore:!0,children:[{label:k(`add_to_user_start_menu`),icon:(0,Q.jsx)(Ze,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:k(`pin_to_user_start_menu`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:k(`add_to_global_start_menu`),icon:(0,Q.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:k(`pin_to_global_start_menu`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!A&&j&&he&&n){let e=[];if(ue.loading)e.push({label:k(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of ue.recommended)e.push({label:t.name,group:k(`suggested_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ur(n.path,t.path).then(e=>{e||Br(n.path)})});for(let t of ue.other)e.push({label:t.name,group:k(`other_apps`),icon:t.icon?(0,Q.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Ur(n.path,t.path).then(e=>{e||Br(n.path)})})}e.push({label:k(`choose_another_app`),icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,onSelect:()=>void Br(n.path)}),P.push({id:`open_with_2`,label:k(`open_with_2`),icon:(0,Q.jsx)(yt,{size:14}),children:e,onSelect:()=>void Br(n.path)})}if(!A&&D===`windows`&&e.paths.length>0&&P.push({id:`share`,label:k(`share`),icon:(0,Q.jsx)($e,{size:14}),separatorBefore:!0,onSelect:()=>void Vr(e.paths).then(e=>{e.ok||Ma(e.error??k(`could_not_open_the_share_sheet`))})}),A||P.push({id:`compress`,label:k(`compress`),icon:(0,Q.jsx)(un,{size:14}),separatorBefore:!0,children:[{label:k(`compress_to_zip`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>void Te(e.paths)},{label:k(`compress_to`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>O?.(e.paths,F())}],onSelect:()=>void 0}),!A&&(e?.paths.length??0)>0){let e=[{label:k(`select_link_source`),icon:(0,Q.jsx)($e,{size:14}),onSelect:()=>void Le()},...se?[{label:k(`cancel_selected_link`),icon:(0,Q.jsx)(tt,{size:14}),onSelect:()=>Ya(null)}]:[],...he&&n?n.isDirectory?[{label:k(`symbolic_link`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-folder`)},...j?[{label:k(`directory_junction`),icon:(0,Q.jsx)(st,{size:14}),onSelect:()=>void Pe(`junction`)}]:[],{label:k(`smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`smart-copy`)},{label:k(`smart_mirror`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Pe(`smart-mirror`)},{label:k(`multi_version_smart_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Pe(`multi-version-smart-copy`)},{label:k(`hardlink_copy`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`hard-copy`)},{label:k(`symbolic_link_copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Pe(`symbolic-copy`)}]:[{label:k(`symbolic_link`),icon:(0,Q.jsx)(en,{size:14}),separatorBefore:!0,onSelect:()=>void Pe(`symbolic-file`)},{label:k(`hard_link`),icon:(0,Q.jsx)(en,{size:14}),onSelect:()=>void Pe(`hard`)}]:[]];P.push({id:`create_link`,label:k(`create_link`),icon:(0,Q.jsx)($e,{size:14}),children:e,onSelect:()=>void 0})}!A&&j&&e.paths.length>0&&P.push({id:`create_shortcut`,label:k(`create_shortcut`),icon:(0,Q.jsx)($e,{size:14}),onSelect:()=>void Fe(e.paths)}),!A&&n?.isDirectory&&N!==null&&P.push({id:`case_sensitive_names`,label:k(`case_sensitive_names`),icon:(0,Q.jsx)(z,{size:14}),checked:N,onSelect:()=>void Me()}),P.push({id:`copy_as_path`,label:k(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Ee(e.paths)}),b&&P.push({id:`add_to_file_tray`,label:k(`add_to_file_tray`),icon:(0,Q.jsx)($t,{size:14}),onSelect:()=>b(e.paths)}),!A&&(Se?S:x)&&P.push({id:`add_to_favorites`,label:k(Se?`remove_from_favorites`:`add_to_favorites`),icon:Se?(0,Q.jsx)(Yt,{size:14}):(0,Q.jsx)(cn,{size:14}),onSelect:()=>Se?S?.(xe):x?.(xe)}),A||P.push({id:`show_in_explorer`,label:k(j?`show_in_explorer`:`show_in_file_manager`),icon:(0,Q.jsx)(st,{size:14}),separatorBefore:!0,onSelect:()=>void Sr(xe[0])}),m&&ve.push({label:k(`cut`),icon:(0,Q.jsx)(at,{size:16}),shortcut:Jr(i.cut),onSelect:()=>m(e.paths,!0)},{label:k(`copy`),icon:(0,Q.jsx)(pt,{size:16}),shortcut:Jr(i.copy),onSelect:()=>m(e.paths,!1)}),he&&n&&d&&ve.push({label:k(`rename`),icon:(0,Q.jsx)(dn,{size:16}),shortcut:Jr(i.rename),onSelect:()=>d(n.path)}),p&&ve.push({label:k(`delete`),icon:(0,Q.jsx)(ot,{size:16}),danger:!0,shortcut:Jr(i.delete),onSelect:()=>p(e.paths)}),A||ve.push({label:k(`properties`),icon:(0,Q.jsx)(bt,{size:16}),shortcut:Jr(i.properties),onSelect:()=>void pr(e.paths)})}if(M.loading)P.push({id:`more_actions`,label:k(`more_actions`),icon:(0,Q.jsx)(yt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(M.verbs.length>0){let e={items:[],children:new Map};for(let t of M.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,Q.jsx)(Qa,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Dr(ge,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,Q.jsx)(Qa,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=M.total>M.covered?` (${M.covered}/${M.total})`:``;P.push({id:`more_actions`,label:`${k(`more_actions`)}${r}`,icon:(0,Q.jsx)(yt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,Q.jsx)(Mi,{items:ye(),onClose:o,quick:ve,x:e.x,y:e.y})}function Qa({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,Q.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,Q.jsx)(Et,{size:14});case`document`:return(0,Q.jsx)(gn,{size:14});case`cut`:return(0,Q.jsx)(at,{size:14});case`copy`:return(0,Q.jsx)(pt,{size:14});case`paste`:return(0,Q.jsx)(It,{size:14});case`trash`:return(0,Q.jsx)(ot,{size:14});case`pencil`:return(0,Q.jsx)(dn,{size:14});case`gear`:return(0,Q.jsx)(bt,{size:14});case`star`:return(0,Q.jsx)(Ze,{size:14});case`pin`:return(0,Q.jsx)(Ot,{size:14});case`executable`:return(0,Q.jsx)(yt,{size:14});case`share`:return(0,Q.jsx)($e,{size:14});case`arrow`:return(0,Q.jsx)(Et,{size:14});default:return(0,Q.jsx)(St,{size:14})}}function $a(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var eo=pe();function to({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,X.useRef)(e);a.current=e;let o=(0,X.useRef)(t);o.current=t;let s=t!==void 0;(0,X.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var no=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],ro=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],io=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],ao=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],oo=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function so({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=B(),a=(0,X.useRef)(null),[o,s]=(0,X.useState)(e),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(`zip`),[f,m]=(0,X.useState)(`5`),[h,g]=(0,X.useState)(`default`),[_,v]=(0,X.useState)(`none`),[y,b]=(0,X.useState)(``),[x,S]=(0,X.useState)(`0`),[C,w]=(0,X.useState)(!1);to({onCancel:n,initialFocus:a}),(0,X.useEffect)(()=>{a.current?.select()},[]);let T=no.find(e=>e.value===u)??no[0],E=u===`zip`||u===`zipx`,ee=_!==`none`,D=E||u===`7z`,O=u===`zip`||u===`7z`,te=async()=>{if(C||!c.trim()||!o||ee&&y.length===0)return;w(!0);let e=r({directory:o,name:c.trim(),format:u,level:T.level?Number(f):0,method:E?h:null,encryption:D?_:`none`,password:ee?y:void 0,splitSize:O?Number(x):0});n(),await e};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&n()},children:(0,Q.jsxs)(co,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(lo,{children:i(`compress_to`)}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`archive_name`)}),(0,Q.jsx)(po,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&te()}}),(0,Q.jsx)(mo,{children:T.extension})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`format`)}),(0,Q.jsx)(p,{onChange:e=>d(e),options:no.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`method`)}),(0,Q.jsx)(p,{disabled:!E,onChange:g,options:ro.map(e=>({...e,label:i(e.label)})),value:E?h:`default`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`encryption`)}),(0,Q.jsx)(p,{disabled:!D,onChange:e=>{v(e),e===`none`&&b(``)},options:io.map(e=>({...e,label:i(e.label)})),value:D?_:`none`,width:236,zIndex:3700})]}),ee&&(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`password`)}),(0,Q.jsx)(po,{autoFocus:!0,onChange:e=>b(e.target.value),type:`password`,value:y})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`split_volumes`)}),(0,Q.jsx)(p,{disabled:!O,onChange:S,options:ao.map(e=>({...e,label:i(e.label)})),value:O?x:`0`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{children:[(0,Q.jsx)(fo,{children:i(`compression_level`)}),(0,Q.jsx)(p,{disabled:!T.level,onChange:m,options:oo.map(e=>({...e,label:i(e.label)})),value:T.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,Q.jsxs)(uo,{$stack:!0,children:[(0,Q.jsx)(fo,{children:i(`destination`)}),(0,Q.jsxs)(ho,{children:[(0,Q.jsx)(go,{title:o,children:o}),(0,Q.jsx)(vo,{disabled:C,onClick:()=>void qr(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,Q.jsxs)(_o,{children:[(0,Q.jsx)(vo,{disabled:C,onClick:n,type:`button`,children:i(`cancel`)}),(0,Q.jsx)(yo,{disabled:C||!c.trim()||ee&&y.length===0,onClick:()=>void te(),type:`button`,children:i(C?`compressing`:`compress`)})]})]})}),document.body)}var co=H(Fi)`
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
`,po=H(de)`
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
`,vo=H(F)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,yo=H(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function bo({open:t,title:n,message:r,confirmLabel:i,danger:a=!1,onConfirm:o,onCancel:s}){let c=B(),l=(0,X.useRef)(null);if(to({onCancel:s,initialFocus:l,open:t}),!t)return null;let u=a?e:F;return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s()},children:(0,Q.jsxs)(xo,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:n}),(0,Q.jsx)(So,{children:r}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(F,{onClick:s,type:`button`,children:c(`cancel`)}),(0,Q.jsx)(u,{onClick:o,ref:l,type:`button`,children:i})]})]})}),document.body)}var xo=H(Fi)`
    width: min(420px, 100%);
`,So=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function Co({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=B(),[c,l]=(0,X.useState)(t),[u,d]=(0,X.useState)(i??r?.[0]?.value),f=(0,X.useRef)(null);to({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,X.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(wo,{"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsx)(To,{as:`h3`,children:e}),(0,Q.jsx)(Eo,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,Q.jsx)(Do,{children:r.map(e=>(0,Q.jsx)(Oo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,Q.jsxs)(ko,{children:[(0,Q.jsx)(ye,{onClick:a,type:`button`,children:s(`cancel`)}),(0,Q.jsx)(Ao,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var wo=H(Fi)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,To=H(Pi)`
    margin-bottom: 14px;
    font-size: 13px;
`,Eo=H(Ne)`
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
`,Ao=H(Re)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function jo({programs:t,message:n,confirmLabel:r,onCancel:i,onConfirm:a}){let o=B(),s=(0,X.useRef)(null);return to({onCancel:i,initialFocus:s}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(No,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:o(`the_program_is_running`)}),(0,Q.jsx)(Po,{children:n}),(0,Q.jsx)(Fo,{children:t.map(e=>(0,Q.jsx)(Mo,{program:e,title:o(`process_id_n`,{id:e.id})},e.id))}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(F,{onClick:i,ref:s,type:`button`,children:o(a?`cancel`:`ok`)}),a&&(0,Q.jsx)(e,{onClick:a,type:`button`,children:r??o(`delete`)})]})]})}),document.body)}function Mo({program:e,title:t}){let n=ir(e.path,!1,!0);return(0,Q.jsxs)(Io,{title:e.path,children:[(0,Q.jsx)(Lo,{children:n?(0,Q.jsx)(Ro,{alt:``,src:n}):(0,Q.jsx)(zo,{})}),(0,Q.jsxs)(Bo,{children:[(0,Q.jsx)(Vo,{children:e.name}),(0,Q.jsx)(Ho,{children:t})]})]})}var No=H(Fi)`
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
`,Uo=`yafm.preview.volume`,Wo=`yafm.preview.volume.audible`;function Go(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}function Ko(e,t){e.volume=t,e.muted=t<=0}var qo=null,Jo=null,Yo=new Set;function Xo(){return qo??=Go(yi(Uo,1)),qo}function Zo(){if(Jo===null){let e=Xo(),t=e>0?e:Go(yi(Wo,1));Jo=t>0?t:1}return Jo}function Qo(e){let t=Go(e),n=t!==Xo();if(t>0&&t!==Zo()&&(Jo=t,Si(Wo,t)),n){qo=t,Si(Uo,t);for(let e of Yo)e()}}function $o(e){return Yo.add(e),()=>{Yo.delete(e)}}function es(){return(0,X.useSyncExternalStore)($o,Xo,Xo)}function ts(){let e=es();return{volume:e,changeVolume:e=>Qo(e),toggleMute:()=>Qo(e>0?0:Zo())}}function ns(e,t,n){let r=es(),[i,a]=(0,X.useState)(()=>({key:n,videoAudio:e,activated:!t,settingMuted:!e})),o=i.activated,s=i.settingMuted;i.key===n?i.videoAudio!==e&&(s=!e,a({...i,videoAudio:e,settingMuted:s})):(o=!t,s=!e,a({key:n,videoAudio:e,activated:o,settingMuted:s}));let c=t&&e&&!o;(0,X.useEffect)(()=>{if(!c)return;let e=e=>{let t=e.target;t instanceof Element&&t.closest(`[data-media-volume]`)||a(e=>e.activated?e:{...e,activated:!0})};return window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[c]);let l=c||s?0:r,u=e=>{Qo(e),a(e=>({...e,activated:!0,settingMuted:!1}))};return{volume:l,changeVolume:u,toggleMute:()=>u(l>0?0:Zo())}}function rs({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M15.5 9a4.4 4.4 0 0 1 0 6`}),(0,Q.jsx)(`path`,{d:`M18.2 6.5a7.8 7.8 0 0 1 0 11`})]})}function is({size:e=16,...t}){return(0,Q.jsxs)(`svg`,{"aria-hidden":!0,fill:`none`,height:e,viewBox:`0 0 24 24`,width:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.8`,...t,children:[(0,Q.jsx)(`path`,{d:`M4 9.5h3.2L12 5.5v13l-4.8-4H4z`}),(0,Q.jsx)(`path`,{d:`M16 9.5l4.5 5M20.5 9.5l-4.5 5`})]})}function as(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var os=H.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`,ss=H(os)`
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
`,cs=H.button`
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
`,ls=H.div`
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
`,us=H.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,ds=H.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`,fs=H.button`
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
`,ps=H.div`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;function ms({volume:e,onVolumeChange:t,onToggleMute:n,volumeLabel:r,muteLabel:i,unmuteLabel:a}){let o=e<=0,s=o?a:i;return(0,Q.jsxs)(ps,{"data-media-volume":``,onClick:Ti,onKeyUp:Ti,onPointerUp:Ti,children:[(0,Q.jsx)(fs,{"aria-label":s,onClick:n,title:s,type:`button`,children:o?(0,Q.jsx)(is,{size:15}):(0,Q.jsx)(rs,{size:15})}),(0,Q.jsx)(le,{$fill:fe(e,0,1),"aria-label":r,max:1,min:0,onChange:e=>t(Number(e.target.value)),step:.01,title:r,type:`range`,value:Math.min(1,Math.max(0,e))})]})}var hs=H.div`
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
`,gs=H.span`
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
`;function _s({src:e,autoplay:t}){let n=B(),r=(0,X.useRef)(null),i=(0,X.useRef)(!1),[a,o]=(0,X.useState)(!1),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(0),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(!1),{volume:h,changeVolume:g,toggleMute:_}=ts();(0,X.useEffect)(()=>{i.current=!1,o(!1),c(!1),u(0),f(0),m(!1)},[e]),(0,X.useLayoutEffect)(()=>{let e=r.current;e&&Ko(e,h)},[h,e]);let v=()=>{let e=r.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return p?(0,Q.jsxs)(hs,{children:[(0,Q.jsx)(ys,{"aria-hidden":!0,children:(0,Q.jsx)(jt,{size:76})}),(0,Q.jsx)(gs,{children:n(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(vs,{onClick:v,onPointerEnter:()=>c(!0),onPointerLeave:()=>c(!1),children:[(0,Q.jsx)(`audio`,{autoPlay:t,muted:h<=0,onCanPlay:e=>{t&&!i.current&&(i.current=!0,Ko(e.currentTarget,h),e.currentTarget.play().catch(()=>void 0))},onDurationChange:e=>u(e.currentTarget.duration||0),onEnded:()=>{o(!1),f(l)},onError:e=>{e.currentTarget.error?.code!==1&&m(!0)},onLoadedMetadata:e=>{Ko(e.currentTarget,h),u(e.currentTarget.duration||0),f(e.currentTarget.currentTime)},onPause:()=>o(!1),onPlay:()=>o(!0),onTimeUpdate:e=>f(e.currentTarget.currentTime),preload:`metadata`,ref:r,src:e},e),(0,Q.jsx)(ys,{"aria-hidden":!0,children:(0,Q.jsx)(jt,{size:76})}),!a&&(0,Q.jsx)(cs,{$play:!0,$visible:!0,"aria-label":n(`play`),onClick:e=>{e.stopPropagation(),v()},title:n(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(ls,{$visible:s,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(us,{children:[(0,Q.jsx)(`span`,{children:as(d)}),(0,Q.jsx)(`span`,{children:as(l)})]}),(0,Q.jsxs)(ds,{children:[(0,Q.jsx)(le,{$fill:fe(d,0,l||0),"aria-label":n(`seek`),max:l||0,min:0,onChange:e=>{let t=r.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,f(n)},step:.1,type:`range`,value:Math.min(d,l||0)}),(0,Q.jsx)(ms,{muteLabel:n(`mute`),onToggleMute:_,onVolumeChange:g,unmuteLabel:n(`unmute`),volume:h,volumeLabel:n(`volume`)})]})]})]})}var vs=H(os)`
    cursor: pointer;
`,ys=H.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`,bs=.08,xs=24;function Ss({path:e,poster:t,videoAudio:n,videoAutoplay:r}){let i=B(),[a,o]=(0,X.useState)(`connecting`),[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),[d,f]=(0,X.useState)(0),[p,m]=(0,X.useState)(0),[h,g]=(0,X.useState)(!1),{volume:_,changeVolume:v,toggleMute:y}=ns(n,r,e),b=(0,X.useRef)(null),x=(0,X.useRef)(null),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(!1),T=(0,X.useRef)(!1),E=(0,X.useRef)(!1),ee=(0,X.useRef)(0),D=(0,X.useRef)(r),O=(0,X.useRef)(_),te=(0,X.useRef)(null),ne=(0,X.useRef)(null),re=(0,X.useRef)([]),ie=(0,X.useRef)(0),ae=(0,X.useRef)(null),oe=(0,X.useRef)(!1),k=(0,X.useRef)([]),se=(0,X.useRef)(null),A=(0,X.useRef)(0);D.current=r,O.current=_;let ce=()=>{k.current=[],se.current=null;let e=re.current;re.current=[];for(let t of e){try{t.stop()}catch{}try{t.disconnect()}catch{}}ie.current=0},j=()=>{let e=te.current;if(!e){try{e=new AudioContext}catch{return null}let t=e.createGain();t.gain.value=O.current,t.connect(e.destination),te.current=e,ne.current=t}return e.state===`suspended`&&e.resume().catch(()=>void 0),e},M=()=>{let e=ne.current;e&&(e.gain.value=O.current)},ue=(e,t)=>{if(O.current<=0||e.length===0)return;let n=j(),r=ne.current;if(!n||!r||n.state!==`running`)return;let i=n.createBuffer(2,e.length,48e3);i.getChannelData(0).set(e),i.getChannelData(1).set(t);let a=n.createBufferSource();a.buffer=i,a.connect(r);let o=Math.max(n.currentTime+bs,ie.current);a.start(o),ie.current=o+i.duration,re.current.push(a),a.onended=()=>{re.current=re.current.filter(e=>e!==a)}},de=e=>{if(O.current<=0)return;let t=Math.floor(e.byteLength/4);if(t<=0)return;let n=new DataView(e),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e++){let t=e*4;r[e]=n.getInt16(t,!0)/32768,i[e]=n.getInt16(t+2,!0)/32768}ue(r,i)},N=e=>{oe.current=!0,se.current=null;let t=ae.current;ae.current=null,t&&(t.onmessage=null,t.onerror=null,t.terminate());let n=e?[e,...k.current]:k.current;k.current=[];for(let e of n)de(e.buffer)},pe=()=>{let e=ae.current;if(!e||se.current)return;let t=k.current.shift();if(!t)return;let n=++A.current,r={id:n,buffer:t.buffer};try{e.postMessage(r,[t.buffer]),se.current={id:n,ptsMs:t.ptsMs}}catch{N(t)}},me=e=>{let t=se.current;t&&t.id===e.id&&(se.current=null,ue(e.left,e.right),pe())},he=()=>{if(oe.current)return null;if(ae.current)return ae.current;if(typeof Worker>`u`)return oe.current=!0,null;let e;try{e=new Worker(new URL(`/assets/pcm.worker-B5PFQG7z.js`,``+import.meta.url),{type:`module`})}catch{return oe.current=!0,null}return e.onmessage=e=>me(e.data),e.onerror=()=>N(),ae.current=e,e},ge=(e,t)=>{if(O.current<=0)return;if(!he()){de(e);return}let n=k.current;n.length>=xs&&n.shift(),n.push({buffer:e,ptsMs:t}),pe()},_e=e=>{let t=S.current;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify(e))}catch{}};(0,X.useLayoutEffect)(()=>{M(),_<=0?ce():s&&j()},[_,s]),(0,X.useEffect)(()=>()=>{let e=ae.current;ae.current=null,k.current=[],se.current=null,e&&(e.onmessage=null,e.onerror=null,e.terminate())},[]),(0,X.useEffect)(()=>{let t=!0;o(`connecting`),c(!1),u(!1),f(0),m(0),g(!1),w.current=!1,T.current=!1,E.current=!1,ee.current=0,C.current=null,ce();let n=()=>S.current,r=b.current?.getBoundingClientRect(),i=Math.max(64,Math.min(640,Math.round(r?.width||320))),a=Math.max(48,Math.min(640,Math.round(r?.height||210))),s=()=>{if(!t||T.current)return;T.current=!0,c(!1),o(`error`),ce();let e=S.current;if(S.current=null,e)try{e.close()}catch{}},l=0,d=null,p=null,h=()=>{l=0;let e=d;if(d=null,!t||!e)return;let n=new DataView(e.buffer),r=n.getInt32(9,!0),i=n.getInt32(13,!0),a=r*i*4;if(r<=0||i<=0||e.buffer.byteLength<17+a)return;let o=x.current;if(!o)return;(o.width!==r||o.height!==i)&&(o.width=r,o.height=i,C.current=new ImageData(r,i));let s=C.current??=new ImageData(r,i);s.data.set(new Uint8Array(e.buffer,17,a)),p??=o.getContext(`2d`),p?.putImageData(s,0,0),w.current||(w.current=!0,g(!0)),m(e.ptsMs/1e3)},_=e=>{if(e.byteLength<3)return;let t=new DataView(e),n=t.getUint8(0);if(n===1){if(e.byteLength<17)return;d={buffer:e,ptsMs:Number(t.getBigInt64(1,!0))},l===0&&(l=requestAnimationFrame(h))}else if(n===2){if(e.byteLength<13)return;let n=t.getInt32(9,!0);if(n<=0||e.byteLength<13+n)return;ge(e.slice(13,13+n),Number(t.getBigInt64(1,!0)))}},v=e=>{let t;try{t=JSON.parse(e)}catch{return}switch(t.type){case`ready`:{let e=typeof t.width==`number`?t.width:0,n=typeof t.height==`number`?t.height:0,r=x.current;r&&e>0&&n>0&&(r.width=e,r.height=n,C.current=new ImageData(e,n));let i=typeof t.duration==`number`&&Number.isFinite(t.duration)?t.duration:0;ee.current=i,f(i),o(`ready`),D.current&&(E.current=!1,O.current>0&&j(),_e({type:`play`}),c(!0));break}case`end`:E.current=!0,c(!1),m(ee.current),ce();break;case`error`:s()}};return(async()=>{let n=await _n();if(!t)return;if(!n){s();return}let r;try{r=new WebSocket(`${n}/video?path=${encodeURIComponent(e)}&width=${i}&height=${a}`)}catch{s();return}r.binaryType=`arraybuffer`,S.current=r,r.onmessage=e=>{t&&(typeof e.data==`string`?v(e.data):e.data instanceof ArrayBuffer&&_(e.data))},r.onerror=()=>s(),r.onclose=()=>s()})(),()=>{t=!1,l!==0&&(cancelAnimationFrame(l),l=0),d=null;let e=n();if(S.current=null,e){if(e.readyState===WebSocket.OPEN)try{e.send(JSON.stringify({type:`close`}))}catch{}try{e.close()}catch{}}ce();let r=te.current;te.current=null,ne.current=null,r&&r.close().catch(()=>void 0)}},[e]);let P=()=>{a===`ready`&&(s?(c(!1),_e({type:`pause`}),ce()):(E.current&&(E.current=!1,m(0),_e({type:`seek`,t:0})),O.current>0&&j(),_e({type:`play`}),c(!0)))},ve=e=>{if(a!==`ready`)return;let t=Math.max(0,Math.min(e,d||e));E.current=!1,m(t),ce(),_e({type:`seek`,t})};return a===`error`?(0,Q.jsxs)(hs,{children:[t?(0,Q.jsx)(`img`,{alt:``,src:t}):(0,Q.jsx)(en,{size:64}),(0,Q.jsx)(gs,{children:i(`cannot_play_this_format_here`)})]}):(0,Q.jsxs)(ss,{onClick:P,onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),ref:b,children:[!h&&(t?(0,Q.jsx)(hs,{children:(0,Q.jsx)(`img`,{alt:``,src:t})}):(0,Q.jsx)(en,{size:64})),(0,Q.jsx)(`canvas`,{ref:x}),a===`ready`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(cs,{$play:!0,$visible:!s,"aria-label":i(`play`),onClick:e=>{e.stopPropagation(),P()},title:i(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(ls,{$visible:l,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(us,{children:[(0,Q.jsx)(`span`,{children:as(p)}),(0,Q.jsx)(`span`,{children:as(d)})]}),(0,Q.jsxs)(ds,{children:[(0,Q.jsx)(le,{$fill:fe(p,0,d||0),"aria-label":i(`seek`),max:d||0,min:0,onChange:e=>ve(Number(e.target.value)),step:.1,type:`range`,value:Math.min(p,d||0)}),(0,Q.jsx)(ms,{muteLabel:i(`mute`),onToggleMute:y,onVolumeChange:v,unmuteLabel:i(`unmute`),volume:_,volumeLabel:i(`volume`)})]})]})]})]})}var Cs=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),ws=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Ts=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Es=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Ds=new Set([...Ts,...Es]),Os=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function ks({info:e,width:t,onWidth:n,onWidthCommit:r,open:i=!0,videoAudio:a,videoAutoplay:o,selectionNote:s,emptyNote:c}){let l=B(),u=(0,X.useSyncExternalStore)(An,kn,kn)?.previewAudioAutoplay??!1,[d,f]=(0,X.useState)(null),[p,m]=(0,X.useState)(!1),[h,g]=(0,X.useState)(!1),[_,v]=(0,X.useState)(0),[y,b]=(0,X.useState)(0),[x,S]=(0,X.useState)(null),[C,w]=(0,X.useState)(!1),[T,E]=(0,X.useState)(!1),ee=(0,X.useRef)(null),D=(0,X.useRef)(null),O=(0,X.useRef)(null),te=(0,X.useRef)(null),re=(0,X.useRef)(n);re.current=n;let ie=(0,X.useRef)(r);ie.current=r;let[ae,oe]=(0,X.useState)(()=>{let e=yi(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))});(0,X.useEffect)(()=>()=>{O.current?.frame&&cancelAnimationFrame(O.current.frame),te.current?.frame&&cancelAnimationFrame(te.current.frame),O.current=null,te.current=null},[]);let k=i?e?.path??null:null,se=$n(k),A=k?ne(k)?se:k:null,ce=e?As(e.name):``,j=!!e&&!e.isDirectory&&Cs.has(ce),M=!!e&&!e.isDirectory&&ws.has(ce),ue=!!e&&!e.isDirectory&&Ds.has(ce),de=!!e&&!e.isDirectory&&Os.has(ce),N=!!e&&!e.isDirectory&&ce===`pdf`,pe=Rn(j?A:null,512,e?.modified??0),me=ue&&Ts.has(ce),he=Rn(ue&&!me?A:null,1024,e?.modified??0),ge=Yn(me?A:null,e?.modified??0,ce),_e=Yn(j||M?A:null,e?.modified??0,ce),P=or(N?A:null,e?.modified??0),ve=ir(!j&&!M&&!ue&&!de&&!N?A:null,e?.isDirectory??!1),{volume:ye,changeVolume:be,toggleMute:xe}=ns(a,o,_e);if((0,X.useEffect)(()=>{f(null),m(!1),g(!1),v(0),b(0)},[_e]),(0,X.useEffect)(()=>{f(null),E(!1)},[k,a]),(0,X.useLayoutEffect)(()=>{let e=ee.current;e&&Ko(e,ye)},[ye,_e]),(0,X.useEffect)(()=>{if(!A||!de){S(null),w(!1);return}let e=!0;return w(!0),S(null),Dn(A).then(t=>{e&&(S(t),w(!1))},()=>{e&&(S({text:null,truncated:!1,error:l(`could_not_read_this_file`)}),w(!1))}),()=>{e=!1}},[A,de]),!e&&!c)return null;let Se=()=>{n(320),r?.(320)},Ce=e=>{let n=D.current?.getBoundingClientRect().width??t;O.current={x:e.clientX,width:n,latest:n,applied:n,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},F=e=>{let t=O.current;if(!t)return;let n=Math.max(220,t.width+t.x-e.clientX);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,re.current(t.latest))})))},we=e=>{let t=O.current;O.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,re.current(t.latest)),t.moved&&ie.current?.(t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)},Te=e=>{te.current={y:e.clientY,height:ae,latest:ae,applied:ae,frame:0,moved:!1},e.currentTarget.setPointerCapture(e.pointerId)},Ee=e=>{let t=te.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);n!==t.latest&&(t.latest=n,t.moved=!0,t.frame===0&&(t.frame=requestAnimationFrame(()=>{t.frame=0,t.applied!==t.latest&&(t.applied=t.latest,oe(t.latest))})))},De=e=>{let t=te.current;te.current=null,t&&(t.frame!==0&&cancelAnimationFrame(t.frame),t.applied!==t.latest&&(t.applied=t.latest,oe(t.latest)),t.moved&&Si(`yafm.preview.media.height`,t.latest)),e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,Q.jsxs)(js,{$open:i,children:[i&&(0,Q.jsx)(Ms,{onPointerDown:Ce,onPointerMove:F,onPointerUp:we,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsx)(Ns,{$open:i,ref:D,style:{width:i?t:0},children:(0,Q.jsxs)(Ps,{children:[(0,Q.jsx)(st,{size:56}),(0,Q.jsx)(`span`,{children:c})]})})]});let Oe=()=>{let e=ee.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,Q.jsxs)(js,{$open:i,children:[i&&(0,Q.jsx)(Ms,{onPointerDown:Ce,onPointerMove:F,onPointerUp:we,onDoubleClick:Se,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Ns,{$open:i,ref:D,style:{width:i?t:0},children:[(0,Q.jsx)(Fs,{style:{height:ae},children:j?_e?d===_e?(0,Q.jsx)(Ss,{path:A,poster:pe,videoAudio:a,videoAutoplay:o},_e):(0,Q.jsxs)(ss,{onPointerEnter:()=>g(!0),onPointerLeave:()=>g(!1),children:[(0,Q.jsx)(`video`,{autoPlay:o,controls:!1,muted:ye<=0,onClick:Oe,onDurationChange:e=>v(e.currentTarget.duration||0),onError:e=>{e.currentTarget.error?.code!==1&&f(_e)},onLoadedMetadata:e=>{Ko(e.currentTarget,ye),v(e.currentTarget.duration||0),b(e.currentTarget.currentTime)},onPause:()=>m(!1),onPlay:e=>{Ko(e.currentTarget,ye),m(!0)},onTimeUpdate:e=>b(e.currentTarget.currentTime),playsInline:!0,poster:pe??void 0,preload:`metadata`,ref:ee,src:_e},_e),(0,Q.jsx)(cs,{$play:!0,$visible:!p,onClick:Oe,title:l(`play`),type:`button`,children:(0,Q.jsx)(mn,{size:28})}),(0,Q.jsxs)(ls,{$visible:h,onClick:e=>e.stopPropagation(),children:[(0,Q.jsxs)(us,{children:[(0,Q.jsx)(`span`,{children:as(y)}),(0,Q.jsx)(`span`,{children:as(_)})]}),(0,Q.jsxs)(ds,{children:[(0,Q.jsx)(le,{$fill:fe(y,0,_||0),"aria-label":l(`seek`),max:_||0,min:0,onChange:e=>{let t=ee.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,b(n)},step:.1,type:`range`,value:Math.min(y,_||0)}),(0,Q.jsx)(ms,{muteLabel:l(`mute`),onToggleMute:xe,onVolumeChange:be,unmuteLabel:l(`unmute`),volume:ye,volumeLabel:l(`volume`)})]})]})]}):pe?(0,Q.jsx)(`img`,{alt:``,src:pe}):(0,Q.jsx)(en,{size:64}):M?_e?(0,Q.jsx)(_s,{autoplay:u,src:_e}):(0,Q.jsx)(en,{size:64}):ue&&(ge??he)?(0,Q.jsx)(Is,{children:(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ge??he})}):N&&P&&!T?(0,Q.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>E(!0),src:P}):N?(0,Q.jsx)(en,{size:64}):de?(0,Q.jsx)(Rs,{children:C||!x?(0,Q.jsx)(Bs,{children:l(`loading`)}):x.error?(0,Q.jsx)(Bs,{children:x.error}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(zs,{children:x.text}),x.truncated&&(0,Q.jsx)(Bs,{children:l(`showing_the_first_256_kb`)})]})}):ve?(0,Q.jsx)(`img`,{alt:``,src:ve}):e.isDirectory?(0,Q.jsx)(st,{size:64}):(0,Q.jsx)(en,{size:64})}),(0,Q.jsx)(Ls,{onDoubleClick:()=>{oe(210),Si(`yafm.preview.media.height`,210)},onPointerDown:Te,onPointerMove:Ee,onPointerUp:De,title:l(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(Vs,{children:[(0,Q.jsx)(Hs,{title:e.path,children:e.name}),s&&(0,Q.jsx)(Us,{children:s}),(0,Q.jsx)(Ws,{children:e.fields.map(e=>(0,Q.jsxs)(Gs,{children:[(0,Q.jsx)(Ks,{children:e.label}),(0,Q.jsx)(qs,{title:e.value,children:e.time===void 0?e.value:(0,Q.jsx)($,{value:e.time})})]},e.label))})]})]})]})}function As(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}var js=H.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Ms=H.div`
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
`,Ns=H.aside`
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
`,Ps=H.div`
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
`,Fs=H.div`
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
`,Is=H.div`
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
`,Ls=H.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,Rs=H.div`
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
`,zs=H.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,Bs=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,Vs=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,Hs=H.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,Us=H.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,Ws=H.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,Gs=H.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,Ks=H.span`
    color: var(--text-muted);
`,qs=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function Js({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=Ln(n);return r?(0,Q.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&hi[e.icon]?(0,Q.jsx)(Q.Fragment,{children:hi[e.icon](t)}):(0,Q.jsx)(st,{size:t})}var Ys=`yafm.colors.saved`,Xs=`yafm.colors.history`,Zs=24,Qs=16,$s=0,ec=new Set;function tc(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function nc(e,t){let n=Ci(e),r=new Set,i=[];for(let e of n??[]){let n=tc(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function rc(){return nc(Ys,Zs)}function ic(){return nc(Xs,Qs)}function ac(){$s+=1;for(let e of ec)e()}function oc(e){let t=tc(e);if(!t)return;let n=[t,...ic().filter(e=>e!==t)].slice(0,Qs);_i(Xs,n),ac()}function sc(e){let t=tc(e);if(!t)return;let n=[t,...rc().filter(e=>e!==t)].slice(0,Zs);_i(Ys,n),ac()}function cc(e){let t=tc(e);t&&(_i(Ys,rc().filter(e=>e!==t)),ac())}function lc(e){return ec.add(e),()=>{ec.delete(e)}}function uc(){let e=(0,X.useSyncExternalStore)(lc,()=>$s);return(0,X.useMemo)(()=>({saved:rc(),history:ic()}),[e])}function dc(e){let t=tc(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function fc({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function pc({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function mc({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function hc({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=B(),s=(0,X.useRef)(null),c=(0,X.useRef)(null),l=(0,X.useRef)(null),u=(0,X.useRef)(!1),d=(0,X.useRef)(!1),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(null),g=dc(e)??{r:0,g:0,b:0},[_,v]=(0,X.useState)(()=>pc(g)),[y,b]=(0,X.useState)(e),{saved:x,history:S}=uc(),C=fc(mc(_)),w=mc(_),[T,E]=(0,X.useState)(()=>({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})),ee=(0,X.useRef)(C);ee.current=C;let D=(0,X.useCallback)(()=>{p(!1),d.current&&=(oc(ee.current),!1)},[]),O=e=>{v(e);let n=fc(mc(e));b(n),d.current=!0,t(n)},te=(e,t)=>{E(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||O(pc({...w,[e]:n}))},ne=e=>E(t=>({...t,[e]:String(Math.round(w[e]))}));(0,X.useEffect)(()=>{if(f)return;let t=dc(e);t&&(v(pc(t)),b(e))},[e,f]),(0,X.useEffect)(()=>{E({r:String(Math.round(w.r)),g:String(Math.round(w.g)),b:String(Math.round(w.b))})},[C]),(0,X.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,X.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||D()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),D())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,D),window.addEventListener(`resize`,D),document.addEventListener(`scroll`,D,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,D),window.removeEventListener(`resize`,D),document.removeEventListener(`scroll`,D,!0)}},[f,D]);let re=()=>{if(n)return;if(f){D();return}let t=dc(e);t&&(v(pc(t)),b(e)),p(!0)},ie=(0,X.useRef)(0),ae=(0,X.useRef)(null),oe=(0,X.useRef)(O);oe.current=O;let k=(e,t,n)=>{let r=l.current?.getBoundingClientRect();if(!r)return;let i=Math.max(0,Math.min(1,(e-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(t-r.top)/r.height));oe.current({h:n,s:i,v:a})},se=e=>{ae.current={x:e.clientX,y:e.clientY,h:_.h},ie.current===0&&(ie.current=requestAnimationFrame(()=>{ie.current=0;let e=ae.current;ae.current=null,e&&k(e.x,e.y,e.h)}))},A=()=>{ie.current!==0&&(cancelAnimationFrame(ie.current),ie.current=0);let e=ae.current;ae.current=null,e&&k(e.x,e.y,e.h)};(0,X.useEffect)(()=>()=>{ie.current!==0&&cancelAnimationFrame(ie.current),ie.current=0,ae.current=null},[]);let ce=e=>{let n=dc(e);n&&(v(pc(n)),b(e),ee.current=e,d.current=!1,t(e),oc(e),p(!1))},j=tc(e)??C;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(gc,{$variant:a,"aria-label":i??r,disabled:n,onClick:re,ref:s,title:r,type:`button`,children:(0,Q.jsx)(_c,{$color:j})}),f&&m&&(0,eo.createPortal)((0,Q.jsxs)(vc,{ref:c,style:{top:m.top,left:m.left},children:[(0,Q.jsx)(yc,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,se(e)},onPointerMove:e=>{u.current&&se(e)},onPointerUp:e=>{u.current=!1,A(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},onPointerCancel:e=>{u.current=!1,A(),e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,Q.jsx)(bc,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:j}})}),(0,Q.jsx)(xc,{$fill:fe(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>O({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,Q.jsxs)(Sc,{children:[(0,Q.jsx)(Cc,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(C),onChange:e=>{let n=e.target.value;b(n);let r=tc(n),i=r?dc(r):null;i&&(v(pc(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,Q.jsx)(Oc,{onClick:()=>sc(C),title:o(`save_color`),type:`button`,children:(0,Q.jsx)(_t,{size:11})})]}),(0,Q.jsx)(wc,{children:[`r`,`g`,`b`].map(e=>(0,Q.jsxs)(Tc,{children:[(0,Q.jsx)(Ec,{children:e.toUpperCase()}),(0,Q.jsx)(Dc,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ne(e),onChange:t=>te(e,t.target.value),value:T[e]})]},e))}),x.length>0&&(0,Q.jsxs)(kc,{children:[(0,Q.jsx)(Ac,{children:o(`saved_colors`)}),(0,Q.jsx)(jc,{children:x.map(e=>(0,Q.jsxs)(Mc,{children:[(0,Q.jsx)(Nc,{$color:e,onClick:()=>ce(e),title:e,type:`button`}),(0,Q.jsx)(Pc,{onClick:t=>{t.stopPropagation(),cc(e)},title:o(`remove_saved_color`),type:`button`,children:(0,Q.jsx)(tt,{size:8})})]},e))})]}),S.length>0&&(0,Q.jsxs)(kc,{children:[(0,Q.jsx)(Ac,{children:o(`color_history`)}),(0,Q.jsx)(jc,{children:S.map(e=>(0,Q.jsx)(Nc,{$color:e,onClick:()=>ce(e),title:e,type:`button`},e))})]})]}),document.body)]})}var gc=H.button`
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
`,_c=H.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,vc=H.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${tn}
    ${W}
`,yc=H.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,bc=H.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,xc=H(le)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Sc=H.div`
    display: flex;
    gap: 5px;
`,Cc=H(de)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,wc=H.div`
    display: flex;
    gap: 5px;
`,Tc=H.label`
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
`,Ec=H.span`
    color: var(--text-muted);
    font-size: 9px;
`,Dc=H.input`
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
`,Oc=H.button`    display: grid;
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
`,kc=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Ac=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,jc=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,Mc=H.div`
    position: relative;
`,Nc=H.button`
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
`,Pc=H.button`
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

    ${Mc}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,Fc=`#64748b`;function Ic(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function Lc({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=B(),[c,l]=(0,X.useState)(``),[u,d]=(0,X.useState)(`#2dd4bf`),f=(0,X.useRef)(null);Me(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,eo.createPortal)((0,Q.jsxs)(Rc,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,Q.jsxs)(zc,{children:[(0,Q.jsx)(`span`,{children:s(`tags`)}),(0,Q.jsx)(Bc,{onClick:o,title:s(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:11})})]}),(0,Q.jsxs)(Vc,{children:[p.length===0&&(0,Q.jsx)(Wc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,Q.jsxs)(Hc,{children:[(0,Q.jsx)(hc,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,Q.jsxs)(Uc,{$color:t,$ink:Ic(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,Q.jsx)(Qe,{size:11}),(0,Q.jsx)(`span`,{children:e})]})]},e)})]}),(0,Q.jsxs)(Gc,{children:[(0,Q.jsx)(hc,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,Q.jsx)(Kc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,Q.jsx)(qc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var Rc=H.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${W}
`,zc=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,Bc=H.button`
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
`,Vc=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,Hc=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,Uc=H.button`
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
`,Wc=H.span`
    font-size: 11px;
    color: var(--text-muted);
`,Gc=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,Kc=H(de)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,qc=H.button`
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
`;function Jc({path:e,name:t,isDirectory:n,size:r=18}){let i=ir(e,n);return i?(0,Q.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,Q.jsx)(st,{size:r}):(0,Q.jsx)(Xr,{name:Qr(t),size:r})}var Yc=`application/x-yafm-paths`,Xc=[Yc,`text/uri-list`];function Zc(e){return e?.types.some(e=>Xc.includes(e.toLowerCase()))??!1}function Qc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(Yc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(el).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var $c=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function el(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return $c?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function tl(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function nl(e,t,n=!0){e.dataTransfer.setData(Yc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(tl).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function rl({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onPositionCommit:s,onAdd:c,onRemove:l,onClear:u,onClose:d,onCopyToClipboard:f,onTransfer:p}){let m=B(),[h,g]=(0,X.useState)(()=>new Set),[_,v]=(0,X.useState)(!1),y=(0,X.useRef)(null),b=(0,X.useRef)(0),x=(0,X.useRef)(null),S=(0,X.useMemo)(()=>e.filter(e=>h.has(e.path)),[e,h]),C=(0,X.useMemo)(()=>t.filter(e=>h.has(e.path)),[t,h]),w=(0,X.useRef)(null);if((0,X.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=w.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&Zc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=Qc(t);n.length!==0&&(t.preventDefault(),c(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,c]),(0,X.useEffect)(()=>()=>{b.current!==0&&cancelAnimationFrame(b.current),b.current=0,x.current=null},[]),!r)return null;let T=new Set([...e,...t].map(e=>e.path)),E=T.size>0&&[...T].every(e=>h.has(e)),ee=T.size,D=e=>{g(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=()=>{g(E?new Set:T)},te=e=>{y.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),v(!0)},ne=e=>{let t=y.current;if(!t)return;let n=Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),r=Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y));x.current={x:n,y:r},b.current===0&&(b.current=requestAnimationFrame(()=>{b.current=0,x.current&&o(x.current)}))},re=e=>{if(y.current){if(y.current=null,b.current!==0&&(cancelAnimationFrame(b.current),b.current=0),x.current){let e=x.current;x.current=null,o(e),s?.(e)}v(!1),e.currentTarget.releasePointerCapture(e.pointerId)}},ie=()=>{let e=S.map(e=>e.path);e.length!==0&&(l(e),g(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ae=()=>{let e=S.map(e=>e.path);e.length!==0&&f(e)},oe=()=>{let e=new Map;for(let t of S)e.set(t.path,!0);for(let t of C)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&p(t,a,!0),r.length>0&&p(r,a,!1),g(new Set)},k=(e,t)=>{let n=h.has(e.path);return(0,Q.jsxs)(ml,{$checked:n,draggable:!0,onClick:()=>D(e.path),onDragStart:r=>{nl(r,n&&h.size>0?[...new Set([...S,...C].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,Q.jsx)(hl,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.path)},type:`button`,children:n&&(0,Q.jsx)(Qe,{size:8})}),(0,Q.jsx)(Jc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,Q.jsxs)(gl,{children:[(0,Q.jsx)(_l,{children:e.name}),(0,Q.jsx)(vl,{children:ce(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},se=e=>{Zc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,Q.jsxs)(il,{$dragging:_,"data-tray":`true`,ref:w,style:{left:i.x,top:i.y},onDragEnter:se,onDragOver:se,onDrop:e=>{let{paths:t}=Qc(e);t.length>0&&(e.preventDefault(),c(t))},children:[(0,Q.jsxs)(al,{onPointerDown:te,onPointerMove:ne,onPointerUp:re,children:[(0,Q.jsxs)(ol,{children:[(0,Q.jsx)($t,{size:12}),m(`tray`),(0,Q.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:ee})]}),(0,Q.jsxs)(sl,{onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsx)(cl,{onClick:O,title:m(E?`select_none`:`select_all`),type:`button`,children:m(E?`none`:`all`)}),(0,Q.jsx)(cl,{onClick:u,title:m(`remove_everything_from_the_tray`),type:`button`,children:m(`clear`)}),(0,Q.jsx)(ll,{onClick:d,title:m(`hide_the_tray`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]})]}),(0,Q.jsxs)(ul,{children:[(0,Q.jsxs)(fl,{children:[m(`in_this_app`),(0,Q.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,Q.jsx)(dl,{children:m(`drag_files_or_folders_here`)}),e.map(e=>k(e,!0)),t.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(fl,{$clipboard:!0,children:[m(`clipboard`),(0,Q.jsx)(he,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,Q.jsx)(pl,{children:m(`cut`)})]}),t.map(e=>k(e,n))]})]}),(0,Q.jsxs)(yl,{children:[(0,Q.jsx)(bl,{$plain:!0,disabled:S.length===0,onClick:ae,title:m(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:m(`to_clipboard`)}),(0,Q.jsx)(bl,{disabled:h.size===0||!a,onClick:oe,type:`button`,children:m(`move_here`)}),(0,Q.jsx)(bl,{$danger:!0,disabled:S.length===0,onClick:ie,type:`button`,children:m(`remove`)})]})]})}var il=H.div`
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
`,al=H.div`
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
`,ol=H.span`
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
`,sl=H.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,cl=H.button`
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
`,ll=H.button`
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
`,ul=H.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,dl=H.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,fl=H.div`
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
`,pl=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,ml=H.div`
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
`,hl=H.button`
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
`,gl=H.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,_l=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vl=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yl=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,bl=H.button`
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
`,xl=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function Sl(e,t){return bi(e,t)}function Cl(e,t){return!!e&&(t===`modified`||t===`created`)}function wl(e,t,n){switch(n){case`type`:return e.typeNames[t];case`size`:return e.sizes[t];case`modified`:return e.modifieds[t];case`created`:return e.createds[t];case`items`:return e.items[t];case`linkCount`:return e.links[t];case`linkStatus`:return e.linkStatuses[t];case`tags`:return e.tags[t];default:return e.names[t]}}function Tl(e,t,n,r,i){if(e!==n)return e?-1:1;let a=typeof t==`number`&&typeof r==`number`?t-r:xl.compare(String(t),String(r));return i?-a:a}function El(e){return JSON.stringify([e.searching,e.query.query,e.query.matchCase,e.query.regex,e.mode,e.sort,e.descending,e.ordered,!!e.matchOnly])}function Dl(e){return{names:e.names,typeNames:e.typeNames,directories:e.directories,sizes:e.sizes,modifieds:e.modifieds,createds:e.createds,items:e.items,links:e.links,linkStatuses:e.linkStatuses,tags:e.tags}}function Ol(e){return{labels:e.labels,fields:Dl(e)}}function kl(e,t,n){return{labels:e.labels.slice(t,n),fields:{names:e.names.slice(t,n),typeNames:e.typeNames.slice(t,n),directories:e.directories.slice(t,n),sizes:e.sizes.slice(t,n),modifieds:e.modifieds.slice(t,n),createds:e.createds.slice(t,n),items:e.items.slice(t,n),links:e.links.slice(t,n),linkStatuses:e.linkStatuses.slice(t,n),tags:e.tags.slice(t,n)}}}function Al(e,t,n){let r=e.length,i=new Uint8Array(r);if(n.searching)for(let t=0;t<r;t++)i[t]=+!!Sl(e[t],n.query);if(n.matchOnly)return{order:new Uint32Array,matched:i};if(!t)throw Error(`listing sort fields are missing`);let a=n.searching&&n.mode===`hide`,o=t.directories,s=[];if(Cl(n.ordered,n.sort))for(let e=0;e<r;e++)a&&i[e]!==1||s.push(e);else{let e=Array(r);for(let o=0;o<r;o++)a&&i[o]===0||(s.push(o),e[o]=wl(t,o,n.sort));s.sort((t,r)=>Tl(o[t],e[t],o[r],e[r],n.descending))}return{order:Uint32Array.from(s),matched:i}}function jl(e,t,n,r,i){let a=e.length,o=new Uint8Array(a),s=Math.min(r,n.matched.length);if(o.set(n.matched.subarray(0,s)),i.searching)for(let t=r;t<a;t++)o[t]=+!!Sl(e[t],i.query);if(i.matchOnly)return{order:new Uint32Array,matched:o};if(!t)throw Error(`listing sort fields are missing`);let c=i.searching&&i.mode===`hide`,l=[];for(let e=r;e<a;e++)c&&o[e]!==1||l.push(e);if(l.length===0)return{order:n.order,matched:o};if(Cl(i.ordered,i.sort)){let e=new Uint32Array(n.order.length+l.length);e.set(n.order,0);for(let t=0;t<l.length;t++)e[n.order.length+t]=l[t];return{order:e,matched:o}}let u=t.directories,d=Array(a);for(let e=0;e<n.order.length;e++){let r=n.order[e];d[r]=wl(t,r,i.sort)}for(let e of l)d[e]=wl(t,e,i.sort);l.sort((e,t)=>Tl(u[e],d[e],u[t],d[t],i.descending));let f=new Uint32Array(n.order.length+l.length),p=0,m=0,h=0;for(;p<n.order.length&&m<l.length;){let e=n.order[p],t=l[m];Tl(u[e],d[e],u[t],d[t],i.descending)<=0?(f[h++]=e,p++):(f[h++]=t,m++)}for(;p<n.order.length;)f[h++]=n.order[p++];for(;m<l.length;)f[h++]=l[m++];return{order:f,matched:o}}function Ml(e,t){return e.isDirectory?ba(t,e.fullPath,e.name):e.name}function Nl(e,t,n,r,i){let a={labels:[],names:[],typeNames:[],directories:[],sizes:[],modifieds:[],createds:[],items:[],links:[],linkStatuses:[],tags:[]};return Pl(a,e,0,e.length,t,n,r,i),a}function Pl(e,t,n,r,i,a,o,s){for(let c=n;c<r;c++){let n=t[c],r=n.isDirectory;e.labels.push(r?ba(a,n.fullPath,n.name):n.name),e.names.push(n.name),e.typeNames.push(s?Sa(n.name,r,n.linkTarget,o):``),e.directories.push(r),e.sizes.push(r?i.folderSizes[n.name]??0:n.size),e.modifieds.push(n.modified),e.createds.push(n.created),e.items.push(r?i.counts[n.name]??-1:-1),e.links.push(n.linkCount>1?n.linkCount:0),e.linkStatuses.push(n.linkTarget==null?n.linkCount>1?2:3:+!n.linkValid),e.tags.push((i.tags[n.name]??[]).join(`, `))}}function Fl(e,t){let n=Array(e.length);for(let r=0;r<e.length;r++)n[r]=Ml(e[r],t);return n}function Il(e,t,n,r,i){for(let a=n;a<r;a++)e.push(Ml(t[a],i))}var Ll=null,Rl=!1,zl=1,Bl=new Map;function Vl(){return!Rl&&typeof Worker<`u`}function Hl(){Rl=!0;let e=Ll;if(Ll=null,e){e.onmessage=null,e.onerror=null,e.onmessageerror=null;try{e.terminate()}catch{}}let t=[...Bl.values()];Bl.clear();for(let e of t)e.onFailed()}function Ul(){if(Ll)return Ll;if(Rl||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/listing.worker-CR0E55-Z.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{let t=e.data;if(!t||typeof t.client!=`number`)return;let n=Bl.get(t.client);n&&(t.type===`result`?n.onReply({generation:t.generation,request:t.request,order:t.order,matched:t.matched}):t.type===`error`&&(Bl.delete(t.client),n.onFailed()))},e.onerror=()=>Hl(),e.onmessageerror=()=>Hl(),Ll=e,e}catch{return Rl=!0,null}}function Wl(e,t){if(!Ul())return null;let n=zl++;Bl.set(n,{onReply:e,onFailed:t});let r=!0,i=e=>{if(r)try{Ll?.postMessage(e)}catch{Hl()}};return{snapshot:(e,t)=>i({type:`snapshot`,client:n,generation:e,data:t}),append:(e,t)=>i({type:`append`,client:n,generation:e,data:t}),query:(e,t,r)=>i({type:`query`,client:n,generation:e,request:t,spec:r}),dispose:()=>{if(r&&(r=!1,Bl.delete(n),Ll)){let e={type:`dispose`,client:n};try{Ll.postMessage(e)}catch{}}}}}var Gl=200,Kl=3e3,ql=new Set,Jl={},Yl=`yafm.columnWidths`,Xl=64,Zl=720,Ql=160;function $l({listing:e,loading:n,error:r,find:i=vi,view:o,showImages:s,imageStripHeight:c=190,onImageStripHeight:l,onSort:u,onSetTags:f,onOpen:p,onOpenFile:m,onSelectEntry:h,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=ii(),enableShortcuts:x=!0,refreshToken:C=0,onRefresh:w,onRename:ee,onClipboardChanged:D,cutPaths:O=ql,onTransfer:ne,onAddToTray:re,platform:ie,onAddFavorite:ae,onRemoveFavorite:oe,favoritePaths:se,onExtractArchive:A,onOpenAsArchive:ce,onAddToStartMenu:j,onPaste:le,confirmDelete:ue=!1,previewVideoAudio:de=!1,previewVideoAutoplay:N=!0,showDetails:fe=!0,onPreviewInfo:pe,onActivate:me,groupOf:he,onGridScroll:_e,gridFooter:P,allowBackgroundMenu:ve=!0,readOnly:ye=!1,onSelectionChange:be,onSelectionCountChange:xe,selectionMenuRequest:Se,selectionMenuId:Ce,singleSelect:F=!1,pendingRename:we=null,pendingRenameToken:Oe=0,selectMatchesToken:ke=0,selectRequest:Ae=null,onLoadMore:je,onLoadRest:Me,onEnsureComplete:Ne,busyPaths:Pe=Jl}){let I=B(),Fe=va(),Ie=(0,X.useRef)(null),Le=(0,X.useRef)(null),Re=(0,X.useRef)(null),ze=(0,X.useRef)(0),Be=(0,X.useRef)(null),Ve=(0,X.useRef)(null),He=(0,X.useRef)(0),Ke=(0,X.useRef)(null),[L,Je]=(0,X.useState)({top:0,height:640}),R=(0,X.useRef)(null),Ye=(0,X.useRef)(!1),Xe=(0,X.useRef)(!1),Ze=(0,X.useRef)(null),$e=(0,X.useRef)(null),[z,et]=(0,X.useState)(null),tt=Ge(c,l),[nt,rt]=(0,X.useState)(Gl),[it,at]=(0,X.useState)(()=>new Set),[ot,st]=(0,X.useState)(()=>Ci(Yl)??{}),ct=(0,X.useRef)(it),lt=(0,X.useRef)([]);ct.current=it,(0,X.useEffect)(()=>be?.([...it]),[it,be]),(0,X.useEffect)(()=>xe?.(it.size),[it,xe]),(0,X.useEffect)(()=>{let e=Se;if(!e||e.token===ft.current)return;ft.current=e.token;let t=[...ct.current].filter(e=>!ha(Pe,e));t.length!==0&&(dt({x:e.x,y:e.y,paths:t,background:!1}),Pr().then(kt,()=>kt(!1)))},[Pe,Se]);let[ut,dt]=(0,X.useState)(null),ft=(0,X.useRef)(0),[pt,mt]=(0,X.useState)(null),[ht,gt]=(0,X.useState)(null),[_t,vt]=(0,X.useState)(null),[yt,bt]=(0,X.useState)(null),xt=(0,X.useRef)(yt);xt.current=yt;let St=(0,X.useRef)(0),Ct=(0,X.useRef)(me);Ct.current=me;let[wt,Tt]=(0,X.useState)(()=>{let e=yi(`yafm.preview.width`,320);return e>=220?e:320}),Et=(0,X.useCallback)(e=>{Tt(e)},[]),Dt=(0,X.useCallback)(e=>{Si(`yafm.preview.width`,e)},[]),[Ot,kt]=(0,X.useState)(!1),At=(0,X.useCallback)((e,t)=>{let n=[...ct.current];n.length!==0&&(dt({x:e,y:t,paths:n,background:!1}),Pr().then(kt,()=>kt(!1)))},[]);(0,X.useEffect)(()=>{if(Ce)return Oi(Ce,it.size>0?At:null),()=>Oi(Ce,null)},[Ce,it,At]),(0,X.useEffect)(()=>{at(new Set),bt(null),dt(null),R.current=null},[e?.path]),(0,X.useEffect)(()=>{at(new Set),bt(null),R.current=null},[C]);let jt=i.query.length>0,Mt=(0,X.useMemo)(()=>ge.filter(e=>o.columns?.includes(e.id)),[o.columns]),Nt=o.columns?.includes(`linkTarget`)??!1,V=(0,X.useCallback)(e=>Math.min(Zl,Math.max(Xl,ot[e.id]??e.width)),[ot]),Pt=(0,X.useMemo)(()=>`minmax(160px, 1fr) ${Mt.map(e=>`${V(e)}px`).join(` `)}`.trim(),[Mt,V]),Ft=(0,X.useRef)(null),H=(0,X.useRef)(null),It=()=>Math.floor(H.current?.getBoundingClientRect().width??Ql),Lt=e=>{let t=Mt[0];t&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:t.id,start:V(t)},startX:e.clientX,nameStart:It()})},Rt=(e,t)=>{let n=Mt[t],r=Mt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:n.id,start:V(n)},right:{id:r.id,start:V(r)},startX:e.clientX,nameStart:0})},zt=e=>st(t=>{let n={...t};return delete n[e],_i(Yl,n),n});(0,X.useEffect)(()=>{let e=0,t=0,n=()=>{e=0;let n=Ft.current;if(!n)return;let r=t-n.startX;st(e=>{if(!n.right){let t=Math.max(0,n.nameStart-Ql),i=Math.min(Math.min(Zl,n.left.start+t),Math.max(Xl,n.left.start-r));return e[n.left.id]===i?e:{...e,[n.left.id]:i}}let t=n.left.start+n.right.start,i=Math.min(Zl,Math.max(Xl,n.left.start+r)),a=Math.min(Math.min(Zl,t-Xl),Math.max(Math.max(Xl,t-Zl),i));return{...e,[n.left.id]:a,[n.right.id]:t-a}})},r=r=>{Ft.current&&(t=r.clientX,e===0&&(e=requestAnimationFrame(n)))},i=()=>{Ft.current&&(e!==0&&(cancelAnimationFrame(e),n()),Ft.current=null,st(e=>(_i(Yl,e),e)))};return window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),window.addEventListener(`pointercancel`,i),()=>{e!==0&&cancelAnimationFrame(e),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),window.removeEventListener(`pointercancel`,i)}},[]),(0,X.useEffect)(()=>{let e=()=>st(()=>(_i(Yl,{}),{}));return window.addEventListener(qe,e),()=>window.removeEventListener(qe,e)},[]);let Bt=(0,X.useMemo)(()=>({query:i?.query??``,matchCase:i?.matchCase??!1,regex:i?.regex??!1}),[i?.query,i?.matchCase,i?.regex]),Vt=i?.mode??`dim`,Ht=(0,X.useDeferredValue)(Bt),Ut=(0,X.useMemo)(()=>({searching:jt,query:Ht,mode:Vt,sort:o.sort,descending:o.sortDescending,ordered:e?.ordered??!1}),[jt,Ht,Vt,o.sort,o.sortDescending,e?.ordered]),Wt=(0,X.useMemo)(()=>El(Ut),[Ut]),[Gt,Kt]=(0,X.useState)(!1),[qt,Jt]=(0,X.useState)(null),Yt=(0,X.useRef)(null),Xt=(0,X.useRef)(0),Zt=(0,X.useRef)(``),Qt=(0,X.useRef)(null),$t=(0,X.useRef)(0),en=(0,X.useRef)(null),tn=(e?.entries.length??0)>8e3&&!Gt&&Vl(),U=(0,X.useMemo)(()=>{if(!e)return null;let t=o.sort===`type`,n=[e.path,e.signature,e.tags,e.folderSizes,e.counts,Fe,I],r=en.current,i=r!==null&&n.length===r.shape.length&&n.every((e,t)=>e===r.shape[t]),a=r!==null&&i&&r.entries.length<=e.entries.length&&(r.entries.length===0||r.entries[0]===e.entries[0]&&r.entries[r.entries.length-1]===e.entries[r.entries.length-1]);if(r&&a&&(!t||r.types))return e.entries.length>r.entries.length&&Pl(r.data,e.entries,r.entries.length,e.entries.length,e,Fe,I,r.types),r.entries=e.entries,{data:r.data,generation:r.generation,count:e.entries.length,types:r.types};let s=t||(r?.types??!1),c=Nl(e.entries,e,Fe,I,s),l=++$t.current;return en.current={shape:n,entries:e.entries,data:c,generation:l,types:s},{data:c,generation:l,count:e.entries.length,types:s}},[e?.entries,e?.path,e?.signature,e?.tags,e?.folderSizes,e?.counts,o.sort===`type`,Fe,I]),nn=(0,X.useRef)(U);nn.current=U,(0,X.useEffect)(()=>{if(!tn||Yt.current)return;let e=Wl(e=>{e.generation===nn.current?.generation&&e.request===Xt.current&&Jt({...e,specKey:Zt.current})},()=>Kt(!0));e?(Yt.current=e,Qt.current=null,Jt(null)):Kt(!0)},[tn]),(0,X.useEffect)(()=>{let e=Yt.current;if(!tn||!e||!U)return;let t=Qt.current;!t||t.generation!==U.generation?(e.snapshot(U.generation,Ol(U.data)),Qt.current={generation:U.generation,length:U.count}):t.length<U.count?(e.append(U.generation,kl(U.data,t.length,U.count)),Qt.current={generation:U.generation,length:U.count}):t.length>U.count&&(e.snapshot(U.generation,Ol(U.data)),Qt.current={generation:U.generation,length:U.count})},[tn,U?.generation,U?.count]),(0,X.useEffect)(()=>{let e=Yt.current;if(!tn||!e||!U)return;let t=++Xt.current;Zt.current=Wt,e.query(U.generation,t,Ut)},[tn,U?.generation,U?.count,Ut,Wt]),(0,X.useEffect)(()=>()=>{Yt.current?.dispose(),Yt.current=null,Qt.current=null},[]);let rn=(0,X.useRef)(null),an=(0,X.useMemo)(()=>{if(!U||tn)return null;let e=rn.current,t=U.data;if(e&&e.generation===U.generation&&e.specKey===Wt&&e.matched.length<=U.count){if(e.matched.length<U.count){let n=jl(t.labels,t,e,e.matched.length,Ut);return rn.current={generation:U.generation,specKey:Wt,order:n.order,matched:n.matched},n}return{order:e.order,matched:e.matched}}let n=Al(t.labels,t,Ut);return rn.current={generation:U.generation,specKey:Wt,order:n.order,matched:n.matched},n},[U,tn,Ut,Wt]),on=tn&&!(qt&&U&&qt.generation===U.generation&&qt.specKey===Wt&&qt.matched.length===U.count),sn=(0,X.useRef)(null),cn=(0,X.useRef)(!1),W=(0,X.useMemo)(()=>{if(!e||!U)return cn.current=!1,[];let t=qt,n=tn&&t!==null&&t.generation===U.generation&&t.specKey===Wt&&t.matched.length===U.count;if(tn&&!n){let t=sn.current,n=t!==null&&t.path===e.path&&t.entries.length<=e.entries.length&&(t.entries===e.entries||t.entries.length===0||t.entries[0]===e.entries[0]&&t.entries[t.entries.length-1]===e.entries[t.entries.length-1]);return cn.current=!n,n&&t?t.rows:[]}let r=tn?t===null?null:{order:t.order,matched:t.matched}:an;if(!r)return cn.current=!1,[];cn.current=!1;let i=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,a=e.repositories?new Set(e.repositories):null,o=[e.path,e.signature,e.tags,e.git,e.repositories,Fe,O,Ut.searching,Ut.query],s=(t,n)=>{let o=t.isDirectory?ya(Fe,t.fullPath):void 0,s=o?.name||t.name;return{entry:t,place:o,label:s,ranges:Ut.searching&&r.matched[n]===1?Ei(s,Ut.query):null,tags:e.tags[t.name]??[],git:i?.get(t.name.toLowerCase())??null,repository:t.isDirectory&&(a?.has(t.name)??!1),cut:O.has(t.fullPath)}},c=sn.current,l=c!==null&&o.length===c.shape.length&&o.every((e,t)=>e===c.shape[t]),u=c!==null&&l&&c.entries.length<=e.entries.length&&(c.entries.length===0||c.entries[0]===e.entries[0]&&c.entries[c.entries.length-1]===e.entries[c.entries.length-1]),d=c&&u?c.byIndex:Array(e.entries.length),f=Array(r.order.length);for(let t=0;t<r.order.length;t++){let n=r.order[t],i=d[n];i||(i=s(e.entries[n],n),d[n]=i),f[t]=i}return sn.current={shape:o,entries:e.entries,path:e.path,byIndex:d,rows:f},f},[e?.entries,e?.tags,e?.path,e?.signature,e?.git,e?.repositories,Fe,O,Ut,Wt,U,tn,qt,an]),ln=cn.current,un=n&&!e||ln;lt.current=W,(0,X.useEffect)(()=>{ke!==0&&at(new Set(lt.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[ke]);let dn=Math.max(40,o.iconSize+20),fn=(je!==void 0||Me!==void 0)&&!jt?Math.max(W.length,e?.total??0):W.length,pn=Math.min(Math.max(0,Math.floor(L.top/dn)-4),fn),mn=Math.min(fn,pn+Math.ceil(L.height/dn)+10),hn=Math.min(mn,W.length),gn=(0,X.useMemo)(()=>W.slice(Math.min(pn,W.length),hn),[W,pn,hn]),_n=Math.max(0,mn-Math.max(pn,W.length));(0,X.useEffect)(()=>{on||W.length===0||fn<=W.length||(pn>=W.length?Me?Me():je?.():mn>=W.length&&je?.())},[je,Me,W.length,fn,pn,mn,on]),(0,X.useEffect)(()=>{let e=Ve.current;if(!e||o.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),Je({top:0,height:e.clientHeight});let t=()=>Je(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[o.mode]),(0,X.useEffect)(()=>{Je(e=>({...e,top:0})),Ve.current&&Ve.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{if(i.currentPath){if(o.mode===`list`){let e=W.findIndex(e=>e.entry.fullPath===i.currentPath),t=Ve.current;if(e<0||!t)return;let n=e*dn;(n<t.scrollTop||n+dn>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Ie.current?.scrollIntoView({block:`nearest`})}},[i.currentPath,o.mode,W,dn]);let[vn,yn]=(0,X.useState)({section:0,line:0}),[bn,xn]=(0,X.useState)({columns:0,header:44,gap:10,margin:22}),Sn=(0,X.useRef)(null),Cn=o.mode===`grid`,wn=(0,X.useMemo)(()=>{if(!Cn)return[];if(!he)return ji(W,Ni,e=>e.entry);let e=[];for(let t of W){let n=he(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[W,Cn,he]);(0,X.useLayoutEffect)(()=>{let e=Ze.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:bn.margin;xn(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,Tn]=(0,X.useState)(0);(0,X.useEffect)(()=>{let e=Ze.current;if(!e||o.mode!==`grid`)return;let t=new ResizeObserver(()=>Tn(e=>e+1));return t.observe(e),()=>t.disconnect()},[o.mode]);let En=(0,X.useMemo)(()=>{let e=o.gridSize,t=Math.max(1,bn.columns),{header:n,gap:r,margin:i}=bn,a=0;return{items:wn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===wn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[wn,bn,o.gridSize]),Dn=(0,X.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=En;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(vn.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(vn.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[En,vn]),On=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=Ze.current,t=Sn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=hu(En,Math.max(0,r-e.clientHeight/2));yn(e=>e.section===i.section&&e.line===i.line?e:i)},[En.columns,En.tile,En.header,En.gap,En.margin]),(0,X.useLayoutEffect)(()=>{let e=On.current,t=Ze.current,n=Sn.current;if(On.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[vn]);let kn=(0,X.useRef)(0),An=(0,X.useCallback)(e=>{kn.current===0&&(kn.current=requestAnimationFrame(()=>{kn.current=0;let t=Sn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=Dn;if(r<a-2||r+i*1.5>a+o){let e=hu(En,Math.max(0,r-i));yn(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&je?.()}))},[En,Dn,je]);(0,X.useEffect)(()=>()=>{He.current!==0&&cancelAnimationFrame(He.current),kn.current!==0&&cancelAnimationFrame(kn.current)},[]);let jn=(0,X.useCallback)(e=>{for(let t=0;t<En.items.length;t++){let n=En.items[t].section.items.findIndex(t=>M(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/En.columns),i=En.items[t].start+(r>0?En.header+r*(En.tile+En.gap):0);return On.current={top:i},yn({section:t,line:r}),!0}return!1},[En]),Mn=(0,X.useCallback)(e=>{let t=e.filter(e=>W.some(t=>M(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=W.findIndex(e=>M(e.entry.fullPath,n));return at(new Set(t)),R.current=n,o.mode===`list`&&Ve.current&&r>=0?Ve.current.scrollTo({top:Math.max(0,r*dn-Ve.current.clientHeight/2),behavior:`instant`}):jn(n),!0},[W,dn,o.mode,jn]);(0,X.useEffect)(()=>{let e=Le.current;e&&e.length!==0&&Mn(e)&&(Le.current=null)},[Mn]);let Nn=(0,X.useRef)(0);(0,X.useEffect)(()=>{Ae&&M(Ae.directory,e?.path??``)&&Ae.token!==Nn.current&&Mn(Ae.paths)&&(Nn.current=Ae.token)},[Ae,e?.path,Mn]),(0,X.useEffect)(()=>{On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,X.useEffect)(()=>{vn.section<wn.length||(On.current=null,yn({section:0,line:0}),Ze.current&&Ze.current.scrollTo({top:0,behavior:`instant`}))},[wn.length,vn.section]),(0,X.useEffect)(()=>{i.currentPath&&o.mode===`grid`&&jn(i.currentPath)},[i.currentPath,jn,o.mode]);let Pn=(0,X.useMemo)(()=>s?W.filter(e=>!e.entry.isDirectory&&ki(e.entry.name)):[],[W,s]),Fn=Pn.length,In=(0,X.useMemo)(()=>Pn.map(e=>e.entry.fullPath),[Pn]),Ln=(0,X.useMemo)(()=>Pn.slice(0,nt),[Pn,nt]),Rn=(0,X.useMemo)(()=>s?ji(Ln,Ai,e=>e.entry):[],[Ln,s]),zn=(0,X.useMemo)(()=>Rn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[Rn]),Bn=In.filter(e=>it.has(e)).length,Vn=In.length>0&&Bn===In.length,Hn=Bn>0&&!Vn;(0,X.useEffect)(()=>{rt(Gl),Re.current=null,window.clearTimeout(ze.current)},[e?.path]),(0,X.useEffect)(()=>{s&&o.mode===`list`||(Ye.current=!1)},[s,o.mode]);let Un=(0,X.useMemo)(()=>W.map(e=>e.entry.fullPath),[W]),Wn=(0,X.useMemo)(()=>Cn?wn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Un,[Un,Cn,wn]),Gn=W.length>0&&it.size>=W.length,Kn=it.size>0&&!Gn,qn=!Ne||jt||(e?.entries.length??0)>=(e?.total??0),Jn=e=>{if(F)return;if(!qn){Re.current=e,Ne?.(),window.clearTimeout(ze.current),ze.current=window.setTimeout(()=>{Re.current&&(Re.current=null,at(new Set(lt.current.map(e=>e.entry.fullPath))))},Kl);return}let t=e===`rows`?Un:In;window.clearTimeout(ze.current),Re.current=null,at(new Set(t)),R.current=t[0]??null};(0,X.useEffect)(()=>{let e=Re.current;if(!e||!qn)return;window.clearTimeout(ze.current),Re.current=null;let t=e===`rows`?W.map(e=>e.entry.fullPath):In;at(new Set(t)),R.current=t[0]??null},[In,W,qn]);let Yn=()=>{F||(Gn?nr():Jn(`rows`))},Xn=(0,X.useCallback)((e,t)=>{F||e.length===0||(at(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(R.current=e[0]??null))},[F]),Zn=e?.path??``,Qn=(0,X.useCallback)((e,t)=>{if(F){R.current=t,at(new Set([t]));return}let n=e.ctrlKey||e.metaKey;at(r=>{if(e.shiftKey&&R.current!==null){let e=Un.indexOf(R.current),i=Un.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Un[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),R.current=t,e}return R.current=t,new Set([t])})},[Un,F]),$n=(0,X.useCallback)((e,t)=>{Xe.current=!1,Qn(e,t)},[Qn]),er=(0,X.useCallback)((e,t)=>{Xe.current=!0,Qn(e,t)},[Qn]),tr=(0,X.useCallback)(e=>{F?(R.current=e,at(new Set([e]))):(R.current=e,at(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[F]),nr=(0,X.useCallback)(()=>{R.current=null,Xe.current=!1,Re.current=null,window.clearTimeout(ze.current),at(new Set)},[]);(0,X.useEffect)(()=>{if(Oe===0||!we||St.current===Oe||!e?.entries.some(e=>e.fullPath===we))return;St.current=Oe,R.current=we,at(new Set([we])),bt({path:we,value:We(we)});let t=W.findIndex(e=>e.entry.fullPath===we),n=Ve.current;if(!(t<0||!n)){if(o.mode===`list`){let e=t*dn;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(we)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,e,we,Oe,dn,W,o.mode]),(0,X.useEffect)(()=>{if(!yt)return;let e=W.findIndex(e=>e.entry.fullPath===yt.path),t=Ve.current;if(!(e<0||!t)){if(o.mode===`list`){let n=e*dn;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(yt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[Ve,yt,dn,W,o.mode]);let rr=(0,X.useCallback)(()=>dt(null),[]),ir=(0,X.useCallback)((e,t)=>{ha(Pe,e.fullPath)||(e.isDirectory?p(e.fullPath,ai(t)):m?.(e.fullPath,ai(t)))},[Pe,p,m]),ar=(0,X.useCallback)((e,t,n)=>{ha(Pe,e.fullPath)||et({entry:e,x:t,y:n})},[Pe]),or=(0,X.useRef)(null),sr=(0,X.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=it.has(n)?[...it]:[n];r.some(e=>ha(Pe,e))?e.preventDefault():nl(e,r)},[Pe,it]),cr=(0,X.useCallback)(e=>{if(!Zc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);or.current=t?.dataset.directory===`true`?t.dataset.path??Zn:Zn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[Zn]),lr=(0,X.useCallback)(e=>{if(ye)return;let{paths:t,move:n}=Qc(e),r=or.current??Zn;or.current=null,t.length!==0&&ne&&(e.preventDefault(),ne(t,r,!e.ctrlKey&&n))},[Zn,ne,ye]),ur=(0,X.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),ye||ha(Pe,t??Zn)||!t&&!ve||t&&ha(Pe,t))return;let n=ct.current;t&&!n.has(t)&&at(new Set([t])),t&&(R.current=t);let r=t?n.has(t)?[...n]:[t]:[];dt({x:e.clientX,y:e.clientY,paths:r,background:!t}),Pr().then(kt,()=>kt(!1))},[ve,Pe,Zn]),dr=(0,X.useCallback)(()=>w?.(),[w]),fr=(e,t)=>{R.current=e,at(new Set([e])),t&&bt({path:e,value:We(e)}),dr()},mr=pt&&(0,Q.jsx)(so,{initialDirectory:Zn,initialName:pt.name,onCancel:()=>mt(null),onCompress:async e=>{let t=await Lr(pt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Ma(t.error??I(`could_not_create_the_archive`)),!1):(fr(t.path,!1),!0)}}),hr=ht&&(0,Q.jsx)(Co,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>gt(null),onConfirm:e=>{let t=ht;gt(null),Va(Zn,e,t).then(e=>{e.ok?dr():Ma(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),gr=async(e,t=!1)=>{let n=e.filter(e=>!ha(Pe,e));if(n.length===0)return;let r=t;if(e.some(S)){let t=[];for(let n of e)if(!S(n))t.push(n);else{if(lt.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Ma(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await di(n))}catch(e){Ma(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await jr(n,r)&&(kt(!0),D?.())},_r=async e=>{if(!e||ha(Pe,e))return;let t=await Tr(e);t.cancelled||(t.ok?(Le.current=t.created,dr(),le?.()):Ma(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},vr=async(e,t=!1)=>{if(!Zn)return;let n=e===null?await kr(Zn,t):await Ar(Zn,e);!n.ok||n.path===null?Ma(n.error??I(`could_not_create_the_item`)):(R.current=n.path,at(new Set([n.path])),bt({path:n.path,value:We(n.path)}),dr())},br=e=>{ha(Pe,e.fullPath)||(at(new Set([e.fullPath])),R.current=e.fullPath,bt({path:e.fullPath,value:e.name}))},Sr=(0,X.useCallback)(e=>bt(t=>t&&{...t,value:e}),[]),wr=(0,X.useCallback)(()=>bt(null),[]),Er=(0,X.useCallback)(async()=>{let e=xt.current;if(bt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=lt.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ha(Pe,e.path))return;let r=await xr(e.path,t);r.ok?(nr(),r.path&&ee?.(e.path,r.path),dr(),window.setTimeout(()=>dr(),250)):Ma(r.error??I(`could_not_rename_the_entry`))},[Pe,nr,ee,dr,I]),Dr=async(e,t=!1)=>{let n=e.filter(e=>!ha(Pe,e));if(n.length===0||(t||ue)&&!await Or(n,t))return;let r=t,i=await Rr(n,r);if(!i.ok&&i.needsPermanent){if(!await Or(n,!0))return;r=!0,i=await Rr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await Mr(n,r,i.running??[],!1))return;i=await Rr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await Mr(n,r,i.running??[],!0);else if(i.ok)nr(),dr();else{if(i.cancelled){dr();return}Ma(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},Or=(0,X.useCallback)((e,t)=>new Promise(n=>vt({paths:e,permanent:t,resolve:n})),[]),Mr=(0,X.useCallback)((e,t,n,r)=>new Promise(i=>vt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),Nr=(0,X.useCallback)(e=>{vt(t=>(t?.resolve(e),null))},[]),Fr=(0,X.useCallback)(()=>Xe.current&&$e.current!==null,[]),G=(0,X.useCallback)(()=>Fr()?zn:Wn,[Fr,zn,Wn]),K=(0,X.useCallback)(e=>{let t=Fr(),n=t?$e.current:o.mode===`grid`?Ze.current:Ve.current;if(!n||!t&&o.mode===`list`&&(e===`left`||e===`right`))return;let r=G();if(r.length===0)return;let i=R.current&&r.includes(R.current)?R.current:it.size===1?[...it][0]:null,a=[...n.querySelectorAll(`[data-path]`)],s=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=s?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:tu(a,s.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(at(new Set([u])),R.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[G,it,Fr,o.mode]);(0,X.useEffect)(()=>{if(!x||ut)return;let e=e=>{if(ri(e.target))return;Ct.current?.();let t=Wr(e),n=[...it],r=n.length===1?W.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),K(t.slice(5));else if(t===`home`||t===`end`){let n=G();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];at(new Set([r])),R.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&gr(n)}),!ye&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&Zn&&yr(n,Zn,!1).then(e=>{e.ok&&(e.created.length>0&&at(new Set(e.created)),dr())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&gr(n,!0)}),!ye&&J(b,`paste`,t)&&i(()=>void _r(Zn)),!ye&&J(b,`delete`,t)&&i(()=>{n.length>0&&Dr(n)}),!ye&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&Dr(n,!0)}),J(b,`selectAll`,t)&&i(()=>{Jn(Ye.current&&s&&In.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{at(new Set(Un.filter(e=>!it.has(e)))),R.current=Un[0]??null}),!ye&&J(b,`rename`,t)&&r&&i(()=>void br(r)),J(b,`open`,t)&&r&&!ha(Pe,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):m?.(r.fullPath)}),!ye&&J(b,`newFolder`,t)&&i(()=>void vr(null)),!ye&&J(b,`terminal`,t)&&i(()=>void Cr(Zn)),!ye&&J(b,`properties`,t)&&i(()=>void pr(n.length>0?n:Zn?[Zn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Un,Pe,gr,vr,Zn,x,ut,p,m,G,_r,In,ye,Dr,br,W,it,b,s,K]);let Ir=_t?.running?(0,Q.jsx)(jo,{confirmLabel:_t.permanent?I(`delete`):I(`move`),message:_t.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:vu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`programs_are_using_target_continue`,{programs:vu(_t.programs),target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>Nr(!1),onConfirm:_t.blocked?void 0:()=>Nr(!0),programs:_t.programs??[]}):_t?(0,Q.jsx)(bo,{confirmLabel:_t.permanent?I(`delete`):I(`move`),danger:_t.permanent,message:_t.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:_t.paths.length===1?I(`this_item`):I(`count_items`,{count:_t.paths.length})}),onCancel:()=>Nr(!1),onConfirm:()=>Nr(!0),open:!0,title:_t.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,q=(0,X.useMemo)(()=>{if(!e||it.size===0)return null;let t=Un.find(e=>it.has(e));return t?W.find(e=>e.entry.fullPath===t)?.entry??null:null},[Un,e,W,it]),zr=(0,X.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:We(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:De(t)},{label:I(`items`),value:g(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),Br=(0,X.useMemo)(()=>{if(!q||!e)return null;let t=q.isDirectory?e.folderSizes[q.name]:void 0,n=e.tags[q.name]??[],r=q.name.lastIndexOf(`.`),i=r>0&&r<q.name.length-1?q.name.slice(r+1).toUpperCase():`—`;return{name:q.name,path:q.fullPath,isDirectory:q.isDirectory,size:q.size,modified:q.modified,created:q.created,fields:[{label:I(`type`),value:Sa(q.name,q.isDirectory,q.linkTarget,I)},...q.isDirectory&&e.repositories?.includes(q.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...q.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:q.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:q.fullPath},{label:I(`size`),value:q.isDirectory?t===void 0?`—`:De(t):De(q.size)},...q.isDirectory?[{label:I(`items`),value:`${e.counts[q.name]??`—`}`}]:[],{label:I(`modified`),value:Te(q.modified),time:q.modified},{label:I(`created`),value:Te(q.created),time:q.created},{label:I(`link_status`),value:q.linkTarget==null?q.linkCount>1?I(`hard_link`):`—`:q.linkValid?`ok`:I(`broken`)},...q.linkTarget?[{label:I(`target`),value:q.linkTarget}]:[],...q.linkCount>1?[{label:I(`links`),value:String(q.linkCount)}]:[],{label:I(`attributes`),value:[q.isHidden?I(`hidden`):``,q.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,q,I]),Vr=ut?.paths.length===1?ut.paths[0]:null,Hr=Vr?W.find(e=>e.entry.fullPath===Vr)?.entry:void 0,Ur=Hr?{path:Hr.fullPath,isDirectory:Hr.isDirectory}:null,Gr=(0,X.useMemo)(()=>{let e=new Map(W.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(ut?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[ut,W]),Kr=Br??zr,qr=(0,X.useRef)(pe);qr.current=pe,(0,X.useEffect)(()=>{qr.current?.(Kr)},[pe,Kr]);let Jr=fe&&Kr&&(0,Q.jsx)(ks,{info:Kr,onWidth:Et,onWidthCommit:Dt,selectionNote:it.size>1?g(I,it.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:de,videoAutoplay:N,width:wt});return r&&!e?(0,Q.jsx)(md,{children:(0,Q.jsx)(iu,{error:r,t:I})}):!e&&!n?(0,Q.jsx)(fd,{children:(0,Q.jsx)(pd,{children:I(`nothing_selected`)})}):o.mode===`grid`?(0,Q.jsxs)(Fu,{onPointerDown:me,children:[(0,Q.jsxs)(Iu,{children:[(0,Q.jsxs)(Ue,{ref:Ze,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;_e?.(t),An(t)},children:[v&&W.length>0&&(0,Q.jsxs)(Ee,{children:[(0,Q.jsx)(t,{$checked:!F&&Gn,$partial:!F&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)(Qe,{size:10}):Kn?(0,Q.jsx)(a,{}):null}),(0,Q.jsx)(`span`,{children:I(Gn?`select_none`:`select_all`)})]}),un?(0,Q.jsx)(k,{$size:o.gridSize,children:(0,Q.jsx)(Cu,{size:o.gridSize})}):(0,Q.jsxs)(`div`,{ref:Sn,children:[(0,Q.jsx)(Bu,{"aria-hidden":`true`,style:{height:Dn.top}}),(0,Q.jsx)(Tu,{busyPaths:Pe,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Dn.parts,gridSize:o.gridSize,innerRef:Ie,onContextMenu:ur,onOpen:p,onOpenFile:m,onRenameCancel:wr,onRenameChange:Sr,onRenameCommit:Er,onSelect:$n,onToggle:tr,onTogglePaths:F?void 0:Xn,openOnSingleClick:y,renaming:yt,searching:jt,selected:it,showCheckboxes:v,showTarget:Nt}),(0,Q.jsx)(Bu,{"aria-hidden":`true`,style:{height:Math.max(0,Dn.total-Dn.top-Dn.height)}})]}),!n&&!ln&&e&&W.length===0&&(r?(0,Q.jsx)(md,{children:(0,Q.jsx)(iu,{error:r,t:I})}):(0,Q.jsx)(dd,{children:(0,Q.jsx)(pd,{children:jt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})})),P]}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:ie,allowCompression:!0,menu:ut,onAddToTray:re,onAddFavorite:ae,onRemoveFavorite:oe,favoritePaths:se,onExtractArchive:A,onOpenAsArchive:ce,onAddToStartMenu:j,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Dr,onOpen:p,onOpenFile:m,onPaste:_r,onRefresh:dr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:b,target:Ur,targets:Gr}),mr,hr,Ir]}),Jr]}):(0,Q.jsxs)(Fu,{onPointerDown:me,children:[(0,Q.jsxs)(Iu,{children:[(0,Q.jsxs)(Lu,{"data-scrollbar":`none`,onScroll:e=>{Ve.current&&Ve.current.scrollLeft!==e.currentTarget.scrollLeft&&(Ve.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Be,style:{gridTemplateColumns:Pt},children:[(0,Q.jsxs)(Au,{ref:H,children:[v&&(0,Q.jsx)(t,{$checked:!F&&Gn,$partial:!F&&Kn,"aria-label":I(Gn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Yn()},title:I(Gn?`select_none`:`select_all`),type:`button`,children:Gn?(0,Q.jsx)(Qe,{size:10}):Kn?(0,Q.jsx)(a,{}):null}),(0,Q.jsxs)(Ru,{onClick:()=>u(`name`),type:`button`,children:[I(`name`),eu(o,`name`)]}),(0,Q.jsx)(Mu,{"aria-label":I(`resize_column`),onDoubleClick:()=>Mt[0]&&zt(Mt[0].id),onPointerDown:Lt,role:`separator`})]}),Mt.map((e,t)=>(0,Q.jsxs)(ju,{children:[(0,Q.jsxs)(Ru,{onClick:()=>u(e.id),type:`button`,children:[I(e.label),eu(o,e.id)]}),t<Mt.length-1&&(0,Q.jsx)(Mu,{"aria-label":I(`resize_column`),onDoubleClick:()=>zt(e.id),onPointerDown:e=>Rt(e,t),role:`separator`})]},e.id))]}),(0,Q.jsxs)(zu,{onClick:e=>{e.target===e.currentTarget&&nr()},onContextMenu:e=>ur(e),onDragOver:cr,onDragStart:sr,onDrop:lr,onScroll:e=>{let t=e.currentTarget;Be.current&&Be.current.scrollLeft!==t.scrollLeft&&(Be.current.scrollLeft=t.scrollLeft),Ke.current=t,He.current===0&&(He.current=requestAnimationFrame(()=>{He.current=0;let e=Ke.current;e&&Je(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:Ve,children:[un?(0,Q.jsx)(xu,{template:Pt,columns:Mt.length}):(0,Q.jsxs)(Q.Fragment,{children:[pn>0&&(0,Q.jsx)(`div`,{style:{height:pn*dn}}),gn.map(t=>{let n=t.entry.fullPath;return(0,Q.jsx)(Du,{busy:ha(Pe,n),current:jt&&n===i.currentPath,dim:jt&&t.ranges===null,height:dn,iconSize:o.iconSize,innerRef:Ie,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:ur,onOpen:ir,onRenameCancel:wr,onRenameChange:Sr,onRenameCommit:Er,onSelect:$n,onTagEdit:ar,onToggle:tr,openOnSingleClick:y,renaming:yt?.path===n?{value:yt.value}:null,row:t,selected:it.has(n),showCheckboxes:v,showTarget:Nt,template:Pt,visible:Mt},n)}),_n>0&&Array.from({length:_n},(e,t)=>(0,Q.jsx)(Su,{height:dn},`pending-${t}`)),mn<fn&&(0,Q.jsx)(`div`,{style:{height:(fn-mn)*dn}})]}),!n&&!ln&&e&&W.length===0&&(r?(0,Q.jsx)(md,{children:(0,Q.jsx)(iu,{error:r,t:I})}):(0,Q.jsx)(fd,{children:(0,Q.jsx)(pd,{children:jt&&i.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`)})}))]}),s&&Pn.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(T,{onDoubleClick:tt.reset,onPointerDown:tt.onPointerDown,onPointerMove:tt.onPointerMove,onPointerUp:tt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(E,{onPointerEnter:()=>{Ye.current=!0},onPointerLeave:()=>{Ye.current=!1},style:{height:tt.height},children:[(0,Q.jsxs)(d,{children:[v&&!F&&In.length>0&&(0,Q.jsx)(t,{$checked:Vn,$partial:Hn,"aria-label":I(Vn?`select_none`:`select_all`),disabled:F,onClick:e=>{e.stopPropagation(),Vn?(Re.current=null,Xn(In,!1)):Jn(`previews`)},title:I(Vn?`select_none`:`select_all`),type:`button`,children:Vn?(0,Q.jsx)(Qe,{size:10}):Hn?(0,Q.jsx)(a,{}):null}),I(`preview`),(0,Q.jsx)(te,{children:Fn>nt?`${Ln.length} / ${Fn}`:Fn})]}),(0,Q.jsx)(Ue,{ref:$e,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||nr()},onContextMenu:e=>ur(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||rt(e=>e<Fn?Math.min(Fn,e+Gl):e)},children:(0,Q.jsx)(Tu,{busyPaths:Pe,counts:e?.counts,currentPath:jt?i.currentPath:null,groups:Rn,gridSize:o.gridSize,onContextMenu:ur,onOpen:p,onOpenFile:m,onSelect:er,onToggle:tr,onTogglePaths:F?void 0:Xn,openOnSingleClick:y,searching:jt,selected:it,showCheckboxes:v,showTarget:Nt})})]})]}),z&&e&&(0,Q.jsx)(Lc,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(z.entry.name,e,t),onClose:()=>et(null),tags:e.tags[z.entry.name]??[],x:z.x,y:z.y}),ut&&(0,Q.jsx)(Za,{canPaste:Ot,directory:Zn,platform:ie,allowCompression:!0,menu:ut,onAddToTray:re,onAddFavorite:ae,onRemoveFavorite:oe,favoritePaths:se,onExtractArchive:A,onOpenAsArchive:ce,onAddToStartMenu:j,onArchiveCreated:fr,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:dr,onGitCommit:gt,onClose:rr,onCompressTo:(e,t)=>mt({paths:e,name:t}),onCopy:gr,onCreateFile:e=>void vr(e),onCreateFolder:e=>void vr(null,e),onDelete:Dr,onOpen:p,onOpenExternally:_,onOpenFile:m,onSelectEntry:h,onPaste:_r,onRefresh:dr,onRename:e=>{let t=W.find(t=>t.entry.fullPath===e)?.entry;t&&br(t)},shortcuts:b,target:Ur,targets:Gr}),mr,hr,Ir]}),Jr]})}function eu(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function tu(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}function nu(e,t){return e(t===`move`?`moving`:`deleting`)}function ru(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function iu({error:e,t}){let[n,...r]=e.replace(/\r\n?/g,`
`).split(`
`),i=r.join(`
`).trim();return(0,Q.jsxs)(hd,{role:`alert`,children:[(0,Q.jsx)(gd,{children:t(`could_not_open_this_folder`)}),(0,Q.jsx)(_d,{children:n.trim()}),i.length>0&&(0,Q.jsx)(vd,{children:i})]})}function au(e,t,n,r,i){switch(e){case`type`:return Sa(t.name,t.isDirectory,t.linkTarget,i);case`size`:return yu(t,n);case`modified`:return Te(t.modified);case`created`:return Te(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function ou(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function su(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(ou(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function cu(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function lu(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function uu(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(ou(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${lu(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${lu(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function du(e,t){return`${e(`git_changes_inside`)}\n${uu(e,t)}`}function fu({name:e,ranges:t}){if(!t||t.length===0)return(0,Q.jsx)(Q.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,Q.jsx)(ud,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,Q.jsx)(Q.Fragment,{children:n})}var pu=new Map;function mu(e){let t=pu.get(e);if(!t){let n=new WeakMap;t={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)},{rootMargin:e}),callbacks:n},pu.set(e,t)}return t}function hu(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function gu(e,t,n){let r=mu(n);return r.callbacks.set(e,t),r.observer.observe(e),()=>{r.callbacks.delete(e),r.observer.unobserve(e)}}function _u(e,t,n){return gu(e,e=>{e&&t()},n)}function vu(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function yu(e,t){if(!e.isDirectory)return De(e.size);let n=t[e.name];return n===void 0?`—`:De(n)}function bu({entry:e,size:t=18}){let n=B(),r=(0,X.useRef)(null),[i,a]=(0,X.useState)(!1),o=t>32||Kn(e.fullPath)?`0px`:`250px`;(0,X.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return _u(e,()=>a(!0),o)}},[i,o]);let s=ir(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=Ln(c);return(0,Q.jsxs)(Ou,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,Q.jsx)(Xr,{name:e.iconSource.slice(5),size:t}):l?(0,Q.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,Q.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,Q.jsx)(st,{size:t}):(0,Q.jsx)(Xr,{name:Qr(e.name),size:t}),e.isEncrypted&&(0,Q.jsx)(ku,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,Q.jsx)(Gt,{size:Math.max(8,Math.round(t*.52))})})]})}function xu({template:e,columns:t}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,Q.jsxs)(Vu,{style:{gridTemplateColumns:e},children:[(0,Q.jsxs)(Gu,{children:[(0,Q.jsx)(Uu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Uu,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,Q.jsx)(Uu,{style:{width:t%2==0?44:92}},t))]},r))})}function Su({height:e}){return(0,Q.jsxs)(Hu,{style:{height:e},children:[(0,Q.jsx)(Uu,{style:{flexShrink:0,height:18,width:18}}),(0,Q.jsx)(Uu,{style:{width:`34%`}})]})}function Cu({size:e}){return(0,Q.jsx)(Q.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,Q.jsxs)(_,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,Q.jsx)(Je,{children:(0,Q.jsx)(Uu,{style:{height:e,width:e}})}),(0,Q.jsx)(C,{children:(0,Q.jsx)(Uu,{style:{height:9,width:`${t}%`}})})]},n))})}var wu=(0,X.memo)(function({row:e,busy:t,current:n,dim:i,iconSize:a,itemCount:o,showTarget:s,innerRef:c,selected:l,showCheckboxes:u,openOnSingleClick:d,renaming:f,onRenameChange:p,onRenameCommit:m,onRenameCancel:g,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=B(),w=va(),T=!e.entry.isDirectory&&ki(e.entry.name),E=(0,X.useRef)(null),[ee,D]=(0,X.useState)(!1),[O,te]=(0,X.useState)(!1);(0,X.useEffect)(()=>{if(!T)return;let e=E.current;if(!e)return;if(!(`IntersectionObserver`in window)){D(!0),te(!0);return}let t=gu(e,D,`300px`),n=gu(e,te,`0px`);return()=>{t(),n()}},[T]);let ne=Rn(T&&ee?e.entry.fullPath:null,192,e.entry.modified,+!O),[ie,ae]=(0,X.useState)(null),[oe,k]=(0,X.useState)(null);(0,X.useEffect)(()=>{ee||(ae(null),k(null))},[ee]);let se=T?ne:null,ce=se!==null&&ie!==se&&oe===se,j=e.entry.fullPath,M=n=>{t||(e.entry.isDirectory?x(j,ai(n)):S?.(j,ai(n)))};return(0,Q.jsxs)(_,{$busy:t!==null,$current:n,$dim:i,$image:ce,$selected:l,onClick:e=>{v(e,j),d&&M(e)},onContextMenu:e=>b(e,j),onDoubleClick:e=>{d||M(e)},ref:e=>{E.current=e,n&&c&&(c.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":j,draggable:!f&&!t,children:[u&&(0,Q.jsx)(Nu,{$checked:l,onClick:e=>{e.stopPropagation(),y(j)},onDoubleClick:e=>e.stopPropagation(),title:C(l?`deselect`:`select`),type:`button`,children:l&&(0,Q.jsx)(Qe,{size:10})}),(0,Q.jsxs)(Je,{children:[se!==null&&ie!==se&&(0,Q.jsx)(h,{$shown:ce,alt:``,decoding:`async`,onError:()=>ae(se),onLoad:()=>k(se),src:se}),!ce&&(0,Q.jsx)(re,{children:e.place&&w.useIcons?(0,Q.jsx)(Js,{place:e.place,size:a}):(0,Q.jsx)(bu,{entry:e.entry,size:a})}),e.git&&(0,Q.jsx)(Qu,{code:e.git,mark:!0,title:e.entry.isDirectory?du(C,e.git):uu(C,e.git)}),e.repository&&(0,Q.jsx)(Ju,{title:C(`git_repository`),children:(0,Q.jsx)(ht,{size:9})})]}),(0,Q.jsxs)(Pu,{children:[f?(0,Q.jsx)(Eu,{onCancel:()=>g?.(),onChange:e=>p?.(e),onCommit:()=>m?.(),value:f.value}):(0,Q.jsx)(A,{$broken:e.entry.linkValid===!1,children:(0,Q.jsx)(fu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ie,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:9}),C(`encrypted`)]}),t&&(0,Q.jsxs)(Ie,{gap:4,tone:`danger`,title:ru(C,t),children:[(0,Q.jsx)(qu,{}),nu(C,t)]}),e.cut&&(0,Q.jsxs)(nd,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(at,{size:9}),C(`cut`)]}),(0,Q.jsx)(r,{children:e.entry.isDirectory?o===void 0?Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:o}):C(`type_size`,{type:Sa(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:De(e.entry.size)})}),s&&e.entry.linkTarget&&(0,Q.jsxs)(id,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(an,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function Tu({busyPaths:e,groups:n,gridSize:r,counts:i,showTarget:o,searching:c,currentPath:u,innerRef:d,selected:f,showCheckboxes:p,openOnSingleClick:m,renaming:h,onSelect:g,onToggle:_,onTogglePaths:v,onContextMenu:y,onOpen:b,onOpenFile:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=B();return(0,Q.jsx)(Q.Fragment,{children:n.map(n=>{let E=n.items.map(e=>e.entry.fullPath),ee=E.filter(e=>f.has(e)).length,O=E.length>0&&ee===E.length,te=ee>0&&!O,ne=n.total!==void 0&&n.items.length<n.total;return(0,Q.jsxs)(D,{children:[n.headerShown!==!1&&(0,Q.jsxs)(l,{children:[p&&v&&!ne&&E.length>0&&(0,Q.jsx)(t,{$checked:O,$partial:te,"aria-label":T(O?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),v(E,!O)},title:T(O?`select_none`:`select_all`),type:`button`,children:O?(0,Q.jsx)(Qe,{size:10}):te?(0,Q.jsx)(a,{}):null}),T(n.label),(0,Q.jsx)(oe,{children:n.total??n.items.length}),(0,Q.jsx)(s,{})]}),(0,Q.jsx)(k,{$size:r,children:n.items.map(t=>(0,Q.jsx)(wu,{busy:ha(e,t.entry.fullPath),current:c&&t.entry.fullPath===u,dim:c&&t.ranges===null,iconSize:j(r),innerRef:d,itemCount:i?.[t.entry.name],onContextMenu:y,onOpen:b,onOpenFile:x,onSelect:g,onToggle:_,openOnSingleClick:m,onRenameCancel:w,onRenameChange:S,onRenameCommit:C,renaming:h?.path===t.entry.fullPath?h:null,row:t,selected:f.has(t.entry.fullPath),showCheckboxes:p,showTarget:o},t.entry.fullPath))})]},n.id)})})}function Eu({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,Q.jsx)(rd,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Du=(0,X.memo)(function({row:e,busy:t,current:n,dim:r,selected:i,showCheckboxes:a,showTarget:o,openOnSingleClick:s,iconSize:c,height:l,template:u,visible:d,folderSizes:f,counts:p,tagColors:m,innerRef:h,renaming:g,onSelect:_,onToggle:v,onContextMenu:y,onOpen:b,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=B(),E=va(),ee=e.entry.fullPath;return(0,Q.jsxs)(Wu,{$busy:t!==null,$current:n,$dim:r,$height:l,$hidden:e.entry.isHidden,$selected:i,onClick:n=>{_(n,ee),s&&!t&&b(e.entry,n)},onContextMenu:e=>y(e,ee),onDoubleClick:n=>{!s&&!t&&b(e.entry,n)},ref:n?h:void 0,style:{gridTemplateColumns:u},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":ee,draggable:!g&&!t,children:[(0,Q.jsxs)(Gu,{children:[a&&(0,Q.jsx)(we,{$checked:i,onClick:e=>{e.stopPropagation(),v(ee)},onDoubleClick:e=>e.stopPropagation(),title:T(i?`deselect`:`select`),type:`button`,children:i&&(0,Q.jsx)(Qe,{size:10})}),e.place&&E.useIcons?(0,Q.jsx)(Ou,{children:(0,Q.jsx)(Js,{place:e.place,size:c})}):(0,Q.jsx)(bu,{entry:e.entry,size:c}),g?(0,Q.jsx)(Eu,{onCancel:w,onChange:S,onCommit:C,value:g.value}):(0,Q.jsx)(Ku,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,Q.jsx)(fu,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,Q.jsxs)(Ie,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:9}),T(`encrypted`)]}),t&&(0,Q.jsxs)(Ie,{gap:4,tone:`danger`,title:ru(T,t),children:[(0,Q.jsx)(qu,{}),nu(T,t)]}),e.git&&(0,Q.jsx)(Qu,{code:e.git,title:e.entry.isDirectory?du(T,e.git):uu(T,e.git)}),e.repository&&(0,Q.jsxs)(Ie,{tone:`violet`,title:T(`git_repository`),children:[(0,Q.jsx)(ht,{size:9}),T(`git`)]}),e.cut&&(0,Q.jsxs)(nd,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,Q.jsx)(at,{size:9}),T(`cut`)]}),o&&e.entry.linkTarget&&(0,Q.jsxs)(id,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,Q.jsx)(an,{size:9}),(0,Q.jsx)(`span`,{children:e.entry.linkTarget})]})]}),d.map(t=>(0,Q.jsx)(ad,{children:t.id===`tags`?(0,Q.jsx)(od,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=m?.[e]??`#64748b`;return(0,Q.jsx)(sd,{$color:t,$ink:Ic(t),children:e},e)}):(0,Q.jsx)(cd,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,Q.jsx)(ld,{children:T(`broken`)}):t.id===`modified`?(0,Q.jsx)($,{value:e.entry.modified}):t.id===`created`?(0,Q.jsx)($,{value:e.entry.created}):au(t.id,e.entry,f,p,T)},t.id))]})}),Ou=H.span`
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
`,ku=H.span`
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
`,Au=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,ju=H.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Mu=H.span`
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
`,Nu=H(we)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Pu=H(C)`
    user-select: none;
`,Fu=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Iu=H.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Lu=H.div`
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
`,Ru=H.button`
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
`,zu=H.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Bu=H.div`
    flex: none;
`,Vu=H.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Hu=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Uu=H.span`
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
`,Wu=H.div`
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
`,Gu=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Ku=H.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function qu(){return(0,Q.jsx)(Oe,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Ju=H.span`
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
`;function Yu(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Xu(e){return`color-mix(in srgb, ${Yu(e)} 62%, var(--text-primary))`}function Zu(e,t){return`color-mix(in srgb, ${Yu(e)} ${t}%, transparent)`}function Qu({code:e,title:t,mark:n=!1}){let r=n?td:ed;return(0,Q.jsx)($u,{$mark:n,title:t,children:su(e).map(t=>(0,Q.jsx)(r,{$tone:cu(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var $u=H.span`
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
`,ed=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Zu(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Zu(e,12)};
    color: ${({$tone:e})=>Xu(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,td=H.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Zu(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Zu(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Xu(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,nd=H(Ie)`
    opacity: 0.85;
`,rd=H.input`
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
`,id=H.span`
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
`,ad=H.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,od=H.button`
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
`,sd=H.span`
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
`,cd=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,ld=H.span`
    color: #fca5a5;
`,ud=H.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,dd=H.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,fd=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,pd=H.p`
    font-size: 13px;
    color: var(--text-muted);
`,md=H.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`,hd=H.div`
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
`,gd=H.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`,_d=H.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`,vd=H.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`,yd=50,bd=160;function xd({git:e}){let t=B(),n=(0,X.useRef)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(0),a=(0,X.useRef)(!1),[o,s]=(0,X.useState)(!1),[c,l]=(0,X.useState)(null),[u,d]=(0,X.useState)([]),[f,p]=(0,X.useState)(!1),[m,h]=(0,X.useState)(!1),[_,v]=(0,X.useState)(null),y=Sd(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),x=(0,X.useCallback)(async(e,n,r)=>{if(!r&&a.current)return;a.current=!0;let o=++i.current;h(!0),v(null);try{let t=await Ia(e,n,yd);if(o!==i.current)return;d(e=>r?t.commits:[...e,...t.commits]),p(t.hasMore)}catch(e){o===i.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{o===i.current&&(a.current=!1,h(!1))}},[t]),S=()=>{let t=n.current?.getBoundingClientRect();t&&(l({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),s(!0),d([]),p(!1),a.current=!1,x(e.root,0,!0))},C=(0,X.useCallback)(()=>s(!1),[]),w=(0,X.useCallback)(()=>{f&&!a.current&&x(e.root,u.length,!1)},[u.length,e.root,f,x]);Me(n,C,{enabled:o,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,X.useEffect)(()=>{s(!1)},[e.root]),(0,X.useEffect)(()=>{let e=r.current;o&&e&&f&&!m&&e.scrollHeight<=e.clientHeight+4&&w()},[o,u.length,f,m,w]);let T=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(kd,{$open:o,$state:y,"aria-expanded":o,"data-git-chip":!0,onClick:()=>o?C():S(),ref:n,title:[b,T,e.changed>0?g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,Q.jsx)(ht,{size:11}),(0,Q.jsx)(Ad,{children:b}),y===`synced`&&(0,Q.jsx)(Md,{$state:`synced`,title:t(`git_synced`),children:(0,Q.jsx)(Qe,{size:9})}),y===`pending`&&(0,Q.jsxs)(Q.Fragment,{children:[e.ahead>0&&(0,Q.jsxs)(Md,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,Q.jsxs)(Md,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,Q.jsx)(jd,{title:t(`git_no_upstream`)}),e.changed>0&&(0,Q.jsx)(Nd,{children:e.changed})]}),o&&c&&(0,eo.createPortal)((0,Q.jsxs)(Pd,{$bottom:c.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:c.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Fd,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(ht,{size:12}),t(`git`)]}),(0,Q.jsx)(ke,{"aria-label":t(`close`),onClick:C,title:t(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsx)(Id,{title:e.root,children:e.root}),(0,Q.jsxs)(Ld,{children:[(0,Q.jsxs)(Rd,{title:b,children:[(0,Q.jsx)(ht,{size:10}),b]}),e.upstream&&(0,Q.jsxs)(zd,{children:[`→ `,e.upstream]}),(0,Q.jsxs)(Bd,{$state:y,children:[y===`synced`&&(0,Q.jsx)(Qe,{size:9}),T]})]}),e.changed>0&&(0,Q.jsxs)(Vd,{children:[(0,Q.jsx)(Hd,{}),g(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,Q.jsxs)(Ud,{children:[t(`commits`),u.length>0&&(0,Q.jsxs)(Wd,{children:[u.length,f?`+`:``]})]}),(0,Q.jsxs)(Gd,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-bd&&w()},ref:r,children:[u.length===0&&!_&&(0,Q.jsx)(tf,{children:t(m?`git_loading_commits`:`no_commits_yet`)}),u.map(e=>(0,Q.jsx)(wd,{commit:e},e.hash)),m&&u.length>0&&(0,Q.jsx)(af,{children:t(`git_loading_commits`)}),_&&(0,Q.jsxs)(nf,{children:[(0,Q.jsx)(`span`,{children:_}),(0,Q.jsx)(rf,{onClick:()=>void x(e.root,u.length,u.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function Sd(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function Cd(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function wd({commit:e}){let t=Cd(e),n=t.slice(0,2);return(0,Q.jsxs)(Kd,{children:[(0,Q.jsxs)(qd,{children:[(0,Q.jsx)(Jd,{title:e.hash,children:e.short}),(0,Q.jsx)(Yd,{title:e.subject,children:e.subject})]}),(0,Q.jsxs)(Xd,{children:[(0,Q.jsx)(`span`,{children:e.author}),(0,Q.jsx)(Zd,{children:`·`}),(0,Q.jsx)($,{value:Date.parse(e.date)}),n.length>0&&(0,Q.jsxs)(Qd,{children:[n.map(e=>(0,Q.jsx)($d,{title:e,children:e},e)),t.length>n.length&&(0,Q.jsxs)(ef,{children:[`+`,t.length-n.length]})]})]})]})}function Td(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Ed(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var Dd=`#58c982`,Od=`#e7b341`,kd=H.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ed(Dd,50):Ed(Od,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Ed(Dd,10):Ed(Od,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Ed(Dd,70):Ed(Od,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Ad=H.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jd=H.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Td(Od)};
`,Md=H.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
`,Nd=H.span`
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
`,Pd=H(be)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Fd=H(Se)`
    gap: 10px;
    padding: 10px 12px;
`,Id=H.div`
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
`,Ld=H.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Rd=H.span`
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
`,zd=H.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bd=H.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Ed(Dd,50):Ed(Od,55)};
    background: ${({$state:e})=>e===`synced`?Ed(Dd,10):Ed(Od,12)};
    color: ${({$state:e})=>Td(e===`synced`?Dd:Od)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Vd=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,Hd=H.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Ud=H.div`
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
`,Wd=H.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Gd=H(je)`
    flex: 1;
    padding: 0 6px;
`,Kd=H.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,qd=H.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Jd=H.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Yd=H.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Xd=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Zd=H.span`
    opacity: 0.6;
`,Qd=H.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,$d=H.span`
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
`,ef=H.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,tf=H.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,nf=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,rf=H.button`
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
`,af=H.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,of=1500,sf=40;function cf(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function lf(){let e=B(),t=(0,X.useRef)(null),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(!1),[o,s]=(0,X.useState)(null);(0,X.useEffect)(()=>{let e=!0,t=()=>{document.hidden||Bn().then(t=>{e&&r(t)},()=>{e&&r(null)})};t();let n=window.setInterval(t,of);return document.addEventListener(`visibilitychange`,t),()=>{e=!1,window.clearInterval(n),document.removeEventListener(`visibilitychange`,t)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,X.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,X.useCallback)(()=>a(!1),[]);return Me(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(pf,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,Q.jsx)(mf,{$busy:f.length>0,children:(0,Q.jsx)(Ht,{size:11})}),(0,Q.jsx)(hf,{children:h>9?`9+`:h})]}),i&&o&&(0,eo.createPortal)((0,Q.jsxs)(gf,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,Q.jsxs)(Se,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(Ht,{size:12}),e(`background_tasks`),(0,Q.jsx)(he,{filled:!0,tone:`count`,children:h})]}),(0,Q.jsx)(ke,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(je,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,Q.jsx)(uf,{busy:!0,glyph:(0,Q.jsx)(xf,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(st,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(Ht,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,Q.jsx)(uf,{glyph:(0,Q.jsx)(Ut,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,Q.jsx)(Ef,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function uf({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,Q.jsxs)(_f,{children:[(0,Q.jsxs)(vf,{children:[(0,Q.jsxs)(yf,{$active:r===`active`,children:[n,e]}),(0,Q.jsx)(bf,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,sf).map(e=>(0,Q.jsx)(df,{busy:i,path:e},e)),t.length>sf&&(0,Q.jsxs)(Tf,{children:[`+`,t.length-sf]})]})}function df({path:e,busy:t=!1}){let{name:n,parent:r}=cf(e);return(0,Q.jsxs)(Sf,{$busy:t,title:e,children:[(0,Q.jsx)(Cf,{children:n}),r&&(0,Q.jsx)(wf,{children:r})]})}var ff=Qt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,pf=H.button`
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
`,mf=H.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,hf=H.span`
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
`,gf=H(be)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,_f=H.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${on}
`,vf=H.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,yf=H(_e)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,bf=H(he)`
    margin-left: auto;
`,xf=H.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${ff} 1.35s ease-in-out infinite;
`,Sf=H.div`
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
`,Cf=H.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wf=H.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tf=H.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Ef=H.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Df={},Of=!1,kf=new Set;function Af(e){Df=e;for(let e of kf)e()}async function jf(){let e=await li(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Af(t)}function Mf(){Of||(Of=!0,jf().catch(()=>void 0),V.on(e=>{e.type===`share.peers`&&jf().catch(()=>void 0)}))}function Nf(e){return Mf(),kf.add(e),()=>{kf.delete(e)}}var Pf=()=>Df;function Ff(){return(0,X.useSyncExternalStore)(Nf,Pf)}var If={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Lf=`yafm://`,Rf={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function zf(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Bf(e){return`${Lf}${e===`home`?`overview`:e}`}function Vf(e){return zf(e)?Rf[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Hf(e){let t=e.trim();if(t.length===0)return null;if(!zf(t))return t;let n=Rf[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Bf(n):null}function Uf({location:e,size:t=13}){switch(Vf(e)){case`home`:return(0,Q.jsx)(nn,{size:t});case`settings`:return(0,Q.jsx)(bt,{size:t});case`recycle`:return(0,Q.jsx)(ot,{size:t});case`gallery`:return(0,Q.jsx)(st,{size:t});default:return ne(e)?(0,Q.jsx)(un,{size:t}):(0,Q.jsx)(st,{size:t})}}function Wf(e){return We(e)}function Gf(){let e=B(),t=Ff();return n=>{let r=Vf(n);return r?e(If[r]):N(n,t)??Wf(n)}}function Kf({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=B(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(e),[u,d]=(0,X.useState)(n),[f,p]=(0,X.useState)(r);to({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,X.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(qf,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:o(`extract_archive`)}),t>1&&(0,Q.jsx)(tp,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,Q.jsxs)(Jf,{children:[(0,Q.jsx)(Yf,{children:o(`destination`)}),(0,Q.jsxs)(Xf,{children:[(0,Q.jsx)(Zf,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,Q.jsx)(rp,{onClick:()=>void qr(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,Q.jsxs)(Qf,{children:[(0,Q.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,Q.jsxs)($f,{children:[(0,Q.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,Q.jsx)(ep,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,Q.jsxs)(Qf,{children:[(0,Q.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,Q.jsxs)($f,{children:[(0,Q.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,Q.jsx)(ep,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,Q.jsxs)(np,{children:[(0,Q.jsx)(rp,{onClick:i,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(ip,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var qf=H(Fi)`
    width: min(520px, 100%);
    padding: 18px;
`,Jf=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Yf=H.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Xf=H.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,Zf=H(Ne)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Qf=H.label`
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
`,$f=H.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,ep=H.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,tp=H.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,np=H(Y)`
    margin-top: 18px;
`,rp=H(F)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ip=H(Re)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function ap({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):v(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Yn(i),o=n?.startsWith(`builtin:`)?ze(n,t):r??a,s=r===null?i===null?n!==null&&P(n):w(i):w(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??En().backgroundBlur,l=e?.backgroundSaturation??En().backgroundSaturation,u=e?.backgroundBrightness??En().backgroundBrightness;return(0,Q.jsx)(Ae,{blur:c,brightness:u,saturation:l,url:o,video:s})}function op({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=B(),s=(0,X.useRef)(null),[c,l]=(0,X.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return to({onCancel:i,initialFocus:s}),(0,X.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,Q.jsxs)(up,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:o(`protected_folder`)}),(0,Q.jsx)(dp,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,Q.jsx)(fp,{children:t.map(e=>(0,Q.jsxs)(pp,{children:[(0,Q.jsx)(mp,{children:e.path}),(0,Q.jsx)(hp,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,Q.jsx)(gp,{children:sp(o,u,r??!1)}),(0,Q.jsx)(_p,{children:cp(o,u)}),(0,Q.jsx)(vp,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,Q.jsxs)(Y,{children:[(0,Q.jsx)(F,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,Q.jsx)(yp,{disabled:c>0,onClick:a,type:`button`,children:c>0?lp(o,u,c):lp(o,u,0)})]})]})}),document.body)}function sp(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function cp(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function lp(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var up=H(Fi)`
    width: min(560px, 100%);
`,dp=H.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,fp=H.div`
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
`,pp=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,mp=H.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,hp=H.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,gp=H.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,_p=H.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,vp=H.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,yp=H(e)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function bp(){let e=B(),[t,n]=(0,X.useState)(null),r=(0,X.useRef)(null),i=(0,X.useRef)(null);(0,X.useEffect)(()=>(ja(e=>new Promise(t=>{r.current=t,n(e)})),()=>ja(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return to({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,Q.jsxs)(xp,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:e(`notice`)}),(0,Q.jsx)(Sp,{children:t}),(0,Q.jsx)(Y,{children:(0,Q.jsx)(F,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var xp=H(Fi)`
    width: min(440px, 100%);
`,Sp=H.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function Cp({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=B(),a=(0,X.useRef)(null),o=(0,X.useRef)(null),[s,c]=(0,X.useState)(null);return(0,X.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,X.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,X.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,eo.createPortal)((0,Q.jsxs)(wp,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(hi).map(n=>(0,Q.jsx)(Tp,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:hi[n](16)},n)),(0,Q.jsx)(Tp,{onClick:async()=>{let e=await ei(L);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,Q.jsx)(_t,{size:13})}),r&&(0,Q.jsx)(Tp,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,Q.jsx)(tt,{size:12})})]}),document.body)]})}var wp=H.div`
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
`,Tp=H.button`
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
`,Ep=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function Dp({request:e}){let t=B(),n=(0,X.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,o]=(0,X.useState)(`general`),[s,c]=(0,X.useState)(e.items[0]),[l,u]=(0,X.useState)(s.name),[d,f]=(0,X.useState)(Rp(s,`ReadOnly`)),[p,m]=(0,X.useState)(Rp(s,`Hidden`)),[h,g]=(0,X.useState)(Rp(s,`Archive`)),[_,v]=(0,X.useState)(s.unixModeValue??0),[y,b]=(0,X.useState)(!1),[x,S]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(!1),ee=(0,X.useRef)(!1),[D,O]=(0,X.useState)(null),[te,ne]=(0,X.useState)(0),[re,ie]=(0,X.useState)(``),[ae,oe]=(0,X.useState)([]),[k,se]=(0,X.useState)({}),[A,ce]=(0,X.useState)(!1),[j,M]=(0,X.useState)(!1),[le,ue]=(0,X.useState)(!1),de=(0,X.useRef)(!1),N=r&&!s.error,fe=r&&!s.directory&&!s.error,pe=N&&l.trim()!==s.name,me=N&&i&&(d!==Rp(s,`ReadOnly`)||p!==Rp(s,`Hidden`)||!s.directory&&h!==Rp(s,`Archive`)),he=N&&!i&&_!==(s.unixModeValue??0),ge=N&&!i&&(he||A&&s.directory),_e=D!==null&&!Np(ae,D.tags),P=D!==null&&te!==D.rating,ve=D!==null&&re!==(D.comment??``),ye=D!==null&&!Pp(k,D.colors),be=_e||P||ve||ye,xe=pe||me||ge||be,Se=e=>{c(e),u(e.name),f(Rp(e,`ReadOnly`)),m(Rp(e,`Hidden`)),g(Rp(e,`Archive`)),v(e.unixModeValue??0)},Ce=async()=>{if(!xe||y)return!0;b(!0),S(null);try{let e=s.path;if(pe){let n=await xr(e,l.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(me||ge){let n=await Mr({path:e,readOnly:i?d:void 0,hidden:i?p:void 0,archive:i&&!s.directory?h:void 0,unixMode:i?void 0:_,recursive:!i&&s.directory?A:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Se(n.info),e=n.info.path)}if(be){if(!await hr({path:e,tags:_e?ae:void 0,rating:P?te:void 0,comment:ve?re:void 0,colors:ye?k:void 0}))return S(t(`could_not_change_the_properties`)),!1;O({tags:[...ae],rating:te,comment:re.length>0?re:null,editable:!0,allTags:(D?.allTags??[]).map(e=>({...e,color:k[e.name]??e.color})),colors:{...k}})}if(pe&&!me&&!he){let t=await mr(e);t&&Se(t)}return!0}finally{b(!1)}},F=()=>_r(),we=async()=>{await Ce()&&F()};(0,X.useEffect)(()=>{a===`hashes`&&!ee.current&&fe&&(ee.current=!0,E(!0),br(s.path).then(e=>w(e),()=>w({items:[]})).finally(()=>E(!1)))},[a,fe,s.path]),(0,X.useEffect)(()=>{a===`details`&&!de.current&&r&&(de.current=!0,vr(s.path).then(e=>{e&&(O(e),ne(e.rating),ie(e.comment??``),oe(e.tags),se(e.colors))},()=>void 0))},[a,r,s.path]);let Te=async()=>{let e=await mr(s.path);e&&Se(e)},Ee=async e=>{if(ue(!1),!N)return;let n=s.path.replace(/[\\/][^\\/]+$/,``),r=We(s.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await jn(n,r,i)?(c(e=>({...e,iconSource:i})),Qn()):S(t(`could_not_change_the_properties`))};return to({onCancel:_r,initialFocus:n}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&F()},children:(0,Q.jsxs)(Bp,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,Q.jsx)(Vp,{children:r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Up,{disabled:!N,onClick:()=>ue(e=>!e),title:N?t(`change_icon`):void 0,type:`button`,children:(0,Q.jsx)(Lp,{info:s})}),le&&(0,Q.jsx)(Cp,{allowDefault:!0,onClose:()=>ue(!1),onPick:e=>void Ee(e),value:s.iconSource?.startsWith(`icon:`)?s.iconSource.slice(5):void 0}),(0,Q.jsxs)(Wp,{children:[(0,Q.jsx)(Kp,{"aria-label":t(`name`),disabled:!N,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Enter`&&we()},spellCheck:!1,value:l}),(0,Q.jsx)(qp,{children:Sa(s.name,s.directory,s.linkTarget,t)})]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Up,{children:(0,Q.jsx)(st,{size:30})}),(0,Q.jsxs)(Wp,{children:[(0,Q.jsx)(Gp,{children:t(`count_items`,{count:e.items.length})}),(0,Q.jsx)(qp,{children:t(`selection`)})]})]})}),(0,Q.jsx)(Jp,{}),r&&(0,Q.jsxs)(Yp,{role:`tablist`,children:[(0,Q.jsx)(Xp,{$active:a===`general`,onClick:()=>o(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,Q.jsx)(Xp,{$active:a===`details`,onClick:()=>o(`details`),role:`tab`,type:`button`,children:t(`details`)}),fe&&(0,Q.jsx)(Xp,{$active:a===`hashes`,onClick:()=>o(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,Q.jsx)(Xp,{$active:a===`permissions`,onClick:()=>o(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,Q.jsxs)(Zp,{children:[r?s.error?(0,Q.jsx)(Hm,{children:s.error}):a===`general`?(0,Q.jsx)(Op,{info:s,readOnly:d,hidden:p,archive:h,windows:i,editable:N,onRefresh:()=>void Te(),onReadOnly:f,onHidden:m,onArchive:g}):a===`details`?(0,Q.jsx)(kp,{info:s,editable:N&&D!==null,allTags:D?.allTags??[],tags:ae,colors:k,rating:te,comment:re,onTags:oe,onColors:se,onRating:ne,onComment:ie}):a===`hashes`?(0,Q.jsx)(Ap,{hashes:C,hashing:T}):(0,Q.jsx)(jp,{info:s,mode:_,recursive:A,advanced:j,onAdvanced:M,onRecursive:ce,onChange:v}):(0,Q.jsx)(Rm,{children:e.items.map(e=>(0,Q.jsxs)(zm,{children:[(0,Q.jsx)(Bm,{title:e.path,children:e.name}),(0,Q.jsx)(Vm,{children:e.error?e.error:e.directory?t(`folder`):De(e.size)})]},e.path))}),x&&(0,Q.jsx)(Hm,{children:x})]}),(0,Q.jsx)(Jp,{}),(0,Q.jsxs)(Um,{children:[i&&(0,Q.jsx)(Gm,{onClick:()=>void fr(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,Q.jsx)(Wm,{}),(0,Q.jsx)(Km,{disabled:y,onClick:()=>void we(),ref:n,type:`button`,children:t(`ok`)}),(0,Q.jsx)(Km,{disabled:y,onClick:F,type:`button`,children:t(`cancel`)}),(0,Q.jsx)(Km,{disabled:y||!xe,onClick:()=>void Ce(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Op({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:o,onReadOnly:s,onHidden:c,onArchive:l}){let u=B(),d=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),f=Math.max(0,e.volumeTotal-e.volumeFree),p=e.volumeTotal>0?f/e.volumeTotal:0;return(0,Q.jsxs)($p,{children:[(0,Q.jsxs)(em,{children:[(0,Q.jsx)(tm,{children:u(`general`)}),(0,Q.jsx)(nm,{onClick:o,title:u(`refresh`),type:`button`,children:(0,Q.jsx)(fn,{size:12})})]}),(0,Q.jsxs)(Qp,{children:[(0,Q.jsx)(Fp,{label:u(`type`),value:Sa(e.name,e.directory,e.linkTarget,u)}),(0,Q.jsx)(Fp,{label:u(`location`),value:d,wrap:!0}),(0,Q.jsx)(Fp,{label:u(`size`),value:e.size>0?u(`bytes_in_parentheses`,{size:De(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,Q.jsx)(Fp,{label:u(`items`),value:u(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,Q.jsx)(Fp,{label:u(`size_on_disk`),value:De(e.sizeOnDisk)}),e.fileSystem&&(0,Q.jsx)(Fp,{label:u(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,Q.jsx)(Fp,{label:u(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,Q.jsx)(Fp,{label:u(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,Q.jsx)(Fp,{label:u(`attributes`),value:(0,Q.jsxs)(Dm,{children:[(0,Q.jsx)(Ip,{checked:t,disabled:!a,label:u(`read_only`),onChange:s}),(0,Q.jsx)(Ip,{checked:n,disabled:!a,label:u(`hidden`),onChange:c}),!e.directory&&(0,Q.jsx)(Ip,{checked:r,disabled:!a,label:u(`archive`),onChange:l})]})}):(0,Q.jsx)(Fp,{label:u(`attributes`),value:e.attributes.map(e=>zp(u,e)).join(`, `)||`—`}),(0,Q.jsx)(Fp,{label:u(`created`),value:(0,Q.jsx)(Mp,{value:e.created})}),(0,Q.jsx)(Fp,{label:u(`modified`),value:(0,Q.jsx)(Mp,{value:e.modified})}),(0,Q.jsx)(Fp,{label:u(`accessed`),value:(0,Q.jsx)(Mp,{value:e.accessed})})]}),e.volumeTotal>0&&(0,Q.jsxs)(im,{children:[(0,Q.jsxs)(am,{children:[(0,Q.jsx)(`span`,{children:u(`free_space`)}),(0,Q.jsxs)(`span`,{children:[De(e.volumeFree),` / `,De(e.volumeTotal)]})]}),(0,Q.jsx)(Be,{height:6,radius:3,ratio:Math.round(p*100)/100,tone:m(p),track:`var(--bg-input)`}),(0,Q.jsxs)(om,{children:[Math.round((1-p)*100),`%`]})]})]})}function kp({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=B(),[f,p]=(0,X.useState)(``),[m,h]=(0,X.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,Q.jsxs)($p,{children:[(0,Q.jsx)(em,{children:(0,Q.jsx)(tm,{children:d(`details`)})}),(0,Q.jsxs)(Qp,{children:[(0,Q.jsx)(Fp,{label:d(`type`),value:Sa(e.name,e.directory,e.linkTarget,d)}),(0,Q.jsx)(Fp,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,Q.jsx)(Fp,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,Q.jsx)(Fp,{label:d(`permissions`),value:(0,Q.jsx)(km,{children:e.unixMode})})]}),(0,Q.jsxs)(sm,{children:[(0,Q.jsx)(cm,{children:d(`tags`)}),_.length>0&&(0,Q.jsx)(um,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,Q.jsxs)(dm,{children:[(0,Q.jsx)(hc,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,Q.jsxs)(fm,{$color:n,$ink:Ic(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,Q.jsx)(Qe,{size:10}),(0,Q.jsx)(`span`,{children:e})]})]},e)})}),(0,Q.jsxs)(lm,{children:[(0,Q.jsx)(hc,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,Q.jsx)(pm,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,Q.jsxs)(mm,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,Q.jsx)(_t,{size:11}),d(`add`)]})]})]}),(0,Q.jsxs)(sm,{children:[(0,Q.jsx)(cm,{children:d(`rating`)}),(0,Q.jsx)(hm,{children:[1,2,3,4,5].map(e=>(0,Q.jsx)(gm,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,Q.jsx)(Ze,{size:16})},e))})]}),(0,Q.jsxs)(sm,{children:[(0,Q.jsx)(cm,{children:d(`comment`)}),(0,Q.jsx)(_m,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Ap({hashes:e,hashing:t}){let n=B(),[r,i]=(0,X.useState)(``);if(t||!e)return(0,Q.jsxs)(Am,{children:[n(`calculating`),`…`]});if(e.error)return(0,Q.jsx)(Hm,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(Qp,{children:a.map(e=>(0,Q.jsx)(Fp,{label:e.name,value:(0,Q.jsxs)(jm,{children:[(0,Q.jsx)(Mm,{children:e.value}),(0,Q.jsx)(Nm,{onClick:()=>void Di(e.value),title:n(`copy`),type:`button`,children:(0,Q.jsx)(pt,{size:11})})]}),wrap:!0},e.name))}),(0,Q.jsxs)(Pm,{children:[(0,Q.jsx)(Fm,{children:n(`paste_a_hash_to_compare`)}),(0,Q.jsx)(Im,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,Q.jsx)(Lm,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function jp({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=B(),c=(0,X.useMemo)(()=>Ep.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Ep.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Ep.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,Q.jsxs)($p,{children:[(0,Q.jsx)(em,{children:(0,Q.jsx)(tm,{children:s(`permissions`)})}),(0,Q.jsxs)(Qp,{children:[(0,Q.jsx)(Fp,{label:s(`permissions`),value:(0,Q.jsx)(km,{children:c})}),e.owner&&(0,Q.jsx)(Fp,{label:s(`owner`),value:e.owner}),e.group&&(0,Q.jsx)(Fp,{label:s(`group`),value:e.group})]}),(0,Q.jsxs)(sm,{children:[(0,Q.jsx)(cm,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(vm,{children:[(0,Q.jsx)(ym,{children:s(e)}),(0,Q.jsx)(bm,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,Q.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,Q.jsxs)(sm,{children:[(0,Q.jsxs)(xm,{onClick:()=>i(!r),type:`button`,children:[(0,Q.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,Q.jsxs)(Sm,{children:[(0,Q.jsx)(wm,{}),(0,Q.jsx)(wm,{children:s(`read`)}),(0,Q.jsx)(wm,{children:s(`write`)}),(0,Q.jsx)(wm,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,Q.jsxs)(Cm,{children:[(0,Q.jsx)(wm,{children:s(e)}),Ep.filter(t=>t.group===e).map(e=>(0,Q.jsx)(wm,{children:(0,Q.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,Q.jsx)(sm,{children:(0,Q.jsx)(Ip,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function Mp({value:e}){let t=(0,X.useSyncExternalStore)(Da,Oa),n=Te(e),r=ee(e,t);return(0,Q.jsxs)(`span`,{children:[n,r!==n&&(0,Q.jsxs)(rm,{children:[` · `,r]})]})}function Np(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Pp(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Fp({label:e,value:t,wrap:n=!1}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Tm,{children:e}),(0,Q.jsx)(Em,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Ip({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,Q.jsxs)(Om,{$disabled:t,children:[(0,Q.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Lp({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=Ln(n),i=ir(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,Q.jsx)(Xr,{name:t.slice(5),size:30}):r?(0,Q.jsx)(Hp,{alt:``,src:r}):i?(0,Q.jsx)(Hp,{alt:``,src:i}):e.directory?(0,Q.jsx)(st,{size:30}):(0,Q.jsx)(en,{size:30})}function Rp(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function zp(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Bp=H(Fi)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Vp=H.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,Hp=H.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Up=H.button`    display: grid;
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
`,Wp=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Gp=H.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Kp=H(de)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,qp=H.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jp=H.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Yp=H.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,Xp=H.button`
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
`,Zp=H.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Qp=H.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,$p=H.div`
    display: flex;
    flex-direction: column;
`,em=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,tm=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,nm=H.button`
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
`,rm=H.span`
    color: var(--text-muted);
`,im=H.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,am=H.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,om=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,sm=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,cm=H.div`
    color: var(--text-muted);
    font-size: 11px;
`,lm=H.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,um=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,dm=H.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,fm=H.button`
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
`,pm=H(de)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,mm=H(Fe)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,hm=H.div`
    display: flex;
    gap: 2px;
`,gm=H.button`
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
`,_m=H.textarea`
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
`,vm=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,ym=H.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,bm=H.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,xm=H.button`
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
`,Sm=H.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,Cm=H.div`
    display: contents;
`,wm=H.div`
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
`,Tm=H.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Em=H.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,Dm=H.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Om=H.label`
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
`,km=H.span`
    font-family: var(--font-mono);
`,Am=H.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,jm=H.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,Mm=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Nm=H.button`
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
`,Pm=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Fm=H.span`
    color: var(--text-muted);
    font-size: 11px;
`,Im=H(de)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Lm=H.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Rm=H.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,zm=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Bm=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vm=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,Hm=H.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Um=H(Y)`
    align-items: center;
    padding: 10px 14px;
`,Wm=H.div`
    flex: 1;
`,Gm=H.button`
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
`,Km=H(F)`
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
`,qm=`yafm.conflicts.last`;function Jm(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Ym({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:o}){let s=B(),c=(r?Jm(Ci(qm)):null)??Jm(n),[l,u]=(0,X.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&c===`overwrite`?`skip`:c,name:e.suggestedName}]))),d=(0,X.useRef)(null),f=(e,t)=>u(n=>({...n,[e]:{...n[e],...t}})),p=t=>u(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),m=e.every(e=>{let t=l[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return to({onCancel:()=>i(null),initialFocus:d}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,Q.jsxs)(Zm,{"aria-label":s(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,Q.jsxs)(Qm,{children:[(0,Q.jsx)($m,{children:a??s(`copy_conflicts`)}),(0,Q.jsx)(eh,{children:o??(0,Q.jsxs)(Q.Fragment,{children:[s(t?`move_1_item`:`copy_1_item`),` · `,s(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,Q.jsxs)(oh,{children:[(0,Q.jsx)(sh,{children:s(`apply_to_all`)}),(0,Q.jsx)(gh,{$on:!1,onClick:()=>p(`overwrite`),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(gh,{$on:!1,onClick:()=>p(`rename`),type:`button`,children:s(`rename`)}),(0,Q.jsx)(gh,{$on:!1,onClick:()=>p(`skip`),type:`button`,children:s(`skip`)})]}),(0,Q.jsx)(th,{children:e.map(e=>{let t=l[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,o=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,c=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,Q.jsxs)(nh,{children:[(0,Q.jsxs)(rh,{children:[(0,Q.jsxs)(ih,{title:e.source,children:[(0,Q.jsx)(Xm,{directory:e.directory,path:e.source}),(0,Q.jsx)(ch,{children:e.name})]}),(0,Q.jsx)(ah,{children:`→`}),(0,Q.jsxs)(ih,{title:e.destination,children:[(0,Q.jsx)(Xm,{directory:e.directory,path:e.destination}),(0,Q.jsx)(ch,{children:e.name})]}),e.samePath?(0,Q.jsx)(uh,{children:s(`this_is_the_same_path`)}):e.sourceModified===0?(0,Q.jsx)(lh,{$older:!1,$newer:!1}):(0,Q.jsx)(lh,{$older:i,$newer:a,children:s(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,Q.jsxs)(dh,{children:[(0,Q.jsx)(`span`,{}),(0,Q.jsx)(fh,{children:s(`source`)}),(0,Q.jsx)(fh,{children:s(`destination`)}),(0,Q.jsxs)(ph,{children:[s(`modified`),n&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(mh,{$new:a,children:Te(e.sourceModified)}),(0,Q.jsx)(mh,{$new:i,children:e.targetModified>0?Te(e.targetModified):`—`}),(0,Q.jsxs)(ph,{children:[s(`created`),r&&(0,Q.jsxs)(Q.Fragment,{children:[` · `,s(`same_time`)]})]}),(0,Q.jsx)(mh,{$new:o,children:Te(e.sourceCreated)}),(0,Q.jsx)(mh,{$new:c,children:e.targetCreated>0?Te(e.targetCreated):`—`}),!e.directory&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ph,{children:s(`size`)}),(0,Q.jsx)(mh,{$new:e.sourceSize>e.targetSize,children:De(e.sourceSize)}),(0,Q.jsx)(mh,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?De(e.targetSize):`—`})]})]}),(0,Q.jsxs)(hh,{children:[(0,Q.jsx)(gh,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>f(e.source,{action:`overwrite`}),type:`button`,children:s(`overwrite`)}),(0,Q.jsx)(gh,{$on:t.action===`rename`,onClick:()=>f(e.source,{action:`rename`}),type:`button`,children:s(`rename`)}),(0,Q.jsx)(gh,{$on:t.action===`skip`,onClick:()=>f(e.source,{action:`skip`}),type:`button`,children:s(`skip`)})]}),t.action===`rename`&&(0,Q.jsxs)(_h,{children:[(0,Q.jsx)(vh,{onChange:t=>f(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,Q.jsx)(yh,{onClick:()=>f(e.source,{name:e.suggestedName}),type:`button`,children:s(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,Q.jsx)(uh,{children:s(`replace_the_whole_folder`)})]},e.source)})}),(0,Q.jsxs)(bh,{children:[(0,Q.jsx)(xh,{}),(0,Q.jsx)(Sh,{onClick:()=>i(null),type:`button`,children:s(`cancel`)}),(0,Q.jsx)(Ch,{disabled:!m,onClick:()=>{if(!m)return;let t=new Set,n=e.map(e=>{let n=l[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];_i(qm,e)}i(n)},ref:d,type:`button`,children:s(`ok`)})]})]})}),document.body)}function Xm({path:e,directory:t}){let n=ir(e??null,t);return n?(0,Q.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,Q.jsx)(st,{size:22}):(0,Q.jsx)(en,{size:22})}var Zm=H(Fi)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Qm=H.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,$m=H.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,eh=H.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,th=H.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,nh=H.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,rh=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,ih=H.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,ah=H.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,oh=H.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,sh=H.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,ch=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,lh=H.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,uh=H.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,dh=H.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,fh=H.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,ph=H.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,mh=H.span`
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
`,hh=H.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,gh=H.button`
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
`,_h=H.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,vh=H(de)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,yh=H(Fe)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,bh=H(Y)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,xh=H.div`
    flex: 1;
`,Sh=H(F)`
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
`,Ch=H(Sh)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function wh(){let e=B(),[t,n]=(0,X.useState)(null);(0,X.useEffect)(()=>Ji(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&V.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,Q.jsx)(bo,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Th(){let e=B(),[t,n]=(0,X.useState)(null),[r,i]=(0,X.useState)(``),a=(0,X.useRef)(null),o=(0,X.useRef)(null);(0,X.useEffect)(()=>(Na((e,t)=>new Promise(r=>{a.current=r,i(``),n({archive:e,wrong:t})})),()=>Na(null)),[]);let s=e=>{let t=a.current;a.current=null,n(null),t?.(e)};if(to({onCancel:()=>s(null),initialFocus:o,open:t!==null,stopOtherKeys:!1}),!t)return null;let c=()=>{r.length>0&&s(r)};return(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&s(null)},children:(0,Q.jsxs)(Eh,{role:`dialog`,"aria-modal":`true`,children:[(0,Q.jsx)(Pi,{children:e(`archive_password`)}),(0,Q.jsx)(Dh,{children:t.wrong?e(`that_password_did_not_open_the_archive_try_again`):e(`this_archive_is_encrypted_enter_its_password`)}),(0,Q.jsx)(Oh,{title:t.archive,children:t.archive}),(0,Q.jsx)(kh,{onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),c()):e.key===`Escape`&&(e.preventDefault(),s(null))},ref:o,spellCheck:!1,type:`password`,value:r}),(0,Q.jsxs)(Ah,{children:[(0,Q.jsx)(F,{onClick:()=>s(null),type:`button`,children:e(`cancel`)}),(0,Q.jsx)(Re,{disabled:r.length===0,onClick:c,type:`button`,children:e(`ok`)})]})]})}),document.body)}var Eh=H(Fi)`
    width: min(430px, 100%);
`,Dh=H.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Oh=H.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kh=H(Ne)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Ah=H(Y)`
    margin-top: 16px;
`;function jh({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=B(),v=(0,X.useRef)(null),y=c??_(`search_this_folder`);(0,X.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,Q.jsxs)(Mh,{children:[(0,Q.jsx)(vt,{}),(0,Q.jsx)(Nh,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ph,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,Q.jsx)(Fh,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,Q.jsx)(Qe,{size:12})}),(0,Q.jsx)(Fh,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,Q.jsx)(dt,{size:12})}),(0,Q.jsx)(Fh,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,Q.jsx)(dt,{size:12})})]}),(0,Q.jsx)(Ih,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,Q.jsx)(Ih,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,Q.jsx)(Lh,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,Q.jsx)(lt,{size:12}):(0,Q.jsx)(nt,{size:12})}),(0,Q.jsx)(Fh,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,Q.jsx)(tt,{size:12})})]})}var Mh=H.div`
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
`,Nh=H.input`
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
`,Ph=H.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Fh=H.button`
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
`,Ih=H.button`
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
`,Lh=H(Ih)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Rh({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=B(),s=va(),[c,l]=(0,X.useState)(!1),[u,d]=(0,X.useState)(``),[f,p]=(0,X.useState)([]),[m,h]=(0,X.useState)(0),[g,_]=(0,X.useState)(null),[v,y]=(0,X.useState)(null),b=Ff(),S=(0,X.useRef)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(0),T=Pe(e),E=T?b[`${T.deviceId}/${T.shareId}`]??null:null;(0,X.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,X.useEffect)(()=>{r&&r!==w.current&&(w.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,X.useEffect)(()=>{c&&S.current?.select()},[c]),(0,X.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let ee=()=>{d(e.replace(/\\/g,`/`)),l(!0)},D=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,X.useEffect)(()=>{if(!c){p([]);return}let e=Hh(u);if(!e){p([]);return}let t=new AbortController,n=window.setTimeout(()=>{Mn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));p(i),h(0)},()=>{t.signal.aborted||p([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let O=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,X.useLayoutEffect)(()=>{if(!c){_(null);return}let e=()=>{let e=C.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);_({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,Q.jsxs)(Jh,{onPointerDown:e=>e.stopPropagation(),ref:C,children:[(0,Q.jsxs)(Qh,{children:[(0,Q.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&f.length>0)e.preventDefault(),h(e=>(e+1)%f.length);else if(e.key===`ArrowUp`&&f.length>0)e.preventDefault(),h(e=>(e-1+f.length)%f.length);else if(e.key===`Tab`&&f.length>0){e.preventDefault();let t=f[Math.min(m,f.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?f.length>0?O(f[Math.min(m,f.length-1)],e.ctrlKey||e.metaKey):D(e):e.key===`Escape`&&(f.length>0?p([]):l(!1))},ref:S,spellCheck:!1,value:u}),(0,Q.jsx)(x,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,Q.jsx)(tt,{size:12})}),(0,Q.jsx)(x,{$apply:!0,onClick:D,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,Q.jsx)(Qe,{size:14})})]}),f.length>0&&g&&(0,eo.createPortal)((0,Q.jsx)(Yh,{onPointerDown:e=>e.stopPropagation(),style:{left:g.left,top:g.top,width:g.width},children:f.map((e,t)=>(0,Q.jsxs)(Xh,{$active:t===m,onClick:t=>O(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>h(t),type:`button`,children:[(0,Q.jsx)(Jc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,Q.jsx)(Zh,{children:e.name})]},e.path))}),document.body)]});let te=t?[{label:t,path:e,icon:n}]:zh(e,E)??Vh(e,s.places);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Uh,{onClick:ee,title:o(`click_to_type_a_path`),children:te.map((t,n)=>(0,Q.jsxs)(Wh,{$last:n===te.length-1,children:[n>0&&(0,Q.jsx)(Kh,{children:(0,Q.jsx)(dt,{size:9})}),(0,Q.jsxs)(qh,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):y({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,Q.jsx)(Gh,{children:(0,Q.jsx)(Js,{place:t.place,size:13})}):t.icon&&(0,Q.jsx)(Gh,{children:t.icon}),t.label]})]},t.path))}),v&&(0,Q.jsx)(Mi,{items:[{label:o(`open`),icon:(0,Q.jsx)(Et,{size:14}),onSelect:()=>i(v.path)},{label:o(`open_in_new_tab`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>i(v.path,!0)},{label:o(`copy_as_path`),icon:(0,Q.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Di(v.path)},...zf(v.path)?[{label:o(`open_with`),icon:(0,Q.jsx)(yt,{size:14}),onSelect:()=>void Br(v.path)},{label:o(`properties`),icon:(0,Q.jsx)(bt,{size:14}),onSelect:()=>void pr([v.path])}]:[]],onClose:()=>y(null),x:v.x,y:v.y})]})}function zh(e,t){let n=Pe(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,Q.jsx)(et,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Bh(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Vh(e,t){let n=Bh(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>M(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function Hh(e){if(zf(e)||S(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Uh=H.div`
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
`,Wh=H.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Gh=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Kh=H.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,qh=H.button`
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
`,Jh=H.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Yh=H.div`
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
`,Xh=H.button`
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
`,Zh=H.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Qh=H(y)`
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
`;function $h({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:o=``,version:s=0,historyVersion:c=0,hiddenViews:l=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,X.useState)([]),v=B(),[y,b]=(0,X.useState)(null),x=va();(0,X.useEffect)(()=>{On().then(e=>{b(e),_(ni(e,o).filter(e=>e.pinned))},()=>{b(null),_([])})},[s,o]),(0,X.useEffect)(()=>{if(!V.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||o).filter(e=>e.length>0);return V.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>V.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,o]);let S=a===`files`;return(0,Q.jsxs)(sg,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,Q.jsxs)(cg,{children:[!l.includes(`home`)&&(0,Q.jsxs)(pg,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,ai(e)),title:v(`overview`),type:`button`,children:[(0,Q.jsx)(Pt,{}),(0,Q.jsx)(hg,{children:v(`overview`)})]}),!l.includes(`recycle`)&&(0,Q.jsxs)(pg,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,ai(e)),title:v(`recycle_bin`),type:`button`,children:[(0,Q.jsx)(ot,{}),(0,Q.jsx)(hg,{children:v(`recycle_bin`)})]}),!l.includes(`gallery`)&&(0,Q.jsxs)(pg,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,ai(e)),title:v(`gallery`),type:`button`,children:[(0,Q.jsx)(Tt,{}),(0,Q.jsx)(hg,{children:v(`gallery`)})]}),!l.includes(`history`)&&(0,Q.jsxs)(pg,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,ai(e)),title:v(`history`),type:`button`,children:[(0,Q.jsx)(Ut,{}),(0,Q.jsx)(hg,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,Q.jsxs)(ug,{children:[(0,Q.jsxs)(pg,{as:`div`,$active:!1,children:[(0,Q.jsx)(mg,{children:(0,Q.jsx)(Gr,{panel:a,size:16})}),(0,Q.jsx)(hg,{children:v(a.title)})]}),(0,Q.jsx)(dg,{children:(0,Q.jsxs)(fg,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Kr(a,e,y).map(e=>(0,Q.jsxs)(pg,{$active:S&&M(i,e.path),"data-sidebar-active":S&&M(i,e.path)?`true`:void 0,onClick:t=>p(e.path,ai(t)),title:e.path,type:`button`,children:[(0,Q.jsx)(Js,{place:e}),(0,Q.jsx)(hg,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ya(x,e.path);return(0,Q.jsxs)(pg,{$active:S&&M(i,e.path),onClick:t=>e.isDirectory?p(e.path,ai(t)):void sr(e.path),title:e.path,type:`button`,children:[t&&x.useIcons?(0,Q.jsx)(Js,{place:t}):(0,Q.jsx)(Jc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(hg,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,Q.jsx)(ng,{historyVersion:c,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,Q.jsxs)(pg,{$active:S&&M(i,e.name),onClick:t=>p(e.name,ai(t)),title:e.name,type:`button`,children:[(0,Q.jsx)(rt,{}),(0,Q.jsxs)(hg,{children:[u(e),(0,Q.jsxs)(gg,{children:[De(e.freeSpace),` free`]}),(0,Q.jsx)(_g,{duration:130,ratio:t,tone:m(t)})]})]},e.name)}),a.kind===`favorites`&&(0,Q.jsx)(ig,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,Q.jsx)(rg,{onNavigate:p}),a.kind===`folder`&&(0,Q.jsx)(ag,{onNavigate:p,path:a.path||o})]})})]},a.id)),!l.includes(`settings`)&&(0,Q.jsx)(lg,{children:(0,Q.jsxs)(pg,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,ai(e)),title:v(`settings`),type:`button`,children:[(0,Q.jsx)(bt,{}),(0,Q.jsx)(hg,{children:v(`settings`)})]})})]})}var eg=10,tg=40;function ng({historyVersion:e=0,onNavigate:t}){let n=B(),[r,i]=(0,X.useState)(null),a=va();return(0,X.useEffect)(()=>{Hn().then(i,()=>i([]))},[e]),(r??[]).slice(0,15).map(e=>{let r=ya(a,e.path);return(0,Q.jsxs)(pg,{$active:!1,onClick:n=>t(e.path,ai(n)),title:g(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[r&&a.useIcons?(0,Q.jsx)(Js,{place:r}):(0,Q.jsx)(Jc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,Q.jsx)(hg,{children:r?.name||e.name})]},e.path)})}function rg({onNavigate:e}){let t=B(),[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{li().then(r,()=>r([]))},[]),(0,X.useEffect)(()=>V.on(e=>{e.type===`share.peers`&&li().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,Q.jsx)(pg,{as:`div`,$active:!1,children:(0,Q.jsx)(hg,{children:t(`nothing_is_shared_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:i.map(({peer:t,share:n})=>(0,Q.jsxs)(pg,{$active:!1,onClick:r=>e(b(t.id,n.id),ai(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,Q.jsx)(et,{size:16}),(0,Q.jsxs)(hg,{children:[n.name,(0,Q.jsx)(gg,{children:t.name})]})]},`${t.id}:${n.id}`))})}function ig({favorites:e,onNavigate:t}){let n=B(),r=va();return e.length===0?(0,Q.jsx)(pg,{as:`div`,$active:!1,children:(0,Q.jsx)(hg,{children:n(`no_favorites_yet`)})}):(0,Q.jsx)(Q.Fragment,{children:e.map(e=>{let n=ya(r,e.path);return(0,Q.jsxs)(pg,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ai(n)):void sr(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,Q.jsx)(Js,{place:n}):(0,Q.jsx)(Jc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,Q.jsx)(hg,{children:n?.name||e.name})]},e.path)})})}function ag({path:e,onNavigate:t}){let[n,r]=(0,X.useState)(null);(0,X.useEffect)(()=>{e&&(r(null),er(e,!1).then(r,()=>r(null)))},[e]),(0,X.useEffect)(()=>{if(e&&V.available)return Ji(`fs.changed`,t=>{typeof t?.path==`string`&&M(t.path,e)&&er(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,eg),o=i.filter(e=>!e.isDirectory).slice(0,tg);return(0,Q.jsxs)(Q.Fragment,{children:[a.map(e=>(0,Q.jsx)(og,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,Q.jsx)(og,{entry:e,onNavigate:t},e.fullPath))]})}function og({entry:e,onNavigate:t}){let n=va(),r=ya(n,e.fullPath);return(0,Q.jsxs)(pg,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ai(n)):void sr(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,Q.jsx)(Js,{place:r}):(0,Q.jsx)(Jc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,Q.jsx)(hg,{children:r?.name||e.name})]})}var sg=H.aside`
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

    &:not(:hover):not(:focus-within) ${()=>gg},
    &:not(:hover):not(:focus-within) ${()=>_g} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,cg=H.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,lg=H(cg)`
    margin-top: auto;
`,ug=H.div`
    display: flex;
    flex-direction: column;
`,dg=H.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${sg}:hover ${ug}:hover > &,
    ${sg}:focus-within ${ug}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,fg=H.div`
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
`,pg=H.button`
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
`,mg=H.span`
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
`,hg=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gg=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,_g=H(Be)`
    margin-top: 1px;
`;function vg({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=B(),o=Gf(),s=(0,X.useRef)(null),c=r;return Me(s,()=>c(!1),{enabled:n}),(0,Q.jsxs)(yg,{ref:s,children:[(0,Q.jsx)(Ve,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,Q.jsx)(Xe,{size:15})}),n&&(0,Q.jsxs)(be,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Se,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(Xe,{size:12}),a(`recently_closed_tabs`)]}),(0,Q.jsx)(ke,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),e.length===0?(0,Q.jsx)(wg,{children:a(`no_recently_closed_tabs`)}):(0,Q.jsx)(je,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Vf(n);return(0,Q.jsxs)(bg,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,Q.jsx)(Uf,{location:n}),(0,Q.jsxs)(xg,{children:[(0,Q.jsx)(Sg,{children:o(n)}),(0,Q.jsx)(Cg,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var yg=H.div`
    position: relative;
    display: flex;
`,bg=H.button`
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
`,xg=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Sg=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cg=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wg=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Tg({tabs:e,groups:t,savedGroups:n,onSelect:r,onRestoreGroup:i,onOpenHistory:a,open:o,onOpenChange:s}){let c=B(),l=(0,X.useRef)(null),u=s;return Me(l,()=>u(!1),{enabled:o}),(0,Q.jsxs)(Dg,{ref:l,children:[(0,Q.jsx)(Ve,{$active:o,onClick:()=>u(!o),title:c(`all_tabs`),type:`button`,children:(0,Q.jsx)(ut,{size:15})}),o&&(0,Q.jsxs)(be,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,Q.jsxs)(Se,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(ut,{size:12}),c(`all_tabs`)]}),(0,Q.jsx)(ke,{onClick:()=>u(!1),title:c(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(je,{children:[(0,Q.jsx)(Og,{children:c(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,Q.jsxs)(kg,{onClick:()=>{u(!1),r(e.id)},title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(Ag,{children:(0,Q.jsx)(Eg,{tab:e})}),(0,Q.jsxs)(jg,{children:[(0,Q.jsxs)(Mg,{children:[e.pinned&&(0,Q.jsx)(Ng,{children:(0,Q.jsx)(Ot,{size:9})}),e.title]}),(0,Q.jsxs)(Fg,{children:[n&&(0,Q.jsxs)(Ig,{children:[(0,Q.jsx)(Lg,{$color:n.color}),n.name]}),(0,Q.jsx)(Pg,{children:e.path})]})]})]},e.id)}),(0,Q.jsx)(Og,{children:c(`saved_groups`)}),n.length===0?(0,Q.jsx)(zg,{children:c(`no_closed_groups`)}):n.map((e,t)=>(0,Q.jsxs)(kg,{onClick:()=>{u(!1),i(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,Q.jsx)(Ag,{children:(0,Q.jsx)(Rg,{$color:e.color})}),(0,Q.jsxs)(jg,{children:[(0,Q.jsx)(Mg,{children:e.name}),(0,Q.jsx)(Pg,{children:g(c,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,Q.jsxs)(Bg,{onClick:e=>{u(!1),a(e.ctrlKey||e.metaKey)},title:c(`history`),type:`button`,children:[(0,Q.jsx)(Ut,{size:14}),c(`history`)]})]})]})}function Eg({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(nn,{size:13});case`settings`:return(0,Q.jsx)(bt,{size:13});case`recycle`:return(0,Q.jsx)(ot,{size:13});case`gallery`:return(0,Q.jsx)(Tt,{size:13});case`history`:return(0,Q.jsx)(Ut,{size:13});default:return e.archive?(0,Q.jsx)(un,{size:13}):(0,Q.jsx)(st,{size:13})}}var Dg=H.div`
    position: relative;
    display: flex;
`,Og=H.span`
    padding: 9px 12px 5px;
    ${ve}
    font-size: 9px;
`,kg=H.button`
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
`,Ag=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,jg=H.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Mg=H.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ng=H.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,Pg=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fg=H.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Ig=H.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Lg=H.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Rg=H.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,zg=H.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Bg=H.button`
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
`,Vg=H.span`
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
`;function Hg({tasks:e,onClear:t,onCancel:n,open:r,onOpenChange:i,shortcut:a=``}){let o=B(),s=(0,X.useRef)(null),c=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,l=e.length;return Me(s,()=>i(!1),{enabled:r}),(0,Q.jsxs)(Wg,{ref:s,children:[(0,Q.jsxs)(Gg,{$active:r,"data-shortcut":a||void 0,onClick:()=>i(!r),title:c>0?g(o,c,`k_1_operation_running`,`count_operations_running`):o(`status_center`),type:`button`,children:[(0,Q.jsx)(Ht,{size:13}),l>0&&(0,Q.jsx)(Vg,{children:l>9?`9+`:l})]}),r&&(0,Q.jsxs)(be,{$maxHeight:`396px`,$width:`348px`,children:[(0,Q.jsxs)(Kg,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(Ht,{size:12}),o(`status_center`)]}),(0,Q.jsxs)(qg,{children:[(0,Q.jsx)(Jg,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:o(`clear_finished`)}),(0,Q.jsx)(ke,{onClick:()=>i(!1),title:o(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]})]}),e.length===0?(0,Q.jsx)(Yg,{children:o(`no_operations_yet`)}):(0,Q.jsx)(je,{$padding:`4px`,children:e.map(e=>(0,Q.jsx)(Ug,{onCancel:n,task:e},e.id))})]})]})}function Ug({task:e,onCancel:t}){let n=B(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,o=e.state===`running`||e.state===`cancelling`,s=e.state===`cancelling`;return(0,Q.jsxs)(Xg,{children:[(0,Q.jsxs)(Zg,{children:[(0,Q.jsx)(Qg,{$state:e.state,children:e.state===`done`?(0,Q.jsx)(Qe,{size:10}):e.state===`failed`?(0,Q.jsx)(tt,{size:10}):(0,Q.jsx)(Oe,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,Q.jsx)($g,{title:e.label,children:e.label}),s&&(0,Q.jsx)(e_,{children:n(`cancelling`)}),!s&&e.bytesTotal>0&&(0,Q.jsxs)(e_,{children:[De(e.bytesDone),` / `,De(e.bytesTotal)]}),!s&&e.bytesTotal===0&&e.total>0&&(0,Q.jsxs)(e_,{children:[e.done,` / `,e.total]}),e.cancellable&&o&&(0,Q.jsx)(t_,{disabled:s,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,Q.jsx)(tt,{size:9})})]}),o&&(0,Q.jsx)(n_,{children:(0,Q.jsx)(r_,{$percent:a,$indeterminate:r===0})}),e.error&&(0,Q.jsx)(i_,{children:e.error})]})}var Wg=H.div`
    position: relative;
    display: flex;
`,Gg=H(Ve)`
    position: relative;
`,Kg=H(Se)`
    gap: 10px;
`,qg=H.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Jg=H.button`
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
`,Yg=H.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,Xg=H.div`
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
`,Zg=H.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Qg=H.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,$g=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,e_=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,t_=H.button`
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
`,n_=H.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,r_=H.div`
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
`,i_=H.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function a_(){if(!V.available)return[];try{return(await Sn.readBlock(`/history`)).rows.map(e=>{let t=s_(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await V.request(`fs.history.list`)).entries}}async function o_(e){return V.available?(await V.request(`fs.history.undoTo`,{id:e})).ok:!1}function s_(e){return typeof e==`string`?e:``}function c_({open:e,onOpenChange:t,shortcut:r=``}){let i=B(),[a,o]=(0,X.useState)([]),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=t,d=()=>void a_().then(o,()=>o([]));(0,X.useEffect)(()=>{if(!e)return;let t=()=>{document.hidden||d()};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[e]),Me(l,()=>u(!1),{enabled:e});let f=async e=>{c(!0);try{await o_(e),d()}finally{c(!1)}};return(0,Q.jsxs)(d_,{ref:l,children:[(0,Q.jsx)(Ve,{$active:e,"data-shortcut":r||void 0,onClick:()=>u(!e),title:i(`history`),type:`button`,children:(0,Q.jsx)(Ut,{size:14})}),e&&(0,Q.jsxs)(be,{$maxHeight:`440px`,$width:`390px`,children:[(0,Q.jsxs)(Se,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)(Ut,{size:12}),i(`history`)]}),(0,Q.jsx)(ke,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),a.length===0?(0,Q.jsx)(y_,{children:i(`no_operations_yet`)}):(0,Q.jsx)(je,{children:a.map(e=>(0,Q.jsxs)(f_,{children:[(0,Q.jsxs)(p_,{children:[(0,Q.jsxs)(m_,{children:[(0,Q.jsx)(u_,{label:e.label}),l_(i,e.label)]}),(0,Q.jsx)(h_,{children:n(e.at)})]}),e.paths.length>0&&(0,Q.jsxs)(g_,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,Q.jsx)(__,{children:(0,Q.jsx)(v_,{disabled:!e.applied||!e.restorable||s,onClick:()=>void f(e.id),type:`button`,children:i(`undo`)})})]},e.id))})]})]})}function l_(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function u_({label:e}){return e.startsWith(`delete`)?(0,Q.jsx)(ot,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,Q.jsx)(pt,{size:13}):e.startsWith(`rename`)?(0,Q.jsx)(dn,{size:13}):e.startsWith(`compress`)?(0,Q.jsx)(un,{size:13}):e.startsWith(`new`)?(0,Q.jsx)(_t,{size:13}):(0,Q.jsx)(Et,{size:13})}var d_=H.div`
    position: relative;
    display: flex;
`,f_=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,p_=H.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,m_=H.span`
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
`,h_=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,g_=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,__=H.div`
    display: flex;
    justify-content: flex-end;
`,v_=H(Fe)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,y_=H.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,b_=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(b_||{}),x_=[0,1],S_=[1,0],C_=[2,3],w_=[3,2],T_={L:x_,M:S_,Q:C_,H:w_},E_=/^\d*$/,D_=/^[A-Z0-9 $%*+./:-]*$/,O_=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,k_=1,A_=40,j_=3,M_=3,N_=40,P_=10,F_=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],I_=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],L_=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<k_||e>A_)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,b_.Timing),this.setFunctionModule(e,6,e%2==0,b_.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,z_(r,e));this.setFunctionModule(8,7,z_(r,6)),this.setFunctionModule(8,8,z_(r,7)),this.setFunctionModule(7,8,z_(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,z_(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,z_(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,z_(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=z_(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,b_.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,b_.Alignment)}setFunctionModule(e,t,n,r=b_.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==ev(t,n))throw RangeError(`Invalid argument`);let r=I_[n[0]][t],i=F_[n[0]][t],a=Math.floor($_(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=tv(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=nv(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor($_(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=z_(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=j_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*N_),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*N_}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=j_:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*N_),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*N_}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=M_)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*P_,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function R_(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function z_(e,t){return!!(e>>>t&1)}var B_=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},V_=[1,10,12,14],H_=[2,9,11,13],U_=[4,8,16,16];function W_(e,t){return e[Math.floor((t+7)/17)+1]}function G_(e){let t=[];for(let n of e)R_(n,8,t);return new B_(U_,e.length,t)}function K_(e){if(!Y_(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);R_(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new B_(V_,e.length,t)}function q_(e){if(!X_(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=O_.indexOf(e.charAt(n))*45;r+=O_.indexOf(e.charAt(n+1)),R_(r,11,t)}return n<e.length&&R_(O_.indexOf(e.charAt(n)),6,t),new B_(H_,e.length,t)}function J_(e){return e===``?[]:Y_(e)?[K_(e)]:X_(e)?[q_(e)]:[G_(Q_(e))]}function Y_(e){return E_.test(e)}function X_(e){return D_.test(e)}function Z_(e,t){let n=0;for(let r of e){let e=W_(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Q_(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function $_(e){if(e<k_||e>A_)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function ev(e,t){return Math.floor($_(e)/8)-F_[t[0]][e]*I_[t[0]][e]}function tv(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=rv(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=rv(n,2)}return t}function nv(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=rv(t,e))}return n}function rv(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function iv(e,t,n=1,r=40,i=-1,a=!0){if(!(k_<=n&&n<=r&&r<=A_)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=ev(o,t)*8,i=Z_(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[S_,C_,w_])a&&s<=ev(o,e)*8&&(t=e);let c=[];for(let t of e){R_(t.mode[0],4,c),R_(t.numChars,W_(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=ev(o,t)*8;R_(0,Math.min(4,l-c.length),c),R_(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)R_(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new L_(o,t,u,i)}function av(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?J_(e):Array.isArray(e)?[G_(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=iv(c,T_[n],i,a,o,r),u=ov({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function ov(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=b_.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function sv(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function cv(e,t={}){let n=av(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${sv(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${sv(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function lv({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=B(),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(!1),l=(0,X.useRef)(null),u=n;(0,X.useEffect)(()=>{let e=()=>{document.hidden||fi().then(o,()=>void 0)};e();let n=window.setInterval(e,t?2500:5e3);return document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(n),document.removeEventListener(`visibilitychange`,e)}},[t]),Me(l,()=>u(!1),{enabled:t});let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>M(t.path,e))??!1;return(0,Q.jsxs)(uv,{ref:l,children:[(0,Q.jsxs)(dv,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,Q.jsx)(et,{size:15}),a&&a.shares.length>0&&(0,Q.jsx)(Vg,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,Q.jsxs)(be,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,Q.jsxs)(Se,{children:[(0,Q.jsxs)(me,{children:[(0,Q.jsx)($e,{size:12}),i(`share`)]}),(0,Q.jsx)(ke,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsxs)(je,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,Q.jsxs)(fv,{children:[(0,Q.jsx)(St,{size:15}),(0,Q.jsxs)(`span`,{children:[(0,Q.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,Q.jsx)(_v,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,Q.jsx)(vv,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,Q.jsxs)(yv,{children:[(0,Q.jsxs)(bv,{children:[(0,Q.jsx)(xv,{title:e.path,children:e.name}),(0,Q.jsx)(Cv,{disabled:s,onClick:()=>void d(()=>ci(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,Q.jsx)(tt,{size:10})})]}),(0,Q.jsx)(Sv,{title:e.path,children:e.path}),(0,Q.jsxs)(wv,{children:[(0,Q.jsxs)(Tv,{$active:e.mode===`client`,onClick:()=>void d(()=>gi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,Q.jsx)(St,{size:11}),i(`app`)]}),(0,Q.jsxs)(Tv,{$active:e.mode===`web`,onClick:()=>void d(()=>gi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,Q.jsx)(Ye,{size:11}),i(`web`)]})]})]},e.id)),(0,Q.jsxs)(Ev,{disabled:s||e.length===0||f,onClick:()=>void d(()=>pi(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,Q.jsx)(_t,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,Q.jsxs)(Dv,{children:[(0,Q.jsxs)(Ov,{children:[(0,Q.jsx)(Ye,{size:12}),i(`browser_access`)]}),(0,Q.jsxs)(mv,{children:[(0,Q.jsx)(hv,{children:a.urls.map(e=>(0,Q.jsx)(kv,{onClick:()=>void ct(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,Q.jsx)(pv,{value:a.preferredUrl})]}),(0,Q.jsx)(_v,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var uv=H.div`
    position: relative;
    display: flex;
`,dv=H(Ve)`
    position: relative;
`,fv=H.div`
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
`;function pv({value:e}){let t=B(),n=(0,X.useMemo)(()=>cv(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,Q.jsx)(gv,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var mv=H.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,hv=H.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,gv=H.div`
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
`,_v=H.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,vv=H.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,yv=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${on}
`,bv=H.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,xv=H.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sv=H.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cv=H.button`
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
`,wv=H.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,Tv=H.button`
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
`,Ev=H.button`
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
`,Dv=H.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,Ov=H.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,kv=H.button`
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
`,Av=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),jv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),Mv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,Q.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),Nv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,Q.jsx)(`path`,{d:`M2 5h6`})}),Pv=e=>(0,Q.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,Q.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),Fv=e=>(0,Q.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,Q.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,Q.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function Iv({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:x,onToggleSplit:S,details:C,canDetails:w,onToggleDetails:T,shortcuts:E,currentFolder:ee,groups:D=[],selectedTabs:O,onToggleGroup:te,onTabContextMenu:ne,onGroupContextMenu:re,onTabSelect:ie,onReorderGroup:ae,onReorderToEnd:oe,onReorderGroupToEnd:k,savedGroups:se=[],onRestoreSavedGroup:A,onOpenHistory:ce}){let j=B(),M=sn(),le=U(),[ue,de]=(0,X.useState)({left:!1,right:!1}),[N,fe]=(0,X.useState)(null),[pe,me]=(0,X.useState)(null),[he,ge]=(0,X.useState)(null),[_e,P]=(0,X.useState)(null),[ve,ye]=(0,X.useState)(`before`),[be,xe]=(0,X.useState)(null),[Se,F]=(0,X.useState)(null),we=(0,X.useRef)(null),Te=(0,X.useRef)(null),Ee=(0,X.useRef)(null),De=e.find(e=>e.id===t)?.kind,Oe=De===`files`||De===`recycle`||De===`gallery`,ke=(0,X.useCallback)(()=>{let e=Te.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;de(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,X.useEffect)(()=>{ke();let e=Te.current;if(!e)return;let t=new ResizeObserver(ke);return t.observe(e),()=>t.disconnect()},[ke,e.length]),(0,X.useEffect)(()=>()=>{we.current&&window.clearTimeout(we.current.timer)},[]),(0,X.useEffect)(()=>{Ee.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let Ae=e=>Te.current?.scrollBy({left:e,behavior:`smooth`}),je=()=>{we.current&&window.clearTimeout(we.current.timer),we.current=null,P(null)},Me=(0,X.useRef)(void 0),Ne=()=>{window.clearTimeout(Me.current),Me.current=void 0,ge(null)},Pe=()=>{be||(window.clearTimeout(Me.current),Me.current=window.setTimeout(()=>ge(null),160))},I=()=>{window.clearTimeout(Me.current),Me.current=void 0},Fe=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ge({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,X.useEffect)(()=>()=>window.clearTimeout(Me.current),[]),(0,X.useEffect)(()=>{he&&!D.find(e=>e.id===he.id)?.collapsed&&ge(null)},[D,he]);let Ie=e=>e.groupId?D.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=Ie(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,Q.jsxs)($v,{$active:e.id===t,$dragging:N===e.id,$dropTarget:_e===e.id,$dropAfter:ve===`after`,$pinned:!!e.pinned,$selected:O?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!Zc(t.dataTransfer)||!Lv(e)||(t.preventDefault(),we.current?.id===e.id))return;je(),P(e.id);let n=window.setTimeout(()=>{i(e.id),we.current=null},500);we.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(we.current?.id===e.id||_e===e.id)&&je()},onDragEnd:()=>{fe(null),je()},onDragOver:t=>{if(pe||N){if(e.id!==N&&e.groupId!==pe){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(_e!==e.id||ve!==r)&&(P(e.id),ye(r))}t.preventDefault()}else Zc(t.dataTransfer)&&Lv(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>fe(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(pe)ae?.(pe,e.id,r),me(null);else if(N)s(N,e.id,r,e.groupId??null);else if(Lv(e)&&Zc(t.dataTransfer)){let{paths:n,move:r}=Qc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}fe(null),je()},onClick:t=>{ie?ie(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ne?.(e.id,t.clientX,t.clientY)},ref:e.id===t?Ee:void 0,title:e.path||e.title,type:`button`,children:[(0,Q.jsx)(Rv,{tab:e}),!e.pinned&&(0,Q.jsx)(ey,{children:e.title}),!e.pinned&&e.partner&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ty,{children:`|`}),(0,Q.jsx)(zv,{place:e.partner.place}),(0,Q.jsx)(ey,{children:e.partner.title})]}),!e.pinned&&(0,Q.jsx)(ny,{"data-shortcut":Jr(E.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:j(`close_tab`),children:(0,Q.jsx)(Mv,{})})]},e.id),Be={onDragOver:e=>{(N||pe)&&e.preventDefault()},onDrop:e=>{(N||pe)&&(e.preventDefault(),pe?(k?.(pe),me(null)):N&&(oe?.(N),fe(null),je()))}};return(0,Q.jsxs)(Bv,{children:[(0,Q.jsx)(Vv,{children:(0,Q.jsx)(St,{size:19})}),(0,Q.jsxs)(Hv,{children:[ue.left&&(0,Q.jsx)(Qv,{onClick:()=>Ae(-180),title:j(`scroll_tabs_left`),type:`button`,children:(0,Q.jsx)(Av,{})}),(0,Q.jsx)(Uv,{"data-scrollbar":`none`,onScroll:ke,onWheel:e=>{let t=Te.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Te,children:Le.map(t=>t.kind===`group`?(0,Q.jsxs)(Wv,{$color:t.group.color,children:[(0,Q.jsxs)(Gv,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{Ne(),te?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),Ne(),re?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>me(null),onDragOver:e=>{(pe&&pe!==t.group.id||N)&&e.preventDefault()},onDragStart:e=>{me(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(pe){if(pe===t.group.id)return;n.preventDefault(),o&&ae?.(pe,o.id,a),me(null)}else N&&!r.some(e=>e.id===N)&&(n.preventDefault(),o&&s(N,o.id,a,t.group.id),fe(null))},onPointerEnter:e=>Fe(t.group,e.currentTarget),onPointerLeave:Pe,title:t.group.collapsed?j(`expand_group`):j(`collapse_group`),type:`button`,children:[(0,Q.jsx)(Kv,{style:{background:t.group.color}}),(0,Q.jsx)(qv,{children:t.group.name}),(0,Q.jsx)(Jv,{children:t.group.count}),(0,Q.jsx)(Yv,{$collapsed:t.group.collapsed,children:(0,Q.jsx)(jv,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),ue.right&&(0,Q.jsx)(Qv,{onClick:()=>Ae(180),title:j(`scroll_tabs_right`),type:`button`,children:(0,Q.jsx)(jv,{})}),(0,Q.jsx)(iy,{"data-shortcut":Jr(E.newTab),onClick:o,title:j(`new_tab`),type:`button`,children:(0,Q.jsx)(_t,{size:13})}),(0,Q.jsx)(ry,{...Be})]}),he&&(()=>{let t=D.find(e=>e.id===he.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,eo.createPortal)((0,Q.jsx)(Xv,{onPointerEnter:I,onPointerLeave:Pe,style:{left:he.left,top:he.top},children:n.map(e=>(0,Q.jsxs)(Zv,{$drop:Se?.id===e.id?Se.after?`after`:`before`:null,$dragging:be===e.id,draggable:!0,onClick:()=>{Ne(),i(e.id)},onDragEnd:()=>{xe(null),F(null)},onDragOver:t=>{if(!be||be===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Se?.id!==e.id||Se.after!==r)&&F({id:e.id,after:r}),I()},onDragStart:t=>{xe(e.id),t.dataTransfer.effectAllowed=`move`,I()},onDrop:n=>{if(!be||be===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(be,e.id,n.clientY>r.top+r.height/2,t.id),xe(null),F(null),I()},type:`button`,children:[(0,Q.jsx)(Rv,{tab:e}),(0,Q.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,Q.jsx)(ay,{...le,...Be}),(0,Q.jsxs)(oy,{children:[(0,Q.jsx)(cy,{$active:b,"data-shortcut":Jr(E.splitView),disabled:!x,onClick:S,title:j(b?`close_split_view`:`split_view`),type:`button`,children:(0,Q.jsx)(ft,{size:15})}),(0,Q.jsx)(cy,{$active:C,"data-shortcut":Jr(E.detailsPanel),disabled:!w,onClick:T,title:j(C?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,Q.jsx)(zt,{size:15})}),(0,Q.jsxs)(sy,{$active:v,"data-shortcut":Jr(E.fileTray),onClick:y,title:j(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,Q.jsx)($t,{size:14}),_>0&&(0,Q.jsx)(Vg,{children:_>9?`9+`:_})]}),(0,Q.jsx)(Tg,{tabs:e,groups:D,savedGroups:se,onSelect:e=>i(e),onRestoreGroup:e=>A?.(e),onOpenHistory:e=>ce?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,Q.jsx)(vg,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Jr(E.closedTabsPanel)}),(0,Q.jsx)(c_,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Jr(E.historyPanel)}),(0,Q.jsx)(lv,{currentFolder:ee,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Jr(E.sharePanel)}),(0,Q.jsx)(Hg,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Jr(E.statusCenter)}),(0,Q.jsx)(Ce,{...l,disabled:!Oe,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Jr(E.viewMenu)}),(0,Q.jsx)(ly,{onClick:M.minimize,title:j(`minimize`),type:`button`,children:(0,Q.jsx)(Nv,{})}),(0,Q.jsx)(ly,{onClick:M.toggleMaximize,title:M.maximized?j(`restore`):j(`maximize`),type:`button`,children:M.maximized?(0,Q.jsx)(Fv,{}):(0,Q.jsx)(Pv,{})}),(0,Q.jsx)(uy,{onClick:M.close,title:j(`close`),type:`button`,children:(0,Q.jsx)(Mv,{})})]})]})}function Lv(e){return e.kind===`files`&&(!ne(e.path)||ie(e.path))}function Rv({tab:e}){switch(e.kind){case`home`:return(0,Q.jsx)(nn,{size:13});case`settings`:return(0,Q.jsx)(bt,{size:13});case`recycle`:return(0,Q.jsx)(ot,{size:13});default:return e.archive?(0,Q.jsx)(un,{size:13}):(0,Q.jsx)(zv,{place:e.place})}}function zv({place:e}){return e?(0,Q.jsx)(Js,{place:e,size:13}):(0,Q.jsx)(st,{size:13})}var Bv=H.header`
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
`,Vv=H.span`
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
`,Hv=H.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,Uv=H.div`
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
`,Wv=H.div`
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
`,Gv=H.button`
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
`,Kv=H.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,qv=H.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Jv=H.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Yv=H.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,Xv=H.div`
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
`,Zv=H.button`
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
`,Qv=H.button`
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
`,$v=H.button`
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
`,ey=H.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ty=H.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,ny=H.span`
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
`,ry=H.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,iy=H.button`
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
`,ay=H.div`
    flex: 1;
    min-width: 28px;
`,oy=H.div`
    display: flex;
    flex-shrink: 0;
`,sy=H.button`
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
`,cy=H.button`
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
`,ly=H.button`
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
`,uy=H(ly)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function dy(){let[e,t]=(0,X.useState)(null),n=(0,X.useRef)(null),r=(0,X.useRef)(void 0);return(0,X.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,eo.createPortal)((0,Q.jsx)(fy,{tooltip:e}),document.body):null}function fy({tooltip:e}){let t=(0,X.useRef)(null),[n,r]=(0,X.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,X.useState)(()=>e.bottom+6);return(0,X.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,Q.jsxs)(py,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,Q.jsx)(my,{children:e.text}),e.shortcut&&(0,Q.jsx)(hy,{children:e.shortcut})]})}var py=H.div`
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
`,my=H.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,hy=H.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,gy=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function _y(e){return`"${e.replaceAll(`"`,``)}"`}function vy(e){let t=document.documentElement.style;for(let n of gy){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${_y(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function yy(){return V.available?(await V.request(`app.fonts`)).fonts??[]:[]}var by=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],xy=`yafm.recycle.columns`,Sy=`yafm.recycle.preview`,Cy=`yafm.recycle.mode`,wy=`yafm.recycle.gridSize`,Ty=`yafm.recycle.iconSize`;function Ey(){let e=Ci(xy),t=by.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function Dy(e){_i(xy,e)}function Oy(){return Ci(Sy)??!0}function ky(e){_i(Sy,e)}function Ay(){return Ci(Cy)===`grid`?`grid`:`list`}function jy(e){_i(Cy,e)}function My(){return yi(wy,148)}function Ny(e){Si(wy,e)}function Py(){return yi(Ty,18)}function Fy(e){Si(Ty,e)}function Iy({deviceName:e,code:t,onAccept:n,onReject:r}){let i=B(),a=(0,X.useRef)(null);return to({onCancel:r,onConfirm:n,initialFocus:a}),(0,eo.createPortal)((0,Q.jsx)(Ii,{$zIndex:4500,children:(0,Q.jsxs)(Ly,{role:`alertdialog`,"aria-modal":`true`,children:[(0,Q.jsxs)(Ry,{children:[(0,Q.jsx)(et,{size:15}),i(`pair_for_sharing`)]}),(0,Q.jsx)(zy,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,Q.jsx)(By,{children:t}),(0,Q.jsx)(Vy,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,Q.jsxs)(Hy,{children:[(0,Q.jsx)(ye,{onClick:r,type:`button`,children:i(`reject`)}),(0,Q.jsx)(Uy,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Ly=H(Fi)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Ry=H(Pi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,zy=H.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,By=H.div`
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
`,Vy=H.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,Hy=H(Y)`
    margin-top: 4px;
`,Uy=H(Re)`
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
`,Wy=new Map;function Gy(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Ky(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function qy(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Gy(e,t);if(r.length===0)return;let i=Wy.get(n);i||(i=new Map,Wy.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Jy(e){Wy.delete(e)}function Yy(e,t){let n=Wy.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Ky(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var Xy=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Zy(e){return e?e instanceof HTMLInputElement?!Xy.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Qy(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Zy(t))return t;return null}function $y(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function eb(e){e.focus(),document.execCommand(`delete`)}function tb(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function nb(){let e=B(),[t,n]=(0,X.useState)(null);if((0,X.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Qy(e.target)??Qy(document.activeElement),r=t?$y(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,Q.jsx)(at,{size:14}),disabled:!t.cuttable,onSelect:()=>{Di(t.text),r&&eb(r)}},{label:e(`copy`),icon:(0,Q.jsx)(pt,{size:14}),disabled:!i,onSelect:()=>void Di(t.text)},{label:e(`paste`),icon:(0,Q.jsx)(It,{size:14}),onSelect:()=>void na().then(e=>{r&&e&&tb(r,e)})}]:[{label:e(`copy`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>void Di(t.text)}];return(0,Q.jsx)(Mi,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var rb=H.button`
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
`,ib=H.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ab=`modulepreload`,ob=function(e){return`/`+e},sb={},cb=function(e){return e.pathname.endsWith(`.css`)},lb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ub=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ob(t,n);let r=s(t),i=cb(r);return lb(sb,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ab,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},db=(0,X.lazy)(()=>ub(()=>import(`./OverviewView-BVkSjtA_.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),fb=(0,X.lazy)(()=>ub(()=>import(`./SettingsView-Dv4vGjnS.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),pb=(0,X.lazy)(()=>ub(()=>import(`./GalleryView-_4CcN3t-.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),mb=(0,X.lazy)(()=>ub(()=>import(`./RecycleView-DRnmu8xz.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),hb=(0,X.lazy)(()=>ub(()=>import(`./HistoryView-qX_pNNyr.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),gb=0,_b=new Set;function vb(e){_b.add(e),V.send({type:`app.navigate.done`,payload:{path:e}})}var yb=20,bb=5e3,xb=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],Sb=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function Cb(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var wb=4e3,Tb=2e4,Eb=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Db(e){return e.history[e.index]??Bf(`home`)}function Ob(e){return Vf(Db(e))??`files`}function kb(e){let t=Db(e);return Vf(t)?``:e.listing?.path||t}function Ab(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||Ob(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function jb(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Mb(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||Gn().iconSize,gridSize:e.view?.gridSize||t.gridSize||Gn().gridSize,sort:e.view?.sort??Gn().sort,sortDescending:e.view?.sortDescending??Gn().sortDescending,columns:t.columns??Gn().columns??[]}}function Nb(e=Bf(`home`)){return gb+=1,{id:`tab-${gb}`,listing:null,loading:!Vf(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Pb(e){let t=We(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function Fb(e){return ne(e)?tr(e):void 0}function Ib(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return g(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:De(n)})}function Lb(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function Rb(e,t,n){if(!e||!M(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>R(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(R(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=R(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(R(e.fullPath));if(!t){o.push(e);continue}let n=Lb(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function zb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Bb(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Vb(){let e=B(),[t,n]=(0,X.useState)(()=>[Nb()]),[r,a]=(0,X.useState)(()=>t[0].id),[s,l]=(0,X.useState)(()=>new Set([t[0].id])),u=(0,X.useRef)(t[0].id),[d,m]=(0,X.useState)([]),[h,_]=(0,X.useState)([]),[v,y]=(0,X.useState)(null),[b,x]=(0,X.useState)(null),[C,w]=(0,X.useState)(null),[T,E]=(0,X.useState)(()=>{let e=yi(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[ee,D]=(0,X.useState)(!1),[O,te]=(0,X.useState)(!1),[re,oe]=(0,X.useState)(!1),k=(0,X.useRef)(null),A=(0,X.useRef)(null),[ce,j]=(0,X.useState)([]),[le,ue]=(0,X.useState)([]),[de,fe]=(0,X.useState)(null),[pe,me]=(0,X.useState)(null),[he,ge]=(0,X.useState)(null),_e=Jt(),P=gr(),[ve,ye]=(0,X.useState)(null);(0,X.useEffect)(()=>(ur(e=>ye(e)),()=>ur(null)),[]),(0,X.useEffect)(()=>{if(!ve)return;let t=null,n=!0;return da(ve.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:fa(e)},()=>void 0),()=>{n=!1,fa(t)}},[ve]);let[be,Se]=(0,X.useState)(wi),[Ce,F]=(0,X.useState)(0),[we,Te]=(0,X.useState)(0),[Ee,De]=(0,X.useState)(0),[Oe,ke]=(0,X.useState)(null),Ae=(0,X.useRef)(0),[je,Me]=(0,X.useState)(wi),[Ne,Pe]=(0,X.useState)(0),[I,Fe]=(0,X.useState)(0),[Ie,Le]=(0,X.useState)(0),[Re,ze]=(0,X.useState)(0),Be=(0,X.useRef)(Re);Be.current=Re;let[Ve,Ue]=(0,X.useState)([]),[Ge,qe]=(0,X.useState)(10),[L,Je]=(0,X.useState)(null),Xe=gt(He(L?.themeMode)),Ze=(0,X.useMemo)(()=>(L?.favorites??[]).map(e=>R(e.path)),[L?.favorites]),[Qe,$e]=(0,X.useState)(0),[z,et]=(0,X.useState)(()=>ii()),[nt,rt]=(0,X.useState)(0),[at,st]=(0,X.useState)(0),[ct,lt]=(0,X.useState)(0),[ut,ft]=(0,X.useState)(!0),[mt,ht]=(0,X.useState)(()=>{let e=yi(`yafm.preview.width`,320);return e>=220?e:320}),[yt,xt]=(0,X.useState)(null),[St,Ct]=(0,X.useState)(null),[wt,Dt]=(0,X.useState)({kind:null,info:null}),[kt,jt]=(0,X.useState)(`primary`),[Nt,Ft]=(0,X.useState)(null),[H,It]=(0,X.useState)(null),[Lt,Rt]=(0,X.useState)(null),[zt,Bt]=(0,X.useState)(null),[Vt,Ht]=(0,X.useState)(null),[Wt,Kt]=(0,X.useState)(null),[Yt,Xt]=(0,X.useState)({primary:0,secondary:0}),[Zt,Qt]=(0,X.useState)({primary:null,secondary:null}),[en,tn]=(0,X.useState)(null),[U,nn]=(0,X.useState)([]),[rn,an]=(0,X.useState)({}),[on,sn]=(0,X.useState)(!1),[cn,W]=(0,X.useState)(null),fn=(0,X.useRef)(null),[mn,gn]=(0,X.useState)(null),[_n,yn]=(0,X.useState)(null),Sn=(0,X.useRef)([]),Dn=(0,X.useRef)([]),[kn,An]=(0,X.useState)([]),[jn,Mn]=(0,X.useState)([]),[Ln,Rn]=(0,X.useState)(!1),[Bn,Hn]=(0,X.useState)(Ey),[Kn,Yn]=(0,X.useState)(Oy),[$n,ir]=(0,X.useState)(Ay),[or,dr]=(0,X.useState)(My),[fr,pr]=(0,X.useState)(Py),mr=(0,X.useCallback)(e=>{Hn(e),Dy(e)},[]),hr=(0,X.useCallback)(e=>{Yn(e),ky(e)},[]),_r=(0,X.useCallback)(e=>{e.mode&&(ir(e.mode),jy(e.mode)),e.gridSize!==void 0&&(dr(e.gridSize),Ny(e.gridSize)),e.iconSize!==void 0&&(pr(e.iconSize),Fy(e.iconSize))},[]),vr=(0,X.useMemo)(()=>Ln?new Set(jn.map(e=>e.path)):new Set,[jn,Ln]),[br,xr]=(0,X.useState)(!1),[Sr,Cr]=(0,X.useState)([]),[wr,Dr]=(0,X.useState)(null),Or=(0,X.useRef)(0),[Mr,Pr]=(0,X.useState)(()=>{let e=Ci(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?jb({x:e.x,y:e.y}):jb({x:Math.max(20,window.innerWidth-340),y:110})}),Fr=(0,X.useCallback)(()=>{Pr(e=>jb(e)),xr(!0)},[]),G=t.find(e=>e.id===r)??t[0],K=Ob(G),Ir=Db(G),Br=kb(G),Vr=K===`files`?G.listing?.parent??i(Br):null,Ur=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Gr=K===`files`&&Ur!==void 0,Kr=ee||O,qr=Ur?kb(Ur):``,Xr=Ur?Ur.listing?.parent??i(qr):null,Qr=Gr&&Ur&&kt===`secondary`?Ur:G,$r=L?.defaultView??Gn(),ei=Mb(Qr,$r);(0,X.useEffect)(()=>{xe(L?.accentColor,L?.secondaryColor,Xe)},[L?.accentColor,L?.secondaryColor,Xe]),(0,X.useEffect)(()=>{vy(L?.fonts)},[L?.fonts]),(0,X.useEffect)(()=>{ae(L?.timeFormat,L?.timeFormatPattern),Ke(L?.relativeTime,L?.relativeTimeWindowMinutes)},[L?.timeFormat,L?.timeFormatPattern,L?.relativeTime,L?.relativeTimeWindowMinutes]),(0,X.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!L?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[L?.backgroundSource]),(0,X.useEffect)(()=>(Nn(e=>new Promise(t=>{Dr({id:++Or.current,prompt:e,resolve:t})})),()=>Nn(null)),[]),(0,X.useEffect)(()=>{jt(`primary`)},[r]),(0,X.useEffect)(()=>{Me(wi),Fe(0),Le(0)},[K]),(0,X.useEffect)(()=>{Fe(0)},[je.query,je.matchCase,je.regex]),(0,X.useEffect)(()=>{Fe(e=>Ie===0?0:Math.min(e,Ie-1))},[Ie]);let ti=ei.columns.includes(`linkCount`),ci=(0,X.useMemo)(()=>{let e={},t=ni(L),n={};for(let[e,t]of Object.entries(L?.placeNames??{}))n[R(e)]=t;for(let t of ce)e[R(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=R(t),i=ce.find(e=>R(e.path)===r);e[r]={name:n[r]??i?.name??(We(t)||t),path:t,kind:`folder`,icon:i?.icon??L?.placeIcons?.[t]??null}}return e},[ce,L]),li=Ff(),di=(0,X.useMemo)(()=>({places:ci,useIcons:L?.systemIcons===!1}),[ci,L?.systemIcons]),fi=L?.defaultView?.showImages??Gn().showImages,pi=L?.defaultView?.imageStripHeight??Gn().imageStripHeight,hi=K===`home`?(0,Q.jsx)(Pt,{size:13}):K===`settings`?(0,Q.jsx)(bt,{size:13}):K===`recycle`?(0,Q.jsx)(ot,{size:13}):K===`gallery`?(0,Q.jsx)(Tt,{size:13}):K===`history`?(0,Q.jsx)(Ut,{size:13}):void 0,gi=be.open&&be.query.length>0,vi=(0,X.useDeferredValue)(be),bi=Qr.listing,[xi,Ti]=(0,X.useState)(!1),[Ei,Di]=(0,X.useState)(null),Oi=(0,X.useRef)(null),ki=(0,X.useRef)(0),Ai=(0,X.useRef)(``),ji=(0,X.useRef)(null),Ni=(0,X.useRef)(0),Pi=(0,X.useRef)(null),Fi=(0,X.useRef)(null),Ii=gi&&(bi?.entries.length??0)>8e3&&!xi&&Vl(),Y=(0,X.useMemo)(()=>{if(!Ii||!bi)return null;let e=[bi.path,bi.signature,di],t=Pi.current,n=t!==null&&e.length===t.shape.length&&e.every((e,n)=>e===t.shape[n]),r=t!==null&&n&&t.entries.length<=bi.entries.length&&(t.entries.length===0||t.entries[0]===bi.entries[0]&&t.entries[t.entries.length-1]===bi.entries[t.entries.length-1]);if(t&&r)return bi.entries.length>t.entries.length&&Il(t.labels,bi.entries,t.entries.length,bi.entries.length,di),t.entries=bi.entries,{labels:t.labels,generation:t.generation,count:bi.entries.length};let i=Fl(bi.entries,di),a=++Ni.current;return Pi.current={shape:e,entries:bi.entries,labels:i,generation:a},{labels:i,generation:a,count:bi.entries.length}},[Ii,bi?.entries,bi?.path,bi?.signature,di]),Li=(0,X.useMemo)(()=>({searching:!0,query:{query:vi.query,matchCase:vi.matchCase,regex:vi.regex},mode:`dim`,sort:`name`,descending:!1,ordered:!1,matchOnly:!0}),[vi.query,vi.matchCase,vi.regex]),Ri=(0,X.useMemo)(()=>El(Li),[Li]),zi=(0,X.useRef)(Y);zi.current=Y,(0,X.useEffect)(()=>{if(!Ii||Oi.current)return;let e=Wl(e=>{e.generation===zi.current?.generation&&e.request===ki.current&&Di({generation:e.generation,request:e.request,specKey:Ai.current,matched:e.matched})},()=>Ti(!0));e?(Oi.current=e,ji.current=null,Di(null)):Ti(!0)},[Ii]),(0,X.useEffect)(()=>{let e=Oi.current;if(!Ii||!e||!Y)return;let t=ji.current;!t||t.generation!==Y.generation?(e.snapshot(Y.generation,{labels:Y.labels}),ji.current={generation:Y.generation,length:Y.count}):t.length<Y.count?(e.append(Y.generation,{labels:Y.labels.slice(t.length,Y.count)}),ji.current={generation:Y.generation,length:Y.count}):t.length>Y.count&&(e.snapshot(Y.generation,{labels:Y.labels}),ji.current={generation:Y.generation,length:Y.count})},[Ii,Y?.generation,Y?.count]),(0,X.useEffect)(()=>{let e=Oi.current;if(!Ii||!e||!Y)return;let t=++ki.current;Ai.current=Ri,e.query(Y.generation,t,Li)},[Ii,Y?.generation,Y?.count,Li,Ri]),(0,X.useEffect)(()=>()=>{Oi.current?.dispose(),Oi.current=null,ji.current=null},[]),(0,X.useEffect)(()=>{gi||(Fi.current=null)},[gi]);let Hi=(0,X.useMemo)(()=>{if(!gi||!bi)return[];let e=bi.entries;if(Ii){let t=Y,n=Ei;if(t&&n&&n.generation===t.generation&&n.specKey===Ri&&n.matched.length===e.length){let r=[];for(let t=0;t<e.length;t++)n.matched[t]===1&&r.push(e[t].fullPath);return Fi.current={entries:e,generation:t.generation,hits:r},r}let r=Fi.current;return r!==null&&Y!==null&&r.generation===Y.generation&&r.entries.length<=e.length&&(r.entries===e||r.entries.length===0||r.entries[0]===e[0]&&r.entries[r.entries.length-1]===e[r.entries.length-1])&&r?r.hits:[]}let t={query:vi.query,matchCase:vi.matchCase,regex:vi.regex},n=[];for(let r of e)Sl(Ml(r,di),t)&&n.push(r.fullPath);return n},[gi,vi,bi,di,Ii,Y,Ri,Ei]);(0,X.useEffect)(()=>{F(0)},[be.query,be.matchCase,be.regex,Qr.listing?.path]);let Ui=Hi.length===0?-1:Math.min(Ce,Hi.length-1);(0,X.useEffect)(()=>{l(e=>e.has(r)?e:new Set([r]))},[r]);let Wi=(0,X.useRef)(null),Gi=(0,X.useRef)(Qr.id);Gi.current=Qr.id;let Ki=Qr.id,qi=Db(Qr);(0,X.useEffect)(()=>{let e=Wi.current;if(!e)return;let t=t=>qy(e,t.target,Gi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Yi=(0,X.useRef)(null);(0,X.useEffect)(()=>{let e=Yi.current;Yi.current={id:Ki,location:qi},e&&e.id===Ki&&e.location!==qi&&Jy(Ki)},[Ki,qi]),(0,X.useEffect)(()=>{let e=Wi.current;if(e)return Yy(e,Ki)},[Ki,qi]);let Zi=(0,X.useCallback)(()=>{Se(e=>({...e,open:!1,query:``})),F(0)},[]),Qi=(0,X.useCallback)(()=>{Se(e=>({...e,open:!0})),Te(e=>e+1)},[]),$i=(0,X.useCallback)(()=>{Me(e=>({...e,open:!0})),Pe(e=>e+1)},[]),ea=(0,X.useCallback)(()=>{Me(wi),Fe(0),Le(0)},[]),ta=(0,X.useCallback)(e=>{Fe(t=>Ie===0?0:(Math.min(t,Ie-1)+e+Ie)%Ie)},[Ie]),na=(0,X.useCallback)(e=>{Se(t=>({...t,open:!0,query:t.open?t.query+e:e})),Te(e=>e+1)},[]),ra=(0,X.useCallback)(e=>{F(t=>Hi.length===0?0:(Math.min(t,Hi.length-1)+e+Hi.length)%Hi.length)},[Hi.length]),Z=(0,X.useRef)({tabs:t,activeId:r,activePane:kt});Z.current={tabs:t,activeId:r,activePane:kt};let ia=(0,X.useRef)(L);ia.current=L;let aa=(0,X.useRef)(!1),oa=(0,X.useRef)([]),sa=(0,X.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),ha=(0,X.useRef)(new Map),ga=(0,X.useCallback)(e=>{let t=(ha.current.get(e)??0)+1;return ha.current.set(e,t),()=>ha.current.get(e)===t},[]),va=(0,X.useRef)(new Map),xa=(0,X.useRef)(new Map),Sa=(0,X.useRef)(new Map),Ca=(0,X.useCallback)((e,t)=>{let n=Sa.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),wa=(0,X.useCallback)(e=>{let t=va.current.get(e.path),n=xa.current.get(e.path),r=Ca(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Ca]),Ta=(0,X.useCallback)((e,t)=>{V.available&&t&&e===Ab(Z.current)&&V.send({type:`fs.focus`,payload:{path:t}})},[]),Ea=(0,X.useCallback)(async(e,t,n)=>{if(!(t&&S(t)))try{let r=(await Xn(t,ti)).listing;if(!n()||!r)return;sa(e,e=>e.loading?{listing:wa({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[ti,sa,wa]),Da=(0,X.useRef)(new Map),Oa=(0,X.useCallback)(async(e,t,n=!1)=>{let r=ga(e);Zi(),Ta(e,t);let a=!n||!Z.current.tabs.find(t=>t.id===e)?.listing,s=!n&&t!==void 0;sa(e,e=>{if(!s)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&M(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{a&&Ea(e,t,r);let i=t&&S(t)?await mi(t,n?Z.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await er(t,!0,ti,Be.current,t?Fb(t):void 0,e,n);if(!r())return;if(i.unchanged){sa(e,()=>({loading:!1}));return}sa(e,e=>({listing:wa(n&&e.listing?Rb(e.listing,i,Mb(e,$r)):i),view:i.view??null,loading:!1,fresh:!1,history:s?e.history.map((t,n)=>n===e.index?i.path:t):e.history,index:e.index})),!n&&!S(i.path)&&vn(i.path).then(()=>$e(e=>e+1))}catch(a){if(!r())return;let s=Z.current.tabs.find(t=>t.id===e),l=t&&t.length>0?t:s?kb(s):``,u=i(l),d=c(a);if(l&&Zn(d)){let i=o(l),a=await Pa(i,!!tr(i));if(a){Wn(i,a),r()&&$(e,t,n);return}}sa(e,e=>({listing:{path:l,parent:u,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:d,...n?{}:{history:[...e.history.slice(0,e.index+1),l],index:e.index+1}}))}},[ga,ti,sa,Ta,Zi,Ea,$r,wa]),$=(0,X.useCallback)((e,t,n=!1)=>{let r=Oa(e,t,n).finally(()=>{Da.current.get(e)===r&&Da.current.delete(e)});return Da.current.set(e,r),r},[Oa]),ka=(0,X.useRef)(new Set),Aa=(0,X.useRef)(new Set),ja=(0,X.useCallback)((e,t,n)=>Aa.current.has(e)?Vi(t,n):t,[]),Na=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||Ob(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||Fa.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ka.current.add(i))try{let i=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);sa(e,a=>{let o=a.listing;if(!o||!M(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Ca(o.path,i.entries)],c=i.total,l=ja(e,s,Mb(t,$r));return c>0&&l.length>=c&&Aa.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ka.current.delete(i)}},[Ca,sa,ja,$r]),Fa=(0,X.useRef)(new Set),Ia=(0,X.useCallback)(async e=>{let t=Z.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&Ob(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&Fa.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await lr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(wb,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Ca(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;sa(e,r=>{let a=r.listing;return!a||!M(a.path,n.path)||a.entries.length!==n.entries.length?{}:(Aa.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{Fa.current.delete(e)}},[Ca,sa]),La=(0,X.useCallback)(async e=>{await Ia(e)},[Ia]),Ra=Qr.id,za=Ob(Qr),Ba=Qr.listing?.entries.length??0,Va=Qr.listing?.total??0;(0,X.useEffect)(()=>{be.open&&be.query.length!==0&&(za!==`files`||Ba>=Va||Ia(Ra))},[be.open,be.query,Ra,za,Ba,Va,Ia]),(0,X.useEffect)(()=>{if(ei.mode!==`grid`||za!==`files`||Ba>=Va||Va>Tb||S(Qr.listing?.path??``))return;let e=window.setTimeout(()=>void Ia(Ra),300);return()=>window.clearTimeout(e)},[ei.mode,Ra,za,Ba,Va,Ia,Qr.listing?.path]);let Ha=(0,X.useCallback)((e,t)=>{let n=Hf(t);n&&(Vf(n)?(Zi(),ga(e),sa(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):$(e,n))},[ga,$,sa,Zi]),Ua=(0,X.useCallback)(async(e,t,n)=>{if(Zi(),Vf(t)){ga(e),sa(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=ga(e);Ta(e,t),sa(e,()=>({index:n,listing:null,loading:!0,error:null}));try{S(t)||Ea(e,t,r);let n=S(t)?await mi(t):await er(t,!0,ti,Be.current,Fb(t),e);if(!r())return;sa(e,()=>({listing:wa(n),view:n.view??null,loading:!1}))}catch(a){if(!r())return;let s=c(a);if(Zn(s)){let i=o(t),a=await Pa(i,!!tr(i));if(a){Wn(i,a),r()&&Ua(e,t,n);return}}sa(e,()=>({listing:{path:t,parent:i(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c(a)}))}},[ga,ti,sa,Ta,Zi,Ea,wa]),Wa=(0,X.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=Z.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...Nb(e??Bf(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Vf(e)&&$(c.id,e),c.id},[$]),Ga=(0,X.useCallback)(e=>{for(let t of Z.current.tabs)Ob(t)===`files`&&M(kb(t),e)&&$(t.id,e,!0)},[$]),Ka=(0,X.useCallback)((e,t)=>{let n=We(t);for(let r of Z.current.tabs)r.listing?.entries.some(t=>M(t.fullPath,e))&&sa(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>M(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[sa]),qa=(0,X.useRef)([]);(0,X.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&ne(t)&&e.add(R(o(t)))}let n=qa.current.filter(t=>!e.has(t));qa.current=[...e],n.length>0&&qn(n)},[t]);let Ja=(0,X.useCallback)((e,t=!1)=>{t?Wa(Bf(e)):Ha(Z.current.activeId,Bf(e))},[Wa,Ha]),Ya=(0,X.useCallback)(()=>{let e=fn.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Xa=(0,X.useCallback)(e=>{let{tabs:t,activeId:r}=Z.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Dn.current.push(Db(e)),Dn.current.length>yb&&Dn.current.shift());s&&An([...Dn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=Nb();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),Qa=(0,X.useCallback)(e=>Xa([e]),[Xa]),$a=(0,X.useCallback)(()=>{let e=Dn.current.pop();if(!e)return;An([...Dn.current]);let t={...Nb(e),fresh:!1};n(e=>[...e,t]),a(t.id),Ob(t)===`files`&&$(t.id,kb(t))},[$]),eo=(0,X.useCallback)(e=>{let t=Dn.current,r=t[e];if(!r)return;t.splice(e,1),An([...t]);let i={...Nb(r),fresh:!1};n(e=>[...e,i]),a(i.id),Ob(i)===`files`&&$(i.id,kb(i))},[$]),to=(0,X.useCallback)(e=>{let t=Z.current.tabs.find(t=>t.id===e);if(!t)return;let r={...Nb(Db(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),Ob(r)===`files`&&$(r.id,kb(r),!0)},[$]),no=(e,t)=>{if(t.ctrlKey||t.metaKey)l(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),u.current=e;else{if(t.shiftKey&&u.current){let t=Z.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(u.current),r=t.indexOf(e);if(n>=0&&r>=0){l(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}l(new Set([e])),u.current=e,a(e)}},ro=(0,X.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),io=(t,n)=>{let r={id:Cb(),name:t.trim()||e(`group`),color:n??xb[d.length%xb.length],collapsed:!1};return m(e=>[...e,r]),r},ao=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},oo=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),co=(e,t)=>m(n=>n.map(n=>n.id===e?{...n,color:t}:n)),lo=e=>{m(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},uo=e=>{m(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},fo=e=>{let t=Z.current.tabs.filter(t=>t.group===e);m(t=>t.filter(t=>t.id!==e)),t.length>0&&Xa(t.map(e=>e.id))},po=e=>{let t=d.find(t=>t.id===e);if(!t)return;let r=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:Cb(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...Nb(Db(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));m(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)Ob(e)===`files`&&$(e.id,kb(e),!0)},mo=e=>{let t=d.find(t=>t.id===e);if(!t)return;let n=Z.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(_(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Db)}]),m(t=>t.filter(t=>t.id!==e)),Xa(n.map(e=>e.id)))},ho=e=>{let t=h[e];if(!t)return;let r={id:Cb(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...Nb(e),fresh:!1,group:r.id}));if(i.length!==0){m(e=>[...e,r]),n(e=>[...e,...i]),_(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(Ob(e)!==`files`)continue;let t=kb(e);$(e.id,t,!0),Vf(t)||vn(t).then(()=>$e(e=>e+1))}}},go=(e,t)=>{if(!h[e]||t.length===0)return;let n=new Set(t),r=Z.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Db);r.length!==0&&(_(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Xa(t))},_o=e=>{let t={...Nb(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),m(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},vo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},yo=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},bo=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},xo=(e,t)=>{let n=b;x(null),n&&(n.kind===`rename-group`?oo(n.group,e):ao(n.tabs,io(e,t).id))},So=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>s.has(e.id)).map(e=>e.id),o=a.includes(n)&&a.length>1?a:[n],c=o.length>1,l=o.every(e=>r.find(t=>t.id===e)?.pinned),u=o.filter(e=>r.find(t=>t.id===e)?.group),f=[{label:e(`new_group`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>x({kind:`new-group`,tabs:o})},...d.map(e=>({label:e.name,icon:(0,Q.jsx)(Wb,{style:{background:e.color}}),checked:o.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>ao(o,e.id)}))];u.length>0&&f.push({label:e(`remove_from_group`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>ao(o,null)}),h.forEach((t,n)=>{f.push({label:`${t.name} (${t.tabs.length})`,icon:(0,Q.jsx)(Gb,{$color:t.color}),onSelect:()=>go(n,o),...n===0?{group:e(`saved_groups`)}:{}})});let p=[];return c||p.push({label:e(`duplicate`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>to(i.id)}),p.push({label:c?`${e(l?`unpin_tabs`:`pin_tabs`)} (${o.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,Q.jsx)(Ot,{size:14}),onSelect:()=>ro(o,!l)}),p.push({label:e(`group`),icon:(0,Q.jsx)($t,{size:16}),children:f,onSelect:()=>void 0}),p.push({label:c?`${e(`close_tabs`)} (${o.length})`:e(`close_tab`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of o)Qa(e)}}),p},wo=(e,t,n)=>{s.has(e)||(l(new Set([e])),u.current=e),y({x:t,y:n,tab:e})},To=t=>{let n=d.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,Q.jsx)(_t,{size:14}),onSelect:()=>_o(n.id)},{label:e(`duplicate_group`),icon:(0,Q.jsx)(pt,{size:14}),onSelect:()=>po(n.id)},{label:e(`save_group`),icon:(0,Q.jsx)(un,{size:14}),onSelect:()=>mo(n.id)},{label:e(`rename_group`),icon:(0,Q.jsx)(dn,{size:14}),separatorBefore:!0,onSelect:()=>x({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,Q.jsx)(dt,{size:12}),onSelect:()=>lo(n.id)},{label:e(`color`),icon:(0,Q.jsx)(qt,{size:16}),children:xb.map((t,r)=>({label:e(Sb[r]),icon:(0,Q.jsx)(Wb,{style:{background:t}}),checked:n.color===t,onSelect:()=>co(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,Q.jsx)(tt,{size:14}),separatorBefore:!0,onSelect:()=>uo(n.id)},{label:e(`delete_group`),icon:(0,Q.jsx)(ot,{size:14}),danger:!0,onSelect:()=>fo(n.id)}]:[]},Eo=(0,X.useCallback)((e,t=!1)=>{t?Wa(e):Ha(Ab(Z.current),e??Bf(`home`))},[Ha,Wa]),Do=(0,X.useCallback)(e=>{let{tabs:t,activeId:n}=Z.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),Oo=(0,X.useCallback)((e,t)=>{Z.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),sa(e,()=>({splitWith:void 0})),jt(`primary`))},[sa]),ko=(0,X.useCallback)(()=>{k.current!==null&&window.clearTimeout(k.current),k.current=null,A.current=null,te(!1)},[]),Ao=(0,X.useCallback)(()=>{let e=A.current;ko(),e&&Oo(e.hostId,e.paneId)},[ko,Oo]);(0,X.useEffect)(()=>()=>{k.current!==null&&window.clearTimeout(k.current),k.current=null,A.current=null},[]),(0,X.useEffect)(()=>{if(!ee)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>D(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[ee]);let jo=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,r=e.find(e=>e.id===t);if(!r||Ob(r)!==`files`)return;if(A.current?.hostId===t){ko(),D(!0);return}A.current&&Ao();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(At()){Oo(t,i.id);return}A.current={hostId:t,paneId:i.id},te(!0),k.current=window.setTimeout(()=>{k.current=null,A.current=null,Oo(t,i.id),te(!1)},200);return}let a=kb(r),o={...Nb(a),hidden:!0};te(!1),D(!At()),n(e=>[...e,o]),sa(t,()=>({splitWith:o.id})),$(o.id,a),jt(`primary`)},[ko,Ao,$,sa,Oo]),Mo=(0,X.useCallback)(e=>{ht(e)},[]),No=(0,X.useCallback)(e=>{Si(`yafm.preview.width`,e)},[]),Po=(0,X.useCallback)((e,t,n)=>Dt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),Fo=(0,X.useCallback)((e,t)=>Po(`gallery`,e,t),[Po]),Io=(0,X.useCallback)((e,t)=>Po(`recycle`,e,t),[Po]),Lo=(0,X.useCallback)(e=>yn({tabId:r,kind:K,text:e}),[r,K]),Ro=Gr?kt===`secondary`?St??yt:yt??St:yt,zo=Gr&&kt===`secondary`?Yt.secondary:Yt.primary,Bo=K===`files`?Ro:wt.kind===K?wt.info:null,Vo=K===`files`?zo>1?g(e,zo,`k_1_item_selected`,`count_items_selected`):void 0:wt.kind===K?wt.note:void 0,Ho=(0,X.useMemo)(()=>K===`files`&&G.listing?Ib(e,G.listing):_n?.tabId===r&&_n.kind===K?_n.text:``,[K,G.listing,r,e,_n]),Uo=K===`files`?G.listing?.git??null:null,Wo=de&&de.platform!==`web`?de:null,Go=!Wo&&!V.available,Ko=(0,X.useRef)(null),qo=e=>{e.preventDefault();let t=Ko.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);oe(!0);let r=0,i=-1,a=!1,o=()=>{r=0,i>=0&&E(i)},s=e=>{i=Math.min(Math.max((e.clientX-t.left)/n,.2),.8),a=!0,r===0&&(r=requestAnimationFrame(o))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),r!==0&&(cancelAnimationFrame(r),r=0),a&&i>=0&&(E(i),Si(`yafm.split.ratio`,i)),oe(!1)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},Jo=(e,t,n)=>{t&&Ft({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Yo=(0,X.useCallback)((e,t)=>{Xt(n=>n[e]===t?n:{...n,[e]:t})},[]),Xo=(0,X.useCallback)(e=>Yo(`primary`,e),[Yo]),Zo=(0,X.useCallback)(e=>Yo(`secondary`,e),[Yo]);(0,X.useEffect)(()=>{K!==`files`&&Xt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let Qo=(e,t)=>{Yt[e]!==0&&Qt(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},$o=async(e,t=!1)=>{let n=Nt;if(Ft(null),!n)return;let r=e===null?await kr(n.directory,t):await Ar(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Zi(),tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},es=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ab(Z.current));t&&t.index>0&&Ua(t.id,t.history[t.index-1],t.index-1)},[Ua]),ts=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ab(Z.current));t&&t.index<t.history.length-1&&Ua(t.id,t.history[t.index+1],t.index+1)},[Ua]),ns=(0,X.useCallback)(()=>{let{tabs:e}=Z.current,t=e.find(e=>e.id===Ab(Z.current));t&&Ob(t)===`files`&&t.listing?.parent&&Eo(t.listing.parent)},[Eo]),rs=(0,X.useRef)(null),is=(0,X.useCallback)(()=>{for(let e of Z.current.tabs)e.listing&&$(e.id,e.listing.path,!0)},[$]),as=(0,X.useCallback)(e=>{e.length!==0&&(Cr(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Fr())},[Fr]),os=(0,X.useCallback)(async e=>{let t=await zr(e);t.length!==0&&as(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[as]),ss=(0,X.useCallback)(e=>{let t=new Set(e);Cr(e=>e.filter(e=>!t.has(e.path)))},[]),cs=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=await zr(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>R(e.path))),i=n.filter(e=>!r.has(R(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Je(a),await nr(a),rt(e=>e+1)},[]),ls=(0,X.useCallback)(async e=>{let t=ia.current;if(!t)return;let n=new Set(e.map(R)),r=(t.favorites??[]).filter(e=>!n.has(R(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Je(i),await nr(i),rt(e=>e+1)},[]),us=(0,X.useCallback)(()=>Cr([]),[]),ds=(0,X.useRef)(-1),fs=(0,X.useCallback)(e=>{Mn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Rn(e.move),e.entries.length>0&&Fr()},[Fr]),ps=(0,X.useCallback)(async()=>{if(V.available)try{let e=await Er();ds.current=e.sequence,fs(e)}catch{}},[fs]),ms=(0,X.useCallback)(async e=>{e.length!==0&&await jr(e,!1)&&await ps()},[ps]),hs=(0,X.useRef)(Sr);hs.current=Sr;let gs=(0,X.useRef)(br);gs.current=br;let _s=(0,X.useRef)(!1);(0,X.useEffect)(()=>{let e=L?.trayAutoShow??En().trayAutoShow,t=t=>{e&&Zc(t)&&(gs.current||(_s.current=!0),Fr())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{_s.current&&window.setTimeout(()=>{_s.current&&hs.current.length===0&&xr(!1),_s.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Fr,L?.trayAutoShow]),(0,X.useEffect)(()=>{let e=()=>Pr(e=>jb(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let vs=(0,X.useCallback)(async()=>{let e=hs.current;if(e.length>0){let t=await zr(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Cr(e=>e.filter(e=>n.has(e.path)))}await ps()},[ps]),ys=(0,X.useCallback)(()=>{vs(),lt(e=>e+1),is()},[vs,is]),bs=(0,X.useCallback)(e=>{Pr(jb(e))},[]),xs=(0,X.useCallback)(e=>{_i(`yafm.tray.position`,jb(e))},[]),Ss=(0,X.useCallback)(()=>{_s.current=!1,br?xr(!1):Fr()},[Fr,br]),Cs=(0,X.useCallback)(async(t,n,r)=>{let i=await yr(t,n,r);if(i.cancelled)return;if(!i.ok){Ma(i.error??e(`the_files_could_not_be_transferred`));return}r&&ss(t),lt(e=>e+1),is(),ps();let{tabs:a,activeId:o,activePane:s}=Z.current,c=a.find(e=>e.id===Ab({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&M(kb(c),n)&&(Ae.current+=1,ke({directory:n,paths:i.created,token:Ae.current}))},[is,ps,ss]);(0,X.useEffect)(()=>{if(!V.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ca(),t=n&&e.some(e=>{let t=Sn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Sn.current=e,nn(e),t&&sn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),V.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let ws=(0,X.useCallback)(()=>{la().then(()=>ca().then(e=>{Sn.current=e,nn(e)},()=>void 0))},[]),Ts=(0,X.useCallback)(e=>{ua(e)},[]);(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>{pa().then(an,()=>void 0)};return e(),Ji(`fs.busy.changed`,t=>{t?.entries?an(ma(t.entries)):e()})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let e=!0,t=async()=>{if(document.hasFocus()&&!document.hidden)try{let t=await Er();if(!e||t.sequence===ds.current)return;ds.current=t.sequence,fs(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[fs]);let Es=(0,X.useCallback)(async e=>{let t=e?await Nr():await Hr();t.ok?(lt(e=>e+1),is()):t.error&&!t.error.startsWith(`Nothing to`)&&Ma(t.error)},[is]),Ds=(0,X.useRef)(ti);(0,X.useEffect)(()=>{Ds.current!==ti&&(Ds.current=ti,is())},[ti,is]);let Os=(0,X.useCallback)((e,t)=>{let{tabs:n}=Z.current,r=n.find(t=>t.id===e);if(!r||Ob(r)!==`files`)return;let i=kb(r),a=ia.current?.defaultView??Gn(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||Gn().iconSize,gridSize:r.view?.gridSize||a.gridSize||Gn().gridSize,sort:r.view?.sort??Gn().sort,sortDescending:r.view?.sortDescending??Gn().sortDescending,...t};sa(e,()=>({view:o})),rs.current!==null&&window.clearTimeout(rs.current),rs.current=window.setTimeout(()=>{rs.current=null,Cn(i,o)},250)},[sa]),As=(0,X.useCallback)(e=>{Os(Ab(Z.current),e)},[Os]),js=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),columns:e}};Je(n),nr(n)},[]),Ms=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),showImages:e}};Je(n),nr(n)},[]),Ns=(0,X.useCallback)(e=>{let t=ia.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??Gn(),imageStripHeight:e}};Je(n),nr(n)},[]),Ps=(0,X.useCallback)(e=>{let t=ia.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??Gn(),gridSize:e.gridSize}};Je(n),nr(n)},[]),Fs=(0,X.useCallback)((e,t,n,r)=>{let i=Z.current.tabs.find(t=>t.id===e);if(!i||Ob(i)!==`files`||!i.listing)return;let a=kb(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));sa(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),wn(a,t,n,r)},[sa]),Is=(0,X.useCallback)((e,t)=>{let n=Z.current.tabs.find(t=>t.id===e);if(!n)return;let r=Mb(n,ia.current?.defaultView??Gn());Os(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),$(e,kb(n),!0)},[Os,$]),Ls=(0,X.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),Rs=(0,X.useCallback)(()=>{Fn().then(j,()=>j([]))},[]),zs=(0,X.useCallback)(e=>{_(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Hf).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...Nb(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),m(l);let u=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),d=s[u].group;if(d&&l.some(e=>e.id===d&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(u=e)}a(s[u].id);let f=s[u];return(Ob(f)===`files`?$(f.id,kb(f),!0):Promise.resolve()).then(()=>{for(let e of s)e!==f&&Ob(e)===`files`&&$(e.id,kb(e),!0)}),!0},[$]),Bs=(0,X.useCallback)(e=>{let t=oa.current;if(oa.current=[],t.length===0)return;let n=t.filter(e=>!_b.has(e));for(let e of t)n.includes(e)||vb(e);if(n.length===0)return;let{tabs:r}=Z.current;if(!e&&r.length===1&&r[0].fresh){Ha(r[0].id,n[0]),vb(n[0]);for(let e of n.slice(1))Wa(e,!0,!1),vb(e);return}let i=n.map(e=>{let t=Wa(e,!0,!1);return vb(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Wa,Ha]),Vs=(0,X.useCallback)(()=>{On().then(e=>{Je(e),qe(e.recentLimit);let t=Zr(e.shortcuts);et(t),ui(Yr(t,`openInNewTab`)),rt(e=>e+1),aa.current||(aa.current=!0,Bs(zs(e)))},()=>{qe(10),aa.current=!0,Bs(!1)})},[Bs,zs]),Hs=(0,X.useCallback)(()=>{cr().then(Ue,()=>Ue([]))},[]),Us=(0,X.useCallback)(()=>{Un().then(ue,()=>ue([]))},[]),Ws=t.filter(e=>!e.hidden),Gs=Ws.map(Db),Ks=Math.max(Ws.findIndex(e=>e.id===r),0),qs=Ws.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Js=d.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:Ws.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),Ys=JSON.stringify([Gs,Ks,qs,Js,h]);(0,X.useEffect)(()=>{if(!L)return;let e=(L.pinnedTabs?.length??0)>0||(L.tabGroups?.length??0)>0||(L.savedTabGroups?.length??0)>0;if(!L.restoreTabs&&!e&&qs.length===0&&Js.length===0&&h.length===0)return;let t=setTimeout(()=>void xn(Gs,Ks,qs,Js,h),700);return()=>clearTimeout(t)},[Ys,L?.restoreTabs]),(0,X.useEffect)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);n&&n.fresh&&Ob(n)===`files`&&$(n.id,kb(n),!0),Rs(),Vs(),Us()},[$,Rs,Vs,Us]),(0,X.useEffect)(()=>{let e=!0,t,n=r=>{Xi().then(i=>{e&&(i.platform===`web`?(fe(e=>e&&e.platform!==`web`?e:i),t=window.setTimeout(()=>n(r+1),bb)):fe(i))},()=>{if(!e)return;let i=Math.min(300*2**Math.min(r,4),bb);t=window.setTimeout(()=>n(r+1),i)})};return n(0),()=>{e=!1,t!==void 0&&window.clearTimeout(t)}},[]),(0,X.useEffect)(()=>{if(it().then(me,()=>me(null)),V.available)return Ji(`update.checked`,()=>{it().then(me,()=>me(null))})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let t=Ji(`share.pair.request`,e=>{e.requestId&&e.code&&w({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Ji(`share.pair.code`,t=>{t.code&&Ma(e(`pairing_code_code`,{code:t.code}))}),r=Ji(`share.pair.result`,t=>{t.ok===!1&&Ma(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,X.useEffect)(()=>{let e=setInterval(()=>{document.hidden||Us()},3e4);return()=>clearInterval(e)},[Us]),(0,X.useEffect)(()=>{K===`home`&&(Hs(),Us())},[K,G.id,Hs,Us]),(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Tn(t).then(e=>{Object.keys(e).length!==0&&(Bb(Sa.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,X.useEffect)(()=>{if(!V.available)return;let e=V.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>V.send({type:`app.ready`}),200)});return V.send({type:`app.ready`}),e},[]),(0,X.useEffect)(()=>{if(V.available)return Ji(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=Z.current,r=e.startup===!0;r&&_b.has(t)?vb(t):r&&!aa.current?oa.current.includes(t)||oa.current.push(t):(r&&n.length===1&&n[0].fresh?Ha(n[0].id,t):Vf(t)?Ha(Ab(Z.current),t):Wa(t,!0,!1),r&&vb(t))})},[Ha,Wa]),(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;zn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(zb(va.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(zb(xa.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,X.useEffect)(()=>{let e=e=>{if(ri(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),es();return}if(e.key===`BrowserForward`){e.preventDefault(),ts();return}if(e.key===`Escape`&&be.open){e.preventDefault(),Zi();return}let t=Wr(e);if(J(z,`closeTab`,t)&&(e.preventDefault(),Qa(Ab(Z.current))),J(z,`newTab`,t)&&(e.preventDefault(),Wa()),J(z,`reopenTab`,t)&&(e.preventDefault(),$a()),J(z,`goBack`,t)&&(e.preventDefault(),es()),J(z,`goForward`,t)&&(e.preventDefault(),ts()),J(z,`goUp`,t)&&(e.preventDefault(),ns()),J(z,`find`,t)&&(e.preventDefault(),K===`files`?Qi():$i()),J(z,`location`,t)&&(e.preventDefault(),st(e=>e+1)),J(z,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&Eo(t)}J(z,`iconsView`,t)&&(e.preventDefault(),K===`files`&&As({mode:`grid`})),J(z,`detailsView`,t)&&(e.preventDefault(),K===`files`&&As({mode:`list`})),J(z,`nextTab`,t)&&(e.preventDefault(),Do(1)),J(z,`previousTab`,t)&&(e.preventDefault(),Do(-1)),J(z,`hidden`,t)&&(e.preventDefault(),bn().then(()=>{lt(e=>e+1),is()})),J(z,`undo`,t)&&(e.preventDefault(),Es(!0)),J(z,`redo`,t)&&(e.preventDefault(),Es(!1)),J(z,`statusCenter`,t)&&(e.preventDefault(),W(null),sn(e=>!e)),J(z,`historyPanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`history`?null:`history`)),J(z,`sharePanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`share`?null:`share`)),J(z,`closedTabsPanel`,t)&&(e.preventDefault(),sn(!1),W(e=>e===`closedTabs`?null:`closedTabs`)),J(z,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(sn(!1),W(e=>e===`view`?null:`view`))),J(z,`fileTray`,t)&&(e.preventDefault(),Ss()),J(z,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&ft(e=>!e)),J(z,`overview`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`home`)),J(z,`recycleBin`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`recycle`)),J(z,`gallery`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`gallery`)),J(z,`settings`,t)&&(e.preventDefault(),W(null),sn(!1),Ja(`settings`)),J(z,`sidebar`,t)&&(e.preventDefault(),Ya()),J(z,`splitView`,t)?(e.preventDefault(),jo()):Object.keys(z).some(e=>e!==`openInNewTab`&&J(z,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),na(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,K,be.open,Qa,$a,Wa,es,ts,ns,Qi,$i,Zi,na,As,Do,Eo,ce,is,Es,jo,Ja,Ya,Ss]),(0,X.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),es()):(e.button===4||e.button===9)&&(e.preventDefault(),ts())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[es,ts]),(0,X.useEffect)(()=>{if(V.available)return Ji(`app.navigation`,e=>{switch(e?.direction){case`back`:es();break;case`forward`:ts()}})},[es,ts]);let Xs=(0,X.useMemo)(()=>{let e=new Set;for(let n of t){if(Ob(n)!==`files`)continue;let t=kb(n);if(t&&!S(t)){if(ne(t)){let n=i(o(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),Zs=Xs.join(`\0`);(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>V.send({type:`fs.watch`,payload:{paths:Xs,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[Zs,r]);let Qs=Ob(Qr)===`files`?kb(Qr):``;(0,X.useEffect)(()=>{V.available&&V.send({type:`fs.focus`,payload:{path:Qs||null}})},[Qs]);let $s=(0,X.useCallback)(()=>{let{tabs:e,activeId:t}=Z.current,n=e.find(e=>e.id===t);if(!n||Ob(n)!==`files`||n.loading)return;let r=kb(n);r&&$(n.id,r,!0)},[$]),ec=(0,X.useRef)(new Map),tc=(0,X.useRef)(r);(0,X.useEffect)(()=>{if(tc.current===r)return;tc.current=r;let e=Date.now();e-(ec.current.get(r)??0)<1e3||(ec.current.set(r,e),$s())},[r,$s]),(0,X.useEffect)(()=>{if(!V.available)return;let e=()=>{document.visibilityState===`visible`&&$s()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[$s]),(0,X.useEffect)(()=>{if(!V.available)return;let e=e=>{if(document.hidden)return;let{tabs:t,activeId:n}=Z.current;for(let r of t){if(Ob(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=kb(r);t&&S(t)&&$(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[$]);let nc=(0,X.useCallback)((e,t)=>{let n=!0;for(let r of Z.current.tabs){let i=r.listing;if(Ob(r)!==`files`||!i||!M(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>M(t.fullPath,e.path)))){n=!1;continue}let a=Mb(r,$r);sa(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>M(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(Bi(i,l,a),0,l),(n.total??0)>i.length&&Aa.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[sa,$r]);(0,X.useEffect)(()=>{if(V.available)return Ji(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&nc(t,e.entries))return;let n=Z.current.tabs.filter(e=>Ob(e)===`files`&&M(kb(e),t)),r=Z.current.tabs.filter(e=>{let n=kb(e);return Ob(e)===`files`&&n.length>0&&ne(n)&&M(o(n),t)});if(n.length!==0||r.length!==0){Pn(t);for(let e of r){let n=Z.current.tabs.find(t=>t.id===e.id),r=n?kb(n):``;n&&Ob(n)===`files`&&!n.loading&&ne(r)&&M(o(r),t)&&$(e.id,r,!0)}n.length!==0&&(ar(t),er(t,!0,ti,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=Da.current.get(t);n&&await n;let r=Z.current.tabs.find(e=>e.id===t);r&&Ob(r)===`files`&&r.listing&&M(r.listing.path,e.path)&&sa(t,()=>({listing:wa(Rb(r.listing,e,Mb(r,$r)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[ti,$,sa,nc,$r,wa]);let rc=G.index>0,ic=G.index<G.history.length-1,ac=(e,t)=>{let n=Mb(e,$r),r=e.listing?.path??e.history[e.index]??``,i=ne(r),a=i&&ie(r);return(0,Q.jsx)($l,{platform:de?.platform,busyPaths:rn,confirmDelete:L?.confirmDelete??En().confirmDelete,cutPaths:vr,previewVideoAudio:L?.previewVideoAudio??En().previewVideoAudio,previewVideoAutoplay:L?.previewVideoAutoplay??En().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?xt:Ct,onActivate:()=>jt(t?`primary`:`secondary`),enableShortcuts:!Gr||(t?kt===`primary`:kt===`secondary`),error:e.error,find:e.id===Qr.id?{...be,currentPath:Ui<0?null:Hi[Ui]}:void 0,selectMatchesToken:e.id===Qr.id?Ee:0,selectRequest:e.id===Qr.id?Oe:null,imageStripHeight:pi,listing:e.listing,loading:e.loading,onImageStripHeight:Ns,readOnly:i&&!a||S(e.listing?.path??``),onOpen:(t,n)=>{n?Wa(t):$(e.id,t)},onOpenFile:(t,n)=>{S(t)?si(t).catch(e=>void Ma(c(e))):f(t)?L?.archiveHandler??En().archiveHandler?n?Wa(t):$(e.id,t):sr(t):ne(t)?(async()=>{let e=await In(t,Be.current,Fb(t));if(!e.path&&Zn(e.error)){let n=o(t),r=tr(n);r&&Vn(n);let i=await Pa(n,!!r);i&&(Wn(n,i),e=await In(t,Be.current,i))}e.path?sr(e.path):e.error&&Ma(e.error)})():sr(t)},onRefresh:()=>{let t=e.listing?.path;t&&Ga(t)},onLoadMore:()=>void Na(e.id),onLoadRest:()=>void Ia(e.id),onEnsureComplete:()=>void La(e.id),onRename:Ka,onSelectionCountChange:t?Xo:Zo,onSetTags:(t,n,r)=>Fs(e.id,t,n,r),selectionMenuRequest:t?Zt.primary:Zt.secondary,onSort:t=>Is(e.id,t),onPaste:ys,onClipboardChanged:()=>void ps(),onTransfer:Cs,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),openOnSingleClick:L?.openOnSingleClick??En().openOnSingleClick,pendingRename:en&&t===(kt===`primary`)&&M(en.directory,e.listing?.path??``)?en.path:null,pendingRenameToken:en?.token??0,refreshToken:ct,shortcuts:z,showCheckboxes:L?.showCheckboxes??En().showCheckboxes,showImages:fi,view:n})},oc=be.open&&(0,Q.jsx)(jh,{current:Ui,focusToken:we,matchCase:be.matchCase,mode:be.mode,onClose:Zi,onMatchCase:()=>Se(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Se(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ra(1),onPrevious:()=>ra(-1),onQuery:e=>Se(t=>({...t,query:e})),onRegex:()=>Se(e=>({...e,regex:!e.regex})),query:be.query,regex:be.regex,total:Hi.length,onSelectMatches:Hi.length>0?()=>De(e=>e+1):void 0}),sc=K===`files`&&ne(Br),cc=sc&&ie(Br),lc=sc&&G.listing?.archiveEncrypted===!0,uc=async(e,t,n)=>{let r=o(e),i=await rr(r,t,Be.current,Fb(r),n.deleteAfter,n);if(!i.ok&&Zn(i.error)){let e=tr(r);e&&Vn(r);let a=await Pa(r,!!e);a&&(Wn(r,a),i=await rr(r,t,Be.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},dc=async(e,t)=>{let n=i(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=M(e,Br)?G.listing?.entries??[]:(await er(e,!1,!1,Be.current,Fb(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let a=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${a}${Pb(e)}`:n},fc=async(t,n)=>{let r=[],a=[];for(let{archive:e,target:i}of t){let o=await uc(e,i,n);a.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${We(e)}: ${o.error}`:o.error)}Qn();for(let e of new Set([...t.map(e=>e.target),Br]))Ga(e);let s=[];if(r.length>0&&s.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),a.length>0&&s.push(`${e(`some_inner_archives_were_not_extracted`)}\n${a.join(`
`)}`),s.length>0&&Ma(s.join(`

`)),r.length>0)return;let c=n.deleteAfter&&ne(Br)?t.find(e=>M(o(Br),e.archive)):void 0;if(c){let e=i(c.archive)??Br;sa(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),$(G.id,e,!0)}},pc=async(e,t)=>{let n=e.map(o),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await dc(n[0],`here`):null;if(!t)return;Rt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??L?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await dc(e,t.base);n&&i.push({archive:e,target:n})}await fc(i,r)},mc=async(e,t)=>{await pc([e],t)},hc=async(t,n,r)=>{let i=await q(t,n,r);i.ok?r&&!i.pinned&&Ma(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Ma(i.error??e(`could_not_add_the_shortcut`))},gc=async t=>{await Jn(t)?(se(t),$(G.id,t)):Ma(e(`this_file_could_not_be_opened_as_an_archive`))},_c=async e=>{sc&&await mc(Br,e)},vc=async()=>{sc&&await mc(Br,{base:`choose`})},yc=e=>{let t=Number(e);ze(t),Be.current=t,sc&&$(G.id,Br,!0)},bc=K===`home`&&!!L?.overviewBanner,xc=(0,Q.jsxs)(Jb,{children:[(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goBack),disabled:!rc,onClick:e=>{G.index>0&&ai(e)?Wa(G.history[G.index-1]):es()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goForward),disabled:!ic,onClick:e=>{G.index<G.history.length-1&&ai(e)?Wa(G.history[G.index+1]):ts()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goUp),disabled:K!==`files`||!Vr,onClick:e=>{Vr&&(ai(e)?Wa(Vr):Eo(Vr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Rh,{focusToken:at,icon:hi,label:K===`files`?void 0:e(If[K]),onContextMenu:K===`files`?(e,t,n)=>Ht({x:t,y:n,path:e}):void 0,onNavigate:Eo,path:K===`files`?Br:Ir}),K===`files`&&(!sc||cc)&&(0,Q.jsx)(Xb,{onClick:e=>Jo(e,Br,()=>void $(G.id,Br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.find),onClick:()=>K===`files`?Qi():$i(),title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),K===`files`&&Yt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ib,{}),(0,Q.jsx)(Xb,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]}),(0,Q.jsx)(`span`,{ref:gn,style:{display:`contents`}}),sc&&(0,Q.jsxs)(Zb,{children:[(0,Q.jsx)(ib,{}),lc&&(0,Q.jsxs)(Qb,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,Q.jsx)(Gt,{size:12}),e(`encrypted`)]}),(0,Q.jsx)(Xb,{onClick:()=>void vc(),onContextMenu:e=>{e.preventDefault(),It({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,Q.jsx)(un,{})}),(0,Q.jsx)(p,{icon:(0,Q.jsx)(Ye,{size:15}),onChange:yc,options:Eb.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Eb.find(e=>e.value===String(Re))?.label??`auto`)}`,value:String(Re)})]})]}),Sc=je.open?{...je,index:I}:null,Cc=t=>{let n=Vf(t);return n?e(If[n]):N(t,li)??ba(di,t,Wf(t)||e(`files`))},wc=(0,X.useMemo)(()=>({columns:Bn,gridSize:or,iconSize:fr,mode:$n,sort:`name`,sortDescending:!1}),[Bn,or,fr,$n]),Tc=(0,X.useMemo)(()=>({...ei,columns:[],mode:`grid`}),[ei]),Ec=(0,X.useMemo)(()=>K===`recycle`?{columnList:by,columns:Bn,defaults:Gn(),global:!1,onChange:_r,onColumns:mr,onShowImages:hr,resetSizes:{iconSize:18},resetWidths:!1,showImages:Kn,view:wc}:K===`gallery`?{columnsPanel:!1,defaults:Gn(),listIconSize:!1,modeSwitch:!1,onChange:Ps,view:Tc}:{defaults:Gn(),onChange:As,onColumns:js,onShowImages:Ms,showImages:fi,view:ei},[K,Bn,Kn,wc,mr,hr,_r,Tc,Ps,ei,As,js,fi,Ms]);return(0,Q.jsx)(_a,{value:di,children:(0,Q.jsxs)(Hb,{$rounded:_e,children:[(0,Q.jsx)(ap,{settings:L,theme:Xe}),(0,Q.jsx)(Iv,{activeId:G.id,closedTabs:kn,groups:d.map(e=>({...e,count:Ws.filter(t=>t.group===e.id).length})),selectedTabs:s,onClose:Qa,onGroupContextMenu:(e,t,n)=>y({x:t,y:n,group:e}),onNewTab:()=>Wa(),onReorder:Ls,onReorderGroup:vo,onReorderGroupToEnd:bo,onReorderToEnd:yo,savedGroups:h.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:ho,onOpenHistory:e=>Ja(`history`,e),onRestoreClosed:eo,onTabContextMenu:wo,onTabSelect:no,onToggleGroup:lo,onTransferToTab:Cs,onSelect:a,viewMenu:Ec,tasks:U,onClearTasks:ws,onCancelTask:Ts,activityOpen:on,onActivityOpenChange:sn,panel:cn,onPanelChange:W,trayCount:Sr.length+jn.length,trayVisible:br,onToggleTray:Ss,split:Gr,canSplit:K===`files`,onToggleSplit:jo,details:ut,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>ft(e=>!e),currentFolder:K===`files`&&!S(Br)?Br:``,shortcuts:z,tabs:t.filter(e=>!e.hidden).map(n=>{let r=Ob(n),i=kb(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?kb(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?ya(di,i):void 0,archive:r===`files`&&ne(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?N(i,li)??ba(di,i,We(i)||e(`files`)):e(If[r]),partner:a?{title:N(o,li)??ba(di,o,We(o)||e(`files`)),place:ya(di,o)}:void 0}})}),(0,Q.jsxs)(Ub,{children:[(0,Q.jsx)($h,{activeKind:K,asideRef:fn,currentPath:K===`files`?Ir:``,drives:le,historyVersion:Qe,onNavigate:Eo,onOpenView:Ja,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:Ve,recentLimit:Ge,version:nt}),(0,Q.jsxs)(Kb,{ref:Wi,children:[(0,Q.jsxs)(ix,{children:[(0,Q.jsxs)(ax,{children:[K!==`files`&&(bc?(0,Q.jsx)(Yb,{children:xc}):xc),(0,Q.jsx)(qb,{children:(0,Q.jsxs)(X.Suspense,{fallback:null,children:[K!==`files`&&je.open&&(0,Q.jsx)(jh,{current:I,focusToken:Ne,matchCase:je.matchCase,mode:je.mode,onClose:ea,onMatchCase:()=>Me(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Me(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>ta(1),onPrevious:()=>ta(-1),onQuery:e=>Me(t=>({...t,query:e})),onRegex:()=>Me(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:je.query,regex:je.regex,total:Ie,onSelectMatches:K===`gallery`||K===`recycle`?()=>De(e=>e+1):void 0}),K===`files`?Gr&&Ur?(0,Q.jsxs)(ex,{ref:Ko,children:[(0,Q.jsxs)(tx,{$eased:!re,style:{flex:Kr?1:T},children:[(0,Q.jsxs)($b,{$active:kt===`primary`,onPointerDown:()=>jt(`primary`),children:[(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goBack),disabled:!rc,onClick:e=>{let t=G.index-1;t<0||(ai(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goForward),disabled:!ic,onClick:e=>{let t=G.index+1;t>=G.history.length||(ai(e)?Wa(G.history[t]):Ua(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goUp),disabled:!Vr,onClick:e=>{Vr&&(ai(e)?Wa(Vr):$(G.id,Vr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Rh,{focusToken:kt===`primary`?at:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(G.id,e),path:Br}),(0,Q.jsx)(Xb,{onClick:e=>Jo(e,Br,()=>void $(G.id,Br,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),Yt.primary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ib,{}),(0,Q.jsx)(Xb,{onClick:e=>Qo(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]})]}),ac(G,!0),kt===`primary`&&oc]}),(0,Q.jsx)(nx,{$closing:O,onDoubleClick:()=>E(.5),onPointerDown:qo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,Q.jsxs)(tx,{$eased:!re,$folded:Kr,style:{flex:Kr?0:1-T},children:[(0,Q.jsxs)($b,{$active:kt===`secondary`,onPointerDown:()=>jt(`secondary`),children:[(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goBack),disabled:Ur.index<=0,onClick:e=>{let t=Ur.index-1;t<0||(ai(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index<=0||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`back`}))},title:e(`back`),type:`button`,children:(0,Q.jsx)(hn,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goForward),disabled:Ur.index>=Ur.history.length-1,onClick:e=>{let t=Ur.index+1;t>=Ur.history.length||(ai(e)?Wa(Ur.history[t]):Ua(Ur.id,Ur.history[t],t))},onContextMenu:e=>{Ur.index>=Ur.history.length-1||(e.preventDefault(),Bt({x:e.clientX,y:e.clientY,tab:Ur,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,Q.jsx)(Et,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.goUp),disabled:!Xr,onClick:e=>{Xr&&(ai(e)?Wa(Xr):$(Ur.id,Xr))},title:e(`up_one_level`),type:`button`,children:(0,Q.jsx)(pn,{})}),(0,Q.jsx)(Rh,{focusToken:kt===`secondary`?at:void 0,onContextMenu:(e,t,n)=>Ht({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Wa(e):void $(Ur.id,e),path:qr}),(0,Q.jsx)(Xb,{onClick:e=>Jo(e,qr,()=>void $(Ur.id,qr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,Q.jsx)(_t,{})}),(0,Q.jsx)(Xb,{"data-shortcut":Jr(z.find),onClick:Qi,title:e(`search`),type:`button`,children:(0,Q.jsx)(vt,{})}),Yt.secondary>0&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ib,{}),(0,Q.jsx)(Xb,{onClick:e=>Qo(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,Q.jsx)(ln,{})})]})]}),ac(Ur,!1),kt===`secondary`&&oc]})]}):(0,Q.jsxs)(Q.Fragment,{children:[xc,(0,Q.jsxs)(rx,{children:[ac(G,!0),oc]})]}):K===`home`?(0,Q.jsx)(db,{platform:de?.platform,drives:le,find:Sc,historyVersion:Qe,onSearchMatches:Le,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Us,onHistoryChanged:()=>$e(e=>e+1),onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),settingsVersion:nt,theme:Xe,onOpen:Eo,onLayoutChanged:Vs,onPlacesChanged:j,onRecentCleared:Hs,places:ce,recent:Ve,recentLimit:Ge,visibilityVersion:ct}):K===`settings`?(0,Q.jsx)(fb,{appInfo:de,find:Sc,focusSection:he,onSearchMatches:Le,onSettingsChanged:Vs}):K===`gallery`?(0,Q.jsx)(pb,{platform:de?.platform,toolbarSlot:mn,onStatusChange:Lo,confirmDelete:L?.confirmDelete??En().confirmDelete,find:Sc,onSearchMatches:Le,openOnSingleClick:L?.openOnSingleClick??En().openOnSingleClick,onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),shortcuts:z,showCheckboxes:L?.showCheckboxes??En().showCheckboxes,selectMatchesToken:Ee,onPreviewChange:Fo,view:ei}):K===`history`?(0,Q.jsx)(hb,{onOpen:(e,t)=>t?Wa(e):Eo(e),onStatusChange:Lo,toolbarSlot:mn}):(0,Q.jsx)(mb,{find:Sc,toolbarSlot:mn,columns:Bn,gridSize:or,iconSize:fr,imageStripHeight:pi,mode:$n,onImageStripHeight:Ns,onStatusChange:Lo,onOpenLocation:Eo,onShowDetails:()=>ft(!0),platform:de?.platform,selectMatchesToken:Ee,showPreview:Kn,onPreviewChange:Io})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,Q.jsx)(ks,{emptyNote:e(`nothing_selected`),info:Bo,onWidth:Mo,onWidthCommit:No,open:ut,selectionNote:Vo,videoAudio:L?.previewVideoAudio??En().previewVideoAudio,videoAutoplay:L?.previewVideoAutoplay??En().previewVideoAutoplay,width:mt})]}),(0,Q.jsxs)(ux,{children:[(0,Q.jsx)(`span`,{children:Ho}),(0,Q.jsxs)(ox,{children:[!Go&&(0,Q.jsx)(lf,{}),Uo&&(0,Q.jsx)(xd,{git:Uo}),Wo?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{children:[`v`,Wo.version,` · `,Wo.platform]}),Wo.debug&&(0,Q.jsx)(lx,{children:`debug`}),pe?.available&&(0,Q.jsxs)(sx,{onClick:e=>{ge(`updates`),Ja(`settings`,ai(e))},title:e(`version_version_is_available`,{version:pe.latest}),type:`button`,children:[(0,Q.jsx)(cx,{}),e(`update_available`)]})]}):Go?(0,Q.jsx)(`span`,{children:e(`browser_preview`)}):null]})]})]})]}),(0,Q.jsx)(rl,{clipboardItems:jn,clipboardMove:Ln,currentDirectory:K===`files`?Ir:``,items:Sr,onAdd:e=>void os(e),onClear:us,onClose:()=>xr(!1),onCopyToClipboard:e=>void ms(e),onPosition:bs,onPositionCommit:xs,onRemove:ss,onTransfer:Cs,position:Mr,visible:br}),Nt&&(0,Q.jsx)(Za,{creationOnly:!0,directory:Nt.directory,menu:{x:Nt.x,y:Nt.y,paths:[],background:!0},onClose:()=>Ft(null),onCreateFile:e=>void $o(e),onCreateFolder:e=>void $o(null,e),shortcuts:z}),Vt&&(0,Q.jsx)(Za,{allowCompression:!0,directory:i(Vt.path)??Vt.path,menu:{x:Vt.x,y:Vt.y,paths:[Vt.path]},onAddToTray:e=>void os(e),onAddFavorite:e=>void cs(e),onRemoveFavorite:e=>void ls(e),favoritePaths:Ze,onExtractArchive:(e,t)=>void pc(e,t),onOpenAsArchive:e=>void gc(e),onAddToStartMenu:(e,t,n)=>void hc(e,t,n),onArchiveCreated:e=>{e&&Ga(i(Vt.path)??Vt.path)},onClose:()=>Ht(null),onCompressTo:(e,t)=>Kt({paths:e,name:t}),onCopy:(e,t)=>void jr(e,t),onDelete:e=>void Rr(e,!1).then(()=>Ga(i(Vt.path)??Vt.path)),onOpen:(e,t)=>t?Wa(e):void $(G.id,e),onOpenFile:e=>void sr(e),onPaste:e=>void Tr(e).then(t=>{t.ok&&Ga(e)}),onRefresh:()=>Ga(Vt.path),shortcuts:z,target:{path:Vt.path,isDirectory:!0}}),Wt&&(0,Q.jsx)(so,{initialDirectory:i(Vt?.path??Br)??Br,initialName:Wt.name,onCancel:()=>Kt(null),onCompress:async e=>{let t=await Lr(Wt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Ma(t.error),t.ok)}}),zt&&(0,Q.jsx)(Mi,{items:[{label:Cc(zt.tab.history[zt.tab.index]??``),icon:(0,Q.jsx)(Uf,{location:zt.tab.history[zt.tab.index]??``}),tooltip:zt.tab.history[zt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...zt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>zt.direction===`back`?e<zt.tab.index:e>zt.tab.index).sort((e,t)=>zt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:Cc(e),icon:(0,Q.jsx)(Uf,{location:e}),tooltip:e,onSelect:()=>{let n=zt.tab;Bt(null),Ua(n.id,e,t)}}))],onClose:()=>Bt(null),x:zt.x,y:zt.y}),v&&`tab`in v&&(0,Q.jsx)(Mi,{items:So(v.tab),onClose:()=>y(null),x:v.x,y:v.y}),v&&`group`in v&&(0,Q.jsx)(Mi,{items:To(v.group),onClose:()=>y(null),x:v.x,y:v.y}),b&&(0,Q.jsx)(Co,{colors:b.kind===`new-group`?xb.map((t,n)=>({value:t,label:e(Sb[n])})):void 0,confirmLabel:e(`ok`),initial:b.kind===`rename-group`?b.value:e(`group`),initialColor:b.kind===`new-group`?xb[d.length%xb.length]:void 0,onCancel:()=>x(null),onConfirm:xo,title:b.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,Q.jsx)(nb,{}),H&&(0,Q.jsx)(Mi,{items:[{label:e(`extract_here`),onSelect:()=>void _c({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void _c({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void _c({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void _c({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void _c({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void _c({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void _c({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void _c({base:`choose`})}],onClose:()=>It(null),x:H.x,y:H.y}),Lt&&(0,Q.jsx)(Kf,{count:Lt.count,destination:Lt.destination,inPlace:Lt.inPlace||Lt.deleteAfter,nested:Lt.nested,onCancel:()=>Rt(null),onExtract:e=>{let t=Lt.paths;Rt(null),fc(t.map(t=>({archive:o(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),wr&&(0,Q.jsx)(op,{action:wr.prompt.action,delaySeconds:wr.prompt.delaySeconds,hits:wr.prompt.hits,onCancel:()=>{wr.resolve(!1),Dr(null)},onConfirm:()=>{wr.resolve(!0),Dr(null)},permanent:wr.prompt.permanent},wr.id),(0,Q.jsx)(bp,{}),(0,Q.jsx)(Th,{}),(0,Q.jsx)(wh,{}),P&&(0,Q.jsx)(Dp,{request:P}),ve&&(0,Q.jsx)(Ym,{conflicts:ve.conflicts,move:ve.move,defaultAction:L?.conflictDefaultAction??En().conflictDefaultAction,remember:L?.conflictRememberChoice??En().conflictRememberChoice,onResolve:e=>{ve.resolve(e),ye(null)}}),C&&(0,Q.jsx)(Iy,{code:C.code,deviceName:C.deviceName,onAccept:()=>{oi(C.requestId,!0),w(null)},onReject:()=>{oi(C.requestId,!1),w(null)}}),(0,Q.jsx)(dy,{}),(0,Q.jsx)(Mt,{})]})})}var Hb=H.div`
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
`,Ub=H.div`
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
`,Wb=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Gb=H.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Kb=H.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,qb=H.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${kt}
`,Jb=H.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${wt}
`,Yb=H.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Xb=rb,Zb=H.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Qb=H.span`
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
`,$b=H.div`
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
`,ex=H.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,tx=H.div`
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
`,nx=H.div`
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
`,rx=H.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ix=H.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ax=H.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,ox=H.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,sx=H.button`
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
`,cx=H.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,lx=H.span`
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
`,ux=H.footer`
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
`;async function dx(){return V.available?await V.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=xt()?`dark`:`light`;var fx=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,fx),Le(),I(),window.addEventListener(`pagehide`,Ti),xi();var px=document.getElementById(`root`),mx=new URLSearchParams(window.location.search).get(`picker`),hx=mx===`folder`||mx===`file`||mx===`save`?(0,X.lazy)(()=>ub(()=>import(`./PickerWindow-BvixPF4K.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,gx=hx===null?Promise.resolve(null):dx().catch(()=>null);if(px){let e=e=>{(0,Li.createRoot)(px).render((0,Q.jsx)(X.StrictMode,{children:(0,Q.jsx)(Vt,{children:hx===null?(0,Q.jsx)(Vb,{}):(0,Q.jsx)(X.Suspense,{fallback:null,children:(0,Q.jsx)(hx,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:mx===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:mx===`save`})})})}))};Promise.all([yn().catch(()=>null),gx]).then(([t,n])=>{t!==null&&(ti(t.shortcuts),ae(t.timeFormat,t.timeFormatPattern)),e(n)})}export{Qi as A,bo as C,ya as D,Sa as E,ia as F,sa as I,$i as L,oa as M,ta as N,va as O,ea as P,Ji as R,Js as S,Ma as T,$l as _,yy as a,hc as b,jh as c,Cp as d,bp as f,Vf as g,Gf as h,gy as i,Z as j,ra as k,wh as l,Uf as m,rb as n,$h as o,op as p,ib as r,Rh as s,ub as t,Ym as u,Jc as v,Za as w,oc as x,Fc as y};