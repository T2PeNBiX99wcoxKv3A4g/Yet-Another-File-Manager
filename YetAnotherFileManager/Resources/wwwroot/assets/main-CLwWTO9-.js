const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OverviewView-B5lrLfBk.js","assets/panel-AAnf0LTj.js","assets/files-BA5w9dDB.js","assets/scrollbars-BSfqfeHm.js","assets/scrollbars-BTXygTQ6.css","assets/textSearch-DBinxMzq.js","assets/storage-CKM9shyT.js","assets/share-89aqgbbB.js","assets/grouping-GyRZwLOA.js","assets/operations-DmWIGAWY.js","assets/SettingsView-BRuXi5hb.js","assets/GalleryView-jBBKZcTi.js","assets/RecycleView-Mm29p4wC.js","assets/HistoryView-ClH15RH2.js","assets/PickerWindow--9RSKTEQ.js","assets/dialog-DD1P8tdk.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,Bt as r,C as i,D as a,Dt as o,E as s,Et as c,F as l,Ft as u,G as d,Gt as f,H as p,Ht as m,I as h,It as g,J as _,Jt as v,K as y,Kt as b,L as ee,Lt as x,M as S,Mt as C,N as w,Nt as T,O as te,Ot as E,P as ne,Pt as re,Q as ie,R as ae,Rt as D,S as oe,St as se,T as ce,Tt as le,U as O,Ut as ue,V as k,Vt as de,W as fe,Wt as pe,Y as me,Yt as he,Z as ge,_ as A,_t as _e,a as ve,at as ye,b as be,bt as xe,ct as Se,dt as j,f as M,g as N,gt as Ce,h as we,j as Te,jt as Ee,k as De,kt as Oe,l as ke,lt as Ae,m as je,mt as Me,n as Ne,nt as P,ot as Pe,p as Fe,q as Ie,qt as F,r as I,rt as Le,st as Re,t as ze,tt as Be,u as Ve,v as He,w as Ue,wt as We,xt as Ge,y as Ke,yt as qe,z as Je,zt as L}from"./scrollbars-BSfqfeHm.js";import{$ as Ye,$t as Xe,A as Ze,At as Qe,D as $e,Dt as et,E as tt,Et as R,F as nt,G as rt,H as it,Ht as at,I as ot,It as st,J as ct,K as lt,Mt as ut,O as dt,Ot as ft,P as pt,Pt as mt,Q as ht,Qt as gt,St as _t,Tt as vt,Ut as yt,W as bt,Yt as xt,Z as St,_ as Ct,_n as z,a as wt,an as Tt,at as Et,b as Dt,bt as Ot,c as kt,d as At,f as jt,ft as Mt,g as Nt,gn as Pt,gt as Ft,h as It,ht as Lt,i as Rt,in as zt,jt as Bt,k as Vt,ln as B,lt as Ht,m as Ut,mn as Wt,mt as V,nn as Gt,nt as Kt,o as qt,p as Jt,pn as H,pt as Yt,q as Xt,r as Zt,rn as Qt,rt as $t,s as en,st as tn,t as nn,tn as rn,tt as an,u as on,un as sn,ut as cn,v as ln,vn as un,vt as dn,wt as fn,x as pn,xn as mn,xt as hn,y as gn,z as _n}from"./panel-AAnf0LTj.js";import{$ as vn,C as yn,E as bn,F as xn,G as Sn,H as Cn,I as wn,J as Tn,K as En,L as Dn,M as On,O as kn,U as An,V as jn,Y as Mn,Z as Nn,_ as Pn,at as Fn,b as In,c as Ln,ct as Rn,dt as zn,f as Bn,ft as Vn,g as Hn,gt as Un,h as Wn,i as U,it as Gn,j as Kn,l as qn,lt as Jn,m as Yn,mt as Xn,ot as Zn,p as Qn,pt as $n,rt as er,s as tr,st as nr,tt as rr,u as ir,ut as ar,w as or,x as sr,y as cr}from"./files-BA5w9dDB.js";import{A as W,C as lr,D as ur,E as dr,F as fr,I as pr,L as mr,M as hr,N as gr,O as _r,P as vr,S as yr,T as br,_ as xr,a as Sr,b as Cr,c as wr,d as Tr,f as Er,g as Dr,h as Or,i as kr,j as Ar,k as jr,l as Mr,m as Nr,n as Pr,o as Fr,p as Ir,r as Lr,s as Rr,t as zr,u as Br,v as G,w as K,x as Vr,y as Hr}from"./operations-DmWIGAWY.js";import{B as Ur,C as Wr,D as Gr,F as q,G as Kr,H as qr,I as Jr,K as Yr,L as Xr,N as Zr,P as Qr,R as $r,T as ei,U as ti,V as ni,Z as ri,_ as ii,d as ai,m as oi,o as si,q as ci,r as li,s as ui,t as di,u as fi,w as pi,y as mi,z as J}from"./share-89aqgbbB.js";import{a as hi,c as gi,i as _i,l as vi,n as yi,o as bi,r as xi,s as Si,t as Ci,u as wi}from"./storage-CKM9shyT.js";import{c as Ti,i as Ei,l as Di,n as Oi,r as ki,s as Ai,t as ji}from"./grouping-GyRZwLOA.js";import{i as Mi,n as Ni,r as Pi,t as Fi}from"./dialog-DD1P8tdk.js";var Y=mn(un(),1),Ii=v();function Li(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n<r?-1:+(n>r)}function Ri(e,t,n,r){if(e.isDirectory!==t.isDirectory)return e.isDirectory?-1:1;let i=n===`size`?e.size-t.size:n===`modified`?e.modified-t.modified:n===`created`?e.created-t.created:n===`type`?Li(c(e.name),c(t.name)):Li(e.name,t.name);return i===0&&n!==`name`&&(i=Li(e.name,t.name)),r?-i:i}function zi(e,t,n){let r=0,i=e.length;for(;r<i;){let a=r+i>>1;Ri(e[a],t,n.sort,n.sortDescending)<0?r=a+1:i=a}return r}function Bi(e,t){return[...e].sort((e,n)=>Ri(e,n,t.sort,t.sortDescending))}var Vi=new Map,X=new Map,Hi=new Set,Ui=new Set,Wi=new Map;async function Z(e){if(H.available){if(Hi.has(e))Ui.add(e);else{Hi.add(e);try{let t=X.get(e)??0,n=await H.request(`app.ping.pending`,{type:e,since:t});X.set(e,n.version??t);for(let t of n.items??[]){let n;try{n=JSON.parse(t.json)}catch{continue}for(let t of[...Vi.get(e)??[]])try{t(n)}catch{}}}catch{}finally{Hi.delete(e),Ui.delete(e)&&Z(e)}}}}function Gi(e,t){let n=Vi.get(e);n||(n=new Set,Vi.set(e,n));let r=e=>t(e);return n.add(r),!Wi.has(e)&&H.available&&Wi.set(e,H.on(t=>{t.type===e&&Z(e)})),n.size===1&&Z(e),()=>{n.delete(r),n.size>0||(Vi.delete(e),Wi.get(e)?.(),Wi.delete(e))}}var Ki={managed:0,private:0,workingSet:0,available:0};async function qi(){return H.available?await H.request(`app.memory`):Ki}async function Ji(){return H.available?await H.request(`app.memory.trim`):Ki}async function Yi(){return H.available?(await H.request(`app.memory.webview`)).ok===!0:!1}async function Xi(){H.available&&await H.request(`app.openCrashDumps`)}async function Zi(){return H.available?(await H.request(`clipboard.read`).catch(()=>null))?.text??``:await navigator.clipboard.readText().catch(()=>``)}var Qi={registered:!1,pathMatches:!1,registeredPath:null};async function $i(){return H.available?await H.request(`app.scheme`):Qi}async function ea(e){return H.available?await H.request(`app.scheme.set`,{enabled:e}):Qi}var ta={supported:!1,mode:`none`,active:!1,error:null};async function na(){return H.available?await H.request(`app.startup`):ta}async function Q(e){return H.available?await H.request(`app.startup.set`,{mode:e}):ta}async function ra(){return H.available?(await H.request(`app.tasks`)).tasks:[]}async function ia(){H.available&&await H.request(`app.tasks.clear`)}async function aa(e){return H.available?(await H.request(`app.tasks.cancel`,{id:e})).ok:!1}async function oa(e,t){return H.available?(await H.request(`app.tasks.start`,{kind:e,label:t})).id??null:null}async function sa(e,t=null){H.available&&e&&await H.request(`app.tasks.finish`,{id:e,failed:t!==null,error:t})}async function ca(){return H.available?la((await H.request(`fs.busy`)).entries??[]):{}}function la(e){let t={};for(let n of e)t[x(n.path)]=n.kind;return t}function ua(e,t){let n=x(t);for(;n.length>0;){let t=e[n];if(t)return t;let r=D(n);if(r===null)return null;n=x(r)}return null}var da=(0,Y.createContext)({places:{},useIcons:!1}),fa=da.Provider;function pa(){return(0,Y.useContext)(da)}function ma(e,t){return e.places[x(t)]}function ha(e,t,n){return ma(e,t)?.name||n}var ga={file:`file`,folder:`folder`,text:`text_file`,code:`source_file`,image:`image`,video:`video_2`,audio:`audio`,archive:`archive`,pdf:`pdf`,executable:`application`,font:`font`,database:`database`,config:`configuration`,spreadsheet:`spreadsheet`,presentation:`presentation`,document:`document`};function _a(e,t,n,r){let i=e.toLowerCase();if(i.endsWith(`.lnk`))return r(`shortcut`);if(i.endsWith(`.url`)||i.endsWith(`.website`))return r(`internet_shortcut`);if(n!=null)return r(t?`folder_link`:`symbolic_link`);if(t)return r(`folder`);let a=c(e),o=r(ga[Xr(e)]??`file`);return a.length>1?`${a.slice(1).toUpperCase()} ${o}`:r(`file`)}var va=Date.now(),ya=new Set,ba=null,xa=()=>{va=Date.now();for(let e of ya)e()};function Sa(e){return ya.add(e),ba===null&&(ba=window.setInterval(xa,1e3)),()=>{ya.delete(e),ya.size===0&&ba!==null&&(window.clearInterval(ba),ba=null)}}function Ca(){return va}var $=sn();function wa({value:e}){let t=(0,Y.useSyncExternalStore)(Sa,Ca);return(0,$.jsx)($.Fragment,{children:Ee(e,t)})}var Ta=null,Ea=null;function Da(e){Ta=e}function Oa(e){return Ta?Ta(e):Promise.resolve()}function ka(e){Ea=e}function Aa(e,t=!1){return Ea?Ea(e,t):Promise.resolve(null)}async function ja(e,t){if(!H.available)return{ok:!1,error:`Git is unavailable in the browser preview.`};try{return await H.request(t?`git.unstage`:`git.stage`,{paths:e})}catch(e){return{ok:!1,error:le(e)}}}async function Ma(e,t=0,n=50){if(!H.available)throw Error(`Git is unavailable in the browser preview.`);return await H.request(`git.log`,{path:e,skip:t,limit:n})}async function Na(e,t){if(!H.available)return{ok:!1,message:`Git is unavailable in the browser preview.`};try{return await H.request(e,t)}catch(e){return{ok:!1,message:le(e)}}}async function Pa(e){return await Na(`git.fetch`,{path:e})}async function Fa(e){return await Na(`git.pull`,{path:e})}async function Ia(e){return await Na(`git.push`,{path:e})}async function La(e,t,n){return await Na(`git.commit`,{path:e,message:t,paths:n})}var Ra=[{extension:`.txt`,label:`text_file`},{extension:`.md`,label:`markdown_file`},{extension:`.json`,label:`json_file`},{extension:`.html`,label:`html_file`},{extension:`.css`,label:`css_file`},{extension:`.js`,label:`java_script_file`},{extension:`.ts`,label:`type_script_file`},{extension:`.cs`,label:`c_file`},{extension:`.py`,label:`python_file`},{extension:`.bat`,label:`batch_file`},{extension:`.ps1`,label:`power_shell_file`},{extension:`.csv`,label:`csv_file`},{extension:`.xml`,label:`xml_file`},{extension:`.yml`,label:`yaml_file`}],za=null,Ba=0,Va=new Set;function Ha(){Ba+=1;for(let e of Va)e()}function Ua(e){return Va.add(e),()=>Va.delete(e)}function Wa(){return Ba}function Ga(e){za=e,Ha()}function Ka(){return(0,Y.useSyncExternalStore)(Ua,Wa,Wa),za}function qa({menu:e,directory:t,target:n,targets:r,shortcuts:i,canPaste:a=!1,onClose:o,onOpen:s,onOpenFile:c,onSelectEntry:l,onOpenExternally:u,onRename:d,onDelete:f,onCopy:p,onPaste:m,onCreateFolder:h,onCreateFile:g,creationOnly:_=!1,onRefresh:v,onAddToTray:y,onAddFavorite:b,onRemoveFavorite:ee,favoritePaths:S,onExtractArchive:w,onOpenAsArchive:te,onAddToStartMenu:E,allowCompression:ne=!1,platform:re,onCompressTo:ie,onArchiveCreated:ae,gitEntries:D,gitRepository:oe,onGitChanged:ce,onGitCommit:le}){let O=B(),ue=Ka(),k=C(t),de=new Set((0,Y.useSyncExternalStore)(Mn,An)?.contextMenuHidden??[]),fe=re===`windows`,[pe,me]=(0,Y.useState)({verbs:[],safe:!0,covered:0,total:0,loading:!1}),[he,ge]=(0,Y.useState)({recommended:[],other:[],loading:!1}),[A,_e]=(0,Y.useState)(null),ve=(0,Y.useRef)(0),ye=(0,Y.useRef)(0),be=e?.paths.length===1,xe=e?.background?t?[t]:[]:e?.paths??[],Se=e?.background?t||null:be&&n?.isDirectory?n.path:null;if((0,Y.useEffect)(()=>{if(!e){me({verbs:[],safe:!0,covered:0,total:0,loading:!1}),ge({recommended:[],other:[],loading:!1});return}let t=++ve.current,r=fe&&!k?Pr(xe):null;me(r?{...r,loading:!1}:{verbs:[],safe:!0,covered:0,total:0,loading:fe&&xe.length>0&&!k}),!r&&fe&&xe.length>0&&!k&&Nr(xe).then(e=>{ve.current===t&&me({...e,loading:!1})},()=>{ve.current===t&&me({verbs:[],safe:!0,covered:0,total:0,loading:!1})});let i=++ye.current;!k&&be&&n&&fe?(ge({recommended:[],other:[],loading:!0}),Ir(n.path).then(e=>{ye.current===i&&ge({...e,loading:!1})},()=>{ye.current===i&&ge({recommended:[],other:[],loading:!1})})):ge({recommended:[],other:[],loading:!1})},[e,be,n?.path,n?.isDirectory,xe.length,k]),(0,Y.useEffect)(()=>{if(!e||k||!Se){_e(null);return}let t=!0;return Er(Se).then(e=>{t&&_e(e)},()=>{t&&_e(null)}),()=>{t=!1}},[e,Se,k]),!e)return null;let j=[],M=[],N=()=>_||l?j:Zr(j,de),Ce=new Set((S??[]).map(x)),we=e.background?t?[t]:[]:e.paths,Te=we.length>0&&we.every(e=>Ce.has(x(e))),Ee=(e.background?[]:r??(n?[n]:e.paths.map(e=>({path:e,isDirectory:!1})))).filter(e=>!e.isDirectory&&T(e.path)).map(e=>e.path),De=()=>n?Oe(n.path,n.isDirectory):`Archive`,Oe=(e,t)=>{let n=se(e);if(t)return n||`Archive`;let r=n.lastIndexOf(`.`);return r>0?n.slice(0,r):n||`Archive`},ke=async(e,n=De())=>{let r=await Lr(e,{directory:t,name:n,format:`zip`,level:5});r.cancelled||(r.ok&&r.path?ae?.(r.path,!0):Oa(r.error??O(`could_not_create_the_archive`)))},Ae=e=>Ti(e.join(`
`)),je=new Map(Object.entries(D??{}).map(([e,t])=>[e.toLowerCase(),t])),Me=e=>je.get(se(e).toLowerCase())??null,Ne=async(e,t)=>{let n=await ja(e,t);n.ok?ce?.():Oa(n.error??O(`git_index_change_failed`))},P=async e=>{let t=await e;t.ok?ce?.():Oa(t.message??O(`git_operation_failed`))},Pe=e=>{let n=[],r=[];for(let t of e){let e=Me(t);e!==null&&e!==`!!`&&((e===`??`||e[1]!==`.`)&&r.push(t),e!==`??`&&e[0]!==`.`&&n.push(t))}let i=[{label:O(`git_commit`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>le?.(e)},{label:O(`git_fetch`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void P(Pa(t))},{label:O(`git_pull`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>void P(Fa(t))},{label:O(`git_push`),icon:(0,$.jsx)(ht,{size:14}),onSelect:()=>void P(Ia(t))}];return r.length>0&&i.push({label:O(`git_stage`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,onSelect:()=>void Ne(r,!1)}),n.length>0&&i.push({label:O(`git_unstage`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:r.length===0,onSelect:()=>void Ne(n,!0)}),i},Fe=async()=>{if(!Se||A===null)return;let e=await lr(Se,!A);e.ok?(_e(e.enabled),v?.()):Oa(e.error??O(`could_not_change_the_case_sensitivity`))},Ie=async(e,t,n,r,i=!1)=>{let a=n.replace(/[\\/]+$/,``),o=await Sr(e,t,`${a}\\${r}`);if(!i&&!o.ok&&/exist/i.test(o.error??``))for(let n=1;n<=9&&(o=await Sr(e,t,`${a}\\${Ya(r,n)}`),!o.ok&&/exist/i.test(o.error??``));n++);o.ok?v?.():Oa(o.error??O(`could_not_create_the_link`))},F=async e=>{if(!n)return;let r=await q(t);r&&await Ie(e,n.path,r,se(n.path),e.endsWith(`-copy`))},I=async e=>{let n=ue?.paths??[];for(let r of n){let n=e===`symbolic-file`&&r.isDirectory?`symbolic-folder`:e===`symbolic-folder`&&!r.isDirectory?`symbolic-file`:e;if(n===`hard`&&r.isDirectory)continue;let i=n===`smart-copy`||n===`smart-mirror`||n===`multi-version-smart-copy`||n===`hard-copy`||n===`symbolic-copy`;if(i&&!r.isDirectory)continue;let a=r.path.replace(/[\\/][^\\/]+$/,``),o=x(a)===x(t);await Ie(n,r.path,t,se(r.path),i&&!o)}},Le=async e=>{let t=null;for(let n of e)t??=(await Fr(n)).error;t?Oa(t):v?.()},Re=async e=>{let n=e===`file`?await Qr():await q();if(!n)return;let r=await Fr(n,t);r.ok?v?.():Oa(r.error??O(`could_not_create_the_shortcut`))},ze=async()=>{let t=(await Br(e?.paths??[])).filter(e=>e.exists).map(e=>({path:e.path,isDirectory:e.isDirectory}));t.length>0&&Ga({paths:t})},Be=()=>{let e=ue?.paths??[];if(e.length===0)return[];let t=e.some(e=>!e.isDirectory),n=e.some(e=>e.isDirectory);return[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(nt,{size:14}),onSelect:()=>Ga(null)},...t?[{label:O(`hard_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard`)}]:[],{label:O(`symbolic_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!t,onSelect:()=>void I(`symbolic-file`)},...n?[...fe?[{label:O(`directory_junction`),icon:(0,$.jsx)(ct,{size:14}),onSelect:()=>void I(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void I(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void I(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void I(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void I(`symbolic-copy`)}]:[]]};if(e.background){if(h&&M.push({label:O(`new_folder`),icon:(0,$.jsx)(_t,{size:16}),shortcut:Kr(i.newFolder),onSelect:h}),g||h){let e=[];h&&(e.push({label:O(`folder`),icon:(0,$.jsx)(ct,{size:14}),onSelect:()=>h(!1)}),!k&&fe&&e.push({label:O(`case_sensitive_folder`),icon:(0,$.jsx)(tt,{size:14}),onSelect:()=>h(!0)})),g&&e.push(...Ra.map((e,t)=>({label:`${O(e.label)} (${e.extension})`,icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:t===0,onSelect:()=>g(e.extension)}))),!k&&fe&&e.push({label:O(`shortcut_to_a_file`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>void Re(`file`)},{label:O(`shortcut_to_a_folder`),icon:(0,$.jsx)(ct,{size:14}),onSelect:()=>void Re(`folder`)}),j.push({id:`new`,label:O(`new`),icon:(0,$.jsx)(_t,{size:14}),children:e,onSelect:()=>void 0})}if(k||j.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)(et,{size:14}),disabled:!ue,children:Be(),onSelect:()=>void 0}),_)return(0,$.jsx)(Ai,{items:N(),onClose:o,quick:M,x:e.x,y:e.y});!k&&s&&j.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>s(t,!0)}),j.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Ae([t])}),y&&j.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>y([t])}),!k&&(Te?ee:b)&&j.push({id:`add_to_favorites`,label:O(Te?`remove_from_favorites`:`add_to_favorites`),icon:Te?(0,$.jsx)(Kt,{size:14}):(0,$.jsx)(an,{size:14}),onSelect:()=>Te?ee?.([t]):b?.([t])}),!k&&A!==null&&j.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(tt,{size:14}),checked:A,onSelect:()=>void Fe()}),!k&&ce&&oe&&j.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,children:Pe([]),onSelect:()=>void 0}),!k&&ne&&(j.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void xr(t)}),j.push({id:`show_in_explorer`,label:O(fe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ct,{size:14}),separatorBefore:!0,onSelect:()=>void br(t)})),m&&M.push({label:O(`paste`),icon:(0,$.jsx)(Ft,{size:16}),disabled:!a,shortcut:Kr(i.paste),onSelect:()=>m(t)}),k||M.push({label:O(`properties`),icon:(0,$.jsx)(St,{size:16}),shortcut:Kr(i.properties),onSelect:()=>void dr([t])})}else{if(l&&j.push({label:O(`choose`),icon:(0,$.jsx)($e,{size:14}),onSelect:()=>{l(n?e.paths.length>1?[...e.paths]:[n.path]:[...e.paths])}}),s&&j.push({id:`open`,label:O(`open`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>{n?.isDirectory?s(n.path):n&&(u??c)?.(n.path)}}),n?.isDirectory&&(s&&j.push({id:`open_in_new_tab`,label:O(`open_in_new_tab`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>s(n.path,!0)}),m&&j.push({id:`paste_into_folder`,label:O(`paste_into_folder`),icon:(0,$.jsx)(Ft,{size:14}),disabled:!a,onSelect:()=>m(n.path)}),k||j.push({id:`open_in_terminal`,label:O(`open_in_terminal`),icon:(0,$.jsx)(mt,{size:14}),onSelect:()=>void xr(n.path)})),!k&&be&&n&&!n.isDirectory&&te&&j.push({id:`open_as_archive`,label:O(`open_as_archive`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>te(n.path)}),!k&&ce&&oe&&j.push({id:`git`,label:O(`git`),icon:(0,$.jsx)(ht,{size:14}),separatorBefore:!0,children:Pe(e.paths),onSelect:()=>void 0}),!k&&Ee.length>0&&w&&j.push({id:`extract_archive`,label:O(`extract_archive`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,children:[{label:O(`extract_here`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`here`})},{label:O(`extract_here_and_free_the_archive_s_space`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`here`,deleteAfter:!0,inPlace:!0})},{label:O(`extract_here_and_unpack_the_inner_archives`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`here`,nested:!0})},{label:O(`extract_here_free_the_space_and_unpack_the_inner_archives`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:O(`extract_to_a_folder_named_after_the_archive`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,onSelect:()=>w(Ee,{base:`named`})},{label:O(`auto_extract_to_the_current_folder`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`auto`})},{label:O(`extract_here_and_delete`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,onSelect:()=>w(Ee,{base:`here`,deleteAfter:!0})},{label:O(`extract_to_a_folder_and_delete_archive`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`named`,deleteAfter:!0})},{label:O(`auto_extract_and_delete_archive`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>w(Ee,{base:`auto`,deleteAfter:!0})},{label:O(`extract_to`),icon:(0,$.jsx)(ct,{size:14}),separatorBefore:!0,onSelect:()=>w(Ee,{base:`choose`})}],onSelect:()=>void 0}),re===`windows`&&!k&&be&&n&&E&&j.push({id:`add_to_start_menu`,label:O(`add_to_start_menu`),icon:(0,$.jsx)(Qe,{size:14}),separatorBefore:!0,children:[{label:O(`add_to_user_start_menu`),icon:(0,$.jsx)(Qe,{size:14}),onSelect:()=>E(n.path,`user`,!1)},{label:O(`pin_to_user_start_menu`),icon:(0,$.jsx)(Ot,{size:14}),onSelect:()=>E(n.path,`user`,!0)},{label:O(`add_to_global_start_menu`),icon:(0,$.jsx)(Ye,{size:14}),separatorBefore:!0,onSelect:()=>E(n.path,`machine`,!1)},{label:O(`pin_to_global_start_menu`),icon:(0,$.jsx)(Ot,{size:14}),onSelect:()=>E(n.path,`machine`,!0)}],onSelect:()=>void 0}),!k&&fe&&be&&n){let e=[];if(he.loading)e.push({label:O(`loading_apps`),loading:!0,disabled:!0,onSelect:()=>void 0});else{for(let t of he.recommended)e.push({label:t.name,group:O(`suggested_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(bt,{size:14}),onSelect:()=>void Hr(n.path,t.path).then(e=>{e||G(n.path)})});for(let t of he.other)e.push({label:t.name,group:O(`other_apps`),icon:t.icon?(0,$.jsx)(`img`,{alt:``,height:14,src:t.icon,width:14}):(0,$.jsx)(bt,{size:14}),onSelect:()=>void Hr(n.path,t.path).then(e=>{e||G(n.path)})})}e.push({label:O(`choose_another_app`),icon:(0,$.jsx)(bt,{size:14}),separatorBefore:!0,onSelect:()=>void G(n.path)}),j.push({id:`open_with_2`,label:O(`open_with_2`),icon:(0,$.jsx)(bt,{size:14}),children:e,onSelect:()=>void G(n.path)})}if(!k&&re===`windows`&&e.paths.length>0&&j.push({id:`share`,label:O(`share`),icon:(0,$.jsx)(et,{size:14}),separatorBefore:!0,onSelect:()=>void K(e.paths).then(e=>{e.ok||Oa(e.error??O(`could_not_open_the_share_sheet`))})}),k||j.push({id:`compress`,label:O(`compress`),icon:(0,$.jsx)(ln,{size:14}),separatorBefore:!0,children:[{label:O(`compress_to_zip`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>void ke(e.paths)},{label:O(`compress_to`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>ie?.(e.paths,De())}],onSelect:()=>void 0}),!k&&(e?.paths.length??0)>0){let e=[{label:O(`select_link_source`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>void ze()},...ue?[{label:O(`cancel_selected_link`),icon:(0,$.jsx)(nt,{size:14}),onSelect:()=>Ga(null)}]:[],...be&&n?n.isDirectory?[{label:O(`symbolic_link`),icon:(0,$.jsx)(ct,{size:14}),separatorBefore:!0,onSelect:()=>void F(`symbolic-folder`)},...fe?[{label:O(`directory_junction`),icon:(0,$.jsx)(ct,{size:14}),onSelect:()=>void F(`junction`)}]:[],{label:O(`smart_copy`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void F(`smart-copy`)},{label:O(`smart_mirror`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void F(`smart-mirror`)},{label:O(`multi_version_smart_copy`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void F(`multi-version-smart-copy`)},{label:O(`hardlink_copy`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void F(`hard-copy`)},{label:O(`symbolic_link_copy`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void F(`symbolic-copy`)}]:[{label:O(`symbolic_link`),icon:(0,$.jsx)(Xt,{size:14}),separatorBefore:!0,onSelect:()=>void F(`symbolic-file`)},{label:O(`hard_link`),icon:(0,$.jsx)(Xt,{size:14}),onSelect:()=>void F(`hard`)}]:[]];j.push({id:`create_link`,label:O(`create_link`),icon:(0,$.jsx)(et,{size:14}),children:e,onSelect:()=>void 0})}!k&&fe&&e.paths.length>0&&j.push({id:`create_shortcut`,label:O(`create_shortcut`),icon:(0,$.jsx)(et,{size:14}),onSelect:()=>void Le(e.paths)}),!k&&n?.isDirectory&&A!==null&&j.push({id:`case_sensitive_names`,label:O(`case_sensitive_names`),icon:(0,$.jsx)(tt,{size:14}),checked:A,onSelect:()=>void Fe()}),j.push({id:`copy_as_path`,label:O(`copy_as_path`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Ae(e.paths)}),y&&j.push({id:`add_to_file_tray`,label:O(`add_to_file_tray`),icon:(0,$.jsx)(Yt,{size:14}),onSelect:()=>y(e.paths)}),!k&&(Te?ee:b)&&j.push({id:`add_to_favorites`,label:O(Te?`remove_from_favorites`:`add_to_favorites`),icon:Te?(0,$.jsx)(Kt,{size:14}):(0,$.jsx)(an,{size:14}),onSelect:()=>Te?ee?.(we):b?.(we)}),k||j.push({id:`show_in_explorer`,label:O(fe?`show_in_explorer`:`show_in_file_manager`),icon:(0,$.jsx)(ct,{size:14}),separatorBefore:!0,onSelect:()=>void br(we[0])}),p&&M.push({label:O(`cut`),icon:(0,$.jsx)(ot,{size:16}),shortcut:Kr(i.cut),onSelect:()=>p(e.paths,!0)},{label:O(`copy`),icon:(0,$.jsx)(pt,{size:16}),shortcut:Kr(i.copy),onSelect:()=>p(e.paths,!1)}),be&&n&&d&&M.push({label:O(`rename`),icon:(0,$.jsx)(dn,{size:16}),shortcut:Kr(i.rename),onSelect:()=>d(n.path)}),f&&M.push({label:O(`delete`),icon:(0,$.jsx)(st,{size:16}),danger:!0,shortcut:Kr(i.delete),onSelect:()=>f(e.paths)}),k||M.push({label:O(`properties`),icon:(0,$.jsx)(St,{size:16}),shortcut:Kr(i.properties),onSelect:()=>void dr(e.paths)})}if(pe.loading)j.push({id:`more_actions`,label:O(`more_actions`),icon:(0,$.jsx)(bt,{size:14}),loading:!0,disabled:!0,separatorBefore:!0,onSelect:()=>void 0});else if(pe.verbs.length>0){let e={items:[],children:new Map};for(let t of pe.verbs){let n=e;for(let e of t.groupPath??[]){let t=n.children.get(e);t||(t={items:[],children:new Map},n.children.set(e,t)),n=t}n.items.push(t)}let t=e=>{for(let t of e.items)if(t.groupIcon)return t.groupIcon;for(let n of e.children.values()){let e=t(n);if(e)return e}return null},n=e=>[...e.items.map(e=>({label:e.label,icon:(0,$.jsx)(Ja,{source:e.icon}),disabled:!e.enabled,checked:e.checked,onSelect:()=>void Tr(xe,pe.safe,e.verb,e.offset)})),...[...e.children.entries()].map(([e,r])=>({label:e,icon:(0,$.jsx)(Ja,{source:t(r)}),children:n(r),onSelect:()=>void 0}))],r=pe.total>pe.covered?` (${pe.covered}/${pe.total})`:``;j.push({id:`more_actions`,label:`${O(pe.safe?`more_actions`:`more_actions_extensions`)}${r}`,icon:(0,$.jsx)(bt,{size:14}),separatorBefore:!0,children:n(e),onSelect:()=>void 0})}return(0,$.jsx)(Ai,{items:N(),onClose:o,quick:M,x:e.x,y:e.y})}function Ja({source:e}){if(!e)return null;if(e.startsWith(`data:`))return(0,$.jsx)(`img`,{alt:``,height:14,src:e,width:14});switch(e.startsWith(`icon:`)?e.slice(5):e){case`open`:return(0,$.jsx)(Dt,{size:14});case`document`:return(0,$.jsx)(_n,{size:14});case`cut`:return(0,$.jsx)(ot,{size:14});case`copy`:return(0,$.jsx)(pt,{size:14});case`paste`:return(0,$.jsx)(Ft,{size:14});case`trash`:return(0,$.jsx)(st,{size:14});case`pencil`:return(0,$.jsx)(dn,{size:14});case`gear`:return(0,$.jsx)(St,{size:14});case`star`:return(0,$.jsx)(Qe,{size:14});case`pin`:return(0,$.jsx)(Ot,{size:14});case`executable`:return(0,$.jsx)(bt,{size:14});case`share`:return(0,$.jsx)(et,{size:14});case`arrow`:return(0,$.jsx)(Dt,{size:14});default:return(0,$.jsx)(Ct,{size:14})}}function Ya(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}var Xa=he();function Za({onCancel:e,onConfirm:t,initialFocus:n,open:r=!0,stopOtherKeys:i=!0}){let a=(0,Y.useRef)(e);a.current=e;let o=(0,Y.useRef)(t);o.current=t;let s=t!==void 0;(0,Y.useEffect)(()=>{if(!r)return;n.current?.focus();let e=e=>{e.key===`Escape`?(e.preventDefault(),e.stopPropagation(),a.current()):e.key===`Enter`&&s?(e.preventDefault(),e.stopPropagation(),o.current?.()):i&&e.key!==`Tab`&&e.stopPropagation()};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[r,n,s,i])}var Qa=[{value:`zip`,label:`zip_archive`,extension:`.zip`,level:!0},{value:`zipx`,label:`zipx_archive`,extension:`.zipx`,level:!0},{value:`7z`,label:`k_7z_archive_lzma2`,extension:`.7z`,level:!1},{value:`tar`,label:`tar_archive`,extension:`.tar`,level:!1},{value:`tar.gz`,label:`tar_g_zip`,extension:`.tar.gz`,level:!0},{value:`tar.bz2`,label:`tar_b_zip2`,extension:`.tar.bz2`,level:!1}],$a=[{value:`default`,label:`automatic`},{value:`store`,label:`store_no_compression`},{value:`deflate`,label:`deflate`},{value:`deflate64`,label:`deflate64`},{value:`bzip2`,label:`b_zip2`},{value:`lzma`,label:`lzma`},{value:`xz`,label:`XZ`},{value:`ppmd`,label:`pp_md`}],eo=[{value:`none`,label:`none`},{value:`zipcrypto`,label:`zip_crypto`},{value:`aes128`,label:`aes_128`},{value:`aes192`,label:`aes_192`},{value:`aes256`,label:`aes_256`}],to=[{value:`0`,label:`No split`},{value:`10485760`,label:`10 MB`},{value:`52428800`,label:`50 MB`},{value:`104857600`,label:`100 MB`},{value:`524288000`,label:`500 MB`},{value:`1073741824`,label:`1 GB`},{value:`2147483648`,label:`2 GB`}],no=[{value:`0`,label:`store_no_compression`},{value:`1`,label:`fastest`},{value:`5`,label:`normal`},{value:`9`,label:`maximum`},{value:`-1`,label:`automatic`}];function ro({initialDirectory:e,initialName:t,onCancel:n,onCompress:r}){let i=B(),a=(0,Y.useRef)(null),[o,s]=(0,Y.useState)(e),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(`zip`),[f,p]=(0,Y.useState)(`5`),[m,h]=(0,Y.useState)(`default`),[g,_]=(0,Y.useState)(`none`),[v,y]=(0,Y.useState)(``),[b,ee]=(0,Y.useState)(`0`),[x,S]=(0,Y.useState)(!1);Za({onCancel:n,initialFocus:a}),(0,Y.useEffect)(()=>{a.current?.select()},[]);let C=Qa.find(e=>e.value===u)??Qa[0],w=u===`zip`||u===`zipx`,T=g!==`none`,te=w||u===`7z`,E=u===`zip`||u===`7z`,ne=async()=>{if(x||!c.trim()||!o||T&&v.length===0)return;S(!0);let e=r({directory:o,name:c.trim(),format:u,level:C.level?Number(f):0,method:w?m:null,encryption:te?g:`none`,password:T?v:void 0,splitSize:E?Number(b):0});n(),await e};return(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!x&&n()},children:(0,$.jsxs)(io,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(ao,{children:i(`compress_to`)}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`archive_name`)}),(0,$.jsx)(co,{onChange:e=>l(e.target.value),ref:a,value:c,onKeyDown:e=>{e.key===`Enter`&&ne()}}),(0,$.jsx)(lo,{children:C.extension})]}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`format`)}),(0,$.jsx)(O,{onChange:e=>d(e),options:Qa.map(e=>({value:e.value,label:i(e.label)})),value:u,width:236,zIndex:3700})]}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`method`)}),(0,$.jsx)(O,{disabled:!w,onChange:h,options:$a.map(e=>({...e,label:i(e.label)})),value:w?m:`default`,width:236,zIndex:3700})]}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`encryption`)}),(0,$.jsx)(O,{disabled:!te,onChange:e=>{_(e),e===`none`&&y(``)},options:eo.map(e=>({...e,label:i(e.label)})),value:te?g:`none`,width:236,zIndex:3700})]}),T&&(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`password`)}),(0,$.jsx)(co,{autoFocus:!0,onChange:e=>y(e.target.value),type:`password`,value:v})]}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`split_volumes`)}),(0,$.jsx)(O,{disabled:!E,onChange:ee,options:to.map(e=>({...e,label:i(e.label)})),value:E?b:`0`,width:236,zIndex:3700})]}),(0,$.jsxs)(oo,{children:[(0,$.jsx)(so,{children:i(`compression_level`)}),(0,$.jsx)(O,{disabled:!C.level,onChange:p,options:no.map(e=>({...e,label:i(e.label)})),value:C.level?f:u===`tar`?`0`:`-1`,width:236,zIndex:3700})]}),(0,$.jsxs)(oo,{$stack:!0,children:[(0,$.jsx)(so,{children:i(`destination`)}),(0,$.jsxs)(uo,{children:[(0,$.jsx)(fo,{title:o,children:o}),(0,$.jsx)(mo,{disabled:x,onClick:()=>void q(o).then(e=>{e&&s(e)}),type:`button`,children:i(`choose_folder`)})]})]}),(0,$.jsxs)(po,{children:[(0,$.jsx)(mo,{disabled:x,onClick:n,type:`button`,children:i(`cancel`)}),(0,$.jsx)(ho,{disabled:x||!c.trim()||T&&v.length===0,onClick:()=>void ne(),type:`button`,children:i(x?`compressing`:`compress`)})]})]})}),document.body)}var io=z(Ni)`
    width: min(490px, 100%);
    padding: 18px;
`,ao=z(Mi)`
    margin: 0 0 18px;
`,oo=z.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    ${({$stack:e})=>e&&`display: block;`}
`,so=z.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,co=z(Ie)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,lo=z.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
`,uo=z.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
`,fo=z.span`
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,po=z(Fi)`
    margin-top: 20px;
`,mo=z(P)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ho=z(e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function go({open:e,title:t,message:n,confirmLabel:r,danger:i=!1,onConfirm:a,onCancel:o}){let s=B(),c=(0,Y.useRef)(null);if(Za({onCancel:o,initialFocus:c,open:e}),!e)return null;let l=i?ge:P;return(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&o()},children:(0,$.jsxs)(_o,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:t}),(0,$.jsx)(vo,{children:n}),(0,$.jsxs)(Fi,{children:[(0,$.jsx)(P,{onClick:o,type:`button`,children:s(`cancel`)}),(0,$.jsx)(l,{onClick:a,ref:c,type:`button`,children:r})]})]})}),document.body)}var _o=z(Ni)`
    width: min(420px, 100%);
`,vo=z.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    /* Long paths have no spaces, so they have to be broken inside the card. */
    overflow-wrap: anywhere;
    word-break: break-word;
`;function yo({title:e,initial:t,confirmLabel:n,colors:r,initialColor:i,onCancel:a,onConfirm:o}){let s=B(),[c,l]=(0,Y.useState)(t),[u,d]=(0,Y.useState)(i??r?.[0]?.value),f=(0,Y.useRef)(null);Za({onCancel:a,initialFocus:f,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{f.current?.select()},[]);let p=()=>{let e=c.trim();e.length>0&&o(e,u)};return(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(bo,{"aria-modal":`true`,role:`dialog`,children:[(0,$.jsx)(xo,{as:`h3`,children:e}),(0,$.jsx)(So,{"aria-label":e,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p())},ref:f,value:c}),r&&r.length>0&&(0,$.jsx)(Co,{children:r.map(e=>(0,$.jsx)(wo,{"aria-label":e.label,"aria-pressed":e.value===u,$active:e.value===u,$color:e.value,onClick:()=>d(e.value),title:e.label,type:`button`},e.value))}),(0,$.jsxs)(To,{children:[(0,$.jsx)(ie,{onClick:a,type:`button`,children:s(`cancel`)}),(0,$.jsx)(Eo,{disabled:c.trim().length===0,onClick:p,type:`button`,children:n})]})]})}),document.body)}var bo=z(Ni)`
    width: min(440px, 100%);
    padding: 20px 22px;
    background: var(--bg-elevated);
`,xo=z(Mi)`
    margin-bottom: 14px;
    font-size: 13px;
`,So=z(d)`
    width: 100%;
    padding: 8px 10px;
    font-size: 12px;
`,Co=z.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
`,wo=z.button`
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
`,To=z(Fi)`
    margin-top: 18px;
`,Eo=z(e)`
    /* The prompt's answers are only as wide as their word, not the dialog's 84 pixel row. */
    min-width: auto;
    padding: 7px 14px;
    border-color: transparent;
    transition: background 130ms ease, border-color 130ms ease;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.28);
        border-color: transparent;
    }
`;function Do({programs:e,message:t,confirmLabel:n,onCancel:r,onConfirm:i}){let a=B(),o=(0,Y.useRef)(null);return Za({onCancel:r,initialFocus:o}),(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&r()},children:(0,$.jsxs)(ko,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:a(`the_program_is_running`)}),(0,$.jsx)(Ao,{children:t}),(0,$.jsx)(jo,{children:e.map(e=>(0,$.jsx)(Oo,{program:e,title:a(`process_id_n`,{id:e.id})},e.id))}),(0,$.jsxs)(Fi,{children:[(0,$.jsx)(P,{onClick:r,ref:o,type:`button`,children:a(i?`cancel`:`ok`)}),i&&(0,$.jsx)(ge,{onClick:i,type:`button`,children:n??a(`delete`)})]})]})}),document.body)}function Oo({program:e,title:t}){let n=Zn(e.path,!1,!0);return(0,$.jsxs)(Mo,{title:e.path,children:[(0,$.jsx)(No,{children:n?(0,$.jsx)(Po,{alt:``,src:n}):(0,$.jsx)(Fo,{})}),(0,$.jsxs)(Io,{children:[(0,$.jsx)(Lo,{children:e.name}),(0,$.jsx)(Ro,{children:t})]})]})}var ko=z(Ni)`
    width: min(520px, 100%);
`,Ao=z.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,jo=z.div`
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
`,Mo=z.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 3px 0;
`,No=z.span`
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 20px;
    height: 20px;
`,Po=z.img`
    width: 20px;
    height: 20px;
    object-fit: contain;
`,Fo=z.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
`,Io=z.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Lo=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ro=z.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10.5px;
`,zo=new Set([`mp4`,`webm`,`mkv`,`mov`,`m4v`,`avi`,`wmv`,`ogv`]),Bo=new Set([`mp3`,`m4a`,`wav`,`flac`,`ogg`,`oga`,`aac`]),Vo=new Set([`png`,`jpg`,`jpeg`,`jfif`,`jpe`,`gif`,`webp`,`bmp`,`avif`,`ico`,`svg`,`apng`]),Ho=new Set([`tif`,`tiff`,`psd`,`psb`,`tga`,`dds`,`hdr`,`exr`,`pcx`,`dib`,`jxl`]),Uo=new Set([...Vo,...Ho]),Wo=new Set(`txt.text.log.md.markdown.json.jsonc.xml.yaml.yml.toml.ini.cfg.conf.csv.tsv.html.htm.css.scss.less.js.jsx.mjs.cjs.ts.tsx.cs.fs.vb.java.kt.kts.py.rb.php.rs.go.c.h.cpp.cc.cxx.hpp.hxx.sh.bash.zsh.fish.ps1.psm1.bat.cmd.sql.lua.r.pl.swift.dart.gradle.properties.env.gitignore.editorconfig`.split(`.`));function Go({info:e,width:t,onWidth:n,open:r=!0,videoAudio:i,videoAutoplay:a,selectionNote:o,emptyNote:s}){let c=B(),[l,u]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(0),[v,y]=(0,Y.useState)(0),[b,ee]=(0,Y.useState)(null),[x,S]=(0,Y.useState)(!1),[C,w]=(0,Y.useState)(!1),T=(0,Y.useRef)(null),te=(0,Y.useRef)(null),E=(0,Y.useRef)(null),ne=(0,Y.useRef)(null),[re,ie]=(0,Y.useState)(()=>{let e=_i(`yafm.preview.media.height`,210);return Math.min(560,Math.max(80,e))}),ae=r?e?.path??null:null,D=Fn(ae),oe=e?Ko(e.name):``,se=!!e&&!e.isDirectory&&zo.has(oe),ce=!!e&&!e.isDirectory&&Bo.has(oe),le=!!e&&!e.isDirectory&&Uo.has(oe),O=!!e&&!e.isDirectory&&Wo.has(oe),ue=!!e&&!e.isDirectory&&oe===`pdf`,k=ar(se?D:null,512,e?.modified??0),de=le&&Vo.has(oe),fe=ar(le&&!de?D:null,1024,e?.modified??0),pe=Rn(de?D:null,e?.modified??0,oe),he=Rn(se||ce?D:null,e?.modified??0,oe),ge=Jn(ue?D:null,e?.modified??0),A=Zn(!se&&!ce&&!le&&!O&&!ue?D:null,e?.isDirectory??!1);if((0,Y.useEffect)(()=>{u(!1),f(!1),m(!1),g(0),y(0),w(!1)},[ae]),(0,Y.useEffect)(()=>{if(!D||!O){ee(null),S(!1);return}let e=!0;return S(!0),ee(null),or(D).then(t=>{e&&(ee(t),S(!1))},()=>{e&&(ee({text:null,truncated:!1,error:c(`could_not_read_this_file`)}),S(!1))}),()=>{e=!1}},[D,O]),!e&&!s)return null;let _e=e=>{E.current={x:e.clientX,width:te.current?.getBoundingClientRect().width??t},e.currentTarget.setPointerCapture(e.pointerId)},ve=e=>{let t=E.current;t&&n(Math.max(220,t.width+t.x-e.clientX))},ye=e=>{E.current=null,e.currentTarget.releasePointerCapture(e.pointerId)},be=e=>{ne.current={y:e.clientY,height:re},e.currentTarget.setPointerCapture(e.pointerId)},xe=e=>{let t=ne.current;if(!t)return;let n=Math.max(80,t.height+e.clientY-t.y);ie(n),bi(`yafm.preview.media.height`,n)},Se=e=>{ne.current=null,e.currentTarget.releasePointerCapture(e.pointerId)};if(!e)return(0,$.jsxs)(Jo,{$open:r,children:[r&&(0,$.jsx)(Yo,{onPointerDown:_e,onPointerMove:ve,onPointerUp:ye,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsx)(Xo,{$open:r,ref:te,style:{width:r?t:0},children:(0,$.jsxs)(Zo,{children:[(0,$.jsx)(ct,{size:56}),(0,$.jsx)(`span`,{children:s})]})})]});let j=()=>{let e=T.current;e&&(e.paused?e.play().catch(()=>void 0):e.pause())};return(0,$.jsxs)(Jo,{$open:r,children:[r&&(0,$.jsx)(Yo,{onPointerDown:_e,onPointerMove:ve,onPointerUp:ye,onDoubleClick:()=>n(320),title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Xo,{$open:r,ref:te,style:{width:r?t:0},children:[(0,$.jsx)(Qo,{style:{height:re},children:se&&he&&!l?(0,$.jsxs)(ts,{onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),children:[(0,$.jsx)(`video`,{autoPlay:a,controls:!1,muted:!i,onClick:j,onDurationChange:e=>g(e.currentTarget.duration||0),onError:()=>u(!0),onLoadedMetadata:e=>{g(e.currentTarget.duration||0),y(e.currentTarget.currentTime)},onPause:()=>f(!1),onPlay:()=>f(!0),onTimeUpdate:e=>y(e.currentTarget.currentTime),playsInline:!0,poster:k??void 0,preload:`metadata`,ref:T,src:he}),(0,$.jsx)(ns,{$visible:!d,onClick:j,title:c(`play`),type:`button`,children:(0,$.jsx)(hn,{size:28})}),(0,$.jsxs)(rs,{$visible:p,onClick:e=>e.stopPropagation(),children:[(0,$.jsxs)(is,{children:[(0,$.jsx)(`span`,{children:qo(v)}),(0,$.jsx)(`span`,{children:qo(h)})]}),(0,$.jsx)(_,{$fill:me(v,0,h||0),"aria-label":c(`seek`),max:h||0,min:0,onChange:e=>{let t=T.current;if(!t)return;let n=Number(e.target.value);t.currentTime=n,y(n)},step:.1,type:`range`,value:Math.min(v,h||0)})]})]}):ce&&he?(0,$.jsx)(`audio`,{controls:!0,src:he}):le&&(pe??fe)?(0,$.jsx)($o,{children:(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:pe??fe})}):ue&&ge&&!C?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>w(!0),src:ge}):ue?(0,$.jsx)(Xt,{size:64}):O?(0,$.jsx)(as,{children:x||!b?(0,$.jsx)(ss,{children:c(`loading`)}):b.error?(0,$.jsx)(ss,{children:b.error}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(os,{children:b.text}),b.truncated&&(0,$.jsx)(ss,{children:c(`showing_the_first_256_kb`)})]})}):se&&k?(0,$.jsx)(`img`,{alt:``,src:k}):A?(0,$.jsx)(`img`,{alt:``,src:A}):e.isDirectory?(0,$.jsx)(ct,{size:64}):(0,$.jsx)(Xt,{size:64})}),(0,$.jsx)(es,{onDoubleClick:()=>{ie(210),bi(`yafm.preview.media.height`,210)},onPointerDown:be,onPointerMove:xe,onPointerUp:Se,title:c(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(cs,{children:[(0,$.jsx)(ls,{title:e.path,children:e.name}),o&&(0,$.jsx)(us,{children:o}),(0,$.jsx)(ds,{children:e.fields.map(e=>(0,$.jsxs)(fs,{children:[(0,$.jsx)(ps,{children:e.label}),(0,$.jsx)(ms,{title:e.value,children:e.time===void 0?e.value:(0,$.jsx)(wa,{value:e.time})})]},e.label))})]})]})]})}function Ko(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function qo(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`:`${r}:${String(i).padStart(2,`0`)}`}var Jo=z.div`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open:e})=>e?`220px`:`0`};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Yo=z.div`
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
`,Xo=z.aside`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${Rt}
    margin: ${({$open:e})=>e?`8px 8px 8px 0`:`0`};
    border-width: ${({$open:e})=>e?`1px`:`0`};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`,Zo=z.div`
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
`,Qo=z.div`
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
`,$o=z.div`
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
`,es=z.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`,ts=z.div`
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
`,ns=z.button`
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
`,rs=z.div`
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
`,is=z.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`,as=z.div`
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
`,os=z.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`,ss=z.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`,cs=z.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`,ls=z.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`,us=z.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`,ds=z.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`,fs=z.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`,ps=z.span`
    color: var(--text-muted);
`,ms=z.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;function hs({place:e,size:t=18}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=nr(n);return r?(0,$.jsx)(`img`,{alt:``,height:t,src:r,style:{objectFit:`contain`},width:t}):e.icon&&pi[e.icon]?(0,$.jsx)($.Fragment,{children:pi[e.icon](t)}):(0,$.jsx)(ct,{size:t})}var gs=`yafm.colors.saved`,_s=`yafm.colors.history`,vs=24,ys=16,bs=0,xs=new Set;function Ss(e){let t=(e??``).trim().replace(/^#/,``).toLowerCase();return!/^[0-9a-f]{3}$/.test(t)&&!/^[0-9a-f]{6}$/.test(t)?null:`#${t.length===3?[...t].map(e=>e+e).join(``):t}`}function Cs(e,t){let n=xi(e),r=new Set,i=[];for(let e of n??[]){let n=Ss(e);if(n&&!r.has(n)&&(r.add(n),i.push(n),i.length>=t))break}return i}function ws(){return Cs(gs,vs)}function Ts(){return Cs(_s,ys)}function Es(){bs+=1;for(let e of xs)e()}function Ds(e){let t=Ss(e);if(!t)return;let n=[t,...Ts().filter(e=>e!==t)].slice(0,ys);hi(_s,n),Es()}function Os(e){let t=Ss(e);if(!t)return;let n=[t,...ws().filter(e=>e!==t)].slice(0,vs);hi(gs,n),Es()}function ks(e){let t=Ss(e);t&&(hi(gs,ws().filter(e=>e!==t)),Es())}function As(e){return xs.add(e),()=>{xs.delete(e)}}function js(){let e=(0,Y.useSyncExternalStore)(As,()=>bs);return(0,Y.useMemo)(()=>({saved:ws(),history:Ts()}),[e])}function Ms(e){let t=Ss(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Ns({r:e,g:t,b:n}){let r=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Ps({r:e,g:t,b:n}){let r=e/255,i=t/255,a=n/255,o=Math.max(r,i,a),s=o-Math.min(r,i,a),c=0;return s!==0&&(c=o===r?60*((i-a)/s%6):o===i?60*((a-r)/s+2):60*((r-i)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}}function Fs({h:e,s:t,v:n}){let r=n*t,i=e/60,a=r*(1-Math.abs(i%2-1)),o=n-r,s=0,c=0,l=0;return i<1?[s,c]=[r,a]:i<2?[s,c]=[a,r]:i<3?[c,l]=[r,a]:i<4?[c,l]=[a,r]:i<5?[s,l]=[a,r]:[s,l]=[r,a],{r:(s+o)*255,g:(c+o)*255,b:(l+o)*255}}function Is({value:e,onChange:t,disabled:n=!1,title:r,ariaLabel:i,variant:a=`dot`}){let o=B(),s=(0,Y.useRef)(null),c=(0,Y.useRef)(null),l=(0,Y.useRef)(null),u=(0,Y.useRef)(!1),d=(0,Y.useRef)(!1),[f,p]=(0,Y.useState)(!1),[m,h]=(0,Y.useState)(null),g=Ms(e)??{r:0,g:0,b:0},[_,v]=(0,Y.useState)(()=>Ps(g)),[y,b]=(0,Y.useState)(e),{saved:ee,history:x}=js(),S=Ns(Fs(_)),C=Fs(_),[w,T]=(0,Y.useState)(()=>({r:String(Math.round(C.r)),g:String(Math.round(C.g)),b:String(Math.round(C.b))})),te=(0,Y.useRef)(S);te.current=S;let E=(0,Y.useCallback)(()=>{p(!1),d.current&&=(Ds(te.current),!1)},[]),ne=e=>{v(e);let n=Ns(Fs(e));b(n),d.current=!0,t(n)},re=(e,t)=>{T(n=>({...n,[e]:t}));let n=Number(t);t.trim().length===0||!Number.isInteger(n)||n<0||n>255||ne(Ps({...C,[e]:n}))},ie=e=>T(t=>({...t,[e]:String(Math.round(C[e]))}));(0,Y.useEffect)(()=>{if(f)return;let t=Ms(e);t&&(v(Ps(t)),b(e))},[e,f]),(0,Y.useEffect)(()=>{T({r:String(Math.round(C.r)),g:String(Math.round(C.g)),b:String(Math.round(C.b))})},[S]),(0,Y.useLayoutEffect)(()=>{if(!f||!s.current)return;let e=s.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-236-8)),n=e.bottom+6+322>window.innerHeight?Math.max(8,e.top-328):e.bottom+6;h({top:n,left:t})},[f]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>{let t=e.target;c.current?.contains(t)||s.current?.contains(t)||E()},t=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E())};return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t,!0),window.addEventListener(`blur`,E),window.addEventListener(`resize`,E),document.addEventListener(`scroll`,E,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`blur`,E),window.removeEventListener(`resize`,E),document.removeEventListener(`scroll`,E,!0)}},[f,E]);let ae=()=>{if(n)return;if(f){E();return}let t=Ms(e);t&&(v(Ps(t)),b(e)),p(!0)},D=e=>{let t=l.current?.getBoundingClientRect();if(!t)return;let n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),r=1-Math.max(0,Math.min(1,(e.clientY-t.top)/t.height));ne({..._,s:n,v:r})},oe=e=>{let n=Ms(e);n&&(v(Ps(n)),b(e),te.current=e,d.current=!1,t(e),Ds(e),p(!1))},se=Ss(e)??S;return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Ls,{$variant:a,"aria-label":i??r,disabled:n,onClick:ae,ref:s,title:r,type:`button`,children:(0,$.jsx)(Rs,{$color:se})}),f&&m&&(0,Xa.createPortal)((0,$.jsxs)(zs,{ref:c,style:{top:m.top,left:m.left},children:[(0,$.jsx)(Bs,{$hue:_.h,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),u.current=!0,D(e)},onPointerMove:e=>{u.current&&D(e)},onPointerUp:e=>{u.current=!1,e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},ref:l,children:(0,$.jsx)(Vs,{style:{left:`${_.s*100}%`,top:`${(1-_.v)*100}%`,background:se}})}),(0,$.jsx)(Hs,{$fill:me(_.h,0,359),"aria-label":o(`color`),max:359,min:0,onChange:e=>ne({..._,h:Number(e.target.value)}),type:`range`,value:Math.round(_.h)}),(0,$.jsxs)(Us,{children:[(0,$.jsx)(Ws,{"aria-label":o(`hex_color`),maxLength:7,onBlur:()=>b(S),onChange:e=>{let n=e.target.value;b(n);let r=Ss(n),i=r?Ms(r):null;i&&(v(Ps(i)),d.current=!0,t(r))},spellCheck:!1,value:y}),(0,$.jsx)(Ys,{onClick:()=>Os(S),title:o(`save_color`),type:`button`,children:(0,$.jsx)(_t,{size:11})})]}),(0,$.jsx)(Gs,{children:[`r`,`g`,`b`].map(e=>(0,$.jsxs)(Ks,{children:[(0,$.jsx)(qs,{children:e.toUpperCase()}),(0,$.jsx)(Js,{"aria-label":e.toUpperCase(),inputMode:`numeric`,maxLength:3,onBlur:()=>ie(e),onChange:t=>re(e,t.target.value),value:w[e]})]},e))}),ee.length>0&&(0,$.jsxs)(Xs,{children:[(0,$.jsx)(Zs,{children:o(`saved_colors`)}),(0,$.jsx)(Qs,{children:ee.map(e=>(0,$.jsxs)($s,{children:[(0,$.jsx)(ec,{$color:e,onClick:()=>oe(e),title:e,type:`button`}),(0,$.jsx)(tc,{onClick:t=>{t.stopPropagation(),ks(e)},title:o(`remove_saved_color`),type:`button`,children:(0,$.jsx)(nt,{size:8})})]},e))})]}),x.length>0&&(0,$.jsxs)(Xs,{children:[(0,$.jsx)(Zs,{children:o(`color_history`)}),(0,$.jsx)(Qs,{children:x.map(e=>(0,$.jsx)(ec,{$color:e,onClick:()=>oe(e),title:e,type:`button`},e))})]})]}),document.body)]})}var Ls=z.button`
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
`,Rs=z.span`
    width: 70%;
    height: 70%;
    border-radius: inherit;
    background: ${({$color:e})=>e};
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
`,zs=z.div`
    position: fixed;
    z-index: 3600;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 236px;
    padding: 8px;
    ${Zt}
    ${on}
`,Bs=z.div`
    position: relative;
    height: 132px;
    border-radius: var(--radius-sm);
    cursor: crosshair;
    touch-action: none;
    background:
        linear-gradient(to top, #000, transparent),
        linear-gradient(to right, #fff, hsl(${({$hue:e})=>e} 100% 50%));
`,Vs=z.span`
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35);
    pointer-events: none;
`,Hs=z(_)`
    margin: 1px 0;

    &::-webkit-slider-runnable-track {
        background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
    }
`,Us=z.div`
    display: flex;
    gap: 5px;
`,Ws=z(Ie)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Gs=z.div`
    display: flex;
    gap: 5px;
`,Ks=z.label`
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
`,qs=z.span`
    color: var(--text-muted);
    font-size: 9px;
`,Js=z.input`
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
`,Ys=z.button`    display: grid;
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
`,Xs=z.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,Zs=z.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,Qs=z.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
`,$s=z.div`
    position: relative;
`,ec=z.button`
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
`,tc=z.button`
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

    ${$s}:hover & {
        display: grid;
    }

    &:hover {
        color: var(--text-primary);
    }
`,nc=`#64748b`;function rc(e){let t=e.replace(`#`,``);if(t.length!==6)return`#f9fafb`;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255>.62?`#0b0f19`:`#f9fafb`}function ic({x:e,y:t,tags:n,allTags:r,colors:i,onChange:a,onClose:o}){let s=B(),[c,l]=(0,Y.useState)(``),[u,d]=(0,Y.useState)(`#2dd4bf`),f=(0,Y.useRef)(null);j(f,o,{escape:!0});let p=[...new Set([...r,...n])].sort((e,t)=>e.localeCompare(t)),m=e=>i[e]??`#64748b`,h=e=>{a(n.includes(e)?n.filter(t=>t!==e):[...n,e])},g=(e,t)=>{a(n,{...i,[e]:t})},_=()=>{let e=c.trim();e.length!==0&&(a(n.includes(e)?n:[...n,e],{...i,[e]:u}),l(``))},v=Math.max(8,Math.min(e,window.innerWidth-272)),y=Math.max(8,Math.min(t+8,window.innerHeight-320));return(0,Xa.createPortal)((0,$.jsxs)(ac,{"data-tag-menu":`true`,ref:f,style:{left:v,top:y},children:[(0,$.jsxs)(oc,{children:[(0,$.jsx)(`span`,{children:s(`tags`)}),(0,$.jsx)(sc,{onClick:o,title:s(`close`),type:`button`,children:(0,$.jsx)(nt,{size:11})})]}),(0,$.jsxs)(cc,{children:[p.length===0&&(0,$.jsx)(dc,{children:s(`no_tags_yet`)}),p.map(e=>{let t=m(e),r=n.includes(e);return(0,$.jsxs)(lc,{children:[(0,$.jsx)(Is,{ariaLabel:s(`color_of_tag`,{tag:e}),title:s(`change_this_tag_s_color`),value:t,onChange:t=>g(e,t)}),(0,$.jsxs)(uc,{$color:t,$ink:rc(t),$on:r,onClick:()=>h(e),type:`button`,children:[r&&(0,$.jsx)($e,{size:11}),(0,$.jsx)(`span`,{children:e})]})]},e)})]}),(0,$.jsxs)(fc,{children:[(0,$.jsx)(Is,{ariaLabel:s(`color_of_the_new_tag`),title:s(`color_of_the_new_tag`),value:u,onChange:d}),(0,$.jsx)(pc,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_())},placeholder:s(`new_tag`),spellCheck:!1,value:c}),(0,$.jsx)(mc,{onClick:_,type:`button`,children:s(`add`)})]})]}),document.body)}var ac=z.div`
    position: fixed;
    z-index: 80;
    width: 264px;
    padding: 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${on}
`,oc=z.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
`,sc=z.button`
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
`,cc=z.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 200px;
    overflow-y: auto;
`,lc=z.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,uc=z.button`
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
`,dc=z.span`
    font-size: 11px;
    color: var(--text-muted);
`,fc=z.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 9px;
`,pc=z(Ie)`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font-size: 11px;
`,mc=z.button`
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
`;function hc({path:e,name:t,isDirectory:n,size:r=18}){let i=Zn(e,n);return i?(0,$.jsx)(`img`,{alt:``,height:r,src:i,style:{objectFit:`contain`},width:r}):n?(0,$.jsx)(ct,{size:r}):(0,$.jsx)(Jr,{name:Xr(t),size:r})}var gc=`application/x-yafm-paths`,_c=[gc,`text/uri-list`];function vc(e){return e?.types.some(e=>_c.includes(e.toLowerCase()))??!1}function yc(e){let t=e.dataTransfer;if(!t)return{paths:[],move:!0};let n=t.getData(gc);if(n)try{let e=JSON.parse(n);if(Array.isArray(e.paths))return{paths:e.paths.filter(e=>typeof e==`string`),move:e.move!==!1}}catch{}let r=t.getData(`text/uri-list`);if(r){let e=r.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`)).map(xc).filter(e=>e!==null);if(e.length>0)return{paths:e,move:!0}}return{paths:t.getData(`text/plain`).split(/\r?\n/).map(e=>e.trim()).filter(e=>/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)),move:!0}}var bc=typeof navigator<`u`&&/windows/i.test(navigator.userAgent);function xc(e){if(!e.toLowerCase().startsWith(`file://`))return/^[a-zA-Z]:[\\/]|^\\\\|^\//.test(e)?e:null;try{let t=new URL(e),n=decodeURIComponent(t.pathname);return bc?n.replace(/^\/(?=[a-zA-Z]:)/,``):n}catch{return null}}function Sc(e){return`file:///`+e.replace(/\\/g,`/`).split(`/`).map((e,t)=>t===0&&/^[a-zA-Z]:$/.test(e)?e:encodeURIComponent(e)).join(`/`)}function Cc(e,t,n=!0){e.dataTransfer.setData(gc,JSON.stringify({paths:t,move:n})),e.dataTransfer.setData(`text/plain`,t.join(`\r
`)),e.dataTransfer.setData(`text/uri-list`,t.map(Sc).join(`\r
`)),e.dataTransfer.effectAllowed=`copyMove`}function wc({items:e,clipboardItems:t,clipboardMove:n,visible:r,position:i,currentDirectory:a,onPosition:o,onAdd:s,onRemove:c,onClear:l,onClose:u,onCopyToClipboard:d,onTransfer:f}){let p=B(),[m,h]=(0,Y.useState)(()=>new Set),[g,_]=(0,Y.useState)(!1),v=(0,Y.useRef)(null),y=(0,Y.useMemo)(()=>e.filter(e=>m.has(e.path)),[e,m]),b=(0,Y.useMemo)(()=>t.filter(e=>m.has(e.path)),[t,m]),ee=(0,Y.useRef)(null);if((0,Y.useEffect)(()=>{if(!r)return;let e=(e,t)=>{let n=ee.current?.getBoundingClientRect();return n!==void 0&&e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom},t=t=>{let n=t.dataTransfer;n&&vc(n)&&e(t.clientX,t.clientY)&&(t.preventDefault(),n.dropEffect=`copy`)},n=t=>{if(t.defaultPrevented||!e(t.clientX,t.clientY))return;let{paths:n}=yc(t);n.length!==0&&(t.preventDefault(),s(n))};return window.addEventListener(`dragover`,t,!0),window.addEventListener(`drop`,n,!0),()=>{window.removeEventListener(`dragover`,t,!0),window.removeEventListener(`drop`,n,!0)}},[r,s]),!r)return null;let x=new Set([...e,...t].map(e=>e.path)),S=x.size>0&&[...x].every(e=>m.has(e)),C=x.size,w=e=>{h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},T=()=>{h(S?new Set:x)},te=e=>{v.current={x:e.clientX,y:e.clientY,left:i.x,top:i.y},e.currentTarget.setPointerCapture(e.pointerId),_(!0)},E=e=>{let t=v.current;t&&o({x:Math.max(0,Math.min(window.innerWidth-120,t.left+e.clientX-t.x)),y:Math.max(38,Math.min(window.innerHeight-80,t.top+e.clientY-t.y))})},ne=e=>{v.current&&(v.current=null,_(!1),e.currentTarget.releasePointerCapture(e.pointerId))},re=()=>{let e=y.map(e=>e.path);e.length!==0&&(c(e),h(t=>{let n=new Set(t);return e.forEach(e=>n.delete(e)),n}))},ie=()=>{let e=y.map(e=>e.path);e.length!==0&&d(e)},ae=()=>{let e=new Map;for(let t of y)e.set(t.path,!0);for(let t of b)e.has(t.path)||e.set(t.path,n);let t=[...e].filter(([,e])=>e).map(([e])=>e),r=[...e].filter(([,e])=>!e).map(([e])=>e);t.length>0&&f(t,a,!0),r.length>0&&f(r,a,!1),h(new Set)},D=(e,t)=>{let n=m.has(e.path);return(0,$.jsxs)(Fc,{$checked:n,draggable:!0,onClick:()=>w(e.path),onDragStart:r=>{Cc(r,n&&m.size>0?[...new Set([...y,...b].map(e=>e.path))]:[e.path],t)},title:e.path,children:[(0,$.jsx)(Ic,{$checked:n,onClick:t=>{t.stopPropagation(),w(e.path)},type:`button`,children:n&&(0,$.jsx)($e,{size:8})}),(0,$.jsx)(hc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:16}),(0,$.jsxs)(Lc,{children:[(0,$.jsx)(Rc,{children:e.name}),(0,$.jsx)(zc,{children:L(e.path)})]})]},`${t?`tray`:`clipboard`}:${e.path}`)},oe=e=>{vc(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`)};return(0,$.jsxs)(Tc,{$dragging:g,"data-tray":`true`,ref:ee,style:{left:i.x,top:i.y},onDragEnter:oe,onDragOver:oe,onDrop:e=>{let{paths:t}=yc(e);t.length>0&&(e.preventDefault(),s(t))},children:[(0,$.jsxs)(Ec,{onPointerDown:te,onPointerMove:E,onPointerUp:ne,children:[(0,$.jsxs)(Dc,{children:[(0,$.jsx)(Yt,{size:12}),p(`tray`),(0,$.jsx)(Le,{filled:!0,padding:`0 5px`,tone:`count`,children:C})]}),(0,$.jsxs)(Oc,{onPointerDown:e=>e.stopPropagation(),children:[(0,$.jsx)(kc,{onClick:T,title:p(S?`select_none`:`select_all`),type:`button`,children:p(S?`none`:`all`)}),(0,$.jsx)(kc,{onClick:l,title:p(`remove_everything_from_the_tray`),type:`button`,children:p(`clear`)}),(0,$.jsx)(Ac,{onClick:u,title:p(`hide_the_tray`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]})]}),(0,$.jsxs)(jc,{children:[(0,$.jsxs)(Nc,{children:[p(`in_this_app`),(0,$.jsx)(Le,{filled:!0,padding:`0 5px`,tone:`count`,children:e.length})]}),e.length===0&&(0,$.jsx)(Mc,{children:p(`drag_files_or_folders_here`)}),e.map(e=>D(e,!0)),t.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Nc,{$clipboard:!0,children:[p(`clipboard`),(0,$.jsx)(Le,{filled:!0,padding:`0 5px`,tone:`count`,children:t.length}),n&&(0,$.jsx)(Pc,{children:p(`cut`)})]}),t.map(e=>D(e,n))]})]}),(0,$.jsxs)(Bc,{children:[(0,$.jsx)(Vc,{$plain:!0,disabled:y.length===0,onClick:ie,title:p(`write_the_selected_tray_entries_to_the_system_clipboard`),type:`button`,children:p(`to_clipboard`)}),(0,$.jsx)(Vc,{disabled:m.size===0||!a,onClick:ae,type:`button`,children:p(`move_here`)}),(0,$.jsx)(Vc,{$danger:!0,disabled:y.length===0,onClick:re,type:`button`,children:p(`remove`)})]})]})}var Tc=z.div`
    position: fixed;
    z-index: 55;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${Zt}
    ${on}
    overflow: hidden;
    user-select: none;
    cursor: ${({$dragging:e})=>e?`grabbing`:`default`};
    transition: box-shadow 160ms ease;
`,Ec=z.div`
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
`,Dc=z.span`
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
`,Oc=z.span`
    display: flex;
    align-items: center;
    gap: 3px;
`,kc=z.button`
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
`,Ac=z.button`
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
`,jc=z.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`,Mc=z.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Nc=z.div`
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
`,Pc=z.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`,Fc=z.div`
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
`,Ic=z.button`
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
`,Lc=z.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`,Rc=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zc=z.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bc=z.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`,Vc=z.button`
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
`,Hc=200,Uc=3e3,Wc=new Set,Gc={},Kc=`yafm.columnWidths`,qc=64,Jc=720,Yc=160;function Xc({listing:e,loading:t,error:n,find:a=gi,view:s,showImages:c,imageStripHeight:l=190,onImageStripHeight:u,onSort:d,onSetTags:f,onOpen:p,onOpenFile:h,onSelectEntry:g,onOpenExternally:_,showCheckboxes:v=!0,openOnSingleClick:y=!1,shortcuts:b=ni(),enableShortcuts:ee=!0,refreshToken:x=0,onRefresh:C,onRename:T,onClipboardChanged:E,cutPaths:re=Wc,onTransfer:ie,onAddToTray:ae,platform:D,onAddFavorite:ce,onRemoveFavorite:le,favoritePaths:O,onExtractArchive:ue,onOpenAsArchive:de,onAddToStartMenu:fe,onPaste:me,confirmDelete:he=!1,previewVideoAudio:ge=!1,previewVideoAutoplay:A=!1,showDetails:_e=!0,onPreviewInfo:ve,onActivate:ye,groupOf:xe,onGridScroll:Se,gridFooter:j,allowBackgroundMenu:M=!0,readOnly:N=!1,onSelectionChange:Ce,onSelectionCountChange:we,selectionMenuRequest:Ee,selectionMenuId:ke,singleSelect:Ae=!1,pendingRename:je=null,pendingRenameToken:Me=0,selectMatchesToken:Ne=0,selectRequest:P=null,onLoadMore:Pe,onLoadRest:Fe,onEnsureComplete:Ie,busyPaths:F=Gc}){let I=B(),Le=pa(),Re=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),Be=(0,Y.useRef)(null),Ve=(0,Y.useRef)(0),Ue=(0,Y.useRef)(null),We=(0,Y.useRef)(null),Ge=(0,Y.useRef)(0),qe=(0,Y.useRef)(null),[Je,L]=(0,Y.useState)({top:0,height:640}),Ye=(0,Y.useRef)(null),Xe=(0,Y.useRef)(!1),Ze=(0,Y.useRef)(!1),Qe=(0,Y.useRef)(null),et=(0,Y.useRef)(null),[tt,R]=(0,Y.useState)(null),nt=be(l,u),[rt,it]=(0,Y.useState)(Hc),[at,ot]=(0,Y.useState)(()=>new Set),[st,ct]=(0,Y.useState)(()=>xi(Kc)??{}),lt=(0,Y.useRef)(at),ut=(0,Y.useRef)([]);lt.current=at,(0,Y.useEffect)(()=>Ce?.([...at]),[at,Ce]),(0,Y.useEffect)(()=>we?.(at.size),[at,we]),(0,Y.useEffect)(()=>{let e=Ee;if(!e||e.token===pt.current)return;pt.current=e.token;let t=[...lt.current].filter(e=>!ua(F,e));t.length!==0&&(ft({x:e.x,y:e.y,paths:t,background:!1}),Mr().then(Ot,()=>Ot(!1)))},[F,Ee]);let[dt,ft]=(0,Y.useState)(null),pt=(0,Y.useRef)(0),[mt,ht]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null),[vt,yt]=(0,Y.useState)(null),[bt,xt]=(0,Y.useState)(null),St=(0,Y.useRef)(bt);St.current=bt;let Ct=(0,Y.useRef)(0),z=(0,Y.useRef)(ye);z.current=ye;let[wt,Tt]=(0,Y.useState)(()=>{let e=_i(`yafm.preview.width`,320);return e>=220?e:320}),Et=(0,Y.useCallback)(e=>{Tt(e),bi(`yafm.preview.width`,e)},[]),[Dt,Ot]=(0,Y.useState)(!1),kt=(0,Y.useCallback)((e,t)=>{let n=[...lt.current];n.length!==0&&(ft({x:e,y:t,paths:n,background:!1}),Mr().then(Ot,()=>Ot(!1)))},[]);(0,Y.useEffect)(()=>{if(ke)return Ei(ke,at.size>0?kt:null),()=>Ei(ke,null)},[ke,at,kt]),(0,Y.useEffect)(()=>{ot(new Set),xt(null),ft(null),Ye.current=null},[e?.path]),(0,Y.useEffect)(()=>{ot(new Set),xt(null),Ye.current=null},[x]);let At=a.query.length>0,jt=(0,Y.useMemo)(()=>Ke.filter(e=>s.columns?.includes(e.id)),[s.columns]),Mt=s.columns?.includes(`linkTarget`)??!1,Nt=(0,Y.useCallback)(e=>Math.min(Jc,Math.max(qc,st[e.id]??e.width)),[st]),Pt=(0,Y.useMemo)(()=>`minmax(160px, 1fr) ${jt.map(e=>`${Nt(e)}px`).join(` `)}`.trim(),[jt,Nt]),Ft=(0,Y.useRef)(null),It=(0,Y.useRef)(null),Lt=()=>Math.floor(It.current?.getBoundingClientRect().width??Yc),Rt=e=>{let t=jt[0];t&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:t.id,start:Nt(t)},startX:e.clientX,nameStart:Lt()})},zt=(e,t)=>{let n=jt[t],r=jt[t+1];n&&r&&(e.preventDefault(),e.stopPropagation(),Ft.current={left:{id:n.id,start:Nt(n)},right:{id:r.id,start:Nt(r)},startX:e.clientX,nameStart:0})},Bt=e=>ct(t=>{let n={...t};return delete n[e],hi(Kc,n),n});(0,Y.useEffect)(()=>{let e=e=>{let t=Ft.current;if(!t)return;let n=e.clientX-t.startX;ct(e=>{if(!t.right){let r=Math.max(0,t.nameStart-Yc),i=Math.min(Math.min(Jc,t.left.start+r),Math.max(qc,t.left.start-n));return e[t.left.id]===i?e:{...e,[t.left.id]:i}}let r=t.left.start+t.right.start,i=Math.min(Jc,Math.max(qc,t.left.start+n)),a=Math.min(Math.min(Jc,r-qc),Math.max(Math.max(qc,r-Jc),i));return{...e,[t.left.id]:a,[t.right.id]:r-a}})},t=()=>{Ft.current&&(Ft.current=null,ct(e=>(hi(Kc,e),e)))};return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[]),(0,Y.useEffect)(()=>{let e=()=>ct(()=>(hi(Kc,{}),{}));return window.addEventListener(He,e),()=>window.removeEventListener(He,e)},[]);let Vt=(0,Y.useMemo)(()=>({query:a?.query??``,matchCase:a?.matchCase??!1,regex:a?.regex??!1}),[a?.query,a?.matchCase,a?.regex]),Ht=a?.mode??`dim`,Ut=(0,Y.useDeferredValue)(Vt),Wt=(0,Y.useRef)(null),V=(0,Y.useMemo)(()=>{if(!e)return[];let t=e.git?new Map(Object.entries(e.git.entries).map(([e,t])=>[e.toLowerCase(),t])):null,n=e.repositories?new Set(e.repositories):null,r=[e.path,e.signature,e.ordered??!1,e.tags,e.git,e.repositories,s.sort===`size`||s.sort===`items`?e.folderSizes:null,s.sort===`size`||s.sort===`items`?e.counts:null,At,Ut,Ht,Le,s.sort,s.sortDescending,I,re],i=r=>{let i=r.isDirectory?ma(Le,r.fullPath):void 0,a=i?.name||r.name;return{entry:r,place:i,label:a,ranges:At?wi(a,Ut):null,tags:e.tags[r.name]??[],git:t?.get(r.name.toLowerCase())??null,repository:r.isDirectory&&(n?.has(r.name)??!1),cut:re.has(r.fullPath)}},a=Wt.current,o=a!==null&&r.length===a.shape.length&&r.every((e,t)=>e===a.shape[t]),c=a!==null&&o&&a.entries.length<=e.entries.length&&(a.entries.length===0||a.entries[0]===e.entries[0]&&a.entries[a.entries.length-1]===e.entries[a.entries.length-1]),l=e.ordered&&(s.sort===`modified`||s.sort===`created`),u=rl(s,e,I),d;if(c&&a!==null){let t=[];for(let n=a.entries.length;n<e.entries.length;n++){let r=i(e.entries[n]);At&&Ht!==`dim`&&r.ranges===null||t.push(r)}d=l?t.length===0?a.rows:[...a.rows,...t]:t.length>4e3?il([...a.rows,...t],s,e,I):al(a.rows,t,u)}else{let t=e.entries.map(i).filter(e=>!At||Ht===`dim`||e.ranges!==null);d=l?t:il(t,s,e,I)}return Wt.current={shape:r,entries:e.entries,rows:d},d},[e?.entries,e?.tags,e?.path,e?.signature,e?.ordered,e?.git,s.sort===`size`||s.sort===`items`?e?.folderSizes:null,s.sort===`size`||s.sort===`items`?e?.counts:null,At,Ut,Ht,Le,s.sort,s.sortDescending,I,re]);ut.current=V,(0,Y.useEffect)(()=>{Ne!==0&&ot(new Set(ut.current.filter(e=>e.ranges!==null).map(e=>e.entry.fullPath)))},[Ne]);let Gt=Math.max(40,s.iconSize+20),Kt=(Pe!==void 0||Fe!==void 0)&&!At?Math.max(V.length,e?.total??0):V.length,qt=Math.min(Math.max(0,Math.floor(Je.top/Gt)-4),Kt),Jt=Math.min(Kt,qt+Math.ceil(Je.height/Gt)+10),H=Math.min(Jt,V.length),Yt=(0,Y.useMemo)(()=>V.slice(Math.min(qt,V.length),H),[V,qt,H]),Xt=Math.max(0,Jt-Math.max(qt,V.length));(0,Y.useEffect)(()=>{V.length===0||Kt<=V.length||(qt>=V.length?Fe?Fe():Pe?.():Jt>=V.length&&Pe?.())},[Pe,Fe,V.length,Kt,qt,Jt]),(0,Y.useEffect)(()=>{let e=We.current;if(!e||s.mode!==`list`)return;e.scrollTo({top:0,behavior:`instant`}),L({top:0,height:e.clientHeight});let t=()=>L(t=>t.height===e.clientHeight?t:{...t,height:e.clientHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[s.mode]),(0,Y.useEffect)(()=>{L(e=>({...e,top:0})),We.current&&We.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{if(a.currentPath){if(s.mode===`list`){let e=V.findIndex(e=>e.entry.fullPath===a.currentPath),t=We.current;if(e<0||!t)return;let n=e*Gt;(n<t.scrollTop||n+Gt>t.scrollTop+t.clientHeight)&&(t.scrollTop=Math.max(0,n-t.clientHeight/2))}else Re.current?.scrollIntoView({block:`nearest`})}},[a.currentPath,s.mode,V,Gt]);let[Zt,Qt]=(0,Y.useState)({section:0,line:0}),[$t,en]=(0,Y.useState)({columns:0,header:44,gap:10,margin:22}),tn=(0,Y.useRef)(null),nn=s.mode===`grid`,rn=(0,Y.useMemo)(()=>{if(!nn)return[];if(!xe)return ki(V,ji,e=>e.entry);let e=[];for(let t of V){let n=xe(t.entry),r=e[e.length-1];!r||r.label!==n.label?e.push({id:`${n.id}#${e.length}`,label:n.label,items:[t]}):r.items.push(t)}return e},[V,nn,xe]);(0,Y.useLayoutEffect)(()=>{let e=Qe.current;if(!e)return;let t=e.querySelector(`h3`),n=t?.nextElementSibling;if(!t||!n)return;let r=getComputedStyle(n),i=r.gridTemplateColumns.split(` `).filter(Boolean).length,a=Number.parseFloat(r.rowGap)||0,o=t.getBoundingClientRect().height+(Number.parseFloat(getComputedStyle(t).marginBottom)||0),s=e.querySelectorAll(`section`),c=s.length>1?Number.parseFloat(getComputedStyle(s[1]).marginTop)||0:$t.margin;en(e=>e.columns===i&&e.gap===a&&Math.abs(e.header-o)<.5&&Math.abs(e.margin-c)<.5?e:{columns:i,header:o,gap:a,margin:c})});let[,an]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=Qe.current;if(!e||s.mode!==`grid`)return;let t=new ResizeObserver(()=>an(e=>e+1));return t.observe(e),()=>t.disconnect()},[s.mode]);let on=(0,Y.useMemo)(()=>{let e=s.gridSize,t=Math.max(1,$t.columns),{header:n,gap:r,margin:i}=$t,a=0;return{items:rn.map((o,s)=>{let c=Math.ceil(o.items.length/t),l=c===0?0:c*e+(c-1)*r,u={section:o,start:a,height:n+l};return a=u.start+u.height+(s===rn.length-1?0:i),u}),tile:e,columns:t,header:n,gap:r,margin:i,total:a}},[rn,$t,s.gridSize]),sn=(0,Y.useMemo)(()=>{let{items:e,columns:t,tile:n,gap:r,header:i,margin:a,total:o}=on;if(e.length===0)return{parts:[],top:0,height:0,total:0};let s=Math.min(Math.max(Zt.section,0),e.length-1),c=e[s],l=Math.max(1,Math.ceil(c.section.items.length/t)),u=Math.min(Math.max(Zt.line,0),l-1),d=c.start+(u>0?i+u*(n+r):0),f=[],p=320,m=0;for(let o=s;o<e.length&&p>0;o++){let c=e[o],l=o===s?u*t:0,d=Math.min(c.section.items.length-l,p);if(d<=0)continue;let h=!(o===s&&u>0),g=Math.ceil(d/t);f.push({id:c.section.id,label:c.section.label,items:c.section.items.slice(l,l+d),total:c.section.items.length,headerShown:h}),m+=(h?i:0)+g*n+(g-1)*r,f.length>1&&(m+=a),p-=d}return{parts:f,top:d,height:m,total:o}},[on,Zt]),cn=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=Qe.current,t=tn.current;if(!e||!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=_l(on,Math.max(0,r-e.clientHeight/2));Qt(e=>e.section===i.section&&e.line===i.line?e:i)},[on.columns,on.tile,on.header,on.gap,on.margin]),(0,Y.useLayoutEffect)(()=>{let e=cn.current,t=Qe.current,n=tn.current;if(cn.current=null,e===null||!t||!n)return;let r=n.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop;t.scrollTo({top:Math.max(0,r+e.top-t.clientHeight/3),behavior:`instant`})},[Zt]);let ln=(0,Y.useRef)(0),un=(0,Y.useCallback)(e=>{ln.current===0&&(ln.current=requestAnimationFrame(()=>{ln.current=0;let t=tn.current;if(!t)return;let n=t.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop,r=Math.max(0,e.scrollTop-n),i=e.clientHeight,{top:a,height:o}=sn;if(r<a-2||r+i*1.5>a+o){let e=_l(on,Math.max(0,r-i));Qt(t=>t.section===e.section&&t.line===e.line?t:e)}e.scrollTop+i>=e.scrollHeight-600&&Pe?.()}))},[on,sn,Pe]);(0,Y.useEffect)(()=>()=>{Ge.current!==0&&cancelAnimationFrame(Ge.current),ln.current!==0&&cancelAnimationFrame(ln.current)},[]);let dn=(0,Y.useCallback)(e=>{for(let t=0;t<on.items.length;t++){let n=on.items[t].section.items.findIndex(t=>m(t.entry.fullPath,e));if(n<0)continue;let r=Math.floor(n/on.columns),i=on.items[t].start+(r>0?on.header+r*(on.tile+on.gap):0);return cn.current={top:i},Qt({section:t,line:r}),!0}return!1},[on]),fn=(0,Y.useCallback)(e=>{let t=e.filter(e=>V.some(t=>m(t.entry.fullPath,e)));if(t.length===0)return!1;let n=t[0],r=V.findIndex(e=>m(e.entry.fullPath,n));return ot(new Set(t)),Ye.current=n,s.mode===`list`&&We.current&&r>=0?We.current.scrollTo({top:Math.max(0,r*Gt-We.current.clientHeight/2),behavior:`instant`}):dn(n),!0},[V,Gt,s.mode,dn]);(0,Y.useEffect)(()=>{let e=ze.current;e&&e.length!==0&&fn(e)&&(ze.current=null)},[fn]);let pn=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{P&&m(P.directory,e?.path??``)&&P.token!==pn.current&&fn(P.paths)&&(pn.current=P.token)},[P,e?.path,fn]),(0,Y.useEffect)(()=>{cn.current=null,Qt({section:0,line:0}),Qe.current&&Qe.current.scrollTo({top:0,behavior:`instant`})},[e?.path]),(0,Y.useEffect)(()=>{Zt.section<rn.length||(cn.current=null,Qt({section:0,line:0}),Qe.current&&Qe.current.scrollTo({top:0,behavior:`instant`}))},[rn.length,Zt.section]),(0,Y.useEffect)(()=>{a.currentPath&&s.mode===`grid`&&dn(a.currentPath)},[a.currentPath,dn,s.mode]);let mn=(0,Y.useMemo)(()=>c?V.filter(e=>!e.entry.isDirectory&&Di(e.entry.name)):[],[V,c]),hn=mn.length,gn=(0,Y.useMemo)(()=>mn.map(e=>e.entry.fullPath),[mn]),_n=(0,Y.useMemo)(()=>mn.slice(0,rt),[mn,rt]),vn=(0,Y.useMemo)(()=>c?ki(_n,Oi,e=>e.entry):[],[_n,c]),yn=(0,Y.useMemo)(()=>vn.flatMap(e=>e.items.map(e=>e.entry.fullPath)),[vn]),bn=gn.filter(e=>at.has(e)).length,xn=gn.length>0&&bn===gn.length,Sn=bn>0&&!xn;(0,Y.useEffect)(()=>{it(Hc),Be.current=null,window.clearTimeout(Ve.current)},[e?.path]),(0,Y.useEffect)(()=>{c&&s.mode===`list`||(Xe.current=!1)},[c,s.mode]);let Cn=(0,Y.useMemo)(()=>V.map(e=>e.entry.fullPath),[V]),wn=(0,Y.useMemo)(()=>nn?rn.flatMap(e=>e.items.map(e=>e.entry.fullPath)):Cn,[Cn,nn,rn]),Tn=V.length>0&&at.size>=V.length,En=at.size>0&&!Tn,Dn=!Ie||At||(e?.entries.length??0)>=(e?.total??0),On=e=>{if(Ae)return;if(!Dn){Be.current=e,Ie?.(),window.clearTimeout(Ve.current),Ve.current=window.setTimeout(()=>{Be.current&&(Be.current=null,ot(new Set(ut.current.map(e=>e.entry.fullPath))))},Uc);return}let t=e===`rows`?Cn:gn;window.clearTimeout(Ve.current),Be.current=null,ot(new Set(t)),Ye.current=t[0]??null};(0,Y.useEffect)(()=>{let e=Be.current;if(!e||!Dn)return;window.clearTimeout(Ve.current),Be.current=null;let t=e===`rows`?V.map(e=>e.entry.fullPath):gn;ot(new Set(t)),Ye.current=t[0]??null},[gn,V,Dn]);let kn=()=>{Ae||(Tn?In():On(`rows`))},An=(0,Y.useCallback)((e,t)=>{Ae||e.length===0||(ot(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r}),t&&(Ye.current=e[0]??null))},[Ae]),jn=e?.path??``,Mn=(0,Y.useCallback)((e,t)=>{if(Ae){Ye.current=t,ot(new Set([t]));return}let n=e.ctrlKey||e.metaKey;ot(r=>{if(e.shiftKey&&Ye.current!==null){let e=Cn.indexOf(Ye.current),i=Cn.indexOf(t);if(e>=0&&i>=0){let t=Math.min(e,i),a=Math.max(e,i),o=n?new Set(r):new Set;for(let e=t;e<=a;e++)o.add(Cn[e]);return o}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),Ye.current=t,e}return Ye.current=t,new Set([t])})},[Cn,Ae]),Nn=(0,Y.useCallback)((e,t)=>{Ze.current=!1,Mn(e,t)},[Mn]),Pn=(0,Y.useCallback)((e,t)=>{Ze.current=!0,Mn(e,t)},[Mn]),Fn=(0,Y.useCallback)(e=>{Ae?(Ye.current=e,ot(new Set([e]))):(Ye.current=e,ot(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n}))},[Ae]),In=(0,Y.useCallback)(()=>{Ye.current=null,Ze.current=!1,Be.current=null,window.clearTimeout(Ve.current),ot(new Set)},[]);(0,Y.useEffect)(()=>{if(Me===0||!je||Ct.current===Me||!e?.entries.some(e=>e.fullPath===je))return;Ct.current=Me,Ye.current=je,ot(new Set([je])),xt({path:je,value:se(je)});let t=V.findIndex(e=>e.entry.fullPath===je),n=We.current;if(!(t<0||!n)){if(s.mode===`list`){let e=t*Gt;n.scrollTop=Math.max(0,e-n.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(je)}"]`)?.scrollIntoView({block:`nearest`})})}},[We,e,je,Me,Gt,V,s.mode]),(0,Y.useEffect)(()=>{if(!bt)return;let e=V.findIndex(e=>e.entry.fullPath===bt.path),t=We.current;if(!(e<0||!t)){if(s.mode===`list`){let n=e*Gt;t.scrollTop=Math.max(0,n-t.clientHeight/2)}else window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(bt.path)}"]`)?.scrollIntoView({block:`nearest`})})}},[We,bt,Gt,V,s.mode]);let Ln=(0,Y.useCallback)(()=>ft(null),[]),Rn=(0,Y.useCallback)((e,t)=>{ua(F,e.fullPath)||(e.isDirectory?p(e.fullPath,ri(t)):h?.(e.fullPath,ri(t)))},[F,p,h]),zn=(0,Y.useCallback)((e,t,n)=>{ua(F,e.fullPath)||R({entry:e,x:t,y:n})},[F]),Bn=(0,Y.useRef)(null),Vn=(0,Y.useCallback)(e=>{let t=e.target?.closest(`[data-path]`);if(!t?.dataset.path)return;let n=t.dataset.path,r=at.has(n)?[...at]:[n];r.some(e=>ua(F,e))?e.preventDefault():Cc(e,r)},[F,at]),Hn=(0,Y.useCallback)(e=>{if(!vc(e.dataTransfer))return;e.preventDefault();let t=e.target?.closest(`[data-path]`);Bn.current=t?.dataset.directory===`true`?t.dataset.path??jn:jn,e.dataTransfer.dropEffect=e.ctrlKey?`copy`:`move`},[jn]),Un=(0,Y.useCallback)(e=>{if(N)return;let{paths:t,move:n}=yc(e),r=Bn.current??jn;Bn.current=null,t.length!==0&&ie&&(e.preventDefault(),ie(t,r,!e.ctrlKey&&n))},[jn,ie,N]),Wn=(0,Y.useCallback)((e,t)=>{if(e.preventDefault(),e.stopPropagation(),N||ua(F,t??jn)||!t&&!M||t&&ua(F,t))return;let n=lt.current;t&&!n.has(t)&&ot(new Set([t])),t&&(Ye.current=t);let r=t?n.has(t)?[...n]:[t]:[];ft({x:e.clientX,y:e.clientY,paths:r,background:!t}),Mr().then(Ot,()=>Ot(!1))},[M,F,jn]),U=(0,Y.useCallback)(()=>C?.(),[C]),Gn=(e,t)=>{Ye.current=e,ot(new Set([e])),t&&xt({path:e,value:se(e)}),U()},Kn=mt&&(0,$.jsx)(ro,{initialDirectory:jn,initialName:mt.name,onCancel:()=>ht(null),onCompress:async e=>{let t=await Lr(mt.paths,e);return t.cancelled?!0:!t.ok||!t.path?(Oa(t.error??I(`could_not_create_the_archive`)),!1):(Gn(t.path,!1),!0)}}),qn=gt&&(0,$.jsx)(yo,{confirmLabel:I(`git_commit`),initial:``,onCancel:()=>_t(null),onConfirm:e=>{let t=gt;_t(null),La(jn,e,t).then(e=>{e.ok?U():Oa(e.message??I(`git_operation_failed`))})},title:I(`git_commit_message`)}),Jn=async(e,t=!1)=>{let n=e.filter(e=>!ua(F,e));if(n.length===0)return;let r=t;if(e.some(pe)){let t=[];for(let n of e)if(!pe(n))t.push(n);else{if(ut.current.find(e=>e.entry.fullPath===n)?.entry?.isDirectory){Oa(I(`folders_on_a_shared_device_cannot_be_copied_yet`));return}try{t.push(await li(n))}catch(e){Oa(e instanceof Error?e.message:I(`the_file_could_not_be_copied`));return}}n=t,r=!1}await kr(n,r)&&(Ot(!0),E?.())},Yn=async e=>{if(!e||ua(F,e))return;let t=await Cr(e);t.cancelled||(t.ok?(ze.current=t.created,U(),me?.()):Oa(I(`nothing_on_the_clipboard_could_be_pasted_here`)))},Xn=async(e,t=!1)=>{if(!jn)return;let n=e===null?await Dr(jn,t):await Or(jn,e);!n.ok||n.path===null?Oa(n.error??I(`could_not_create_the_item`)):(Ye.current=n.path,ot(new Set([n.path])),xt({path:n.path,value:se(n.path)}),U())},Zn=e=>{ua(F,e.fullPath)||(ot(new Set([e.fullPath])),Ye.current=e.fullPath,xt({path:e.fullPath,value:e.name}))},Qn=(0,Y.useCallback)(e=>xt(t=>t&&{...t,value:e}),[]),$n=(0,Y.useCallback)(()=>xt(null),[]),er=(0,Y.useCallback)(async()=>{let e=St.current;if(xt(null),!e)return;let t=e.value.trim();if(t.length===0)return;let n=ut.current.find(t=>t.entry.fullPath===e.path)?.entry;if(!n||t===n.name||ua(F,e.path))return;let r=await yr(e.path,t);r.ok?(In(),r.path&&T?.(e.path,r.path),U(),window.setTimeout(()=>U(),250)):Oa(r.error??I(`could_not_rename_the_entry`))},[F,In,T,U,I]),tr=async(e,t=!1)=>{let n=e.filter(e=>!ua(F,e));if(n.length===0||(t||he)&&!await nr(n,t))return;let r=t,i=await Rr(n,r);if(!i.ok&&i.needsPermanent){if(!await nr(n,!0))return;r=!0,i=await Rr(n,!0)}if(!i.ok&&i.needsRunningConfirm){if(!await rr(n,r,i.running??[],!1))return;i=await Rr(n,r,!0)}if(!i.ok&&!i.needsRunningConfirm&&(i.running?.length??0)>0)await rr(n,r,i.running??[],!0);else if(i.ok)In(),U();else{if(i.cancelled){U();return}Oa(i.error??I(r?`could_not_delete_the_selection`:`could_not_move_the_selection_to_the_recycle_bin`))}},nr=(0,Y.useCallback)((e,t)=>new Promise(n=>yt({paths:e,permanent:t,resolve:n})),[]),rr=(0,Y.useCallback)((e,t,n,r)=>new Promise(i=>yt({paths:e,permanent:t,running:!0,blocked:r,programs:n,resolve:i})),[]),ir=(0,Y.useCallback)(e=>{yt(t=>(t?.resolve(e),null))},[]),ar=(0,Y.useCallback)(()=>Ze.current&&et.current!==null,[]),or=(0,Y.useCallback)(()=>ar()?yn:wn,[ar,yn,wn]),sr=(0,Y.useCallback)(e=>{let t=ar(),n=t?et.current:s.mode===`grid`?Qe.current:We.current;if(!n||!t&&s.mode===`list`&&(e===`left`||e===`right`))return;let r=or();if(r.length===0)return;let i=Ye.current&&r.includes(Ye.current)?Ye.current:at.size===1?[...at][0]:null,a=[...n.querySelectorAll(`[data-path]`)],o=i?a.find(e=>e.dataset.path===i):void 0,c=i?r.indexOf(i):-1,l=e===`left`?-1:1,u;u=o?e===`left`||e===`right`?r[((c<0?l>0?-1:0:c)+l+r.length)%r.length]:Qc(a,o.getBoundingClientRect(),e)?.dataset.path??(c>=0?r[c+(e===`down`?1:-1)]:r[0]):a[0]?.dataset.path??r[0],u&&(ot(new Set([u])),Ye.current=u,window.requestAnimationFrame(()=>{n.querySelector(`[data-path="${CSS.escape(u)}"]`)?.scrollIntoView({block:`nearest`})}))},[or,at,ar,s.mode]);(0,Y.useEffect)(()=>{if(!ee||dt)return;let e=e=>{if(ti(e.target))return;z.current?.();let t=Ur(e),n=[...at],r=n.length===1?V.find(e=>e.entry.fullPath===n[0])?.entry:void 0,i=t=>{e.preventDefault(),t()};if(t===`arrowup`||t===`arrowdown`||t===`arrowleft`||t===`arrowright`)e.preventDefault(),sr(t.slice(5));else if(t===`home`||t===`end`){let n=or();if(n.length===0)return;e.preventDefault();let r=t===`home`?n[0]:n[n.length-1];ot(new Set([r])),Ye.current=r,window.requestAnimationFrame(()=>{document.querySelector(`[data-path="${CSS.escape(r)}"]`)?.scrollIntoView({block:`nearest`})})}else J(b,`copy`,t)&&i(()=>{n.length>0&&Jn(n)}),!N&&J(b,`duplicate`,t)&&i(()=>{n.length!==0&&jn&&_r(n,jn,!1).then(e=>{e.ok&&(e.created.length>0&&ot(new Set(e.created)),U())})}),J(b,`cut`,t)&&i(()=>{n.length>0&&Jn(n,!0)}),!N&&J(b,`paste`,t)&&i(()=>void Yn(jn)),!N&&J(b,`delete`,t)&&i(()=>{n.length>0&&tr(n)}),!N&&J(b,`deletePermanently`,t)&&i(()=>{n.length>0&&tr(n,!0)}),J(b,`selectAll`,t)&&i(()=>{On(Xe.current&&c&&gn.length>0?`previews`:`rows`)}),J(b,`invertSelection`,t)&&i(()=>{ot(new Set(Cn.filter(e=>!at.has(e)))),Ye.current=Cn[0]??null}),!N&&J(b,`rename`,t)&&r&&i(()=>void Zn(r)),J(b,`open`,t)&&r&&!ua(F,r.fullPath)&&i(()=>{r.isDirectory?p(r.fullPath):h?.(r.fullPath)}),!N&&J(b,`newFolder`,t)&&i(()=>void Xn(null)),!N&&J(b,`terminal`,t)&&i(()=>void xr(jn)),!N&&J(b,`properties`,t)&&i(()=>void dr(n.length>0?n:jn?[jn]:[]))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[Cn,F,Jn,Xn,jn,ee,dt,p,h,or,Yn,gn,N,tr,Zn,V,at,b,c,sr]);let cr=vt?.running?(0,$.jsx)(Do,{confirmLabel:vt.permanent?I(`delete`):I(`move`),message:vt.blocked?I(`programs_are_using_target_close_them_and_try_again`,{programs:yl(vt.programs),target:vt.paths.length===1?I(`this_item`):I(`count_items`,{count:vt.paths.length})}):I(`programs_are_using_target_continue`,{programs:yl(vt.programs),target:vt.paths.length===1?I(`this_item`):I(`count_items`,{count:vt.paths.length})}),onCancel:()=>ir(!1),onConfirm:vt.blocked?void 0:()=>ir(!0),programs:vt.programs??[]}):vt?(0,$.jsx)(go,{confirmLabel:vt.permanent?I(`delete`):I(`move`),danger:vt.permanent,message:vt.permanent?I(`permanently_delete_target_this_cannot_be_undone`,{target:vt.paths.length===1?I(`this_item`):I(`count_items`,{count:vt.paths.length})}):I(`move_target_to_the_recycle_bin`,{target:vt.paths.length===1?I(`this_item`):I(`count_items`,{count:vt.paths.length})}),onCancel:()=>ir(!1),onConfirm:()=>ir(!0),open:!0,title:vt.permanent?I(`delete_permanently`):I(`move_to_the_recycle_bin`)}):null,W=(0,Y.useMemo)(()=>{if(!e||at.size===0)return null;let t=Cn.find(e=>at.has(e));return t?V.find(e=>e.entry.fullPath===t)?.entry??null:null},[Cn,e,V,at]),lr=(0,Y.useMemo)(()=>{if(!e)return null;let t=e.entries.reduce((t,n)=>t+(n.isDirectory?e.folderSizes[n.name]??0:Math.max(n.size,0)),0),n=e.entries.length;return{name:se(e.path)||e.path,path:e.path,isDirectory:!0,size:t,modified:0,fields:[{label:I(`type`),value:I(`folder`)},{label:I(`location`),value:e.parent??`—`},{label:I(`path`),value:e.path},{label:I(`size`),value:o(t)},{label:I(`items`),value:r(I,n,`k_1_item`,`count_items`)},{label:I(`modified`),value:`—`},{label:I(`created`),value:`—`},{label:I(`attributes`),value:`—`}]}},[e,I]),ur=(0,Y.useMemo)(()=>{if(!W||!e)return null;let t=W.isDirectory?e.folderSizes[W.name]:void 0,n=e.tags[W.name]??[],r=W.name.lastIndexOf(`.`),i=r>0&&r<W.name.length-1?W.name.slice(r+1).toUpperCase():`—`;return{name:W.name,path:W.fullPath,isDirectory:W.isDirectory,size:W.size,modified:W.modified,created:W.created,fields:[{label:I(`type`),value:_a(W.name,W.isDirectory,W.linkTarget,I)},...W.isDirectory&&e.repositories?.includes(W.name)?[{label:I(`git`),value:I(`git_repository`)}]:[],...W.isEncrypted?[{label:I(`encryption`),value:I(`password_required`)}]:[],{label:I(`extension`),value:W.isDirectory?`—`:i},{label:I(`location`),value:e.path},{label:I(`full_path`),value:W.fullPath},{label:I(`size`),value:W.isDirectory?t===void 0?`—`:o(t):o(W.size)},...W.isDirectory?[{label:I(`items`),value:`${e.counts[W.name]??`—`}`}]:[],{label:I(`modified`),value:Oe(W.modified),time:W.modified},{label:I(`created`),value:Oe(W.created),time:W.created},{label:I(`link_status`),value:W.linkTarget==null?W.linkCount>1?I(`hard_link`):`—`:W.linkValid?`ok`:I(`broken`)},...W.linkTarget?[{label:I(`target`),value:W.linkTarget}]:[],...W.linkCount>1?[{label:I(`links`),value:String(W.linkCount)}]:[],{label:I(`attributes`),value:[W.isHidden?I(`hidden`):``,W.isSystem?I(`system`):``].filter(Boolean).join(`, `)||`—`},...n.length>0?[{label:I(`tags`),value:n.join(`, `)}]:[]]}},[e,W,I]),fr=dt?.paths.length===1?dt.paths[0]:null,pr=fr?V.find(e=>e.entry.fullPath===fr)?.entry:void 0,mr=pr?{path:pr.fullPath,isDirectory:pr.isDirectory}:null,hr=(0,Y.useMemo)(()=>{let e=new Map(V.map(e=>[e.entry.fullPath,e.entry.isDirectory]));return(dt?.paths??[]).map(t=>({path:t,isDirectory:e.get(t)??!1}))},[dt,V]),gr=ur??lr,vr=(0,Y.useRef)(ve);vr.current=ve,(0,Y.useEffect)(()=>{vr.current?.(gr)},[ve,gr]);let br=_e&&gr&&(0,$.jsx)(Go,{info:gr,onWidth:Et,selectionNote:at.size>1?r(I,at.size,`k_1_item_selected`,`count_items_selected`):void 0,videoAudio:ge,videoAutoplay:A,width:wt});return n&&!e?(0,$.jsx)(pu,{children:(0,$.jsx)(hu,{children:n})}):!e&&!t?(0,$.jsx)(pu,{children:(0,$.jsx)(mu,{children:I(`nothing_selected`)})}):s.mode===`grid`?(0,$.jsxs)(Il,{onPointerDown:ye,children:[(0,$.jsxs)(Ll,{children:[(0,$.jsxs)(i,{ref:Qe,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;Se?.(t),un(t)},children:[v&&V.length>0&&(0,$.jsxs)(te,{children:[(0,$.jsx)(De,{$checked:!Ae&&Tn,$partial:!Ae&&En,"aria-label":I(Tn?`select_none`:`select_all`),disabled:Ae,onClick:e=>{e.stopPropagation(),kn()},title:I(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,$.jsx)($e,{size:10}):En?(0,$.jsx)(oe,{}):null}),(0,$.jsx)(`span`,{children:I(Tn?`select_none`:`select_all`)})]}),t&&!e?(0,$.jsx)(k,{$size:s.gridSize,children:(0,$.jsx)(wl,{size:s.gridSize})}):(0,$.jsxs)(`div`,{ref:tn,children:[(0,$.jsx)(Vl,{"aria-hidden":`true`,style:{height:sn.top}}),(0,$.jsx)(El,{busyPaths:F,counts:e?.counts,currentPath:At?a.currentPath:null,groups:sn.parts,gridSize:s.gridSize,innerRef:Re,onContextMenu:Wn,onOpen:p,onOpenFile:h,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onToggle:Fn,onTogglePaths:Ae?void 0:An,openOnSingleClick:y,renaming:bt,searching:At,selected:at,showCheckboxes:v,showTarget:Mt}),(0,$.jsx)(Vl,{"aria-hidden":`true`,style:{height:Math.max(0,sn.total-sn.top-sn.height)}})]}),!t&&e&&V.length===0&&(0,$.jsx)(fu,{children:(0,$.jsx)(mu,{children:n??(At&&a.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})}),j]}),dt&&(0,$.jsx)(qa,{canPaste:Dt,directory:jn,platform:D,allowCompression:!0,menu:dt,onAddToTray:ae,onAddFavorite:ce,onRemoveFavorite:le,favoritePaths:O,onExtractArchive:ue,onOpenAsArchive:de,onAddToStartMenu:fe,onArchiveCreated:Gn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:U,onGitCommit:_t,onClose:Ln,onCompressTo:(e,t)=>ht({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:p,onOpenFile:h,onPaste:Yn,onRefresh:U,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:b,target:mr,targets:hr}),Kn,qn,cr]}),br]}):(0,$.jsxs)(Il,{onPointerDown:ye,children:[(0,$.jsxs)(Ll,{children:[(0,$.jsxs)(Rl,{"data-scrollbar":`none`,onScroll:e=>{We.current&&We.current.scrollLeft!==e.currentTarget.scrollLeft&&(We.current.scrollLeft=e.currentTarget.scrollLeft)},ref:Ue,style:{gridTemplateColumns:Pt},children:[(0,$.jsxs)(jl,{ref:It,children:[v&&(0,$.jsx)(De,{$checked:!Ae&&Tn,$partial:!Ae&&En,"aria-label":I(Tn?`select_none`:`select_all`),disabled:Ae,onClick:e=>{e.stopPropagation(),kn()},title:I(Tn?`select_none`:`select_all`),type:`button`,children:Tn?(0,$.jsx)($e,{size:10}):En?(0,$.jsx)(oe,{}):null}),(0,$.jsxs)(zl,{onClick:()=>d(`name`),type:`button`,children:[I(`name`),Zc(s,`name`)]}),(0,$.jsx)(Nl,{"aria-label":I(`resize_column`),onDoubleClick:()=>jt[0]&&Bt(jt[0].id),onPointerDown:Rt,role:`separator`})]}),jt.map((e,t)=>(0,$.jsxs)(Ml,{children:[(0,$.jsxs)(zl,{onClick:()=>d(e.id),type:`button`,children:[I(e.label),Zc(s,e.id)]}),t<jt.length-1&&(0,$.jsx)(Nl,{"aria-label":I(`resize_column`),onDoubleClick:()=>Bt(e.id),onPointerDown:e=>zt(e,t),role:`separator`})]},e.id))]}),(0,$.jsxs)(Bl,{onClick:e=>{e.target===e.currentTarget&&In()},onContextMenu:e=>Wn(e),onDragOver:Hn,onDragStart:Vn,onDrop:Un,onScroll:e=>{let t=e.currentTarget;Ue.current&&Ue.current.scrollLeft!==t.scrollLeft&&(Ue.current.scrollLeft=t.scrollLeft),qe.current=t,Ge.current===0&&(Ge.current=requestAnimationFrame(()=>{Ge.current=0;let e=qe.current;e&&L(t=>t.top===e.scrollTop&&t.height===e.clientHeight?t:{top:e.scrollTop,height:e.clientHeight})}))},ref:We,children:[t&&!e?(0,$.jsx)(Sl,{template:Pt,columns:jt.length}):(0,$.jsxs)($.Fragment,{children:[qt>0&&(0,$.jsx)(`div`,{style:{height:qt*Gt}}),Yt.map(t=>{let n=t.entry.fullPath;return(0,$.jsx)(Ol,{busy:ua(F,n),current:At&&n===a.currentPath,dim:At&&t.ranges===null,height:Gt,iconSize:s.iconSize,innerRef:Re,folderSizes:e.folderSizes,counts:e.counts,tagColors:e.tagColors,onContextMenu:Wn,onOpen:Rn,onRenameCancel:$n,onRenameChange:Qn,onRenameCommit:er,onSelect:Nn,onTagEdit:zn,onToggle:Fn,openOnSingleClick:y,renaming:bt?.path===n?{value:bt.value}:null,row:t,selected:at.has(n),showCheckboxes:v,showTarget:Mt,template:Pt,visible:jt},n)}),Xt>0&&Array.from({length:Xt},(e,t)=>(0,$.jsx)(Cl,{height:Gt},`pending-${t}`)),Jt<Kt&&(0,$.jsx)(`div`,{style:{height:(Kt-Jt)*Gt}})]}),!t&&e&&V.length===0&&(0,$.jsx)(pu,{children:(0,$.jsx)(mu,{children:n??(At&&a.mode===`hide`?I(`no_entries_match_the_search`):I(`this_folder_is_empty`))})})]}),c&&mn.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Te,{onDoubleClick:nt.reset,onPointerDown:nt.onPointerDown,onPointerMove:nt.onPointerMove,onPointerUp:nt.onPointerUp,title:I(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(S,{onPointerEnter:()=>{Xe.current=!0},onPointerLeave:()=>{Xe.current=!1},style:{height:nt.height},children:[(0,$.jsxs)(ne,{children:[v&&!Ae&&gn.length>0&&(0,$.jsx)(De,{$checked:xn,$partial:Sn,"aria-label":I(xn?`select_none`:`select_all`),disabled:Ae,onClick:e=>{e.stopPropagation(),xn?(Be.current=null,An(gn,!1)):On(`previews`)},title:I(xn?`select_none`:`select_all`),type:`button`,children:xn?(0,$.jsx)($e,{size:10}):Sn?(0,$.jsx)(oe,{}):null}),I(`preview`),(0,$.jsx)(w,{children:hn>rt?`${_n.length} / ${hn}`:hn})]}),(0,$.jsx)(i,{ref:et,onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||In()},onContextMenu:e=>Wn(e),onScroll:e=>{let t=e.currentTarget;t.scrollLeft+t.clientWidth<t.scrollWidth-480||it(e=>e<hn?Math.min(hn,e+Hc):e)},children:(0,$.jsx)(El,{busyPaths:F,counts:e?.counts,currentPath:At?a.currentPath:null,groups:vn,gridSize:s.gridSize,onContextMenu:Wn,onOpen:p,onOpenFile:h,onSelect:Pn,onToggle:Fn,onTogglePaths:Ae?void 0:An,openOnSingleClick:y,searching:At,selected:at,showCheckboxes:v,showTarget:Mt})})]})]}),tt&&e&&(0,$.jsx)(ic,{allTags:e.allTags,colors:e.tagColors,onChange:(e,t)=>f?.(tt.entry.name,e,t),onClose:()=>R(null),tags:e.tags[tt.entry.name]??[],x:tt.x,y:tt.y}),dt&&(0,$.jsx)(qa,{canPaste:Dt,directory:jn,platform:D,allowCompression:!0,menu:dt,onAddToTray:ae,onAddFavorite:ce,onRemoveFavorite:le,favoritePaths:O,onExtractArchive:ue,onOpenAsArchive:de,onAddToStartMenu:fe,onArchiveCreated:Gn,gitEntries:e?.git?.entries,gitRepository:!!e?.git,onGitChanged:U,onGitCommit:_t,onClose:Ln,onCompressTo:(e,t)=>ht({paths:e,name:t}),onCopy:Jn,onCreateFile:e=>void Xn(e),onCreateFolder:e=>void Xn(null,e),onDelete:tr,onOpen:p,onOpenExternally:_,onOpenFile:h,onSelectEntry:g,onPaste:Yn,onRefresh:U,onRename:e=>{let t=V.find(t=>t.entry.fullPath===e)?.entry;t&&Zn(t)},shortcuts:b,target:mr,targets:hr}),Kn,qn,cr]}),br]})}function Zc(e,t){return e.sort===t?e.sortDescending?` ↓`:` ↑`:``}function Qc(e,t,n){let r=n===`up`||n===`down`,i=n===`down`||n===`right`?1:-1,a=e=>r?{ahead:e.top+e.height/2,apart:e.left+e.width/2}:{ahead:e.left+e.width/2,apart:e.top+e.height/2},o=a(t),s=null,c=1/0;for(let t of e){let{ahead:e,apart:n}=a(t.getBoundingClientRect()),r=(e-o.ahead)*i;if(r<=1)continue;let l=r+Math.abs(n-o.apart)*4;l<c&&(c=l,s=t)}return s}var $c=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});function el(e,t,n,r){switch(t.sort){case`type`:return _a(e.name,e.isDirectory,e.linkTarget,r);case`size`:return e.isDirectory?n.folderSizes[e.name]??0:e.size;case`modified`:return e.modified;case`created`:return e.created;case`items`:return e.isDirectory?n.counts[e.name]??-1:-1;case`linkCount`:return e.linkCount>1?e.linkCount:0;case`linkStatus`:return e.linkTarget==null?e.linkCount>1?2:3:+!e.linkValid;case`tags`:return(n.tags[e.name]??[]).join(`, `);default:return e.name}}function tl(e,t){return e(t===`move`?`moving`:`deleting`)}function nl(e,t){if(t===`move`)return e(`this_item_is_being_moved_and_cannot_be_used`);let n=e(t===`recycle`?`moving_to_the_recycle_bin`:`deleting_permanently`);return`${e(`this_item_is_being_deleted_and_cannot_be_used`)} ${n}`}function rl(e,t,n){return(r,i)=>{if(r.entry.isDirectory!==i.entry.isDirectory)return r.entry.isDirectory?-1:1;let a=el(r.entry,e,t,n),o=el(i.entry,e,t,n),s=typeof a==`number`&&typeof o==`number`?a-o:$c.compare(String(a),String(o));return e.sortDescending?-s:s}}function il(e,t,n,r){let i=new Map(e.map(e=>[e,el(e.entry,t,n,r)]));return[...e].sort((e,n)=>{if(e.entry.isDirectory!==n.entry.isDirectory)return e.entry.isDirectory?-1:1;let r=i.get(e),a=i.get(n),o=typeof r==`number`&&typeof a==`number`?r-a:$c.compare(String(r),String(a));return t.sortDescending?-o:o})}function al(e,t,n){if(t.length===0)return e;let r=[...t].sort(n),i=[...e];for(let e of r){let t=0,r=i.length;for(;t<r;){let a=t+r>>>1;n(i[a],e)<=0?t=a+1:r=a}i.splice(t,0,e)}return i}function ol(e,t,n,r,i){switch(e){case`type`:return _a(t.name,t.isDirectory,t.linkTarget,i);case`size`:return bl(t,n);case`modified`:return Oe(t.modified);case`created`:return Oe(t.created);case`items`:return t.isDirectory?r[t.name]?.toString()??`—`:`—`;case`linkCount`:return t.linkCount>1?String(t.linkCount):`—`;case`linkStatus`:return t.linkTarget==null?t.linkCount>1?`ok`:`—`:t.linkValid?`ok`:i(`broken`);default:return``}}function sl(e){return e===`UU`||e===`AA`||e===`DD`||e[0]===`U`||e[1]===`U`}function cl(e){if(e===`??`)return[{letter:`?`,index:!1}];if(e===`!!`)return[{letter:`!`,index:!1}];if(sl(e))return[{letter:`U`,index:!1}];let t=[];return e[0]!==`.`&&t.push({letter:e[0],index:!0}),e[1]!==`.`&&t.push({letter:e[1],index:!1}),t.length>0?t:[{letter:`M`,index:!1}]}function ll(e,t){switch(e){case`?`:return`untracked`;case`!`:return t===`!!`?`ignored`:`conflict`;case`U`:return`conflict`;case`D`:return`deleted`;case`A`:case`C`:return`added`;case`R`:return`renamed`;default:return`modified`}}function ul(e,t){switch(t){case`?`:return e(`git_untracked`);case`!`:return e(`git_ignored`);case`U`:return e(`git_conflict`);case`D`:return e(`git_deleted`);case`A`:case`C`:return e(`git_added`);case`R`:return e(`git_renamed`);default:return e(`git_modified`)}}function dl(e,t){if(t===`??`)return e(`git_untracked`);if(t===`!!`)return e(`git_ignored`);if(sl(t))return e(`git_conflict`);let n=[];return t[0]!==`.`&&n.push(`${e(`git_index`)}: ${ul(e,t[0])}`),t[1]!==`.`&&n.push(`${e(`git_worktree`)}: ${ul(e,t[1])}`),n.join(`
`)||e(`git_modified`)}function fl(e,t){return`${e(`git_changes_inside`)}\n${dl(e,t)}`}function pl({name:e,ranges:t}){if(!t||t.length===0)return(0,$.jsx)($.Fragment,{children:e});let n=[],r=0;for(let[i,a]of t)i>r&&n.push(e.slice(r,i)),n.push((0,$.jsx)(du,{children:e.slice(i,a)},i)),r=a;return r<e.length&&n.push(e.slice(r)),(0,$.jsx)($.Fragment,{children:n})}var ml=new WeakMap,hl=new Map;function gl(e){let t=hl.get(e);return t||(t=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=ml.get(n.target);ml.delete(n.target),t?.unobserve(n.target),e?.()}},{rootMargin:e}),hl.set(e,t)),t}function _l(e,t){let{items:n}=e,r=0,i=n.length-1,a=0;for(;r<=i;){let e=r+i>>>1;n[e].start<=t?(a=e,r=e+1):i=e-1}let o=n[a],s=Math.max(0,t-o.start-e.header),c=Math.max(1,Math.ceil(o.section.items.length/e.columns));return{section:a,line:Math.min(c-1,Math.floor(s/(e.tile+e.gap)))}}function vl(e,t,n){let r=gl(n);return ml.set(e,t),r.observe(e),()=>{ml.delete(e),r.unobserve(e)}}function yl(e){return[...new Set((e??[]).map(e=>e.name))].join(`, `)}function bl(e,t){if(!e.isDirectory)return o(e.size);let n=t[e.name];return n===void 0?`—`:o(n)}function xl({entry:e,size:t=18}){let n=B(),r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(!1),o=t>32||er(e.fullPath)?`0px`:`250px`;(0,Y.useEffect)(()=>{if(i)return;let e=r.current;if(e){if(!(`IntersectionObserver`in window))a(!0);else return vl(e,()=>a(!0),o)}},[i,o]);let s=Zn(i?e.fullPath:null,e.isDirectory,t>32),c=e.iconSource?.startsWith(`file:`)?e.iconSource.slice(5):null,l=nr(c);return(0,$.jsxs)(kl,{$size:t,ref:r,children:[e.iconSource?.startsWith(`icon:`)?(0,$.jsx)(Jr,{name:e.iconSource.slice(5),size:t}):l?(0,$.jsx)(`img`,{alt:``,height:t,src:l,width:t}):s?(0,$.jsx)(`img`,{alt:``,height:t,src:s,width:t}):e.isDirectory?(0,$.jsx)(ct,{size:t}):(0,$.jsx)(Jr,{name:Xr(e.name),size:t}),e.isEncrypted&&(0,$.jsx)(Al,{title:n(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:(0,$.jsx)(Ht,{size:Math.max(8,Math.round(t*.52))})})]})}function Sl({template:e,columns:t}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43,66,47].map((n,r)=>(0,$.jsxs)(Hl,{style:{gridTemplateColumns:e},children:[(0,$.jsxs)(Kl,{children:[(0,$.jsx)(Wl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Wl,{style:{width:`${n}%`}})]}),Array.from({length:t},(e,t)=>(0,$.jsx)(Wl,{style:{width:t%2==0?44:92}},t))]},r))})}function Cl({height:e}){return(0,$.jsxs)(Ul,{style:{height:e},children:[(0,$.jsx)(Wl,{style:{flexShrink:0,height:18,width:18}}),(0,$.jsx)(Wl,{style:{width:`34%`}})]})}function wl({size:e}){return(0,$.jsx)($.Fragment,{children:[42,58,36,64,48,54,39,61,45,50,57,43].map((t,n)=>(0,$.jsxs)(l,{$dim:!1,$current:!1,$image:!1,$selected:!1,children:[(0,$.jsx)(ae,{children:(0,$.jsx)(Wl,{style:{height:e,width:e}})}),(0,$.jsx)(h,{children:(0,$.jsx)(Wl,{style:{height:9,width:`${t}%`}})})]},n))})}var Tl=(0,Y.memo)(function({row:e,busy:t,current:r,dim:i,iconSize:a,itemCount:s,showTarget:c,innerRef:u,selected:d,showCheckboxes:f,openOnSingleClick:p,renaming:m,onRenameChange:h,onRenameCommit:g,onRenameCancel:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:x,onOpenFile:S}){let C=B(),w=pa(),T=!e.entry.isDirectory&&Di(e.entry.name),te=(0,Y.useRef)(null),[E,ne]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{if(!T||E)return;let e=te.current;if(e){if(!(`IntersectionObserver`in window))ne(!0);else return vl(e,()=>ne(!0),`400px`)}},[T,E]);let re=ar(T&&E?e.entry.fullPath:null,192,e.entry.modified),[ie,D]=(0,Y.useState)(!1),oe=T&&re!==null&&!ie,se=e.entry.fullPath,ce=n=>{t||(e.entry.isDirectory?x(se,ri(n)):S?.(se,ri(n)))};return(0,$.jsxs)(l,{$busy:t!==null,$current:r,$dim:i,$image:oe,$selected:d,onClick:e=>{v(e,se),p&&ce(e)},onContextMenu:e=>b(e,se),onDoubleClick:e=>{p||ce(e)},ref:e=>{te.current=e,r&&u&&(u.current=e)},title:e.entry.name,"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":se,draggable:!m&&!t,children:[f&&(0,$.jsx)(Pl,{$checked:d,onClick:e=>{e.stopPropagation(),y(se)},onDoubleClick:e=>e.stopPropagation(),title:C(d?`deselect`:`select`),type:`button`,children:d&&(0,$.jsx)($e,{size:10})}),(0,$.jsxs)(ae,{children:[oe?(0,$.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>D(!0),src:re}):(0,$.jsx)(ee,{children:e.place&&w.useIcons?(0,$.jsx)(hs,{place:e.place,size:a}):(0,$.jsx)(xl,{entry:e.entry,size:a})}),e.git&&(0,$.jsx)($l,{code:e.git,mark:!0,title:e.entry.isDirectory?fl(C,e.git):dl(C,e.git)}),e.repository&&(0,$.jsx)(Yl,{title:C(`git_repository`),children:(0,$.jsx)(ht,{size:9})})]}),(0,$.jsxs)(Fl,{children:[m?(0,$.jsx)(Dl,{onCancel:()=>_?.(),onChange:e=>h?.(e),onCommit:()=>g?.(),value:m.value}):(0,$.jsx)(n,{$broken:e.entry.linkValid===!1,children:(0,$.jsx)(pl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(ye,{tone:`amber`,title:C(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:9}),C(`encrypted`)]}),t&&(0,$.jsxs)(ye,{gap:4,tone:`danger`,title:nl(C,t),children:[(0,$.jsx)(Jl,{}),tl(C,t)]}),e.cut&&(0,$.jsxs)(ru,{tone:`accent`,title:C(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(ot,{size:9}),C(`cut`)]}),(0,$.jsx)(Je,{children:e.entry.isDirectory?s===void 0?_a(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C):C(`type_count_items`,{type:_a(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),count:s}):C(`type_size`,{type:_a(e.entry.name,e.entry.isDirectory,e.entry.linkTarget,C),size:o(e.entry.size)})}),c&&e.entry.linkTarget&&(0,$.jsxs)(au,{$block:!0,$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(tn,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]})]})});function El({busyPaths:e,groups:t,gridSize:n,counts:r,showTarget:i,searching:o,currentPath:c,innerRef:l,selected:u,showCheckboxes:d,openOnSingleClick:f,renaming:m,onSelect:h,onToggle:g,onTogglePaths:_,onContextMenu:v,onOpen:y,onOpenFile:b,onRenameChange:ee,onRenameCommit:x,onRenameCancel:S}){let C=B();return(0,$.jsx)($.Fragment,{children:t.map(t=>{let w=t.items.map(e=>e.entry.fullPath),T=w.filter(e=>u.has(e)).length,te=w.length>0&&T===w.length,E=T>0&&!te,ne=t.total!==void 0&&t.items.length<t.total;return(0,$.jsxs)(a,{children:[t.headerShown!==!1&&(0,$.jsxs)(ce,{children:[d&&_&&!ne&&w.length>0&&(0,$.jsx)(De,{$checked:te,$partial:E,"aria-label":C(te?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),_(w,!te)},title:C(te?`select_none`:`select_all`),type:`button`,children:te?(0,$.jsx)($e,{size:10}):E?(0,$.jsx)(oe,{}):null}),C(t.label),(0,$.jsx)(Ue,{children:t.total??t.items.length}),(0,$.jsx)(s,{})]}),(0,$.jsx)(k,{$size:n,children:t.items.map(t=>(0,$.jsx)(Tl,{busy:ua(e,t.entry.fullPath),current:o&&t.entry.fullPath===c,dim:o&&t.ranges===null,iconSize:p(n),innerRef:l,itemCount:r?.[t.entry.name],onContextMenu:v,onOpen:y,onOpenFile:b,onSelect:h,onToggle:g,openOnSingleClick:f,onRenameCancel:S,onRenameChange:ee,onRenameCommit:x,renaming:m?.path===t.entry.fullPath?m:null,row:t,selected:u.has(t.entry.fullPath),showCheckboxes:d,showTarget:i},t.entry.fullPath))})]},t.id)})})}function Dl({value:e,onChange:t,onCommit:n,onCancel:r}){let i=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t=i.current;if(!t)return;t.focus();let n=e.lastIndexOf(`.`);t.setSelectionRange(0,n>0?n:e.length)},[]),(0,$.jsx)(iu,{onClick:e=>e.stopPropagation(),onDoubleClick:e=>e.stopPropagation(),onChange:e=>t(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),n()):e.key===`Escape`&&(e.preventDefault(),r())},onBlur:n,ref:i,value:e})}var Ol=(0,Y.memo)(function({row:e,busy:n,current:r,dim:i,selected:a,showCheckboxes:o,showTarget:s,openOnSingleClick:c,iconSize:l,height:u,template:d,visible:f,folderSizes:p,counts:m,tagColors:h,innerRef:g,renaming:_,onSelect:v,onToggle:y,onContextMenu:b,onOpen:ee,onTagEdit:x,onRenameChange:S,onRenameCommit:C,onRenameCancel:w}){let T=B(),te=pa(),E=e.entry.fullPath;return(0,$.jsxs)(Gl,{$busy:n!==null,$current:r,$dim:i,$height:u,$hidden:e.entry.isHidden,$selected:a,onClick:t=>{v(t,E),c&&!n&&ee(e.entry,t)},onContextMenu:e=>b(e,E),onDoubleClick:t=>{!c&&!n&&ee(e.entry,t)},ref:r?g:void 0,style:{gridTemplateColumns:d},"data-directory":e.entry.isDirectory?`true`:void 0,"data-path":E,draggable:!_&&!n,children:[(0,$.jsxs)(Kl,{children:[o&&(0,$.jsx)(t,{$checked:a,onClick:e=>{e.stopPropagation(),y(E)},onDoubleClick:e=>e.stopPropagation(),title:T(a?`deselect`:`select`),type:`button`,children:a&&(0,$.jsx)($e,{size:10})}),e.place&&te.useIcons?(0,$.jsx)(kl,{children:(0,$.jsx)(hs,{place:e.place,size:l})}):(0,$.jsx)(xl,{entry:e.entry,size:l}),_?(0,$.jsx)(Dl,{onCancel:w,onChange:S,onCommit:C,value:_.value}):(0,$.jsx)(ql,{$broken:e.entry.linkValid===!1,title:e.entry.name,children:(0,$.jsx)(pl,{name:e.label,ranges:e.ranges})}),e.entry.isEncrypted&&(0,$.jsxs)(ye,{tone:`amber`,title:T(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:9}),T(`encrypted`)]}),n&&(0,$.jsxs)(ye,{gap:4,tone:`danger`,title:nl(T,n),children:[(0,$.jsx)(Jl,{}),tl(T,n)]}),e.git&&(0,$.jsx)($l,{code:e.git,title:e.entry.isDirectory?fl(T,e.git):dl(T,e.git)}),e.repository&&(0,$.jsxs)(ye,{tone:`violet`,title:T(`git_repository`),children:[(0,$.jsx)(ht,{size:9}),T(`git`)]}),e.cut&&(0,$.jsxs)(ru,{tone:`accent`,title:T(`this_item_is_cut_and_will_move_when_something_is_pasted`),children:[(0,$.jsx)(ot,{size:9}),T(`cut`)]}),s&&e.entry.linkTarget&&(0,$.jsxs)(au,{$broken:e.entry.linkValid===!1,title:e.entry.linkTarget,children:[(0,$.jsx)(tn,{size:9}),(0,$.jsx)(`span`,{children:e.entry.linkTarget})]})]}),f.map(t=>(0,$.jsx)(ou,{children:t.id===`tags`?(0,$.jsx)(su,{onClick:t=>{t.stopPropagation(),x(e.entry,t.clientX,t.clientY)},title:T(`edit_tags`),type:`button`,children:e.tags.length>0?e.tags.map(e=>{let t=h?.[e]??`#64748b`;return(0,$.jsx)(cu,{$color:t,$ink:rc(t),children:e},e)}):(0,$.jsx)(lu,{children:`+`})}):t.id===`linkStatus`&&e.entry.linkValid===!1?(0,$.jsx)(uu,{children:T(`broken`)}):t.id===`modified`?(0,$.jsx)(wa,{value:e.entry.modified}):t.id===`created`?(0,$.jsx)(wa,{value:e.entry.created}):ol(t.id,e.entry,p,m,T)},t.id))]})}),kl=z.span`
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
`,Al=z.span`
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
`,jl=z.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`,Ml=z.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`,Nl=z.span`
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
`,Pl=z(t)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Fl=z(h)`
    user-select: none;
`,Il=z.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,Ll=z.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`,Rl=z.div`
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
`,zl=z.button`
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
`,Bl=z.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`,Vl=z.div`
    flex: none;
`,Hl=z.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`,Ul=z.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`,Wl=z.span`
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
`,Gl=z.div`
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
`,Kl=z.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,ql=z.span`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken:e})=>e?`#f87171`:`inherit`};
    text-decoration: ${({$broken:e})=>e?`line-through`:`none`};
    text-overflow: ellipsis;
    white-space: nowrap;
`;function Jl(){return(0,$.jsx)(Re,{duration:700,head:`#f87171`,size:7,track:`rgba(248, 113, 113, 0.3)`,width:1.5})}var Yl=z.span`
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
`;function Xl(e){switch(e){case`untracked`:case`added`:return`#58c982`;case`deleted`:return`#f07171`;case`renamed`:return`#68a8f5`;case`conflict`:return`#f06bb0`;case`ignored`:return`#8b93a3`;default:return`#e7b341`}}function Zl(e){return`color-mix(in srgb, ${Xl(e)} 62%, var(--text-primary))`}function Ql(e,t){return`color-mix(in srgb, ${Xl(e)} ${t}%, transparent)`}function $l({code:e,title:t,mark:n=!1}){let r=n?nu:tu;return(0,$.jsx)(eu,{$mark:n,title:t,children:cl(e).map(t=>(0,$.jsx)(r,{$tone:ll(t.letter,e),children:t.letter},t.index?`index`:`worktree`))})}var eu=z.span`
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
`,tu=z.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ql(e,40)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ql(e,12)};
    color: ${({$tone:e})=>Zl(e)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`,nu=z.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone:e})=>Ql(e,45)};
    border-radius: 4px;
    background: ${({$tone:e})=>Ql(e,22)};
    backdrop-filter: blur(6px);
    color: ${({$tone:e})=>Zl(e)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`,ru=z(ye)`
    opacity: 0.85;
`,iu=z.input`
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
`,au=z.span`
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
`,ou=z.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,su=z.button`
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
`,cu=z.span`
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
`,lu=z.span`
    color: var(--text-muted);
    font-size: 11px;
`,uu=z.span`
    color: #fca5a5;
`,du=z.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`,fu=z.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`,pu=z.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`,mu=z.p`
    font-size: 13px;
    color: var(--text-muted);
`,hu=z.p`
    max-width: 620px;
    font-family: var(--font-mono);
    font-size: 12px;
    color: #fca5a5;
    text-align: center;
    word-break: break-word;
`,gu=50,_u=160;function vu({git:e}){let t=B(),n=(0,Y.useRef)(null),i=(0,Y.useRef)(null),a=(0,Y.useRef)(0),o=(0,Y.useRef)(!1),[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(null),[d,f]=(0,Y.useState)([]),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(!1),[_,v]=(0,Y.useState)(null),y=yu(e),b=e.detached?t(`git_detached`):e.branch||t(`git`),ee=(0,Y.useCallback)(async(e,n,r)=>{if(!r&&o.current)return;o.current=!0;let i=++a.current;g(!0),v(null);try{let t=await Ma(e,n,gu);if(i!==a.current)return;f(e=>r?t.commits:[...e,...t.commits]),m(t.hasMore)}catch(e){i===a.current&&v(e instanceof Error?e.message:t(`git_log_failed`))}finally{i===a.current&&(o.current=!1,g(!1))}},[t]),x=()=>{let t=n.current?.getBoundingClientRect();t&&(u({right:window.innerWidth-t.right,bottom:window.innerHeight-t.top+8}),c(!0),f([]),m(!1),o.current=!1,ee(e.root,0,!0))},S=(0,Y.useCallback)(()=>c(!1),[]),C=(0,Y.useCallback)(()=>{p&&!o.current&&ee(e.root,d.length,!1)},[d.length,e.root,p,ee]);j(n,S,{enabled:s,escape:!0,keep:[`[data-git-panel]`],resize:!0}),(0,Y.useEffect)(()=>{c(!1)},[e.root]),(0,Y.useEffect)(()=>{let e=i.current;s&&e&&p&&!h&&e.scrollHeight<=e.clientHeight+4&&C()},[s,d.length,p,h,C]);let w=y===`pending`?[e.ahead>0?t(`git_ahead`,{count:e.ahead}):``,e.behind>0?t(`git_behind`,{count:e.behind}):``].filter(Boolean).join(` · `):t(y===`synced`?`git_synced`:`git_no_upstream`);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Eu,{$open:s,$state:y,"aria-expanded":s,"data-git-chip":!0,onClick:()=>s?S():x(),ref:n,title:[b,w,e.changed>0?r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`):``,e.root].filter(Boolean).join(`
`),type:`button`,children:[(0,$.jsx)(ht,{size:11}),(0,$.jsx)(Du,{children:b}),y===`synced`&&(0,$.jsx)(ku,{$state:`synced`,title:t(`git_synced`),children:(0,$.jsx)($e,{size:9})}),y===`pending`&&(0,$.jsxs)($.Fragment,{children:[e.ahead>0&&(0,$.jsxs)(ku,{$state:`pending`,children:[`↑`,e.ahead]}),e.behind>0&&(0,$.jsxs)(ku,{$state:`pending`,children:[`↓`,e.behind]})]}),y===`local`&&(0,$.jsx)(Ou,{title:t(`git_no_upstream`)}),e.changed>0&&(0,$.jsx)(Au,{children:e.changed})]}),s&&l&&(0,Xa.createPortal)((0,$.jsxs)(ju,{$bottom:l.bottom,$maxHeight:`min(540px, calc(100vh - 96px))`,$right:l.right,$width:`min(440px, calc(100vw - 32px))`,"aria-label":t(`git`),"data-git-panel":!0,role:`dialog`,children:[(0,$.jsxs)(Mu,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(ht,{size:12}),t(`git`)]}),(0,$.jsx)(Fe,{"aria-label":t(`close`),onClick:S,title:t(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsx)(Nu,{title:e.root,children:e.root}),(0,$.jsxs)(Pu,{children:[(0,$.jsxs)(Fu,{title:b,children:[(0,$.jsx)(ht,{size:10}),b]}),e.upstream&&(0,$.jsxs)(Iu,{children:[`→ `,e.upstream]}),(0,$.jsxs)(Lu,{$state:y,children:[y===`synced`&&(0,$.jsx)($e,{size:9}),w]})]}),e.changed>0&&(0,$.jsxs)(Ru,{children:[(0,$.jsx)(zu,{}),r(t,e.changed,`k_1_uncommitted_change`,`count_uncommitted_changes`)]}),(0,$.jsxs)(Bu,{children:[t(`commits`),d.length>0&&(0,$.jsxs)(Vu,{children:[d.length,p?`+`:``]})]}),(0,$.jsxs)(Hu,{onScroll:e=>{let t=e.currentTarget;t.scrollTop+t.clientHeight>=t.scrollHeight-_u&&C()},ref:i,children:[d.length===0&&!_&&(0,$.jsx)(Qu,{children:t(h?`git_loading_commits`:`no_commits_yet`)}),d.map(e=>(0,$.jsx)(xu,{commit:e},e.hash)),h&&d.length>0&&(0,$.jsx)(td,{children:t(`git_loading_commits`)}),_&&(0,$.jsxs)($u,{children:[(0,$.jsx)(`span`,{children:_}),(0,$.jsx)(ed,{onClick:()=>void ee(e.root,d.length,d.length===0),type:`button`,children:t(`refresh`)})]})]})]}),document.body)]})}function yu(e){return e.upstream?e.ahead>0||e.behind>0?`pending`:`synced`:`local`}function bu(e){return(e.refs??``).split(`,`).map(e=>e.trim()).filter(Boolean)}function xu({commit:e}){let t=bu(e),n=t.slice(0,2);return(0,$.jsxs)(Uu,{children:[(0,$.jsxs)(Wu,{children:[(0,$.jsx)(Gu,{title:e.hash,children:e.short}),(0,$.jsx)(Ku,{title:e.subject,children:e.subject})]}),(0,$.jsxs)(qu,{children:[(0,$.jsx)(`span`,{children:e.author}),(0,$.jsx)(Ju,{children:`·`}),(0,$.jsx)(wa,{value:Date.parse(e.date)}),n.length>0&&(0,$.jsxs)(Yu,{children:[n.map(e=>(0,$.jsx)(Xu,{title:e,children:e},e)),t.length>n.length&&(0,$.jsxs)(Zu,{children:[`+`,t.length-n.length]})]})]})]})}function Su(e){return`color-mix(in srgb, ${e} 62%, var(--text-primary))`}function Cu(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}var wu=`#58c982`,Tu=`#e7b341`,Eu=z.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 280px;
    padding: 1px 8px;
    border: 1px solid ${({$state:e})=>e===`synced`?Cu(wu,50):Cu(Tu,55)};
    border-radius: 999px;
    background: ${({$state:e})=>e===`synced`?Cu(wu,10):Cu(Tu,12)};
    color: var(--text-secondary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$state:e})=>Su(e===`synced`?wu:Tu)};
    }

    &:hover {
        border-color: ${({$state:e})=>e===`synced`?Cu(wu,70):Cu(Tu,75)};
        color: var(--text-primary);
    }

    ${({$open:e})=>e&&`background: rgba(var(--accent-rgb), 0.16); border-color: var(--border-color-focus);`}
`,Du=z.span`
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ou=z.span`
    width: 5px;
    height: 5px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${Su(Tu)};
`,ku=z.span`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    color: ${({$state:e})=>Su(e===`synced`?wu:Tu)};
`,Au=z.span`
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
`,ju=z(we)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
    font-family: var(--font-sans);
`,Mu=z(je)`
    gap: 10px;
    padding: 10px 12px;
`,Nu=z.div`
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
`,Pu=z.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-color);
`,Fu=z.span`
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
`,Iu=z.span`
    overflow: hidden;
    max-width: 150px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Lu=z.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid ${({$state:e})=>e===`synced`?Cu(wu,50):Cu(Tu,55)};
    background: ${({$state:e})=>e===`synced`?Cu(wu,10):Cu(Tu,12)};
    color: ${({$state:e})=>Su(e===`synced`?wu:Tu)};
    font-size: 9.5px;
    font-weight: 600;
    white-space: nowrap;

    svg {
        flex-shrink: 0;
    }
`,Ru=z.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 6px 12px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 10px;
`,zu=z.span`
    width: 6px;
    height: 6px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);
`,Bu=z.div`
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
`,Vu=z.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.55);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8.5px;
    letter-spacing: 0;
`,Hu=z(M)`
    flex: 1;
    padding: 0 6px;
`,Uu=z.div`
    padding: 6px 7px;
    border-radius: var(--radius-sm);
    transition: background 120ms ease;

    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Wu=z.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Gu=z.span`
    flex-shrink: 0;
    padding: 0 4px;
    border: 1px solid rgba(var(--accent-rgb), 0.22);
    border-radius: 3px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 15px;
`,Ku=z.span`
    overflow: hidden;
    min-width: 0;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,qu=z.div`
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 3px;
    min-width: 0;
    color: var(--text-muted);
    font-size: 9.5px;
    white-space: nowrap;
`,Ju=z.span`
    opacity: 0.6;
`,Yu=z.span`
    display: inline-flex;
    gap: 4px;
    overflow: hidden;
    margin-left: auto;
`,Xu=z.span`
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
`,Zu=z.span`
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
`,Qu=z.p`
    margin: 0;
    padding: 22px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,$u=z.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 12px;
    color: #f07171;
    font-size: 10.5px;
`,ed=z.button`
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
`,td=z.div`
    padding: 9px 8px 12px;
    color: var(--text-muted);
    font-size: 9.5px;
    text-align: center;
`,nd=1500,rd=40;function id(e){let t=Math.max(e.lastIndexOf(`\\`),e.lastIndexOf(`/`));return t<0?{name:e,parent:``}:{name:e.slice(t+1)||e,parent:e.slice(0,t)}}function ad(){let e=B(),t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(!1),[o,s]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{let e=!0,t=()=>Bn().then(t=>{e&&r(t)},()=>{e&&r(null)});t();let n=window.setInterval(t,nd);return()=>{e=!1,window.clearInterval(n)}},[]);let c=n?.indexing??[],l=n?.encryption??[],u=n?.focused??[],d=n?.backlog??[],f=n?.running??[],p=n?.recent??[],m=u.length+d.length+f.length,h=c.length+l.length;(0,Y.useEffect)(()=>{h===0&&a(!1)},[h]);let g=()=>{let e=t.current?.getBoundingClientRect();e&&(s({right:window.innerWidth-e.right,bottom:window.innerHeight-e.top+8}),a(!0))},_=(0,Y.useCallback)(()=>a(!1),[]);return j(t,_,{enabled:i,escape:!0,keep:[`[data-background-panel]`],resize:!0}),h===0?null:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(ld,{$open:i,"aria-expanded":i,"data-background-chip":!0,onClick:()=>i?_():g(),ref:t,title:e(`background_tasks`),type:`button`,children:[(0,$.jsx)(ud,{$busy:f.length>0,children:(0,$.jsx)(Bt,{size:11})}),(0,$.jsx)(dd,{children:h>9?`9+`:h})]}),i&&o&&(0,Xa.createPortal)((0,$.jsxs)(fd,{$bottom:o.bottom,$maxHeight:`min(520px, calc(100vh - 96px))`,$right:o.right,$width:`min(460px, calc(100vw - 32px))`,"aria-label":e(`background_tasks`),"data-background-panel":!0,role:`dialog`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Bt,{size:12}),e(`background_tasks`),(0,$.jsx)(Le,{filled:!0,tone:`count`,children:h})]}),(0,$.jsx)(Fe,{"aria-label":e(`close`),onClick:_,title:e(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(M,{$gap:`8px`,$padding:`10px 12px 12px`,children:[(0,$.jsx)(od,{busy:!0,glyph:(0,$.jsx)(_d,{}),label:e(`walking_now`),paths:f,tone:`active`}),(0,$.jsx)(od,{glyph:(0,$.jsx)(ct,{size:11}),label:e(`this_folder_queue`),paths:u}),(0,$.jsx)(od,{glyph:(0,$.jsx)(ct,{size:11}),label:e(`other_folders_queue`),paths:d}),(0,$.jsx)(od,{glyph:(0,$.jsx)(Bt,{size:11}),label:e(`encryption`),paths:l}),m===0&&(0,$.jsx)(od,{glyph:(0,$.jsx)(Vt,{size:11}),label:e(`just_finished_queue`),paths:p,tone:`muted`}),m===0&&p.length===0&&(0,$.jsx)(Sd,{children:e(`no_indexing_tasks_are_running`)})]})]}),document.body)]})}function od({label:e,paths:t,glyph:n,tone:r,busy:i=!1}){return t.length===0?null:(0,$.jsxs)(pd,{children:[(0,$.jsxs)(md,{children:[(0,$.jsxs)(hd,{$active:r===`active`,children:[n,e]}),(0,$.jsx)(gd,{filled:!0,tone:r===`muted`?`muted`:`count`,children:t.length})]}),t.slice(0,rd).map(e=>(0,$.jsx)(sd,{busy:i,path:e},e)),t.length>rd&&(0,$.jsxs)(xd,{children:[`+`,t.length-rd]})]})}function sd({path:e,busy:t=!1}){let{name:n,parent:r}=id(e);return(0,$.jsxs)(vd,{$busy:t,title:e,children:[(0,$.jsx)(yd,{children:n}),r&&(0,$.jsx)(bd,{children:r})]})}var cd=Wt`
    0%, 100% { opacity: 0.35; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
`,ld=z.button`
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
`,ud=z.span`
    display: grid;
    place-items: center;
    opacity: ${({$busy:e})=>e?1:.85};

    svg {
        flex-shrink: 0;
    }
`,dd=z.span`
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
`,fd=z(we)`
    position: fixed;
    top: auto;
    right: ${({$right:e})=>e}px;
    bottom: ${({$bottom:e})=>e}px;
    z-index: 80;
`,pd=z.section`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 9px 10px;
    ${nn}
`,md=z.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,hd=z(Pe)`
    display: flex;
    align-items: center;
    gap: 6px;
    ${({$active:e})=>e&&`color: var(--accent-primary);`}

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,gd=z(Le)`
    margin-left: auto;
`,_d=z.span`
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.7);
    animation: ${cd} 1.35s ease-in-out infinite;
`,vd=z.div`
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
`,yd=z.span`
    flex-shrink: 0;
    max-width: 46%;
    overflow: hidden;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bd=z.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xd=z.span`
    padding: 4px 6px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Sd=z.p`
    padding: 18px 10px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,Cd={},wd=!1,Td=new Set;function Ed(e){Cd=e;for(let e of Td)e()}async function Dd(){let e=await si(),t={};for(let n of e)for(let e of n.shares)t[`${n.id}/${e.id}`]={device:n.name,share:e.name};Ed(t)}function Od(){wd||(wd=!0,Dd().catch(()=>void 0),H.on(e=>{e.type===`share.peers`&&Dd().catch(()=>void 0)}))}function kd(e){return Od(),Td.add(e),()=>{Td.delete(e)}}var Ad=()=>Cd;function jd(){return(0,Y.useSyncExternalStore)(kd,Ad)}var Md={home:`overview`,settings:`settings`,recycle:`recycle_bin`,gallery:`gallery`,history:`history`},Nd=`yafm://`,Pd={overview:`home`,home:`home`,settings:`settings`,recycle:`recycle`,gallery:`gallery`,history:`history`};function Fd(e){let t=e.toLowerCase();return t.startsWith(`yafm://`)&&!t.startsWith(`yafm://share/`)}function Id(e){return`${Nd}${e===`home`?`overview`:e}`}function Ld(e){return Fd(e)?Pd[e.slice(7).replace(/\/+$/,``).toLowerCase()]??null:null}function Rd(e){let t=e.trim();if(t.length===0)return null;if(!Fd(t))return t;let n=Pd[t.slice(7).replace(/\/+$/,``).toLowerCase()];return n?Id(n):null}function zd({location:e,size:t=13}){switch(Ld(e)){case`home`:return(0,$.jsx)($t,{size:t});case`settings`:return(0,$.jsx)(St,{size:t});case`recycle`:return(0,$.jsx)(st,{size:t});case`gallery`:return(0,$.jsx)(ct,{size:t});default:return C(e)?(0,$.jsx)(ln,{size:t}):(0,$.jsx)(ct,{size:t})}}function Bd(e){return se(e)}function Vd(){let e=B(),t=jd();return n=>{let r=Ld(n);return r?e(Md[r]):F(n,t)??Bd(n)}}function Hd({destination:e,count:t,inPlace:n,nested:r,onCancel:i,onExtract:a}){let o=B(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(e),[u,d]=(0,Y.useState)(n),[f,p]=(0,Y.useState)(r);Za({onCancel:i,initialFocus:s,stopOtherKeys:!1}),(0,Y.useEffect)(()=>{s.current?.select()},[]);let m=c.trim(),h=()=>{m.length!==0&&a({destination:m,deleteAfter:u,inPlace:u,nested:f})};return(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(Ud,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:o(`extract_archive`)}),t>1&&(0,$.jsx)(Zd,{children:o(`the_destination_is_used_for_every_selected_archive`)}),(0,$.jsxs)(Wd,{children:[(0,$.jsx)(Gd,{children:o(`destination`)}),(0,$.jsxs)(Kd,{children:[(0,$.jsx)(qd,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),h())},ref:s,spellCheck:!1,value:c}),(0,$.jsx)($d,{onClick:()=>void q(m).then(e=>{e&&l(e)}),type:`button`,children:o(`choose_folder`)})]})]}),(0,$.jsxs)(Jd,{children:[(0,$.jsx)(`input`,{checked:u,onChange:e=>d(e.target.checked),type:`checkbox`}),(0,$.jsxs)(Yd,{children:[(0,$.jsx)(`span`,{children:o(`free_the_archive_s_space_while_extracting`)}),(0,$.jsx)(Xd,{children:o(`the_archive_is_removed_and_only_zip_and_plain_tar_on_the_same_drive_can_give_its_space_up_while_extracting_anything_else_is_extracted_and_then_deleted`)})]})]}),(0,$.jsxs)(Jd,{children:[(0,$.jsx)(`input`,{checked:f,onChange:e=>p(e.target.checked),type:`checkbox`}),(0,$.jsxs)(Yd,{children:[(0,$.jsx)(`span`,{children:o(`also_unpack_the_archives_inside`)}),(0,$.jsx)(Xd,{children:o(`unpacks_the_archives_that_came_out_of_this_one_each_into_a_folder_beside_itself_one_level_only`)})]})]}),(0,$.jsxs)(Qd,{children:[(0,$.jsx)($d,{onClick:i,type:`button`,children:o(`cancel`)}),(0,$.jsx)(ef,{disabled:m.length===0,onClick:h,type:`button`,children:o(`extract`)})]})]})}),document.body)}var Ud=z(Ni)`
    width: min(520px, 100%);
    padding: 18px;
`,Wd=z.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Gd=z.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Kd=z.div`
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
`,qd=z(d)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Jd=z.label`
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
`,Yd=z.span`
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
`,Xd=z.span`
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Zd=z.p`
    margin: 0 0 12px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.5;
`,Qd=z(Fi)`
    margin-top: 18px;
`,$d=z(P)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ef=z(e)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function tf({settings:e,theme:t}){let n=e?.backgroundSource??null,r=n?.startsWith(`url:`)?n.slice(4):re(n)?n:null,i=n?.startsWith(`file:`)?n.slice(5):null,a=Rn(i),o=n?.startsWith(`builtin:`)?ke(n,t):r??a,s=r===null?i===null?n!==null&&Ve(n):u(i):u(r.split(/[?#]/)[0]);if(!n||!o)return null;let c=e?.backgroundBlur??Dn().backgroundBlur,l=e?.backgroundSaturation??Dn().backgroundSaturation,d=e?.backgroundBrightness??Dn().backgroundBrightness;return(0,$.jsx)(ve,{blur:c,brightness:d,saturation:l,url:o,video:s})}function nf({action:e,hits:t,delaySeconds:n,permanent:r,onCancel:i,onConfirm:a}){let o=B(),s=(0,Y.useRef)(null),[c,l]=(0,Y.useState)(()=>Math.max(1,Math.ceil(n))),u=e??`delete`;return Za({onCancel:i,initialFocus:s}),(0,Y.useEffect)(()=>{let e=Date.now(),t=window.setInterval(()=>{let r=Math.max(0,Math.ceil(n-(Date.now()-e)/1e3));l(r),r===0&&window.clearInterval(t)},200);return()=>window.clearInterval(t)},[n]),(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3500,onPointerDown:e=>{e.target===e.currentTarget&&i()},children:(0,$.jsxs)(sf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:o(`protected_folder`)}),(0,$.jsx)(cf,{children:o(`these_paths_are_protected_by_the_safety_settings`)}),(0,$.jsx)(lf,{children:t.map(e=>(0,$.jsxs)(uf,{children:[(0,$.jsx)(df,{children:e.path}),(0,$.jsx)(ff,{children:o(`protected_by_pattern`,{pattern:e.pattern})})]},`${e.path}|${e.pattern}`))}),(0,$.jsx)(pf,{children:rf(o,u,r??!1)}),(0,$.jsx)(mf,{children:af(o,u)}),(0,$.jsx)(hf,{children:o(`this_waits_seconds_s_before_the_button_works`,{seconds:n})}),(0,$.jsxs)(Fi,{children:[(0,$.jsx)(P,{onClick:i,ref:s,type:`button`,children:o(`cancel`)}),(0,$.jsx)(gf,{disabled:c>0,onClick:a,type:`button`,children:c>0?of(o,u,c):of(o,u,0)})]})]})}),document.body)}function rf(e,t,n){switch(t){case`delete`:return e(n?`deletes_permanently`:`moves_to_the_recycle_bin`);case`move`:return e(`moves_the_entries`);case`rename`:return e(`renames_the_entry`);case`write`:return e(`writes_into_this_folder`)}}function af(e,t){switch(t){case`delete`:return e(`nothing_has_been_deleted`);case`move`:return e(`nothing_has_been_moved`);case`rename`:return e(`nothing_has_been_renamed`);case`write`:return e(`nothing_has_been_written`)}}function of(e,t,n){let r=n>0?t===`delete`?`delete_anyway_seconds_s`:t===`move`?`move_anyway_seconds_s`:t===`rename`?`rename_anyway_seconds_s`:`write_anyway_seconds_s`:t===`delete`?`delete_anyway`:t===`move`?`move_anyway`:t===`rename`?`rename_anyway`:`write_anyway`;return n>0?e(r,{seconds:n}):e(r)}var sf=z(Ni)`
    width: min(560px, 100%);
`,cf=z.p`
    margin: 0 0 10px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,lf=z.div`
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
`,uf=z.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,df=z.span`
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
`,ff=z.span`
    overflow-wrap: anywhere;
    color: var(--text-muted);
    font-size: 10px;
`,pf=z.span`
    display: inline-block;
    margin-bottom: 6px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
    color: var(--text-secondary);
    font-size: 10.5px;
`,mf=z.p`
    margin: 0 0 4px;
    color: #fca5a5;
    font-size: 12px;
    font-weight: 600;
`,hf=z.p`
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,gf=z(ge)`
    min-width: 110px;

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;function _f(){let e=B(),[t,n]=(0,Y.useState)(null),r=(0,Y.useRef)(null),i=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(Da(e=>new Promise(t=>{r.current=t,n(e)})),()=>Da(null)),[]);let a=()=>{let e=r.current;r.current=null,n(null),e?.()};return Za({onCancel:a,onConfirm:a,initialFocus:i,open:t!==null}),t===null?null:(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&a()},children:(0,$.jsxs)(vf,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:e(`notice`)}),(0,$.jsx)(yf,{children:t}),(0,$.jsx)(Fi,{children:(0,$.jsx)(P,{onClick:a,ref:i,type:`button`,children:e(`ok`)})})]})}),document.body)}var vf=z(Ni)`
    width: min(440px, 100%);
`,yf=z.p`
    margin: 0 0 18px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;function bf({value:e,onPick:t,onClose:n,allowDefault:r=!0}){let i=B(),a=(0,Y.useRef)(null),o=(0,Y.useRef)(null),[s,c]=(0,Y.useState)(null);return(0,Y.useLayoutEffect)(()=>{let e=a.current?.parentElement;if(!e)return;let t=e.getBoundingClientRect();c({top:t.bottom+6,left:t.left})},[]),(0,Y.useLayoutEffect)(()=>{if(!s||!o.current)return;let e=o.current.getBoundingClientRect(),t=e.bottom>window.innerHeight-8?Math.max(8,s.top-e.height-12):s.top,n=e.right>window.innerWidth-8?Math.max(8,window.innerWidth-e.width-8):s.left;(t!==s.top||n!==s.left)&&c({top:t,left:n})},[s]),(0,Y.useEffect)(()=>{if(!n)return;let e=e=>{e.target?.closest(`[data-icon-menu]`)||n()};return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,n),window.addEventListener(`resize`,n),document.addEventListener(`scroll`,n,!0),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`scroll`,n,!0)}},[n]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{ref:a,style:{display:`none`}}),s&&(0,Xa.createPortal)((0,$.jsxs)(xf,{"data-icon-menu":`true`,onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),ref:o,style:{position:`fixed`,top:s.top,left:s.left},children:[Object.keys(pi).map(n=>(0,$.jsx)(Sf,{$active:e===n,onClick:()=>t(n),title:n,type:`button`,children:pi[n](16)},n)),(0,$.jsx)(Sf,{onClick:async()=>{let e=await Qr(_e);e&&t(`file:${e}`)},title:i(`choose_an_image`),type:`button`,children:(0,$.jsx)(_t,{size:13})}),r&&(0,$.jsx)(Sf,{$active:!e,onClick:()=>t(null),title:i(`default`),type:`button`,children:(0,$.jsx)(nt,{size:12})})]}),document.body)]})}var xf=z.div`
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
    ${en}
    transform-origin: top left;
`,Sf=z.button`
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
`,Cf=[{bit:256,group:`owner`,action:`read`},{bit:128,group:`owner`,action:`write`},{bit:64,group:`owner`,action:`execute`},{bit:32,group:`group`,action:`read`},{bit:16,group:`group`,action:`write`},{bit:8,group:`group`,action:`execute`},{bit:4,group:`other`,action:`read`},{bit:2,group:`other`,action:`write`},{bit:1,group:`other`,action:`execute`}];function wf({request:e}){let t=B(),n=(0,Y.useRef)(null),r=e.items.length===1,i=e.canUseSystemSheet,[a,s]=(0,Y.useState)(`general`),[c,l]=(0,Y.useState)(e.items[0]),[u,d]=(0,Y.useState)(c.name),[f,p]=(0,Y.useState)(Ff(c,`ReadOnly`)),[m,h]=(0,Y.useState)(Ff(c,`Hidden`)),[g,_]=(0,Y.useState)(Ff(c,`Archive`)),[v,y]=(0,Y.useState)(c.unixModeValue??0),[b,ee]=(0,Y.useState)(!1),[x,S]=(0,Y.useState)(null),[C,w]=(0,Y.useState)(null),[T,te]=(0,Y.useState)(!1),E=(0,Y.useRef)(!1),[ne,re]=(0,Y.useState)(null),[ie,ae]=(0,Y.useState)(0),[D,oe]=(0,Y.useState)(``),[ce,le]=(0,Y.useState)([]),[O,ue]=(0,Y.useState)({}),[k,de]=(0,Y.useState)(!1),[fe,pe]=(0,Y.useState)(!1),[me,he]=(0,Y.useState)(!1),ge=(0,Y.useRef)(!1),A=r&&!c.error,_e=r&&!c.directory&&!c.error,ve=A&&u.trim()!==c.name,ye=A&&i&&(f!==Ff(c,`ReadOnly`)||m!==Ff(c,`Hidden`)||!c.directory&&g!==Ff(c,`Archive`)),be=A&&!i&&v!==(c.unixModeValue??0),xe=A&&!i&&(be||k&&c.directory),Se=ne!==null&&!Af(ce,ne.tags),j=ne!==null&&ie!==ne.rating,M=ne!==null&&D!==(ne.comment??``),N=ne!==null&&!jf(O,ne.colors),Ce=Se||j||M||N,we=ve||ye||xe||Ce,Te=e=>{l(e),d(e.name),p(Ff(e,`ReadOnly`)),h(Ff(e,`Hidden`)),_(Ff(e,`Archive`)),y(e.unixModeValue??0)},Ee=async()=>{if(!we||b)return!0;ee(!0),S(null);try{let e=c.path;if(ve){let n=await yr(e,u.trim());if(!n.ok)return S(n.error??t(`could_not_rename_the_entry`)),!1;e=n.path??e}if(ye||xe){let n=await Ar({path:e,readOnly:i?f:void 0,hidden:i?m:void 0,archive:i&&!c.directory?g:void 0,unixMode:i?void 0:v,recursive:!i&&c.directory?k:void 0});if(!n.ok)return S(n.error??t(`could_not_change_the_properties`)),!1;n.info&&(Te(n.info),e=n.info.path)}if(Ce){if(!await pr({path:e,tags:Se?ce:void 0,rating:j?ie:void 0,comment:M?D:void 0,colors:N?O:void 0}))return S(t(`could_not_change_the_properties`)),!1;re({tags:[...ce],rating:ie,comment:D.length>0?D:null,editable:!0,allTags:(ne?.allTags??[]).map(e=>({...e,color:O[e.name]??e.color})),colors:{...O}})}if(ve&&!ye&&!be){let t=await fr(e);t&&Te(t)}return!0}finally{ee(!1)}},De=()=>hr(),Oe=async()=>{await Ee()&&De()};(0,Y.useEffect)(()=>{a===`hashes`&&!E.current&&_e&&(E.current=!0,te(!0),vr(c.path).then(e=>w(e),()=>w({items:[]})).finally(()=>te(!1)))},[a,_e,c.path]),(0,Y.useEffect)(()=>{a===`details`&&!ge.current&&r&&(ge.current=!0,gr(c.path).then(e=>{e&&(re(e),ae(e.rating),oe(e.comment??``),le(e.tags),ue(e.colors))},()=>void 0))},[a,r,c.path]);let ke=async()=>{let e=await fr(c.path);e&&Te(e)},Ae=async e=>{if(he(!1),!A)return;let n=c.path.replace(/[\\/][^\\/]+$/,``),r=se(c.path),i=e===null?null:e.startsWith(`file:`)?e:`icon:${e}`;await Tn(n,r,i)?(l(e=>({...e,iconSource:i})),rr()):S(t(`could_not_change_the_properties`))};return Za({onCancel:hr,initialFocus:n}),(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3400,onPointerDown:e=>{e.target===e.currentTarget&&De()},children:(0,$.jsxs)(Lf,{role:`dialog`,"aria-modal":`true`,"aria-label":t(`properties`),children:[(0,$.jsx)(Rf,{children:r?(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bf,{disabled:!A,onClick:()=>he(e=>!e),title:A?t(`change_icon`):void 0,type:`button`,children:(0,$.jsx)(Pf,{info:c})}),me&&(0,$.jsx)(bf,{allowDefault:!0,onClose:()=>he(!1),onPick:e=>void Ae(e),value:c.iconSource?.startsWith(`icon:`)?c.iconSource.slice(5):void 0}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Uf,{"aria-label":t(`name`),disabled:!A,onChange:e=>d(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oe()},spellCheck:!1,value:u}),(0,$.jsx)(Wf,{children:_a(c.name,c.directory,c.linkTarget,t)})]})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bf,{children:(0,$.jsx)(ct,{size:30})}),(0,$.jsxs)(Vf,{children:[(0,$.jsx)(Hf,{children:t(`count_items`,{count:e.items.length})}),(0,$.jsx)(Wf,{children:t(`selection`)})]})]})}),(0,$.jsx)(Gf,{}),r&&(0,$.jsxs)(Kf,{role:`tablist`,children:[(0,$.jsx)(qf,{$active:a===`general`,onClick:()=>s(`general`),role:`tab`,type:`button`,children:t(`general`)}),(0,$.jsx)(qf,{$active:a===`details`,onClick:()=>s(`details`),role:`tab`,type:`button`,children:t(`details`)}),_e&&(0,$.jsx)(qf,{$active:a===`hashes`,onClick:()=>s(`hashes`),role:`tab`,type:`button`,children:t(`hashes`)}),!i&&(0,$.jsx)(qf,{$active:a===`permissions`,onClick:()=>s(`permissions`),role:`tab`,type:`button`,children:t(`permissions`)})]}),(0,$.jsxs)(Jf,{children:[r?c.error?(0,$.jsx)(zp,{children:c.error}):a===`general`?(0,$.jsx)(Tf,{info:c,readOnly:f,hidden:m,archive:g,windows:i,editable:A,onRefresh:()=>void ke(),onReadOnly:p,onHidden:h,onArchive:_}):a===`details`?(0,$.jsx)(Ef,{info:c,editable:A&&ne!==null,allTags:ne?.allTags??[],tags:ce,colors:O,rating:ie,comment:D,onTags:le,onColors:ue,onRating:ae,onComment:oe}):a===`hashes`?(0,$.jsx)(Df,{hashes:C,hashing:T}):(0,$.jsx)(Of,{info:c,mode:v,recursive:k,advanced:fe,onAdvanced:pe,onRecursive:de,onChange:y}):(0,$.jsx)(Fp,{children:e.items.map(e=>(0,$.jsxs)(Ip,{children:[(0,$.jsx)(Lp,{title:e.path,children:e.name}),(0,$.jsx)(Rp,{children:e.error?e.error:e.directory?t(`folder`):o(e.size)})]},e.path))}),x&&(0,$.jsx)(zp,{children:x})]}),(0,$.jsx)(Gf,{}),(0,$.jsxs)(Bp,{children:[i&&(0,$.jsx)(Hp,{onClick:()=>void ur(e.items.map(e=>e.path)),type:`button`,children:t(`windows_properties`)}),(0,$.jsx)(Vp,{}),(0,$.jsx)(Up,{disabled:b,onClick:()=>void Oe(),ref:n,type:`button`,children:t(`ok`)}),(0,$.jsx)(Up,{disabled:b,onClick:De,type:`button`,children:t(`cancel`)}),(0,$.jsx)(Up,{disabled:b||!we,onClick:()=>void Ee(),type:`button`,children:t(`apply`)})]})]})}),document.body)}function Tf({info:e,readOnly:t,hidden:n,archive:r,windows:i,editable:a,onRefresh:s,onReadOnly:c,onHidden:l,onArchive:u}){let d=B(),f=e.path.slice(0,Math.max(0,e.path.length-e.name.length-1)),p=Math.max(0,e.volumeTotal-e.volumeFree),m=e.volumeTotal>0?p/e.volumeTotal:0;return(0,$.jsxs)(Xf,{children:[(0,$.jsxs)(Zf,{children:[(0,$.jsx)(Qf,{children:d(`general`)}),(0,$.jsx)($f,{onClick:s,title:d(`refresh`),type:`button`,children:(0,$.jsx)(fn,{size:12})})]}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Mf,{label:d(`type`),value:_a(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Mf,{label:d(`location`),value:f,wrap:!0}),(0,$.jsx)(Mf,{label:d(`size`),value:e.size>0?d(`bytes_in_parentheses`,{size:o(e.size),bytes:e.size.toLocaleString()}):`—`}),e.directory&&(0,$.jsx)(Mf,{label:d(`items`),value:d(`count_files_and_folders`,{files:e.fileCount,folders:e.folderCount})}),!e.directory&&e.sizeOnDisk>0&&(0,$.jsx)(Mf,{label:d(`size_on_disk`),value:o(e.sizeOnDisk)}),e.fileSystem&&(0,$.jsx)(Mf,{label:d(`filesystem`),value:e.fileSystem}),e.mountPoint&&(0,$.jsx)(Mf,{label:d(`mount_point`),value:e.mountPoint,wrap:!0}),e.mountSource&&(0,$.jsx)(Mf,{label:d(`mount_source`),value:e.mountSource,wrap:!0}),i?(0,$.jsx)(Mf,{label:d(`attributes`),value:(0,$.jsxs)(wp,{children:[(0,$.jsx)(Nf,{checked:t,disabled:!a,label:d(`read_only`),onChange:c}),(0,$.jsx)(Nf,{checked:n,disabled:!a,label:d(`hidden`),onChange:l}),!e.directory&&(0,$.jsx)(Nf,{checked:r,disabled:!a,label:d(`archive`),onChange:u})]})}):(0,$.jsx)(Mf,{label:d(`attributes`),value:e.attributes.map(e=>If(d,e)).join(`, `)||`—`}),(0,$.jsx)(Mf,{label:d(`created`),value:(0,$.jsx)(kf,{value:e.created})}),(0,$.jsx)(Mf,{label:d(`modified`),value:(0,$.jsx)(kf,{value:e.modified})}),(0,$.jsx)(Mf,{label:d(`accessed`),value:(0,$.jsx)(kf,{value:e.accessed})})]}),e.volumeTotal>0&&(0,$.jsxs)(tp,{children:[(0,$.jsxs)(np,{children:[(0,$.jsx)(`span`,{children:d(`free_space`)}),(0,$.jsxs)(`span`,{children:[o(e.volumeFree),` / `,o(e.volumeTotal)]})]}),(0,$.jsx)(Se,{height:6,radius:3,ratio:Math.round(m*100)/100,tone:ue(m),track:`var(--bg-input)`}),(0,$.jsxs)(rp,{children:[Math.round((1-m)*100),`%`]})]})]})}function Ef({info:e,editable:t,allTags:n,tags:r,colors:i,rating:a,comment:o,onTags:s,onColors:c,onRating:l,onComment:u}){let d=B(),[f,p]=(0,Y.useState)(``),[m,h]=(0,Y.useState)(`#2dd4bf`),g=e=>i[e]??n.find(t=>t.name===e)?.color??`#64748b`,_=[...new Set([...n.map(e=>e.name),...r])].sort((e,t)=>e.localeCompare(t)),v=e=>s(r.includes(e)?r.filter(t=>t!==e):[...r,e]),y=(e,t)=>c({...i,[e]:t}),b=()=>{let e=f.trim();e.length!==0&&(r.includes(e)||s([...r,e]),c({...i,[e]:m}),p(``))};return(0,$.jsxs)(Xf,{children:[(0,$.jsx)(Zf,{children:(0,$.jsx)(Qf,{children:d(`details`)})}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Mf,{label:d(`type`),value:_a(e.name,e.directory,e.linkTarget,d)}),(0,$.jsx)(Mf,{label:d(`path`),value:e.path,wrap:!0}),e.linkTarget&&(0,$.jsx)(Mf,{label:d(`link_target`),value:e.linkTarget,wrap:!0}),e.unixMode&&(0,$.jsx)(Mf,{label:d(`permissions`),value:(0,$.jsx)(Ep,{children:e.unixMode})})]}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:d(`tags`)}),_.length>0&&(0,$.jsx)(sp,{children:_.map(e=>{let n=g(e),i=r.includes(e);return(0,$.jsxs)(cp,{children:[(0,$.jsx)(Is,{ariaLabel:d(`color_of_tag`,{tag:e}),disabled:!t,title:d(`change_this_tag_s_color`),value:n,onChange:t=>y(e,t)}),(0,$.jsxs)(lp,{$color:n,$ink:rc(n),$on:i,disabled:!t,onClick:()=>v(e),type:`button`,children:[i&&(0,$.jsx)($e,{size:10}),(0,$.jsx)(`span`,{children:e})]})]},e)})}),(0,$.jsxs)(op,{children:[(0,$.jsx)(Is,{ariaLabel:d(`color_of_the_new_tag`),disabled:!t,title:d(`color_of_the_new_tag`),value:m,onChange:h}),(0,$.jsx)(up,{disabled:!t,onChange:e=>p(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),b())},placeholder:d(`new_tag`),value:f}),(0,$.jsxs)(dp,{disabled:!t||f.trim().length===0,onClick:b,type:`button`,children:[(0,$.jsx)(_t,{size:11}),d(`add`)]})]})]}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:d(`rating`)}),(0,$.jsx)(fp,{children:[1,2,3,4,5].map(e=>(0,$.jsx)(pp,{$on:e<=a,"aria-label":String(e),disabled:!t,onClick:()=>l(a===e?0:e),type:`button`,children:(0,$.jsx)(Qe,{size:16})},e))})]}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:d(`comment`)}),(0,$.jsx)(mp,{disabled:!t,onChange:e=>u(e.target.value),rows:3,spellCheck:!1,value:o})]})]})}function Df({hashes:e,hashing:t}){let n=B(),[r,i]=(0,Y.useState)(``);if(t||!e)return(0,$.jsxs)(Dp,{children:[n(`calculating`),`…`]});if(e.error)return(0,$.jsx)(zp,{children:e.error});let a=(e.items??[]).filter(e=>e.value.length>0),o=r.trim().toLowerCase(),s=o.length>0?a.some(e=>e.value.toLowerCase()===o):null;return(0,$.jsxs)(`div`,{children:[(0,$.jsx)(Yf,{children:a.map(e=>(0,$.jsx)(Mf,{label:e.name,value:(0,$.jsxs)(Op,{children:[(0,$.jsx)(kp,{children:e.value}),(0,$.jsx)(Ap,{onClick:()=>void Ti(e.value),title:n(`copy`),type:`button`,children:(0,$.jsx)(pt,{size:11})})]}),wrap:!0},e.name))}),(0,$.jsxs)(jp,{children:[(0,$.jsx)(Mp,{children:n(`paste_a_hash_to_compare`)}),(0,$.jsx)(Np,{onChange:e=>i(e.target.value),placeholder:`…`,spellCheck:!1,value:r}),s!==null&&(0,$.jsx)(Pp,{$ok:s,children:n(s?`hash_matches`:`hash_does_not_match`)})]})]})}function Of({info:e,mode:t,recursive:n,advanced:r,onAdvanced:i,onRecursive:a,onChange:o}){let s=B(),c=(0,Y.useMemo)(()=>Cf.map((e,n)=>(t&e.bit)===0?`-`:`rwx`[n%3]).join(``),[t]),l=4|!!e.directory,u=6|!!e.directory,d=[{value:0,label:s(`no_access`)},{value:l,label:s(`view_only`)},{value:u,label:s(`can_view_and_modify`)}],f=e=>Cf.filter(t=>t.group===e).reduce((e,n)=>(t&n.bit)===0?e:e|n.bit,0),p=(e,n)=>{let r=Cf.filter(t=>t.group===e).reduce((e,t)=>e|t.bit,0);o(t&~r|n&r)};return(0,$.jsxs)(Xf,{children:[(0,$.jsx)(Zf,{children:(0,$.jsx)(Qf,{children:s(`permissions`)})}),(0,$.jsxs)(Yf,{children:[(0,$.jsx)(Mf,{label:s(`permissions`),value:(0,$.jsx)(Ep,{children:c})}),e.owner&&(0,$.jsx)(Mf,{label:s(`owner`),value:e.owner}),e.group&&(0,$.jsx)(Mf,{label:s(`group`),value:e.group})]}),(0,$.jsxs)(ip,{children:[(0,$.jsx)(ap,{children:s(`permissions`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(hp,{children:[(0,$.jsx)(gp,{children:s(e)}),(0,$.jsx)(_p,{onChange:t=>p(e,Number(t.target.value)),value:f(e),children:d.map(e=>(0,$.jsx)(`option`,{value:e.value,children:e.label},e.value))})]},e))]}),(0,$.jsxs)(ip,{children:[(0,$.jsxs)(vp,{onClick:()=>i(!r),type:`button`,children:[(0,$.jsx)(`span`,{children:r?`▾`:`▸`}),s(`advanced_permissions`)]}),r&&(0,$.jsxs)(yp,{children:[(0,$.jsx)(xp,{}),(0,$.jsx)(xp,{children:s(`read`)}),(0,$.jsx)(xp,{children:s(`write`)}),(0,$.jsx)(xp,{children:s(`execute`)}),[`owner`,`group`,`other`].map(e=>(0,$.jsxs)(bp,{children:[(0,$.jsx)(xp,{children:s(e)}),Cf.filter(t=>t.group===e).map(e=>(0,$.jsx)(xp,{children:(0,$.jsx)(`input`,{checked:(t&e.bit)!==0,onChange:n=>o(n.target.checked?t|e.bit:t&~e.bit),type:`checkbox`})},e.bit))]},e))]})]}),e.directory&&(0,$.jsx)(ip,{children:(0,$.jsx)(Nf,{checked:n,label:s(`apply_to_all_subfolders`),onChange:a})})]})}function kf({value:e}){let t=(0,Y.useSyncExternalStore)(Sa,Ca),n=Oe(e),r=Ee(e,t);return(0,$.jsxs)(`span`,{children:[n,r!==n&&(0,$.jsxs)(ep,{children:[` · `,r]})]})}function Af(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function jf(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}function Mf({label:e,value:t,wrap:n=!1}){return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Sp,{children:e}),(0,$.jsx)(Cp,{$wrap:n,title:typeof t==`string`?t:void 0,children:t})]})}function Nf({checked:e,disabled:t=!1,label:n,onChange:r}){return(0,$.jsxs)(Tp,{$disabled:t,children:[(0,$.jsx)(`input`,{checked:e,disabled:t,onChange:e=>r(e.target.checked),type:`checkbox`}),n]})}function Pf({info:e}){let t=e.iconSource,n=t?.startsWith(`file:`)?t.slice(5):null,r=nr(n),i=Zn(t?null:e.path,e.directory,!0);return t?.startsWith(`icon:`)?(0,$.jsx)(Jr,{name:t.slice(5),size:30}):r?(0,$.jsx)(zf,{alt:``,src:r}):i?(0,$.jsx)(zf,{alt:``,src:i}):e.directory?(0,$.jsx)(ct,{size:30}):(0,$.jsx)(Xt,{size:30})}function Ff(e,t){return e.attributes.some(e=>e.toLowerCase()===t.toLowerCase())}function If(e,t){switch(t.toLowerCase()){case`readonly`:return e(`read_only`);case`hidden`:return e(`hidden`);case`system`:return e(`system`);case`directory`:return e(`folder`);case`archive`:return e(`archive`);case`compressed`:return e(`compressed`);case`encrypted`:return e(`encrypted`);case`reparsepoint`:return e(`link`);case`temporary`:return e(`temporary`);default:return t}}var Lf=z(Ni)`
    display: flex;
    flex-direction: column;
    width: min(540px, 100%);
    max-height: min(760px, 88vh);
    padding: 0;
`,Rf=z.div`
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    padding: 16px 18px 12px;
`,zf=z.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
`,Bf=z.button`    display: grid;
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
`,Vf=z.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
`,Hf=z.div`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Uf=z(Ie)`
    width: 100%;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: 600;

    &:disabled {
        border-color: transparent;
        background: none;
    }
`,Wf=z.div`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Gf=z.hr`
    height: 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--border-color);
`,Kf=z.div`
    display: flex;
    gap: 2px;
    padding: 8px 18px 0;
`,qf=z.button`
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
`,Jf=z.div`
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`,Yf=z.div`
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 7px 12px;
    padding: 12px 18px 14px;
`,Xf=z.div`
    display: flex;
    flex-direction: column;
`,Zf=z.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 18px 0;
`,Qf=z.div`
    color: var(--text-muted);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
`,$f=z.button`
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
`,ep=z.span`
    color: var(--text-muted);
`,tp=z.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 18px 14px;
`,np=z.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--text-muted);
    font-size: 11px;
`,rp=z.div`
    color: var(--text-muted);
    font-size: 10.5px;
    text-align: right;
`,ip=z.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,ap=z.div`
    color: var(--text-muted);
    font-size: 11px;
`,op=z.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
`,sp=z.div`
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 2px;
`,cp=z.div`
    display: inline-flex;
    align-items: center;
    gap: 3px;
`,lp=z.button`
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
`,up=z(Ie)`
    flex: 1 1 90px;
    min-width: 70px;
    padding: 3px 6px;
    font-size: 11px;
`,dp=z(Be)`
    gap: 4px;
    padding: 3px 7px;
    color: var(--text-primary);
    font-size: 10.5px;

    &:disabled {
        opacity: 0.5;
    }
`,fp=z.div`
    display: flex;
    gap: 2px;
`,pp=z.button`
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
`,mp=z.textarea`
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
`,hp=z.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,gp=z.span`
    flex: 0 0 96px;
    color: var(--text-muted);
    font-size: 11.5px;
`,_p=z.select`
    flex: 1;
    padding: 4px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
`,vp=z.button`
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
`,yp=z.div`
    display: grid;
    grid-template-columns: 96px repeat(3, 1fr);
    gap: 5px 10px;
    margin-top: 6px;
`,bp=z.div`
    display: contents;
`,xp=z.div`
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
`,Sp=z.div`
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,Cp=z.div`
    overflow: ${({$wrap:e})=>e?`visible`:`hidden`};
    color: var(--text-primary);
    font-size: 11.5px;
    line-height: 1.5;
    text-overflow: ellipsis;
    ${({$wrap:e})=>e?`overflow-wrap: anywhere;`:`white-space: nowrap;`}
`,wp=z.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
`,Tp=z.label`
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
`,Ep=z.span`
    font-family: var(--font-mono);
`,Dp=z.p`
    margin: 0;
    padding: 14px 18px;
    color: var(--text-muted);
    font-size: 11.5px;
`,Op=z.span`
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
`,kp=z.span`
    min-width: 0;
    overflow-wrap: anywhere;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.45;
`,Ap=z.button`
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
`,jp=z.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 18px 14px;
`,Mp=z.span`
    color: var(--text-muted);
    font-size: 11px;
`,Np=z(Ie)`
    width: 100%;
    padding: 5px 7px;
    font-family: var(--font-mono);
    font-size: 10.5px;
`,Pp=z.span`
    color: ${({$ok:e})=>e?`#4ade80`:`#fca5a5`};
    font-size: 11px;
    font-weight: 600;
`,Fp=z.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
    padding: 10px 18px 12px;
`,Ip=z.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
`,Lp=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rp=z.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 10.5px;
`,zp=z.p`
    margin: 0;
    padding: 0 18px 12px;
    color: #fca5a5;
    font-size: 11.5px;
`,Bp=z(Fi)`
    align-items: center;
    padding: 10px 14px;
`,Vp=z.div`
    flex: 1;
`,Hp=z.button`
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
`,Up=z(P)`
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
`,Wp=`yafm.conflicts.last`;function Gp(e){return e===`overwrite`||e===`rename`||e===`skip`?e:null}function Kp({conflicts:e,move:t,defaultAction:n,remember:r,onResolve:i,title:a,subtitle:s}){let c=B(),l=(r?Gp(xi(Wp)):null)??Gp(n),[u,d]=(0,Y.useState)(()=>Object.fromEntries(e.map(e=>[e.source,{action:e.samePath&&l===`overwrite`?`skip`:l,name:e.suggestedName}]))),f=(0,Y.useRef)(null),p=(e,t)=>d(n=>({...n,[e]:{...n[e],...t}})),m=t=>d(n=>{let r={...n};for(let n of e)r[n.source]={action:t===`overwrite`&&n.samePath?`skip`:t,name:n.suggestedName};return r}),h=e.every(e=>{let t=u[e.source];return t.action!==null&&(t.action!==`rename`||t.name.trim().length>0)});return Za({onCancel:()=>i(null),initialFocus:f}),(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3450,onPointerDown:e=>{e.target===e.currentTarget&&i(null)},children:(0,$.jsxs)(Jp,{"aria-label":c(`copy_conflicts`),"aria-modal":`true`,role:`dialog`,children:[(0,$.jsxs)(Yp,{children:[(0,$.jsx)(Xp,{children:a??c(`copy_conflicts`)}),(0,$.jsx)(Zp,{children:s??(0,$.jsxs)($.Fragment,{children:[c(t?`move_1_item`:`copy_1_item`),` · `,c(`these_items_already_exist_in_the_target_folder`)]})})]}),e.length>1&&(0,$.jsxs)(rm,{children:[(0,$.jsx)(im,{children:c(`apply_to_all`)}),(0,$.jsx)(pm,{$on:!1,onClick:()=>m(`overwrite`),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(pm,{$on:!1,onClick:()=>m(`rename`),type:`button`,children:c(`rename`)}),(0,$.jsx)(pm,{$on:!1,onClick:()=>m(`skip`),type:`button`,children:c(`skip`)})]}),(0,$.jsx)(Qp,{children:e.map(e=>{let t=u[e.source],n=e.targetModified>0&&e.sourceModified===e.targetModified,r=e.targetCreated>0&&e.sourceCreated===e.targetCreated,i=e.sourceModified>0&&e.targetModified>0&&e.sourceModified<e.targetModified,a=e.sourceModified>0&&e.targetModified>0&&e.sourceModified>e.targetModified,s=e.sourceCreated>0&&e.sourceCreated>e.targetCreated,l=e.sourceCreated>0&&e.targetCreated>0&&e.sourceCreated<e.targetCreated;return(0,$.jsxs)($p,{children:[(0,$.jsxs)(em,{children:[(0,$.jsxs)(tm,{title:e.source,children:[(0,$.jsx)(qp,{directory:e.directory,path:e.source}),(0,$.jsx)(am,{children:e.name})]}),(0,$.jsx)(nm,{children:`→`}),(0,$.jsxs)(tm,{title:e.destination,children:[(0,$.jsx)(qp,{directory:e.directory,path:e.destination}),(0,$.jsx)(am,{children:e.name})]}),e.samePath?(0,$.jsx)(sm,{children:c(`this_is_the_same_path`)}):e.sourceModified===0?(0,$.jsx)(om,{$older:!1,$newer:!1}):(0,$.jsx)(om,{$older:i,$newer:a,children:c(i?`source_is_older`:a?`source_is_newer`:`same_time`)})]}),(0,$.jsxs)(cm,{children:[(0,$.jsx)(`span`,{}),(0,$.jsx)(lm,{children:c(`source`)}),(0,$.jsx)(lm,{children:c(`destination`)}),(0,$.jsxs)(um,{children:[c(`modified`),n&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(dm,{$new:a,children:Oe(e.sourceModified)}),(0,$.jsx)(dm,{$new:i,children:e.targetModified>0?Oe(e.targetModified):`—`}),(0,$.jsxs)(um,{children:[c(`created`),r&&(0,$.jsxs)($.Fragment,{children:[` · `,c(`same_time`)]})]}),(0,$.jsx)(dm,{$new:s,children:Oe(e.sourceCreated)}),(0,$.jsx)(dm,{$new:l,children:e.targetCreated>0?Oe(e.targetCreated):`—`}),!e.directory&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(um,{children:c(`size`)}),(0,$.jsx)(dm,{$new:e.sourceSize>e.targetSize,children:o(e.sourceSize)}),(0,$.jsx)(dm,{$new:e.targetSize>e.sourceSize,children:e.targetSize>0?o(e.targetSize):`—`})]})]}),(0,$.jsxs)(fm,{children:[(0,$.jsx)(pm,{$on:t.action===`overwrite`,disabled:e.samePath,onClick:()=>p(e.source,{action:`overwrite`}),type:`button`,children:c(`overwrite`)}),(0,$.jsx)(pm,{$on:t.action===`rename`,onClick:()=>p(e.source,{action:`rename`}),type:`button`,children:c(`rename`)}),(0,$.jsx)(pm,{$on:t.action===`skip`,onClick:()=>p(e.source,{action:`skip`}),type:`button`,children:c(`skip`)})]}),t.action===`rename`&&(0,$.jsxs)(mm,{children:[(0,$.jsx)(hm,{onChange:t=>p(e.source,{name:t.target.value}),spellCheck:!1,value:t.name}),(0,$.jsx)(gm,{onClick:()=>p(e.source,{name:e.suggestedName}),type:`button`,children:c(`auto_name`)})]}),t.action===`overwrite`&&e.directory&&(0,$.jsx)(sm,{children:c(`replace_the_whole_folder`)})]},e.source)})}),(0,$.jsxs)(_m,{children:[(0,$.jsx)(vm,{}),(0,$.jsx)(ym,{onClick:()=>i(null),type:`button`,children:c(`cancel`)}),(0,$.jsx)(bm,{disabled:!h,onClick:()=>{if(!h)return;let t=new Set,n=e.map(e=>{let n=u[e.source],r=n.action;return t.add(r),{source:e.source,action:r,name:r===`rename`?n.name.trim():null}});if(r&&t.size===1){let[e]=[...t];hi(Wp,e)}i(n)},ref:f,type:`button`,children:c(`ok`)})]})]})}),document.body)}function qp({path:e,directory:t}){let n=Zn(e??null,t);return n?(0,$.jsx)(`img`,{alt:``,height:22,src:n,width:22}):t?(0,$.jsx)(ct,{size:22}):(0,$.jsx)(Xt,{size:22})}var Jp=z(Ni)`
    display: flex;
    flex-direction: column;
    width: min(640px, 100%);
    max-height: min(780px, 88vh);
    padding: 0;
`,Yp=z.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 15px 18px 10px;
`,Xp=z.div`
    color: var(--text-primary);
    font-size: 13.5px;
    font-weight: 600;
`,Zp=z.div`
    color: var(--text-muted);
    font-size: 10.5px;
`,Qp=z.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    padding: 0 18px 12px;
`,$p=z.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,em=z.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,tm=z.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    flex: 1;
`,nm=z.span`
    flex: 0 0 auto;
    color: var(--text-muted);
    font-size: 12px;
`,rm=z.div`
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 18px 10px;
`,im=z.span`
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 9.5px;
`,am=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,om=z.span`
    flex: 0 0 auto;
    margin-left: auto;
    color: ${({$older:e,$newer:t})=>e?`#fbbf24`:t?`#4ade80`:`var(--text-muted)`};
    font-size: 9.5px;
    font-weight: ${({$newer:e})=>e?600:400};
`,sm=z.span`
    flex: 1;
    color: #fbbf24;
    font-size: 9.5px;
    text-align: right;
`,cm=z.div`
    display: grid;
    grid-template-columns: 62px minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 8px;
    padding-left: 22px;
`,lm=z.span`
    color: var(--text-muted);
    font-size: 9px;
    text-transform: uppercase;
`,um=z.span`
    color: var(--text-muted);
    font-size: 9.5px;
`,dm=z.span`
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
`,fm=z.div`
    display: flex;
    gap: 4px;
    padding-left: 22px;
`,pm=z.button`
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
`,mm=z.div`
    display: flex;
    gap: 5px;
    padding-left: 22px;
`,hm=z(Ie)`
    flex: 1;
    min-width: 0;
    padding: 3px 6px;
    background: var(--bg-secondary);
    font-size: 10.5px;
`,gm=z(Be)`
    flex: 0 0 auto;
    padding: 3px 8px;
    background: var(--bg-secondary);
    font-size: 10px;
`,_m=z(Fi)`
    align-items: center;
    padding: 10px 14px;
    border-top: 1px solid var(--border-color);
`,vm=z.div`
    flex: 1;
`,ym=z(P)`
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
`,bm=z(ym)`
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--accent-primary);

    &:hover:not(:disabled) {
        color: var(--accent-primary);
    }
`;function xm(){let e=B(),[t,n]=(0,Y.useState)(null);(0,Y.useEffect)(()=>Gi(`fs.elevation.ask`,e=>n(e)),[]);let r=e=>{let r=t;n(null),r&&H.request(`fs.elevation.answer`,{token:r.token,allow:e})},i=(t=>{switch(t){case`delete`:case`deleteRecycle`:return e(`delete`);case`rename`:return e(`rename`);case`copy`:return e(`copy`);case`moveTo`:return e(`move`);case`extractArchive`:return e(`extract_archive`);case`newFolder`:case`newFolderAt`:return e(`new_folder`);case`newFile`:case`newFileAt`:return e(`new_file`);case`shortcut`:return e(`create_shortcut`);case`restoreRecycle`:return e(`restore`);case`writeFile`:return e(`save`);default:return``}})(t?.action??``);return(0,$.jsx)(go,{confirmLabel:e(`run_as_administrator`),message:e(`this_path_needs_administrator_rights_to_action_restart_the_app_as_administrator_and_try_again`,{path:t?.path??``,action:i.length>0?i.toLowerCase():e(`ok`).toLowerCase()}),onCancel:()=>r(!1),onConfirm:()=>r(!0),open:t!==null,title:e(`administrator_rights_required`)})}function Sm(){let t=B(),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=(0,Y.useRef)(null),s=(0,Y.useRef)(null);(0,Y.useEffect)(()=>(ka((e,t)=>new Promise(n=>{o.current=n,a(``),r({archive:e,wrong:t})})),()=>ka(null)),[]);let c=e=>{let t=o.current;o.current=null,r(null),t?.(e)};if(Za({onCancel:()=>c(null),initialFocus:s,open:n!==null,stopOtherKeys:!1}),!n)return null;let l=()=>{i.length>0&&c(i)};return(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&c(null)},children:(0,$.jsxs)(Cm,{role:`dialog`,"aria-modal":`true`,children:[(0,$.jsx)(Mi,{children:t(`archive_password`)}),(0,$.jsx)(wm,{children:n.wrong?t(`that_password_did_not_open_the_archive_try_again`):t(`this_archive_is_encrypted_enter_its_password`)}),(0,$.jsx)(Tm,{title:n.archive,children:n.archive}),(0,$.jsx)(Em,{onChange:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),l()):e.key===`Escape`&&(e.preventDefault(),c(null))},ref:s,spellCheck:!1,type:`password`,value:i}),(0,$.jsxs)(Dm,{children:[(0,$.jsx)(P,{onClick:()=>c(null),type:`button`,children:t(`cancel`)}),(0,$.jsx)(e,{disabled:i.length===0,onClick:l,type:`button`,children:t(`ok`)})]})]})}),document.body)}var Cm=z(Ni)`
    width: min(430px, 100%);
`,wm=z.p`
    margin: 0 0 8px;
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.55;
`,Tm=z.div`
    margin-bottom: 10px;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Em=z(d)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Dm=z(Fi)`
    margin-top: 16px;
`;function Om({query:e,mode:t,matchCase:n,regex:r,total:i,current:a,focusToken:o,compact:s=!1,placeholder:c,onQuery:l,onPrevious:u,onNext:d,onMatchCase:f,onRegex:p,onMode:m,onClose:h,onSelectMatches:g}){let _=B(),v=(0,Y.useRef)(null),y=c??_(`search_this_folder`);(0,Y.useEffect)(()=>{let e=v.current;e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},[o]);let b=e=>{e(),v.current?.focus()};return(0,$.jsxs)(km,{children:[(0,$.jsx)(vt,{}),(0,$.jsx)(Am,{"aria-label":y,onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),e.shiftKey?u():d()),e.key===`Escape`&&(e.preventDefault(),h())},placeholder:y,ref:v,spellCheck:!1,value:e}),!s&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(jm,{children:i===0?`0/0`:`${a+1}/${i}`}),g&&(0,$.jsx)(Mm,{disabled:i===0,onClick:g,title:_(`select_all_matches`),type:`button`,children:(0,$.jsx)($e,{size:12})}),(0,$.jsx)(Mm,{$chevron:!0,onClick:()=>b(u),title:_(`previous_match_shift_enter`),type:`button`,children:(0,$.jsx)(dt,{size:12})}),(0,$.jsx)(Mm,{$chevron:!0,$down:!0,onClick:()=>b(d),title:_(`next_match_enter`),type:`button`,children:(0,$.jsx)(dt,{size:12})})]}),(0,$.jsx)(Nm,{$on:n,onClick:()=>b(f),title:_(`match_case`),type:`button`,children:`Aa`}),(0,$.jsx)(Nm,{$on:r,onClick:()=>b(p),title:_(`regular_expression`),type:`button`,children:`.*`}),!s&&(0,$.jsx)(Pm,{$on:t===`hide`,onClick:()=>b(m),title:_(t===`hide`?`non_matching_entries_are_hidden`:`non_matching_entries_are_dimmed`),type:`button`,children:t===`hide`?(0,$.jsx)(lt,{size:12}):(0,$.jsx)(rt,{size:12})}),(0,$.jsx)(Mm,{onClick:h,title:_(`close_search_esc`),type:`button`,children:(0,$.jsx)(nt,{size:12})})]})}var km=z.div`
    position: absolute;
    top: 10px;
    right: 16px;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 6px 5px 9px;
    ${Zt}
    color: var(--text-muted);
    ${jt}
`,Am=z.input`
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
`,jm=z.span`
    min-width: 38px;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Mm=z.button`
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
`,Nm=z.button`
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
`,Pm=z(Nm)`
    min-width: 24px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    font-family: inherit;
`;function Fm({path:e,label:t,icon:n,focusToken:r,onNavigate:i,onContextMenu:a}){let o=B(),s=pa(),[c,l]=(0,Y.useState)(!1),[u,d]=(0,Y.useState)(``),[p,m]=(0,Y.useState)([]),[h,g]=(0,Y.useState)(0),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),ee=jd(),x=(0,Y.useRef)(null),S=(0,Y.useRef)(null),C=(0,Y.useRef)(0),w=f(e),T=w?ee[`${w.deviceId}/${w.shareId}`]??null:null;(0,Y.useEffect)(()=>{c||d(e.replace(/\\/g,`/`))},[e,c]),(0,Y.useEffect)(()=>{r&&r!==C.current&&(C.current=r,d(e.replace(/\\/g,`/`)),l(!0))},[r,e]),(0,Y.useEffect)(()=>{c&&x.current?.select()},[c]),(0,Y.useEffect)(()=>{if(!c)return;let e=()=>l(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`blur`,e)}},[c]);let te=()=>{d(e.replace(/\\/g,`/`)),l(!0)},E=t=>{let n=u.trim(),r=!!(t?.ctrlKey||t?.metaKey);l(!1),n.length>0&&(n!==e||r)&&i(n,r)};(0,Y.useEffect)(()=>{if(!c){m([]);return}let e=zm(u);if(!e){m([]);return}let t=new AbortController,n=window.setTimeout(()=>{Pn(e.parent,t.signal).then(n=>{if(t.signal.aborted)return;let r=e.prefix.toLowerCase(),i=n.filter(e=>e.toLowerCase().startsWith(r)).slice(0,40).map(t=>({name:t,path:`${e.parent}${t}`}));m(i),g(0)},()=>{t.signal.aborted||m([])})},120);return()=>{t.abort(),window.clearTimeout(n)}},[u,c]);let ne=(e,t=!1)=>{l(!1),i(e.path,t)};if((0,Y.useLayoutEffect)(()=>{if(!c){v(null);return}let e=()=>{let e=S.current?.getBoundingClientRect();if(!e)return;let t=Math.max(e.width,260);v({left:Math.max(8,Math.min(e.left,window.innerWidth-t-8)),top:e.bottom+6,width:t})};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[c]),c)return(0,$.jsxs)(Gm,{onPointerDown:e=>e.stopPropagation(),ref:S,children:[(0,$.jsxs)(Ym,{children:[(0,$.jsx)(`input`,{onChange:e=>d(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`&&p.length>0)e.preventDefault(),g(e=>(e+1)%p.length);else if(e.key===`ArrowUp`&&p.length>0)e.preventDefault(),g(e=>(e-1+p.length)%p.length);else if(e.key===`Tab`&&p.length>0){e.preventDefault();let t=p[Math.min(h,p.length-1)];d(`${t.path.replace(/\\/g,`/`)}/`)}else e.key===`Enter`?p.length>0?ne(p[Math.min(h,p.length-1)],e.ctrlKey||e.metaKey):E(e):e.key===`Escape`&&(p.length>0?m([]):l(!1))},ref:x,spellCheck:!1,value:u}),(0,$.jsx)(fe,{onClick:()=>l(!1),title:o(`cancel`),type:`button`,children:(0,$.jsx)(nt,{size:12})}),(0,$.jsx)(fe,{$apply:!0,onClick:E,onPointerDown:e=>e.stopPropagation(),title:o(`open_this_path`),type:`button`,children:(0,$.jsx)($e,{size:14})})]}),p.length>0&&_&&(0,Xa.createPortal)((0,$.jsx)(Km,{onPointerDown:e=>e.stopPropagation(),style:{left:_.left,top:_.top,width:_.width},children:p.map((e,t)=>(0,$.jsxs)(qm,{$active:t===h,onClick:t=>ne(e,t.ctrlKey||t.metaKey),onMouseEnter:()=>g(t),type:`button`,children:[(0,$.jsx)(hc,{isDirectory:!0,name:e.name,path:e.path,size:14}),(0,$.jsx)(Jm,{children:e.name})]},e.path))}),document.body)]});let re=t?[{label:t,path:e,icon:n}]:Im(e,T)??Rm(e,s.places);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Bm,{onClick:te,title:o(`click_to_type_a_path`),children:re.map((t,n)=>(0,$.jsxs)(Vm,{$last:n===re.length-1,children:[n>0&&(0,$.jsx)(Um,{children:(0,$.jsx)(dt,{size:9})}),(0,$.jsxs)(Wm,{onClick:n=>{n.stopPropagation();let r=n.ctrlKey||n.metaKey;(r||t.path!==e)&&i(t.path,r)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),a?a(t.path,e.clientX,e.clientY):b({x:e.clientX,y:e.clientY,path:t.path})},type:`button`,children:[t.place?(0,$.jsx)(Hm,{children:(0,$.jsx)(hs,{place:t.place,size:13})}):t.icon&&(0,$.jsx)(Hm,{children:t.icon}),t.label]})]},t.path))}),y&&(0,$.jsx)(Ai,{items:[{label:o(`open`),icon:(0,$.jsx)(Dt,{size:14}),onSelect:()=>i(y.path)},{label:o(`open_in_new_tab`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>i(y.path,!0)},{label:o(`copy_as_path`),icon:(0,$.jsx)(pt,{size:14}),separatorBefore:!0,onSelect:()=>void Ti(y.path)},...Fd(y.path)?[{label:o(`open_with`),icon:(0,$.jsx)(bt,{size:14}),onSelect:()=>void G(y.path)},{label:o(`properties`),icon:(0,$.jsx)(St,{size:14}),onSelect:()=>void dr([y.path])}]:[]],onClose:()=>b(null),x:y.x,y:y.y})]})}function Im(e,t){let n=f(e);if(!n)return null;let r=b(n.deviceId,n.shareId),i=[{label:t?.device??n.deviceId,path:r,icon:(0,$.jsx)(R,{size:13})},{label:t?.share??n.shareId,path:r}],a=r;for(let e of n.path.split(`/`).filter(Boolean))a=`${a}/${encodeURIComponent(e)}`,i.push({label:e,path:a});return i}function Lm(e){let t=e.includes(`\\`)?`\\`:`/`,n=e.split(/[\\/]/).filter(e=>e.length>0),r=[],i=t===`\\`?``:`/`;return n.forEach((e,n)=>{i=t===`\\`?n===0?`${e}\\`:`${i.replace(/\\$/,``)}\\${e}`:i===`/`?`/${e}`:`${i}/${e}`,r.push({label:e,path:i})}),r}function Rm(e,t){let n=Lm(e),r=-1,i=null;for(let e of Object.values(t)){if(e.name.trim().length===0)continue;let t=n.findIndex(t=>m(t.path,e.path));t>r&&(r=t,i=e)}return i&&r>=0&&n.splice(0,r+1,{label:i.name,path:n[r].path,place:i}),n}function zm(e){if(Fd(e)||pe(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`));return t<0?null:{parent:e.slice(0,t+1),prefix:e.slice(t+1)}}var Bm=z.div`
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
`,Vm=z.span`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
`,Hm=z.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`,Um=z.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`,Wm=z.button`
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
`,Gm=z.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`,Km=z.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${Zt}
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
`,qm=z.button`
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
`,Jm=z.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ym=z(y)`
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
`;function Xm({places:e,drives:t,recent:n,recentLimit:r,currentPath:i,activeKind:a,homePath:s=``,version:c=0,historyVersion:l=0,hiddenViews:u=[],hiddenPanels:d=[],asideRef:f,onNavigate:p,onOpenView:h}){let[g,_]=(0,Y.useState)([]),v=B(),[y,b]=(0,Y.useState)(null),ee=pa();(0,Y.useEffect)(()=>{Cn().then(e=>{b(e),_(ei(e,s).filter(e=>e.pinned))},()=>{b(null),_([])})},[c,s]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=g.filter(e=>e.kind===`folder`).map(e=>e.path||s).filter(e=>e.length>0);return H.send({type:`fs.watch`,payload:{paths:e,owner:`sidebar`}}),()=>H.send({type:`fs.watch`,payload:{paths:[],owner:`sidebar`}})},[g,s]);let x=a===`files`;return(0,$.jsxs)(ih,{ref:f,"data-scrollbar":`none`,onKeyDown:e=>{if(e.key===`Enter`||e.key===` `){e.stopPropagation();return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let t=[...e.currentTarget.querySelectorAll(`button:not([disabled])`)];if(t.length===0)return;let n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),e.stopPropagation(),t[e.key===`Home`?0:e.key===`End`?t.length-1:e.key===`ArrowDown`?Math.min(n+1,t.length-1):Math.max(n-1,0)]?.focus())},children:[(0,$.jsxs)(ah,{children:[!u.includes(`home`)&&(0,$.jsxs)(uh,{$active:a===`home`,"data-sidebar-active":a===`home`?`true`:void 0,onClick:e=>h(`home`,ri(e)),title:v(`overview`),type:`button`,children:[(0,$.jsx)(Mt,{}),(0,$.jsx)(fh,{children:v(`overview`)})]}),!u.includes(`recycle`)&&(0,$.jsxs)(uh,{$active:a===`recycle`,"data-sidebar-active":a===`recycle`?`true`:void 0,onClick:e=>h(`recycle`,ri(e)),title:v(`recycle_bin`),type:`button`,children:[(0,$.jsx)(st,{}),(0,$.jsx)(fh,{children:v(`recycle_bin`)})]}),!u.includes(`gallery`)&&(0,$.jsxs)(uh,{$active:a===`gallery`,"data-sidebar-active":a===`gallery`?`true`:void 0,onClick:e=>h(`gallery`,ri(e)),title:v(`gallery`),type:`button`,children:[(0,$.jsx)(Et,{}),(0,$.jsx)(fh,{children:v(`gallery`)})]}),!u.includes(`history`)&&(0,$.jsxs)(uh,{$active:a===`history`,"data-sidebar-active":a===`history`?`true`:void 0,onClick:e=>h(`history`,ri(e)),title:v(`history`),type:`button`,children:[(0,$.jsx)(Vt,{}),(0,$.jsx)(fh,{children:v(`history`)})]})]}),g.filter(e=>!d.includes(e.kind)).map(a=>(0,$.jsxs)(sh,{children:[(0,$.jsxs)(uh,{as:`div`,$active:!1,children:[(0,$.jsx)(dh,{children:(0,$.jsx)(Wr,{panel:a,size:16})}),(0,$.jsx)(fh,{children:v(a.title)})]}),(0,$.jsx)(ch,{children:(0,$.jsxs)(lh,{"data-scrollbar":`none`,children:[a.kind===`quick`&&Gr(a,e,y).map(e=>(0,$.jsxs)(uh,{$active:x&&m(i,e.path),"data-sidebar-active":x&&m(i,e.path)?`true`:void 0,onClick:t=>p(e.path,ri(t)),title:e.path,type:`button`,children:[(0,$.jsx)(hs,{place:e}),(0,$.jsx)(fh,{children:e.name})]},e.path)),a.kind===`recent`&&n.slice(0,r).map(e=>{let t=ma(ee,e.path);return(0,$.jsxs)(uh,{$active:x&&m(i,e.path),onClick:t=>e.isDirectory?p(e.path,ri(t)):void yn(e.path),title:e.path,type:`button`,children:[t&&ee.useIcons?(0,$.jsx)(hs,{place:t}):(0,$.jsx)(hc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(fh,{children:t?.name||e.name})]},e.path)}),a.kind===`frequent`&&(0,$.jsx)($m,{historyVersion:l,onNavigate:p}),a.kind===`drives`&&t.map(e=>{let t=e.totalSize>0?1-e.freeSpace/e.totalSize:0;return(0,$.jsxs)(uh,{$active:x&&m(i,e.name),onClick:t=>p(e.name,ri(t)),title:e.name,type:`button`,children:[(0,$.jsx)(it,{}),(0,$.jsxs)(fh,{children:[We(e),(0,$.jsxs)(ph,{children:[o(e.freeSpace),` free`]}),(0,$.jsx)(mh,{duration:130,ratio:t,tone:ue(t)})]})]},e.name)}),a.kind===`favorites`&&(0,$.jsx)(th,{favorites:y?.favorites??[],onNavigate:p}),a.kind===`share`&&(0,$.jsx)(eh,{onNavigate:p}),a.kind===`folder`&&(0,$.jsx)(nh,{onNavigate:p,path:a.path||s})]})})]},a.id)),!u.includes(`settings`)&&(0,$.jsx)(oh,{children:(0,$.jsxs)(uh,{$active:a===`settings`,"data-sidebar-active":a===`settings`?`true`:void 0,onClick:e=>h(`settings`,ri(e)),title:v(`settings`),type:`button`,children:[(0,$.jsx)(St,{}),(0,$.jsx)(fh,{children:v(`settings`)})]})})]})}var Zm=10,Qm=40;function $m({historyVersion:e=0,onNavigate:t}){let n=B(),[i,a]=(0,Y.useState)(null),o=pa();return(0,Y.useEffect)(()=>{Hn().then(a,()=>a([]))},[e]),(i??[]).slice(0,15).map(e=>{let i=ma(o,e.path);return(0,$.jsxs)(uh,{$active:!1,onClick:n=>t(e.path,ri(n)),title:r(n,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),type:`button`,children:[i&&o.useIcons?(0,$.jsx)(hs,{place:i}):(0,$.jsx)(hc,{isDirectory:!0,name:e.name,path:e.path,size:18}),(0,$.jsx)(fh,{children:i?.name||e.name})]},e.path)})}function eh({onNavigate:e}){let t=B(),[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{si().then(r,()=>r([]))},[]),(0,Y.useEffect)(()=>H.on(e=>{e.type===`share.peers`&&si().then(r,()=>void 0)}),[]);let i=(n??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return i.length===0?(0,$.jsx)(uh,{as:`div`,$active:!1,children:(0,$.jsx)(fh,{children:t(`nothing_is_shared_yet`)})}):(0,$.jsx)($.Fragment,{children:i.map(({peer:t,share:n})=>(0,$.jsxs)(uh,{$active:!1,onClick:r=>e(b(t.id,n.id),ri(r)),title:`${t.name} · ${n.name}`,type:`button`,children:[(0,$.jsx)(R,{size:16}),(0,$.jsxs)(fh,{children:[n.name,(0,$.jsx)(ph,{children:t.name})]})]},`${t.id}:${n.id}`))})}function th({favorites:e,onNavigate:t}){let n=B(),r=pa();return e.length===0?(0,$.jsx)(uh,{as:`div`,$active:!1,children:(0,$.jsx)(fh,{children:n(`no_favorites_yet`)})}):(0,$.jsx)($.Fragment,{children:e.map(e=>{let n=ma(r,e.path);return(0,$.jsxs)(uh,{$active:!1,onClick:n=>e.isDirectory?t(e.path,ri(n)):void yn(e.path),title:e.path,type:`button`,children:[n&&r.useIcons?(0,$.jsx)(hs,{place:n}):(0,$.jsx)(hc,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18}),(0,$.jsx)(fh,{children:n?.name||e.name})]},e.path)})})}function nh({path:e,onNavigate:t}){let[n,r]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{e&&(r(null),Qn(e,!1).then(r,()=>r(null)))},[e]),(0,Y.useEffect)(()=>{if(e&&H.available)return Gi(`fs.changed`,t=>{typeof t?.path==`string`&&m(t.path,e)&&Qn(e,!1,!1,0,void 0,void 0,!0).then(r,()=>void 0)})},[e]);let i=n?.entries??[],a=i.filter(e=>e.isDirectory).slice(0,Zm),o=i.filter(e=>!e.isDirectory).slice(0,Qm);return(0,$.jsxs)($.Fragment,{children:[a.map(e=>(0,$.jsx)(rh,{entry:e,onNavigate:t},e.fullPath)),o.map(e=>(0,$.jsx)(rh,{entry:e,onNavigate:t},e.fullPath))]})}function rh({entry:e,onNavigate:t}){let n=pa(),r=ma(n,e.fullPath);return(0,$.jsxs)(uh,{$active:!1,onClick:n=>e.isDirectory?t(e.fullPath,ri(n)):void yn(e.fullPath),title:e.fullPath,type:`button`,children:[r&&n.useIcons?(0,$.jsx)(hs,{place:r}):(0,$.jsx)(hc,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:18}),(0,$.jsx)(fh,{children:r?.name||e.name})]})}var ih=z.aside`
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

    &:not(:hover):not(:focus-within) ${()=>ph},
    &:not(:hover):not(:focus-within) ${()=>mh} {
        display: none;
    }

    &:hover span,
    &:focus-within span {
        opacity: 1;
    }
`,ah=z.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,oh=z(ah)`
    margin-top: auto;
`,sh=z.div`
    display: flex;
    flex-direction: column;
`,ch=z.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${ih}:hover ${sh}:hover > &,
    ${ih}:focus-within ${sh}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,lh=z.div`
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
`,uh=z.button`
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
`,dh=z.span`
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
`,fh=z.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ph=z.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,mh=z(Se)`
    margin-top: 1px;
`;function hh({tabs:e,onRestore:t,open:n,onOpenChange:r,shortcut:i=``}){let a=B(),o=Vd(),s=(0,Y.useRef)(null),c=r;return j(s,()=>c(!1),{enabled:n}),(0,$.jsxs)(gh,{ref:s,children:[(0,$.jsx)(A,{$active:n,"data-shortcut":i||void 0,onClick:()=>c(!n),title:a(`recently_closed_tabs`),type:`button`,children:(0,$.jsx)(Ze,{size:15})}),n&&(0,$.jsxs)(we,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Ze,{size:12}),a(`recently_closed_tabs`)]}),(0,$.jsx)(Fe,{onClick:()=>c(!1),title:a(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),e.length===0?(0,$.jsx)(xh,{children:a(`no_recently_closed_tabs`)}):(0,$.jsx)(M,{children:[...e].reverse().map((n,r)=>{let i=e.length-1-r,a=Ld(n);return(0,$.jsxs)(_h,{onClick:()=>{c(!1),t(i)},title:n,type:`button`,children:[(0,$.jsx)(zd,{location:n}),(0,$.jsxs)(vh,{children:[(0,$.jsx)(yh,{children:o(n)}),(0,$.jsx)(bh,{children:a?o(n):n})]})]},`${i}-${n}`)})})]})]})}var gh=z.div`
    position: relative;
    display: flex;
`,_h=z.button`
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
`,vh=z.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,yh=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,bh=z.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xh=z.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;function Sh({tabs:e,groups:t,savedGroups:n,onSelect:i,onRestoreGroup:a,onOpenHistory:o,open:s,onOpenChange:c}){let l=B(),u=(0,Y.useRef)(null),d=c;return j(u,()=>d(!1),{enabled:s}),(0,$.jsxs)(wh,{ref:u,children:[(0,$.jsx)(A,{$active:s,onClick:()=>d(!s),title:l(`all_tabs`),type:`button`,children:(0,$.jsx)(ut,{size:15})}),s&&(0,$.jsxs)(we,{$maxHeight:`min(70vh, 520px)`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(ut,{size:12}),l(`all_tabs`)]}),(0,$.jsx)(Fe,{onClick:()=>d(!1),title:l(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(M,{children:[(0,$.jsx)(Th,{children:l(`open_tabs`)}),e.map(e=>{let n=e.groupId?t.find(t=>t.id===e.groupId):void 0;return(0,$.jsxs)(Eh,{onClick:()=>{d(!1),i(e.id)},title:e.path||e.title,type:`button`,children:[(0,$.jsx)(Dh,{children:(0,$.jsx)(Ch,{tab:e})}),(0,$.jsxs)(Oh,{children:[(0,$.jsxs)(kh,{children:[e.pinned&&(0,$.jsx)(Ah,{children:(0,$.jsx)(Ot,{size:9})}),e.title]}),(0,$.jsxs)(Mh,{children:[n&&(0,$.jsxs)(Nh,{children:[(0,$.jsx)(Ph,{$color:n.color}),n.name]}),(0,$.jsx)(jh,{children:e.path})]})]})]},e.id)}),(0,$.jsx)(Th,{children:l(`saved_groups`)}),n.length===0?(0,$.jsx)(Ih,{children:l(`no_closed_groups`)}):n.map((e,t)=>(0,$.jsxs)(Eh,{onClick:()=>{d(!1),a(t)},title:`${e.name} (${e.count})`,type:`button`,children:[(0,$.jsx)(Dh,{children:(0,$.jsx)(Fh,{$color:e.color})}),(0,$.jsxs)(Oh,{children:[(0,$.jsx)(kh,{children:e.name}),(0,$.jsx)(jh,{children:r(l,e.count,`k_1_item`,`count_items`)})]})]},`${e.name}-${t}`))]}),(0,$.jsxs)(Lh,{onClick:e=>{d(!1),o(e.ctrlKey||e.metaKey)},title:l(`history`),type:`button`,children:[(0,$.jsx)(Vt,{size:14}),l(`history`)]})]})]})}function Ch({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)($t,{size:13});case`settings`:return(0,$.jsx)(St,{size:13});case`recycle`:return(0,$.jsx)(st,{size:13});case`gallery`:return(0,$.jsx)(Et,{size:13});case`history`:return(0,$.jsx)(Vt,{size:13});default:return e.archive?(0,$.jsx)(ln,{size:13}):(0,$.jsx)(ct,{size:13})}}var wh=z.div`
    position: relative;
    display: flex;
`,Th=z.span`
    padding: 9px 12px 5px;
    ${Ae}
    font-size: 9px;
`,Eh=z.button`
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
`,Dh=z.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`,Oh=z.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,kh=z.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ah=z.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`,jh=z.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mh=z.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,Nh=z.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`,Ph=z.span`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color:e})=>e};
`,Fh=z.span`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
`,Ih=z.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Lh=z.button`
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
`,Rh=z.span`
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
`;function zh({tasks:e,onClear:t,onCancel:n,open:i,onOpenChange:a,shortcut:o=``}){let s=B(),c=(0,Y.useRef)(null),l=e.filter(e=>e.state===`running`||e.state===`cancelling`).length,u=e.length;return j(c,()=>a(!1),{enabled:i}),(0,$.jsxs)(Vh,{ref:c,children:[(0,$.jsxs)(Hh,{$active:i,"data-shortcut":o||void 0,onClick:()=>a(!i),title:l>0?r(s,l,`k_1_operation_running`,`count_operations_running`):s(`status_center`),type:`button`,children:[(0,$.jsx)(Bt,{size:13}),u>0&&(0,$.jsx)(Rh,{children:u>9?`9+`:u})]}),i&&(0,$.jsxs)(we,{$maxHeight:`396px`,$width:`348px`,children:[(0,$.jsxs)(Uh,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Bt,{size:12}),s(`status_center`)]}),(0,$.jsxs)(Wh,{children:[(0,$.jsx)(Gh,{disabled:e.every(e=>e.state===`running`),onClick:t,type:`button`,children:s(`clear_finished`)}),(0,$.jsx)(Fe,{onClick:()=>a(!1),title:s(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]})]}),e.length===0?(0,$.jsx)(Kh,{children:s(`no_operations_yet`)}):(0,$.jsx)(M,{$padding:`4px`,children:e.map(e=>(0,$.jsx)(Bh,{onCancel:n,task:e},e.id))})]})]})}function Bh({task:e,onCancel:t}){let n=B(),r=e.bytesTotal>0?e.bytesTotal:e.total,i=e.bytesTotal>0?e.bytesDone:e.done,a=r>0?Math.min(100,i/r*100):0,s=e.state===`running`||e.state===`cancelling`,c=e.state===`cancelling`;return(0,$.jsxs)(qh,{children:[(0,$.jsxs)(Jh,{children:[(0,$.jsx)(Yh,{$state:e.state,children:e.state===`done`?(0,$.jsx)($e,{size:10}):e.state===`failed`?(0,$.jsx)(nt,{size:10}):(0,$.jsx)(Re,{duration:800,head:`var(--accent-primary)`,size:9,track:`rgba(var(--accent-rgb), 0.25)`,width:2})}),(0,$.jsx)(Xh,{title:e.label,children:e.label}),c&&(0,$.jsx)(Zh,{children:n(`cancelling`)}),!c&&e.bytesTotal>0&&(0,$.jsxs)(Zh,{children:[o(e.bytesDone),` / `,o(e.bytesTotal)]}),!c&&e.bytesTotal===0&&e.total>0&&(0,$.jsxs)(Zh,{children:[e.done,` / `,e.total]}),e.cancellable&&s&&(0,$.jsx)(Qh,{disabled:c,onClick:()=>t(e.id),title:n(`stop_this_operation`),type:`button`,children:(0,$.jsx)(nt,{size:9})})]}),s&&(0,$.jsx)($h,{children:(0,$.jsx)(eg,{$percent:a,$indeterminate:r===0})}),e.error&&(0,$.jsx)(tg,{children:e.error})]})}var Vh=z.div`
    position: relative;
    display: flex;
`,Hh=z(A)`
    position: relative;
`,Uh=z(je)`
    gap: 10px;
`,Wh=z.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,Gh=z.button`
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
`,Kh=z.p`
    margin: 0;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,qh=z.div`
    padding: 8px;
    border-radius: var(--radius-md);
    transition: background 130ms ease;

    ${qt}
    & + & {
        border-top: 1px solid var(--border-color);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.05);
    }
`,Jh=z.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Yh=z.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$state:e})=>e===`failed`?`rgba(239, 68, 68, 0.18)`:e===`done`?`rgba(34, 197, 94, 0.16)`:`rgba(var(--accent-rgb), 0.18)`};
    color: ${({$state:e})=>e===`failed`?`#f87171`:e===`done`?`#4ade80`:`var(--accent-primary)`};
    transition: background 130ms ease, color 130ms ease;
`,Xh=z.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zh=z.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,Qh=z.button`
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
`,$h=z.div`
    height: 4px;
    margin: 7px 0 0 26px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.14);
`,eg=z.div`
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
`,tg=z.p`
    margin: 5px 0 0 26px;
    color: #f87171;
    font-size: 10px;
    word-break: break-word;
`;async function ng(){if(!H.available)return[];try{return(await wn.readBlock(`/history`)).rows.map(e=>{let t=ig(e.paths);return{id:Number(e.id),label:String(e.label),paths:t.length>0?t.split(``):[],at:Number(e.at),applied:Number(e.applied)!==0,restorable:Number(e.restorable)!==0}})}catch{return(await H.request(`fs.history.list`)).entries}}async function rg(e){return H.available?(await H.request(`fs.history.undoTo`,{id:e})).ok:!1}function ig(e){return typeof e==`string`?e:``}function ag({open:e,onOpenChange:t,shortcut:n=``}){let r=B(),[i,a]=(0,Y.useState)([]),[o,s]=(0,Y.useState)(!1),c=(0,Y.useRef)(null),l=t,u=()=>void ng().then(a,()=>a([]));(0,Y.useEffect)(()=>{if(!e)return;u();let t=window.setInterval(u,1e3);return()=>window.clearInterval(t)},[e]),j(c,()=>l(!1),{enabled:e});let d=async e=>{s(!0);try{await rg(e),u()}finally{s(!1)}};return(0,$.jsxs)(cg,{ref:c,children:[(0,$.jsx)(A,{$active:e,"data-shortcut":n||void 0,onClick:()=>l(!e),title:r(`history`),type:`button`,children:(0,$.jsx)(Vt,{size:14})}),e&&(0,$.jsxs)(we,{$maxHeight:`440px`,$width:`390px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(Vt,{size:12}),r(`history`)]}),(0,$.jsx)(Fe,{onClick:()=>l(!1),title:r(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),i.length===0?(0,$.jsx)(gg,{children:r(`no_operations_yet`)}):(0,$.jsx)(M,{children:i.map(e=>(0,$.jsxs)(lg,{children:[(0,$.jsxs)(ug,{children:[(0,$.jsxs)(dg,{children:[(0,$.jsx)(sg,{label:e.label}),og(r,e.label)]}),(0,$.jsx)(fg,{children:E(e.at)})]}),e.paths.length>0&&(0,$.jsxs)(pg,{title:e.paths.join(`
`),children:[e.paths.slice(0,3).join(` · `),e.paths.length>3?` +${e.paths.length-3}`:``]}),(0,$.jsx)(mg,{children:(0,$.jsx)(hg,{disabled:!e.applied||!e.restorable||o,onClick:()=>void d(e.id),type:`button`,children:r(`undo`)})})]},e.id))})]})]})}function og(e,t){if(t===`new_folder`)return e(`new_folder`);if(t===`new_file`)return e(`new_file`);if(t===`new_shortcut`)return e(`new_shortcut`);if(t===`paste_text`)return e(`paste_text`);if(t===`paste_image`)return e(`paste_image`);let n=t.match(/^(Move|Copy|Delete) (\d+) item\(s\)$/);if(n){let t=n[1],r=Number(n[2]);return e(t===`move`?`move_count_items`:t===`copy`?`copy_count_items`:`delete_count_items`,{count:r})}let r=t.match(/^Compress (.+)$/);if(r)return`${e(`compress`)} ${r[1]}`;let i=t.match(/^Rename (.+)$/);return i?`${e(`rename`)} ${i[1]}`:t}function sg({label:e}){return e.startsWith(`delete`)?(0,$.jsx)(st,{size:13}):e.startsWith(`move`)||e.startsWith(`copy`)?(0,$.jsx)(pt,{size:13}):e.startsWith(`rename`)?(0,$.jsx)(dn,{size:13}):e.startsWith(`compress`)?(0,$.jsx)(ln,{size:13}):e.startsWith(`new`)?(0,$.jsx)(_t,{size:13}):(0,$.jsx)(Dt,{size:13})}var cg=z.div`
    position: relative;
    display: flex;
`,lg=z.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);

    &:last-child {
        border-bottom: 0;
    }
`,ug=z.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
`,dg=z.span`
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
`,fg=z.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,pg=z.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mg=z.div`
    display: flex;
    justify-content: flex-end;
`,hg=z(Be)`
    padding: 2px 8px;
    background: transparent;
    font-size: 10px;

    &:disabled {
        opacity: 0.35;
    }
`,gg=z.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`,_g=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(_g||{}),vg=[0,1],yg=[1,0],bg=[2,3],xg=[3,2],Sg={L:vg,M:yg,Q:bg,H:xg},Cg=/^\d*$/,wg=/^[A-Z0-9 $%*+./:-]*$/,Tg=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Eg=1,Dg=40,Og=3,kg=3,Ag=40,jg=10,Mg=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ng=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Pg=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Eg||e>Dg)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,_g.Timing),this.setFunctionModule(e,6,e%2==0,_g.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Ig(r,e));this.setFunctionModule(8,7,Ig(r,6)),this.setFunctionModule(8,8,Ig(r,7)),this.setFunctionModule(7,8,Ig(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Ig(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Ig(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Ig(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Ig(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,_g.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,_g.Alignment)}setFunctionModule(e,t,n,r=_g.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Zg(t,n))throw RangeError(`Invalid argument`);let r=Ng[n[0]][t],i=Mg[n[0]][t],a=Math.floor(Xg(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Qg(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=$g(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Xg(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Ig(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Og:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ag),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ag}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Og:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Ag),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Ag}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=kg)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*jg,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Fg(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Ig(e,t){return!!(e>>>t&1)}var Lg=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Rg=[1,10,12,14],zg=[2,9,11,13],Bg=[4,8,16,16];function Vg(e,t){return e[Math.floor((t+7)/17)+1]}function Hg(e){let t=[];for(let n of e)Fg(n,8,t);return new Lg(Bg,e.length,t)}function Ug(e){if(!Kg(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Fg(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Lg(Rg,e.length,t)}function Wg(e){if(!qg(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Tg.indexOf(e.charAt(n))*45;r+=Tg.indexOf(e.charAt(n+1)),Fg(r,11,t)}return n<e.length&&Fg(Tg.indexOf(e.charAt(n)),6,t),new Lg(zg,e.length,t)}function Gg(e){return e===``?[]:Kg(e)?[Ug(e)]:qg(e)?[Wg(e)]:[Hg(Yg(e))]}function Kg(e){return Cg.test(e)}function qg(e){return wg.test(e)}function Jg(e,t){let n=0;for(let r of e){let e=Vg(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Yg(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Xg(e){if(e<Eg||e>Dg)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Zg(e,t){return Math.floor(Xg(e)/8)-Mg[t[0]][e]*Ng[t[0]][e]}function Qg(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=e_(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=e_(n,2)}return t}function $g(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=e_(t,e))}return n}function e_(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function t_(e,t,n=1,r=40,i=-1,a=!0){if(!(Eg<=n&&n<=r&&r<=Dg)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Zg(o,t)*8,i=Jg(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[yg,bg,xg])a&&s<=Zg(o,e)*8&&(t=e);let c=[];for(let t of e){Fg(t.mode[0],4,c),Fg(t.numChars,Vg(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Zg(o,t)*8;Fg(0,Math.min(4,l-c.length),c),Fg(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Fg(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Pg(o,t,u,i)}function n_(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Gg(e):Array.isArray(e)?[Hg(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=t_(c,Sg[n],i,a,o,r),u=r_({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function r_(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=_g.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function i_(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function a_(e,t={}){let n=n_(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${i_(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${i_(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}function o_({currentFolder:e,open:t,onOpenChange:n,shortcut:r=``}){let i=B(),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(!1),l=(0,Y.useRef)(null),u=n;(0,Y.useEffect)(()=>{if(!t)return;let e=()=>void ui().then(o,()=>void 0);e();let n=window.setInterval(e,2500);return()=>window.clearInterval(n)},[t]),j(l,()=>u(!1),{enabled:t}),(0,Y.useEffect)(()=>{let e=()=>void ui().then(o,()=>void 0);e();let t=window.setInterval(e,5e3);return()=>window.clearInterval(t)},[]);let d=async e=>{c(!0);try{o(await e())}finally{c(!1)}},f=a?.shares.some(t=>m(t.path,e))??!1;return(0,$.jsxs)(s_,{ref:l,children:[(0,$.jsxs)(c_,{$active:t,"data-shortcut":r||void 0,onClick:()=>u(!t),title:i(`share_folders`),type:`button`,children:[(0,$.jsx)(R,{size:15}),a&&a.shares.length>0&&(0,$.jsx)(Rh,{children:a.shares.length>9?`9+`:a.shares.length})]}),t&&(0,$.jsxs)(we,{$maxHeight:`min(560px, 78vh)`,$width:`400px`,children:[(0,$.jsxs)(je,{children:[(0,$.jsxs)(N,{children:[(0,$.jsx)(et,{size:12}),i(`share`)]}),(0,$.jsx)(Fe,{onClick:()=>u(!1),title:i(`close`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsxs)(M,{$gap:`6px`,$padding:`10px 12px 14px`,children:[(0,$.jsxs)(l_,{children:[(0,$.jsx)(Ct,{size:15}),(0,$.jsxs)(`span`,{children:[(0,$.jsx)(`strong`,{children:a?.deviceName||i(`this_device`)}),(0,$.jsx)(m_,{children:a?.fingerprint??``})]})]}),a?.shares.length===0&&(0,$.jsx)(h_,{children:i(`no_folders_are_shared_yet`)}),a?.shares.map(e=>(0,$.jsxs)(g_,{children:[(0,$.jsxs)(__,{children:[(0,$.jsx)(v_,{title:e.path,children:e.name}),(0,$.jsx)(b_,{disabled:s,onClick:()=>void d(()=>oi(e.id)),title:i(`stop_sharing`),type:`button`,children:(0,$.jsx)(nt,{size:10})})]}),(0,$.jsx)(y_,{title:e.path,children:e.path}),(0,$.jsxs)(x_,{children:[(0,$.jsxs)(S_,{$active:e.mode===`client`,onClick:()=>void d(()=>mi(e.id,`client`)),title:i(`only_paired_devices_can_open_this_folder_in_the_app`),type:`button`,children:[(0,$.jsx)(Ct,{size:11}),i(`app`)]}),(0,$.jsxs)(S_,{$active:e.mode===`web`,onClick:()=>void d(()=>mi(e.id,`web`)),title:i(`any_device_with_a_browser_can_open_this_folder`),type:`button`,children:[(0,$.jsx)(Ye,{size:11}),i(`web`)]})]})]},e.id)),(0,$.jsxs)(C_,{disabled:s||e.length===0||f,onClick:()=>void d(()=>di(e,`client`)),title:f?i(`this_folder_is_already_shared`):e,type:`button`,children:[(0,$.jsx)(_t,{size:12}),i(`share_this_folder`)]}),a?.webRunning&&(0,$.jsxs)(w_,{children:[(0,$.jsxs)(T_,{children:[(0,$.jsx)(Ye,{size:12}),i(`browser_access`)]}),(0,$.jsxs)(d_,{children:[(0,$.jsx)(f_,{children:a.urls.map(e=>(0,$.jsx)(E_,{onClick:()=>void xt(e),type:`button`,children:e},e))}),a.preferredUrl&&(0,$.jsx)(u_,{value:a.preferredUrl})]}),(0,$.jsx)(m_,{children:i(`open_one_of_these_addresses_on_any_device_on_the_same_network`)})]})]})]})]})}var s_=z.div`
    position: relative;
    display: flex;
`,c_=z(A)`
    position: relative;
`,l_=z.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    ${nn}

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
`;function u_({value:e}){let t=B(),n=(0,Y.useMemo)(()=>a_(e,{ecc:`M`,border:2,pixelSize:4,blackColor:`#000000`,whiteColor:`#ffffff`}),[e]);return(0,$.jsx)(p_,{dangerouslySetInnerHTML:{__html:n},role:`img`,title:t(`scan_the_code_to_open_this_share_on_a_phone`)})}var d_=z.div`
    display: flex;
    align-items: center;
    gap: 10px;
`,f_=z.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
`,p_=z.div`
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
`,m_=z.small`
    color: var(--text-muted);
    font-size: 10px;
    overflow-wrap: anywhere;
`,h_=z.p`
    padding: 16px 8px;
    color: var(--text-muted);
    font-size: 11.5px;
    text-align: center;
`,g_=z.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px 10px;
    ${nn}
`,__=z.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`,v_=z.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,y_=z.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,b_=z.button`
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
`,x_=z.div`
    display: flex;
    gap: 4px;
    margin-top: 3px;
`,S_=z.button`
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
`,C_=z.button`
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
`,w_=z.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 4px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--accent-rgb), 0.06);
`,T_=z.span`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`,E_=z.button`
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
`,D_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M6.5 2 3.5 5l3 3`})}),O_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`M3.5 2 6.5 5l-3 3`})}),k_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.3,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:(0,$.jsx)(`path`,{d:`m2 2 6 6M8 2 2 8`})}),A_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,strokeLinecap:`round`,...e,children:(0,$.jsx)(`path`,{d:`M2 5h6`})}),j_=e=>(0,$.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:(0,$.jsx)(`rect`,{height:6,width:6,x:2,y:2})}),M_=e=>(0,$.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 10 10`,fill:`none`,stroke:`currentColor`,strokeWidth:1.2,...e,children:[(0,$.jsx)(`rect`,{height:6,width:6,x:3,y:1}),(0,$.jsx)(`rect`,{height:6,width:6,x:1,y:3})]});function N_({tabs:e,activeId:t,closedTabs:n,onRestoreClosed:r,onSelect:i,onClose:a,onNewTab:o,onReorder:s,onTransferToTab:c,viewMenu:l,tasks:u,onClearTasks:d,onCancelTask:f,activityOpen:p,onActivityOpenChange:m,panel:h,onPanelChange:g,trayCount:_,trayVisible:v,onToggleTray:y,split:b,canSplit:ee,onToggleSplit:x,details:S,canDetails:C,onToggleDetails:w,shortcuts:T,currentFolder:te,groups:E=[],selectedTabs:ne,onToggleGroup:re,onTabContextMenu:ie,onGroupContextMenu:ae,onTabSelect:D,onReorderGroup:oe,onReorderToEnd:se,onReorderGroupToEnd:ce,savedGroups:le=[],onRestoreSavedGroup:O,onOpenHistory:ue}){let k=B(),de=Gt(),fe=zt(),[pe,me]=(0,Y.useState)({left:!1,right:!1}),[he,ge]=(0,Y.useState)(null),[A,_e]=(0,Y.useState)(null),[ve,ye]=(0,Y.useState)(null),[be,xe]=(0,Y.useState)(null),[Se,j]=(0,Y.useState)(`before`),[M,N]=(0,Y.useState)(null),[Ce,we]=(0,Y.useState)(null),Te=(0,Y.useRef)(null),Ee=(0,Y.useRef)(null),De=(0,Y.useRef)(null),Oe=e.find(e=>e.id===t)?.kind,ke=Oe===`files`||Oe===`recycle`||Oe===`gallery`,Ae=(0,Y.useCallback)(()=>{let e=Ee.current;if(!e)return;let t=e.scrollLeft>1,n=e.scrollLeft+e.clientWidth<e.scrollWidth-1;me(e=>e.left===t&&e.right===n?e:{left:t,right:n})},[]);(0,Y.useEffect)(()=>{Ae();let e=Ee.current;if(!e)return;let t=new ResizeObserver(Ae);return t.observe(e),()=>t.disconnect()},[Ae,e.length]),(0,Y.useEffect)(()=>()=>{Te.current&&window.clearTimeout(Te.current.timer)},[]),(0,Y.useEffect)(()=>{De.current?.scrollIntoView({behavior:`smooth`,block:`nearest`,inline:`nearest`})},[t]);let je=e=>Ee.current?.scrollBy({left:e,behavior:`smooth`}),Me=()=>{Te.current&&window.clearTimeout(Te.current.timer),Te.current=null,xe(null)},Ne=(0,Y.useRef)(void 0),P=()=>{window.clearTimeout(Ne.current),Ne.current=void 0,ye(null)},Pe=()=>{M||(window.clearTimeout(Ne.current),Ne.current=window.setTimeout(()=>ye(null),160))},Fe=()=>{window.clearTimeout(Ne.current),Ne.current=void 0},Ie=(e,t)=>{if(!e.collapsed)return;let n=t.getBoundingClientRect();ye({id:e.id,left:Math.max(8,Math.min(n.left,window.innerWidth-288)),top:n.bottom+5})};(0,Y.useEffect)(()=>()=>window.clearTimeout(Ne.current),[]),(0,Y.useEffect)(()=>{ve&&!E.find(e=>e.id===ve.id)?.collapsed&&ye(null)},[E,ve]);let F=e=>e.groupId?E.find(t=>t.id===e.groupId):void 0,Le=[],Re=new Map;for(let n of e){let e=F(n);if(!e){Le.push({kind:`tab`,tab:n});continue}let r=Re.get(e.id);r||(r={kind:`group`,group:e,tabs:[]},Re.set(e.id,r),Le.push(r)),e.collapsed&&n.id!==t||r.tabs.push(n)}let ze=e=>(0,$.jsxs)(X_,{$active:e.id===t,$dragging:he===e.id,$dropTarget:be===e.id,$dropAfter:Se===`after`,$pinned:!!e.pinned,$selected:ne?.has(e.id)??!1,$split:!!e.split,draggable:!0,onDragEnter:t=>{if(!vc(t.dataTransfer)||!P_(e)||(t.preventDefault(),Te.current?.id===e.id))return;Me(),xe(e.id);let n=window.setTimeout(()=>{i(e.id),Te.current=null},500);Te.current={id:e.id,timer:n}},onDragLeave:t=>{let n=t.relatedTarget;n instanceof Node&&t.currentTarget.contains(n)||(Te.current?.id===e.id||be===e.id)&&Me()},onDragEnd:()=>{ge(null),Me()},onDragOver:t=>{if(A||he){if(e.id!==he&&e.groupId!==A){let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2?`after`:`before`;(be!==e.id||Se!==r)&&(xe(e.id),j(r))}t.preventDefault()}else vc(t.dataTransfer)&&P_(e)&&(t.preventDefault(),t.dataTransfer.dropEffect=t.ctrlKey?`copy`:`move`)},onDragStart:()=>ge(e.id),onDrop:t=>{t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientX>n.left+n.width/2;if(A)oe?.(A,e.id,r),_e(null);else if(he)s(he,e.id,r,e.groupId??null);else if(P_(e)&&vc(t.dataTransfer)){let{paths:n,move:r}=yc(t);n.length>0&&(i(e.id),c(n,e.path,!t.ctrlKey&&r))}ge(null),Me()},onClick:t=>{D?D(e.id,t):i(e.id)},onContextMenu:t=>{t.preventDefault(),ie?.(e.id,t.clientX,t.clientY)},ref:e.id===t?De:void 0,title:e.path||e.title,type:`button`,children:[(0,$.jsx)(F_,{tab:e}),!e.pinned&&(0,$.jsx)(Z_,{children:e.title}),!e.pinned&&e.partner&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Q_,{children:`|`}),(0,$.jsx)(I_,{place:e.partner.place}),(0,$.jsx)(Z_,{children:e.partner.title})]}),!e.pinned&&(0,$.jsx)($_,{"data-shortcut":Kr(T.closeTab),onClick:t=>{t.stopPropagation(),a(e.id)},title:k(`close_tab`),children:(0,$.jsx)(k_,{})})]},e.id),Be={onDragOver:e=>{(he||A)&&e.preventDefault()},onDrop:e=>{(he||A)&&(e.preventDefault(),A?(ce?.(A),_e(null)):he&&(se?.(he),ge(null),Me()))}};return(0,$.jsxs)(L_,{children:[(0,$.jsx)(R_,{children:(0,$.jsx)(Ct,{size:19})}),(0,$.jsxs)(z_,{children:[pe.left&&(0,$.jsx)(Y_,{onClick:()=>je(-180),title:k(`scroll_tabs_left`),type:`button`,children:(0,$.jsx)(D_,{})}),(0,$.jsx)(B_,{"data-scrollbar":`none`,onScroll:Ae,onWheel:e=>{let t=Ee.current;!t||t.scrollWidth<=t.clientWidth||t.scrollBy({left:e.deltaY||e.deltaX,behavior:`smooth`})},ref:Ee,children:Le.map(t=>t.kind===`group`?(0,$.jsxs)(V_,{$color:t.group.color,children:[(0,$.jsxs)(H_,{$collapsed:t.group.collapsed,draggable:!0,onClick:()=>{P(),re?.(t.group.id)},onContextMenu:e=>{e.preventDefault(),e.stopPropagation(),P(),ae?.(t.group.id,e.clientX,e.clientY)},onDragEnd:()=>_e(null),onDragOver:e=>{(A&&A!==t.group.id||he)&&e.preventDefault()},onDragStart:e=>{_e(t.group.id),e.dataTransfer.effectAllowed=`move`},onDrop:n=>{let r=e.filter(e=>e.groupId===t.group.id),i=n.currentTarget.getBoundingClientRect(),a=n.clientX>i.left+i.width/2,o=a?r[r.length-1]:r[0];if(A){if(A===t.group.id)return;n.preventDefault(),o&&oe?.(A,o.id,a),_e(null)}else he&&!r.some(e=>e.id===he)&&(n.preventDefault(),o&&s(he,o.id,a,t.group.id),ge(null))},onPointerEnter:e=>Ie(t.group,e.currentTarget),onPointerLeave:Pe,title:t.group.collapsed?k(`expand_group`):k(`collapse_group`),type:`button`,children:[(0,$.jsx)(U_,{style:{background:t.group.color}}),(0,$.jsx)(W_,{children:t.group.name}),(0,$.jsx)(G_,{children:t.group.count}),(0,$.jsx)(K_,{$collapsed:t.group.collapsed,children:(0,$.jsx)(O_,{})})]}),t.tabs.map(ze)]},`group-${t.group.id}`):ze(t.tab))}),pe.right&&(0,$.jsx)(Y_,{onClick:()=>je(180),title:k(`scroll_tabs_right`),type:`button`,children:(0,$.jsx)(O_,{})}),(0,$.jsx)(tv,{"data-shortcut":Kr(T.newTab),onClick:o,title:k(`new_tab`),type:`button`,children:(0,$.jsx)(_t,{size:13})}),(0,$.jsx)(ev,{...Be})]}),ve&&(()=>{let t=E.find(e=>e.id===ve.id),n=t?e.filter(e=>e.groupId===t.id):[];return!t||n.length===0?null:(0,Xa.createPortal)((0,$.jsx)(q_,{onPointerEnter:Fe,onPointerLeave:Pe,style:{left:ve.left,top:ve.top},children:n.map(e=>(0,$.jsxs)(J_,{$drop:Ce?.id===e.id?Ce.after?`after`:`before`:null,$dragging:M===e.id,draggable:!0,onClick:()=>{P(),i(e.id)},onDragEnd:()=>{N(null),we(null)},onDragOver:t=>{if(!M||M===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=t.clientY>n.top+n.height/2;(Ce?.id!==e.id||Ce.after!==r)&&we({id:e.id,after:r}),Fe()},onDragStart:t=>{N(e.id),t.dataTransfer.effectAllowed=`move`,Fe()},onDrop:n=>{if(!M||M===e.id)return;n.preventDefault();let r=n.currentTarget.getBoundingClientRect();s(M,e.id,n.clientY>r.top+r.height/2,t.id),N(null),we(null),Fe()},type:`button`,children:[(0,$.jsx)(F_,{tab:e}),(0,$.jsx)(`span`,{children:e.title})]},e.id))}),document.body)})(),(0,$.jsx)(nv,{...fe,...Be}),(0,$.jsxs)(rv,{children:[(0,$.jsx)(av,{$active:b,"data-shortcut":Kr(T.splitView),disabled:!ee,onClick:x,title:k(b?`close_split_view`:`split_view`),type:`button`,children:(0,$.jsx)(ft,{size:15})}),(0,$.jsx)(av,{$active:S,"data-shortcut":Kr(T.detailsPanel),disabled:!C,onClick:w,title:k(S?`hide_details_panel`:`show_details_panel`),type:`button`,children:(0,$.jsx)(Lt,{size:15})}),(0,$.jsxs)(iv,{$active:v,"data-shortcut":Kr(T.fileTray),onClick:y,title:k(v?`hide_file_tray`:`show_file_tray`),type:`button`,children:[(0,$.jsx)(Yt,{size:14}),_>0&&(0,$.jsx)(Rh,{children:_>9?`9+`:_})]}),(0,$.jsx)(Sh,{tabs:e,groups:E,savedGroups:le,onSelect:e=>i(e),onRestoreGroup:e=>O?.(e),onOpenHistory:e=>ue?.(e),open:h===`tabs`,onOpenChange:e=>g(e?`tabs`:null)}),(0,$.jsx)(hh,{onRestore:r,tabs:n,open:h===`closedTabs`,onOpenChange:e=>g(e?`closedTabs`:null),shortcut:Kr(T.closedTabsPanel)}),(0,$.jsx)(ag,{open:h===`history`,onOpenChange:e=>g(e?`history`:null),shortcut:Kr(T.historyPanel)}),(0,$.jsx)(o_,{currentFolder:te,open:h===`share`,onOpenChange:e=>g(e?`share`:null),shortcut:Kr(T.sharePanel)}),(0,$.jsx)(zh,{tasks:u,onClear:d,onCancel:f,open:p,onOpenChange:m,shortcut:Kr(T.statusCenter)}),(0,$.jsx)(I,{...l,disabled:!ke,open:h===`view`,onOpenChange:e=>g(e?`view`:null),shortcut:Kr(T.viewMenu)}),(0,$.jsx)(ov,{onClick:de.minimize,title:k(`minimize`),type:`button`,children:(0,$.jsx)(A_,{})}),(0,$.jsx)(ov,{onClick:de.toggleMaximize,title:de.maximized?k(`restore`):k(`maximize`),type:`button`,children:de.maximized?(0,$.jsx)(M_,{}):(0,$.jsx)(j_,{})}),(0,$.jsx)(sv,{onClick:de.close,title:k(`close`),type:`button`,children:(0,$.jsx)(k_,{})})]})]})}function P_(e){return e.kind===`files`&&(!C(e.path)||g(e.path))}function F_({tab:e}){switch(e.kind){case`home`:return(0,$.jsx)($t,{size:13});case`settings`:return(0,$.jsx)(St,{size:13});case`recycle`:return(0,$.jsx)(st,{size:13});default:return e.archive?(0,$.jsx)(ln,{size:13}):(0,$.jsx)(I_,{place:e.place})}}function I_({place:e}){return e?(0,$.jsx)(hs,{place:e,size:13}):(0,$.jsx)(ct,{size:13})}var L_=z.header`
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
`,R_=z.span`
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
`,z_=z.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`,B_=z.div`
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
`,V_=z.div`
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
`,H_=z.button`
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
`,U_=z.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`,W_=z.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,G_=z.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,K_=z.span`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed:e})=>e?`0deg`:`90deg`});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`,q_=z.div`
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
    ${en}
`,J_=z.button`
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
`,Y_=z.button`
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
`,X_=z.button`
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
`,Z_=z.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Q_=z.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`,$_=z.span`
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
`,ev=z.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`,tv=z.button`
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
`,nv=z.div`
    flex: 1;
    min-width: 28px;
`,rv=z.div`
    display: flex;
    flex-shrink: 0;
`,iv=z.button`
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
`,av=z.button`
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
`,ov=z.button`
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
`,sv=z(ov)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;function cv(){let[e,t]=(0,Y.useState)(null),n=(0,Y.useRef)(null),r=(0,Y.useRef)(void 0);return(0,Y.useEffect)(()=>{let e=()=>{window.clearTimeout(r.current),r.current=void 0},i=()=>{e(),n.current=null,t(null)},a=e=>{let t=e.getAttribute(`title`);t!==null&&(e.setAttribute(`data-tooltip`,t),e.removeAttribute(`title`))},o=e=>{a(e),e.querySelectorAll(`[title]`).forEach(a)},s=new MutationObserver(e=>{for(let t of e)t.type===`attributes`?t.target instanceof Element&&a(t.target):t.addedNodes.forEach(e=>{e instanceof Element&&o(e)})});s.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[`title`],childList:!0}),document.querySelectorAll(`[title]`).forEach(a);let c=e=>e instanceof Element?e.closest(`[data-tooltip]`):null,l=(i,a)=>{let o=i.getAttribute(`data-tooltip`)??``;if(o.length===0)return;let s=i.dataset.shortcut??``;n.current=i;let c=()=>{if(n.current!==i)return;let e=i.getBoundingClientRect();t({text:o,shortcut:s,center:e.left+e.width/2,top:e.top,bottom:e.bottom})};e(),a?c():r.current=window.setTimeout(c,350)},u=e=>{let t=c(e.target);t!==n.current&&(i(),t&&l(t,!1))},d=e=>{let t=n.current;t&&(e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||i())},f=e=>{let t=c(e.target);t&&t!==n.current&&(i(),l(t,!0))},p=()=>i();return window.addEventListener(`pointerover`,u),window.addEventListener(`pointerout`,d),window.addEventListener(`focusin`,f),window.addEventListener(`focusout`,p),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`blur`,i),window.addEventListener(`scroll`,i,!0),window.addEventListener(`resize`,i),()=>{s.disconnect(),i(),window.removeEventListener(`pointerover`,u),window.removeEventListener(`pointerout`,d),window.removeEventListener(`focusin`,f),window.removeEventListener(`focusout`,p),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`blur`,i),window.removeEventListener(`scroll`,i,!0),window.removeEventListener(`resize`,i)}},[]),e?(0,Xa.createPortal)((0,$.jsx)(lv,{tooltip:e}),document.body):null}function lv({tooltip:e}){let t=(0,Y.useRef)(null),[n,r]=(0,Y.useState)(()=>Math.max(8,e.center-120)),[i,a]=(0,Y.useState)(()=>e.bottom+6);return(0,Y.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let i=n.getBoundingClientRect(),o=Math.max(8,window.innerWidth-i.width-8),s=e.bottom+6;r(Math.max(8,Math.min(e.center-i.width/2,o))),a(s+i.height<=window.innerHeight-8?s:Math.max(8,e.top-i.height-6))},[e]),(0,$.jsxs)(uv,{ref:t,role:`tooltip`,style:{left:n,top:i},children:[(0,$.jsx)(dv,{children:e.text}),e.shortcut&&(0,$.jsx)(fv,{children:e.shortcut})]})}var uv=z.div`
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
    ${qt}
`,dv=z.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.45;
`,fv=z.kbd`
    flex-shrink: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
    white-space: nowrap;
`,pv=[{id:`ui`,label:`interface`,sample:`Yet Another File Manager`,variable:`--font-sans`,fallback:`Inter`},{id:`title`,label:`titles`,sample:`Overview · Settings`,variable:`--font-title`,fallback:`interface`},{id:`names`,label:`file_names`,sample:`holiday-photo.jpg`,variable:`--font-names`,fallback:`interface`},{id:`details`,label:`details_panel`,sample:`Size · Modified · Attributes`,variable:`--font-details`,fallback:`interface`},{id:`path`,label:`address_bar`,sample:`C:\\Users\\me\\Documents`,variable:`--font-path`,fallback:`monospace`},{id:`mono`,label:`monospace`,sample:`const answer = 42;`,variable:`--font-mono`,fallback:`JetBrains Mono`},{id:`preview`,label:`text_preview`,sample:`The quick brown fox jumps over the lazy dog.`,variable:`--font-preview`,fallback:`monospace`}];function mv(e){return`"${e.replaceAll(`"`,``)}"`}function hv(e){let t=document.documentElement.style;for(let n of pv){let r=e?.[n.id]?.trim();r?t.setProperty(n.variable,`${mv(r)}, var(--font-cjk)`):t.removeProperty(n.variable)}}async function gv(){return H.available?(await H.request(`app.fonts`)).fonts??[]:[]}var _v=[{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],vv=`yafm.recycle.columns`,yv=`yafm.recycle.preview`,bv=`yafm.recycle.mode`,xv=`yafm.recycle.gridSize`,Sv=`yafm.recycle.iconSize`;function Cv(){let e=xi(vv),t=_v.map(e=>e.id);return Array.isArray(e)?t.filter(t=>e.includes(t)):t}function wv(e){hi(vv,e)}function Tv(){return xi(yv)??!0}function Ev(e){hi(yv,e)}function Dv(){return xi(bv)===`grid`?`grid`:`list`}function Ov(e){hi(bv,e)}function kv(){return _i(xv,148)}function Av(e){bi(xv,e)}function jv(){return _i(Sv,18)}function Mv(e){bi(Sv,e)}function Nv({deviceName:e,code:t,onAccept:n,onReject:r}){let i=B(),a=(0,Y.useRef)(null);return Za({onCancel:r,onConfirm:n,initialFocus:a}),(0,Xa.createPortal)((0,$.jsx)(Pi,{$zIndex:4500,children:(0,$.jsxs)(Pv,{role:`alertdialog`,"aria-modal":`true`,children:[(0,$.jsxs)(Fv,{children:[(0,$.jsx)(R,{size:15}),i(`pair_for_sharing`)]}),(0,$.jsx)(Iv,{children:i(`device_wants_to_pair_with_this_device_for_sharing_folders`,{device:e})}),(0,$.jsx)(Lv,{children:t}),(0,$.jsx)(Rv,{children:i(`check_that_the_other_device_shows_the_same_code_before_accepting`)}),(0,$.jsxs)(zv,{children:[(0,$.jsx)(ie,{onClick:r,type:`button`,children:i(`reject`)}),(0,$.jsx)(Bv,{onClick:n,ref:a,type:`button`,children:i(`accept`)})]})]})}),document.body)}var Pv=z(Ni)`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(420px, 92vw);
    padding: 18px;
    background: var(--bg-elevated);
    box-shadow: var(--shadow-panel);
`,Fv=z(Mi)`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;

    svg {
        color: var(--accent-primary);
    }
`,Iv=z.p`
    color: var(--text-secondary);
    font-size: 12px;
    line-height: 1.6;
`,Lv=z.div`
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
`,Rv=z.p`
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.5;
`,zv=z(Fi)`
    margin-top: 4px;
`,Bv=z(e)`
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
`,Vv=new Map;function Hv(e,t){let n=[],r=t;for(;r&&r!==e;){let e=r.parentElement;if(!e)return``;n.push(`${r.tagName}:${Array.prototype.indexOf.call(e.children,r)}`),r=e}return n.reverse().join(`/`)}function Uv(e,t){if(t.length===0)return null;let n=e;for(let e of t.split(`/`)){let[t,r]=e.split(`:`),i=n?.children[Number(r)];if(!i||i.tagName!==t)return null;n=i}return n instanceof HTMLElement?n:null}function Wv(e,t,n){if(!(t instanceof HTMLElement)||!e.contains(t))return;let r=Hv(e,t);if(r.length===0)return;let i=Vv.get(n);i||(i=new Map,Vv.set(n,i)),t.scrollTop===0&&t.scrollLeft===0?i.delete(r):i.set(r,{top:t.scrollTop,left:t.scrollLeft})}function Gv(e){Vv.delete(e)}function Kv(e,t){let n=Vv.get(t);if(!n||n.size===0)return()=>void 0;let r=new Map(n),i=new Set,a=Date.now()+15e3,o=!1,s=()=>{o=!0;for(let e of i)window.clearTimeout(e);i.clear(),e.removeEventListener(`wheel`,s,!0),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`touchstart`,s,!0),e.removeEventListener(`keydown`,s,!0)},c=()=>{if(o)return;let t=!1;for(let[n,i]of r){let r=Uv(e,n);if(!r){t=!0;continue}let a=Math.max(0,r.scrollHeight-r.clientHeight),o=Math.min(i.top,a);(Math.abs(r.scrollTop-o)>1||i.left>0&&Math.abs(r.scrollLeft-i.left)>1)&&r.scrollTo({top:o,left:i.left,behavior:`instant`}),a<i.top&&(t=!0)}if(t&&Date.now()<a){let e=window.setTimeout(()=>{i.delete(e),c()},250);i.add(e)}};return e.addEventListener(`wheel`,s,{capture:!0,passive:!0}),e.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),e.addEventListener(`touchstart`,s,{capture:!0,passive:!0}),e.addEventListener(`keydown`,s,!0),c(),s}var qv=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`]);function Jv(e){return e?e instanceof HTMLInputElement?!qv.has(e.type):e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable:!1}function Yv(e){for(let t=e instanceof Element?e:null;t;t=t.parentElement)if(Jv(t))return t;return null}function Xv(e){if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){let t=e.selectionStart??0;return e.value.slice(t,e.selectionEnd??t)}let t=window.getSelection();return t&&e.contains(t.anchorNode)?t.toString():``}function Zv(e){e.focus(),document.execCommand(`delete`)}function Qv(e,t){e.focus(),document.execCommand(`insertText`,!1,t)}function $v(){let e=B(),[t,n]=(0,Y.useState)(null);if((0,Y.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;let t=Yv(e.target)??Yv(document.activeElement),r=t?Xv(t):``,i=window.getSelection()?.toString()??``,a=r.length>0?r:i;(t||a.trim().length!==0)&&(e.preventDefault(),n({x:e.clientX,y:e.clientY,field:t,text:a,cuttable:r.length>0}))};return document.addEventListener(`contextmenu`,e),()=>document.removeEventListener(`contextmenu`,e)},[]),!t)return null;let r=t.field,i=t.text.trim().length>0,a=r?[{label:e(`cut`),icon:(0,$.jsx)(ot,{size:14}),disabled:!t.cuttable,onSelect:()=>{Ti(t.text),r&&Zv(r)}},{label:e(`copy`),icon:(0,$.jsx)(pt,{size:14}),disabled:!i,onSelect:()=>void Ti(t.text)},{label:e(`paste`),icon:(0,$.jsx)(Ft,{size:14}),onSelect:()=>void Zi().then(e=>{r&&e&&Qv(r,e)})}]:[{label:e(`copy`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>void Ti(t.text)}];return(0,$.jsx)(Ai,{items:a,onClose:()=>n(null),x:t.x,y:t.y})}var ey=z.button`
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
`,ty=z.span`
    width: 1px;
    height: 20px;
    margin: 0 3px;
    background: var(--border-color);
`,ny=`modulepreload`,ry=function(e){return`/`+e},iy={},ay=function(e){return e.pathname.endsWith(`.css`)},oy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},sy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ry(t,n);let r=s(t),i=ay(r);return oy(iy,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:ny,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},cy=(0,Y.lazy)(()=>sy(()=>import(`./OverviewView-B5lrLfBk.js`).then(e=>e.n).then(e=>({default:e.OverviewView})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),ly=(0,Y.lazy)(()=>sy(()=>import(`./SettingsView-BRuXi5hb.js`).then(e=>({default:e.SettingsView})),__vite__mapDeps([10,1,3,4,2,7,6,5]))),uy=(0,Y.lazy)(()=>sy(()=>import(`./GalleryView-jBBKZcTi.js`).then(e=>e.n).then(e=>({default:e.GalleryView})),__vite__mapDeps([11,1,3,4,2,8,6]))),dy=(0,Y.lazy)(()=>sy(()=>import(`./RecycleView-Mm29p4wC.js`).then(e=>({default:e.RecycleView})),__vite__mapDeps([12,1,3,4,2,8,6,5]))),fy=(0,Y.lazy)(()=>sy(()=>import(`./HistoryView-ClH15RH2.js`).then(e=>({default:e.HistoryView})),__vite__mapDeps([13,1,3,4,2,9]))),py=0,my=new Set;function hy(e){my.add(e),H.send({type:`app.navigate.done`,payload:{path:e}})}var gy=20,_y=[`#4f8cff`,`#a855f7`,`#ec4899`,`#ef4444`,`#f59e0b`,`#22c55e`,`#14b8a6`,`#94a3b8`],vy=[`blue`,`purple`,`pink`,`red`,`orange`,`yellow`,`green`,`teal`];function yy(){return`group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}var by=4e3,xy=2e4,Sy=[{value:`0`,label:`auto`},{value:`932`,label:`japanese_cp932`},{value:`936`,label:`simplified_chinese_cp936`},{value:`950`,label:`traditional_chinese_cp950`},{value:`949`,label:`korean_cp949`},{value:`1252`,label:`western_cp1252`},{value:`1250`,label:`central_european_cp1250`},{value:`1251`,label:`cyrillic_cp1251`},{value:`866`,label:`russian_dos_cp866`},{value:`1254`,label:`turkish_cp1254`},{value:`1253`,label:`greek_cp1253`},{value:`1256`,label:`arabic_cp1256`},{value:`1255`,label:`hebrew_cp1255`},{value:`1257`,label:`baltic_cp1257`},{value:`874`,label:`thai_cp874`},{value:`65001`,label:`utf_8`}];function Cy(e){return e.history[e.index]??Id(`home`)}function wy(e){return Ld(Cy(e))??`files`}function Ty(e){let t=Cy(e);return Ld(t)?``:e.listing?.path||t}function Ey(e){let t=e.tabs.find(t=>t.id===e.activeId);return e.activePane!==`secondary`||!t?.splitWith||wy(t)!==`files`?e.activeId:e.tabs.find(e=>e.id===t.splitWith)?.id??e.activeId}function Dy(e){return{x:Math.max(0,Math.min(e.x,window.innerWidth-320)),y:Math.max(38,Math.min(e.y,window.innerHeight-100))}}function Oy(e,t){return{mode:e.view?.mode??t.mode,iconSize:e.view?.iconSize||t.iconSize||U().iconSize,gridSize:e.view?.gridSize||t.gridSize||U().gridSize,sort:e.view?.sort??U().sort,sortDescending:e.view?.sortDescending??U().sortDescending,columns:t.columns??U().columns??[]}}function ky(e=Id(`home`)){return py+=1,{id:`tab-${py}`,listing:null,loading:!Ld(e),error:null,history:[e],index:0,fresh:!0,view:null}}function Ay(e){let t=se(e),n=t.toLowerCase(),r=[`.tar.gz`,`.tar.bz2`,`.tar.xz`].find(e=>n.endsWith(e));if(r)return t.slice(0,-r.length);let i=t.lastIndexOf(`.`);return i>0?t.slice(0,i):t}function jy(e){return C(e)?Vn(e):void 0}function My(e,t){let n=t.entries.reduce((e,n)=>e+(n.isDirectory?t.folderSizes[n.name]??0:Math.max(n.size,0)),0);return r(e,t.entries.length,`k_1_item_size`,`count_items_size`,{size:o(n)})}function Ny(e,t){return e.fullPath===t.fullPath&&e.isDirectory===t.isDirectory&&e.size===t.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem&&e.linkCount===t.linkCount&&e.iconSource===t.iconSource&&e.linkTarget===t.linkTarget&&e.linkValid===t.linkValid&&e.isEncrypted===t.isEncrypted}function Py(e,t,n){if(!e||!m(e.path,t.path)||e.entries.length<=t.entries.length||e.view?.sort!==t.view?.sort||e.view?.sortDescending!==t.view?.sortDescending)return t;let r=new Set(t.entries.map(e=>x(e.fullPath))),i=e.entries.length-1;for(;i>=0&&!r.has(x(e.entries[i].fullPath));)i--;if(i<0)return t;let a=new Map;for(let t=0;t<=i&&a.size<r.size;t++){let n=e.entries[t],i=x(n.fullPath);r.has(i)&&a.set(i,n)}let o=[],s=!1;for(let e of t.entries){let t=a.get(x(e.fullPath));if(!t){o.push(e);continue}let n=Ny(t,e);o.push(n?t:e),n||(s=!0)}let c=[...o,...e.entries.slice(i+1)];c.length>t.total&&(c.length=Math.max(t.total,0));let l=c.length===e.entries.length&&c.every((t,n)=>t===e.entries[n]);return{...t,entries:l?e.entries:c,signature:l?e.signature:e.signature+1,ordered:s&&(n.sort===`modified`||n.sort===`created`)?!1:t.ordered,folderSizes:{...e.folderSizes,...t.folderSizes},counts:{...e.counts,...t.counts}}}function Fy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Iy(e,t,n){if(e.set(t,{...e.get(t)??{},...n}),e.size>64){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function Ly(){let e=B(),[t,n]=(0,Y.useState)(()=>[ky()]),[i,a]=(0,Y.useState)(()=>t[0].id),[o,s]=(0,Y.useState)(()=>new Set([t[0].id])),c=(0,Y.useRef)(t[0].id),[l,u]=(0,Y.useState)([]),[d,f]=(0,Y.useState)([]),[p,h]=(0,Y.useState)(null),[_,v]=(0,Y.useState)(null),[y,b]=(0,Y.useState)(null),[ee,S]=(0,Y.useState)(()=>{let e=_i(`yafm.split.ratio`,.5);return e>=.2&&e<=.8?e:.5}),[w,te]=(0,Y.useState)(!1),[E,ne]=(0,Y.useState)(!1),[re,ie]=(0,Y.useState)(!1),ae=(0,Y.useRef)(null),oe=(0,Y.useRef)(null),[ce,ue]=(0,Y.useState)([]),[k,fe]=(0,Y.useState)([]),[me,he]=(0,Y.useState)(null),[ge,A]=(0,Y.useState)(null),[_e,ve]=(0,Y.useState)(null),ye=Qt(),be=mr(),[Se,j]=(0,Y.useState)(null);(0,Y.useEffect)(()=>(W(e=>j(e)),()=>W(null)),[]),(0,Y.useEffect)(()=>{if(!Se)return;let t=null,n=!0;return oa(Se.move?`move`:`copy`,e(`copy_conflicts`)).then(e=>{n?t=e:sa(e)},()=>void 0),()=>{n=!1,sa(t)}},[Se]);let[M,N]=(0,Y.useState)(Si),[we,Te]=(0,Y.useState)(0),[Ee,De]=(0,Y.useState)(0),[Oe,ke]=(0,Y.useState)(0),[Ae,je]=(0,Y.useState)(null),Ne=(0,Y.useRef)(0),[P,Pe]=(0,Y.useState)(Si),[Fe,Ie]=(0,Y.useState)(0),[I,Le]=(0,Y.useState)(0),[Re,ze]=(0,Y.useState)(0),[Be,Ve]=(0,Y.useState)(0),He=(0,Y.useRef)(Be);He.current=Be;let[Ue,We]=(0,Y.useState)([]),[Ke,Je]=(0,Y.useState)(10),[L,Ze]=(0,Y.useState)(null),Qe=Xe(Ce(L?.themeMode)),$e=(0,Y.useMemo)(()=>(L?.favorites??[]).map(e=>x(e.path)),[L?.favorites]),[et,tt]=(0,Y.useState)(0),[R,rt]=(0,Y.useState)(()=>ni()),[it,ot]=(0,Y.useState)(0),[ct,lt]=(0,Y.useState)(0),[ut,ft]=(0,Y.useState)(0),[mt,ht]=(0,Y.useState)(!0),[gt,bt]=(0,Y.useState)(()=>{let e=_i(`yafm.preview.width`,320);return e>=220?e:320}),[xt,Ct]=(0,Y.useState)(null),[z,wt]=(0,Y.useState)(null),[Tt,kt]=(0,Y.useState)({kind:null,info:null}),[jt,Nt]=(0,Y.useState)(`primary`),[Pt,Ft]=(0,Y.useState)(null),[It,Lt]=(0,Y.useState)(null),[Rt,zt]=(0,Y.useState)(null),[Bt,Ut]=(0,Y.useState)(null),[Wt,Gt]=(0,Y.useState)(null),[Kt,qt]=(0,Y.useState)(null),[Jt,Xt]=(0,Y.useState)({primary:0,secondary:0}),[Zt,$t]=(0,Y.useState)({primary:null,secondary:null}),[en,tn]=(0,Y.useState)(null),[nn,an]=(0,Y.useState)([]),[on,sn]=(0,Y.useState)({}),[un,fn]=(0,Y.useState)(!1),[mn,hn]=(0,Y.useState)(null),_n=(0,Y.useRef)(null),[wn,Tn]=(0,Y.useState)(null),[An,jn]=(0,Y.useState)(null),Mn=(0,Y.useRef)([]),Pn=(0,Y.useRef)([]),[Fn,Rn]=(0,Y.useState)([]),[Bn,Hn]=(0,Y.useState)([]),[Jn,Zn]=(0,Y.useState)(!1),[er,nr]=(0,Y.useState)(Cv),[ar,or]=(0,Y.useState)(Tv),[lr,ur]=(0,Y.useState)(Dv),[dr,fr]=(0,Y.useState)(kv),[pr,hr]=(0,Y.useState)(jv),gr=(0,Y.useCallback)(e=>{nr(e),wv(e)},[]),vr=(0,Y.useCallback)(e=>{or(e),Ev(e)},[]),yr=(0,Y.useCallback)(e=>{e.mode&&(ur(e.mode),Ov(e.mode)),e.gridSize!==void 0&&(fr(e.gridSize),Av(e.gridSize)),e.iconSize!==void 0&&(hr(e.iconSize),Mv(e.iconSize))},[]),br=(0,Y.useMemo)(()=>Jn?new Set(Bn.map(e=>e.path)):new Set,[Bn,Jn]),[xr,Sr]=(0,Y.useState)(!1),[Tr,Er]=(0,Y.useState)([]),[Ar,Mr]=(0,Y.useState)(null),Nr=(0,Y.useRef)(0),[Pr,Fr]=(0,Y.useState)(()=>{let e=xi(`yafm.tray.position`);return typeof e?.x==`number`&&typeof e?.y==`number`?Dy({x:e.x,y:e.y}):Dy({x:Math.max(20,window.innerWidth-340),y:110})}),Ir=(0,Y.useCallback)(()=>{Fr(e=>Dy(e)),Sr(!0)},[]),G=t.find(e=>e.id===i)??t[0],K=wy(G),Hr=Cy(G),Wr=Ty(G),Gr=K===`files`?G.listing?.parent??D(Wr):null,q=G.splitWith?t.find(e=>e.id===G.splitWith):void 0,Jr=K===`files`&&q!==void 0,Xr=w||E,Zr=q?Ty(q):``,Qr=q?q.listing?.parent??D(Zr):null,$r=Jr&&q&&jt===`secondary`?q:G,oi=L?.defaultView??U(),si=Oy($r,oi);(0,Y.useEffect)(()=>{Me(L?.accentColor,L?.secondaryColor,Qe)},[L?.accentColor,L?.secondaryColor,Qe]),(0,Y.useEffect)(()=>{hv(L?.fonts)},[L?.fonts]),(0,Y.useEffect)(()=>{xe(L?.timeFormat,L?.timeFormatPattern),qe(L?.relativeTime,L?.relativeTimeWindowMinutes)},[L?.timeFormat,L?.timeFormatPattern,L?.relativeTime,L?.relativeTimeWindowMinutes]),(0,Y.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!L?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[L?.backgroundSource]),(0,Y.useEffect)(()=>(Un(e=>new Promise(t=>{Mr({id:++Nr.current,prompt:e,resolve:t})})),()=>Un(null)),[]),(0,Y.useEffect)(()=>{Nt(`primary`)},[i]),(0,Y.useEffect)(()=>{Pe(Si),Le(0),ze(0)},[K]),(0,Y.useEffect)(()=>{Le(0)},[P.query,P.matchCase,P.regex]),(0,Y.useEffect)(()=>{Le(e=>Re===0?0:Math.min(e,Re-1))},[Re]);let li=si.columns.includes(`linkCount`),ui=(0,Y.useMemo)(()=>{let e={},t=ei(L),n={};for(let[e,t]of Object.entries(L?.placeNames??{}))n[x(e)]=t;for(let t of ce)e[x(t.path)]=t;for(let r of t)if(r.kind===`quick`&&r.id!==`quick`)for(let t of r.places??[]){let r=x(t),i=ce.find(e=>x(e.path)===r);e[r]={name:n[r]??i?.name??(se(t)||t),path:t,kind:`folder`,icon:i?.icon??L?.placeIcons?.[t]??null}}return e},[ce,L]),di=jd(),pi=(0,Y.useMemo)(()=>({places:ui,useIcons:L?.systemIcons===!1}),[ui,L?.systemIcons]),mi=L?.defaultView?.showImages??U().showImages,gi=L?.defaultView?.imageStripHeight??U().imageStripHeight,yi=K===`home`?(0,$.jsx)(Mt,{size:13}):K===`settings`?(0,$.jsx)(St,{size:13}):K===`recycle`?(0,$.jsx)(st,{size:13}):K===`gallery`?(0,$.jsx)(Et,{size:13}):K===`history`?(0,$.jsx)(Vt,{size:13}):void 0,Ci=M.open&&M.query.length>0,wi=(0,Y.useDeferredValue)(M),Ti=(0,Y.useMemo)(()=>Ci&&$r.listing?$r.listing.entries.filter(e=>vi(e.isDirectory?ha(pi,e.fullPath,e.name):e.name,wi)).map(e=>e.fullPath):[],[Ci,wi,$r.listing,pi]);(0,Y.useEffect)(()=>{Te(0)},[M.query,M.matchCase,M.regex,$r.listing?.path]);let Ei=Ti.length===0?-1:Math.min(we,Ti.length-1);(0,Y.useEffect)(()=>{s(e=>e.has(i)?e:new Set([i]))},[i]);let Di=(0,Y.useRef)(null),Oi=(0,Y.useRef)($r.id);Oi.current=$r.id;let ki=$r.id,ji=Cy($r);(0,Y.useEffect)(()=>{let e=Di.current;if(!e)return;let t=t=>Wv(e,t.target,Oi.current);return e.addEventListener(`scroll`,t,!0),()=>e.removeEventListener(`scroll`,t,!0)},[]);let Mi=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{let e=Mi.current;Mi.current={id:ki,location:ji},e&&e.id===ki&&e.location!==ji&&Gv(ki)},[ki,ji]),(0,Y.useEffect)(()=>{let e=Di.current;if(e)return Kv(e,ki)},[ki,ji]);let Ni=(0,Y.useCallback)(()=>{N(e=>({...e,open:!1,query:``})),Te(0)},[]),Pi=(0,Y.useCallback)(()=>{N(e=>({...e,open:!0})),De(e=>e+1)},[]),Fi=(0,Y.useCallback)(()=>{Pe(e=>({...e,open:!0})),Ie(e=>e+1)},[]),Ii=(0,Y.useCallback)(()=>{Pe(Si),Le(0),ze(0)},[]),Li=(0,Y.useCallback)(e=>{Le(t=>Re===0?0:(Math.min(t,Re-1)+e+Re)%Re)},[Re]),Ri=(0,Y.useCallback)(e=>{N(t=>({...t,open:!0,query:t.open?t.query+e:e})),De(e=>e+1)},[]),Vi=(0,Y.useCallback)(e=>{Te(t=>Ti.length===0?0:(Math.min(t,Ti.length-1)+e+Ti.length)%Ti.length)},[Ti.length]),X=(0,Y.useRef)({tabs:t,activeId:i,activePane:jt});X.current={tabs:t,activeId:i,activePane:jt};let Hi=(0,Y.useRef)(L);Hi.current=L;let Ui=(0,Y.useRef)(!1),Wi=(0,Y.useRef)([]),Z=(0,Y.useCallback)((e,t)=>{n(n=>n.map(n=>n.id===e?{...n,...t(n)}:n))},[]),Ki=(0,Y.useRef)(new Map),qi=(0,Y.useCallback)(e=>{let t=(Ki.current.get(e)??0)+1;return Ki.current.set(e,t),()=>Ki.current.get(e)===t},[]),Ji=(0,Y.useRef)(new Map),Yi=(0,Y.useRef)(new Map),Xi=(0,Y.useRef)(new Map),Zi=(0,Y.useCallback)((e,t)=>{let n=Xi.current.get(e);if(!n)return t;let r=!1,i=t.map(e=>e.isEncrypted==null&&n[e.name]===!0?(r=!0,{...e,isEncrypted:!0}):e);return r?i:t},[]),Qi=(0,Y.useCallback)(e=>{let t=Ji.current.get(e.path),n=Yi.current.get(e.path),r=Zi(e.path,e.entries);return!t&&!n?r===e.entries?e:{...e,entries:r}:{...e,entries:r,folderSizes:{...e.folderSizes,...t},counts:{...e.counts,...n}}},[Zi]),$i=(0,Y.useCallback)((e,t)=>{H.available&&t&&e===Ey(X.current)&&H.send({type:`fs.focus`,payload:{path:t}})},[]),ea=(0,Y.useCallback)(async(e,t,n)=>{if(!(t&&pe(t)))try{let r=(await Yn(t,li)).listing;if(!n()||!r)return;Z(e,e=>e.loading?{listing:Qi({...r,total:r.entries.length,signature:0}),view:r.view??null}:{})}catch{}},[li,Z,Qi]),ta=(0,Y.useRef)(new Map),na=(0,Y.useCallback)(async(e,t,n=!1)=>{let r=qi(e);Ni(),$i(e,t);let i=!n||!X.current.tabs.find(t=>t.id===e)?.listing,a=!n&&t!==void 0;Z(e,e=>{if(!a)return{listing:n?e.listing:null,loading:!0,error:null,fresh:n&&e.fresh};let r=e.history[e.index],i=r!==void 0&&m(r,t);return{listing:null,loading:!0,error:null,fresh:!1,history:i?e.history:[...e.history.slice(0,e.index+1),t],index:i?e.index:e.index+1}});try{i&&ea(e,t,r);let o=t&&pe(t)?await fi(t,n?X.current.tabs.find(t=>t.id===e)?.listing?.signature??0:0):await Qn(t,!0,li,He.current,t?jy(t):void 0,e,n);if(!r())return;if(o.unchanged){Z(e,()=>({loading:!1}));return}Z(e,e=>({listing:Qi(n&&e.listing?Py(e.listing,o,Oy(e,oi)):o),view:o.view??null,loading:!1,fresh:!1,history:a?e.history.map((t,n)=>n===e.index?o.path:t):e.history,index:e.index})),!n&&!pe(o.path)&&bn(o.path).then(()=>tt(e=>e+1))}catch(i){if(!r())return;let a=X.current.tabs.find(t=>t.id===e),o=t&&t.length>0?t:a?Ty(a):``,s=D(o),c=le(i);if(o&&$n(c)){let i=Ge(o),a=await Aa(i,!!Vn(i));if(a){Xn(i,a),r()&&Q(e,t,n);return}}Z(e,e=>({listing:{path:o,parent:s,total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:c,...n?{}:{history:[...e.history.slice(0,e.index+1),o],index:e.index+1}}))}},[qi,li,Z,$i,Ni,ea,oi,Qi]),Q=(0,Y.useCallback)((e,t,n=!1)=>{let r=na(e,t,n).finally(()=>{ta.current.get(e)===r&&ta.current.delete(e)});return ta.current.set(e,r),r},[na]),ua=(0,Y.useRef)(new Set),da=(0,Y.useRef)(new Set),pa=(0,Y.useCallback)((e,t,n)=>da.current.has(e)?Bi(t,n):t,[]),ga=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(!t||wy(t)!==`files`||!n)return;let r=n.entries.length;if(r<=0||r>=(n.total??0)||_a.current.has(e))return;let i=`${e}|${n.path}|${r}`;if(ua.current.add(i))try{let i=await cr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1);Z(e,a=>{let o=a.listing;if(!o||!m(o.path,n.path)||o.entries.length!==r||o.view?.sort!==n.view?.sort)return{};let s=[...o.entries,...Zi(o.path,i.entries)],c=i.total,l=pa(e,s,Oy(t,oi));return c>0&&l.length>=c&&da.current.delete(e),{listing:{...o,entries:l,total:c}}})}catch{}finally{ua.current.delete(i)}},[Zi,Z,pa,oi]),_a=(0,Y.useRef)(new Set),va=(0,Y.useCallback)(async e=>{let t=X.current.tabs.find(t=>t.id===e),n=t?.listing;if(t&&wy(t)===`files`&&n&&!(n.entries.length>=(n.total??0))&&_a.current.add(e))try{let t=[],r=n.entries.length,i=n.total??0;for(;r<i;){let e=await cr(n.path,r,n.view?.sort??`name`,n.view?.sortDescending??!1,void 0,Math.min(by,Math.max(i-r,1)));if(e.entries.length===0)break;t.push(Zi(n.path,e.entries)),r+=e.entries.length,i=e.total}if(t.length===0)return;Z(e,r=>{let a=r.listing;return!a||!m(a.path,n.path)||a.entries.length!==n.entries.length?{}:(da.current.delete(e),{listing:{...a,entries:[...a.entries,...t.flat()],total:i}})})}catch{}finally{_a.current.delete(e)}},[Zi,Z]),ya=(0,Y.useCallback)(async e=>{await va(e)},[va]),ba=$r.id,xa=wy($r),Sa=$r.listing?.entries.length??0,Ca=$r.listing?.total??0;(0,Y.useEffect)(()=>{M.open&&M.query.length!==0&&(xa!==`files`||Sa>=Ca||va(ba))},[M.open,M.query,ba,xa,Sa,Ca,va]),(0,Y.useEffect)(()=>{if(si.mode!==`grid`||xa!==`files`||Sa>=Ca||Ca>xy||pe($r.listing?.path??``))return;let e=window.setTimeout(()=>void va(ba),300);return()=>window.clearTimeout(e)},[si.mode,ba,xa,Sa,Ca,va,$r.listing?.path]);let wa=(0,Y.useCallback)((e,t)=>{let n=Rd(t);n&&(Ld(n)?(Ni(),qi(e),Z(e,e=>({listing:null,loading:!1,error:null,fresh:!1,history:[...e.history.slice(0,e.index+1),n],index:e.index+1}))):Q(e,n))},[qi,Q,Z,Ni]),Ta=(0,Y.useCallback)(async(e,t,n)=>{if(Ni(),Ld(t)){qi(e),Z(e,()=>({index:n,listing:null,loading:!1,error:null}));return}let r=qi(e);$i(e,t),Z(e,()=>({index:n,listing:null,loading:!0,error:null}));try{pe(t)||ea(e,t,r);let n=pe(t)?await fi(t):await Qn(t,!0,li,He.current,jy(t),e);if(!r())return;Z(e,()=>({listing:Qi(n),view:n.view??null,loading:!1}))}catch(i){if(!r())return;let a=le(i);if($n(a)){let i=Ge(t),a=await Aa(i,!!Vn(i));if(a){Xn(i,a),r()&&Ta(e,t,n);return}}Z(e,()=>({listing:{path:t,parent:D(t),total:0,signature:0,entries:[],folderSizes:{},view:null,tags:{},tagColors:{},allTags:[],counts:{}},loading:!1,error:le(i)}))}},[qi,li,Z,$i,Ni,ea,Qi]),Ea=(0,Y.useCallback)((e,t=!0,r=!0)=>{let{tabs:i,activeId:o}=X.current,s=(r?i.find(e=>e.id===o&&!e.hidden):void 0)?.group,c={...ky(e??Id(`home`)),group:s};return n(e=>{if(!s||!e.some(e=>e.group===s))return[...e,c];let t=e.reduce((e,t,n)=>t.group===s?n:e,-1),n=[...e];return n.splice(t+1,0,c),n}),t&&a(c.id),e&&!Ld(e)&&Q(c.id,e),c.id},[Q]),Da=(0,Y.useCallback)(e=>{for(let t of X.current.tabs)wy(t)===`files`&&m(Ty(t),e)&&Q(t.id,e,!0)},[Q]),ka=(0,Y.useCallback)((e,t)=>{let n=se(t);for(let r of X.current.tabs)r.listing?.entries.some(t=>m(t.fullPath,e))&&Z(r.id,r=>{let i=r.listing;if(!i)return{};let a=i.entries.map(r=>m(r.fullPath,e)?{...r,name:n,fullPath:t}:r);return{listing:{...i,entries:a,signature:i.signature+1}}})},[Z]),ja=(0,Y.useRef)([]);(0,Y.useEffect)(()=>{let e=new Set;for(let n of t){let t=n.listing?.path??n.history[n.index]??``;t&&C(t)&&e.add(x(Ge(t)))}let n=ja.current.filter(t=>!e.has(t));ja.current=[...e],n.length>0&&kn(n)},[t]);let Ma=(0,Y.useCallback)((e,t=!1)=>{t?Ea(Id(e)):wa(X.current.activeId,Id(e))},[Ea,wa]),Na=(0,Y.useCallback)(()=>{let e=_n.current;if(!e)return;let t=e.querySelector(`[data-sidebar-active="true"]`),n=e.querySelector(`button:not([disabled])`);(t??n)?.focus()},[]),Pa=(0,Y.useCallback)(e=>{let{tabs:t,activeId:r}=X.current,i=new Set(e);for(let e of t)i.has(e.id)&&e.splitWith&&i.add(e.splitWith);let o=t.filter(e=>i.has(e.id));if(o.length===0)return;let s=!1;for(let e of o)e.hidden||(s=!0,Pn.current.push(Cy(e)),Pn.current.length>gy&&Pn.current.shift());s&&Rn([...Pn.current]);let c=t.filter(e=>!i.has(e.id));if(c.length===0){let e=ky();n([e]),a(e.id);return}let l=Math.max(t.findIndex(t=>t.id===e[0]),0);n(c),i.has(r)&&a(c[Math.min(l,c.length-1)].id)},[]),Fa=(0,Y.useCallback)(e=>Pa([e]),[Pa]),Ia=(0,Y.useCallback)(()=>{let e=Pn.current.pop();if(!e)return;Rn([...Pn.current]);let t={...ky(e),fresh:!1};n(e=>[...e,t]),a(t.id),wy(t)===`files`&&Q(t.id,Ty(t))},[Q]),La=(0,Y.useCallback)(e=>{let t=Pn.current,r=t[e];if(!r)return;t.splice(e,1),Rn([...t]);let i={...ky(r),fresh:!1};n(e=>[...e,i]),a(i.id),wy(i)===`files`&&Q(i.id,Ty(i))},[Q]),Ra=(0,Y.useCallback)(e=>{let t=X.current.tabs.find(t=>t.id===e);if(!t)return;let r={...ky(Cy(t)),history:[...t.history],index:t.index,fresh:!1,view:t.view,pinned:t.pinned,group:t.group};n(t=>{let n=t.findIndex(t=>t.id===e);return n<0?[...t,r]:[...t.slice(0,n+1),r,...t.slice(n+1)]}),a(r.id),wy(r)===`files`&&Q(r.id,Ty(r),!0)},[Q]),za=(e,t)=>{if(t.ctrlKey||t.metaKey)s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n.size===0&&n.add(e),n}),c.current=e;else{if(t.shiftKey&&c.current){let t=X.current.tabs.filter(e=>!e.hidden).map(e=>e.id),n=t.indexOf(c.current),r=t.indexOf(e);if(n>=0&&r>=0){s(new Set(t.slice(Math.min(n,r),Math.max(n,r)+1))),a(e);return}}s(new Set([e])),c.current=e,a(e)}},Ba=(0,Y.useCallback)((e,t)=>{n(n=>{let r=new Set(e),i=n.map(e=>r.has(e.id)?{...e,pinned:t,group:t?void 0:e.group}:e);if(!t)return i;let a=i.filter(e=>r.has(e.id));if(a.length===0)return n;let o=i.filter(e=>!r.has(e.id)),s=o.reduce((e,t,n)=>t.pinned?n:e,-1);return[...o.slice(0,s+1),...a,...o.slice(s+1)]})},[]),Va=(t,n)=>{let r={id:yy(),name:t.trim()||e(`group`),color:n??_y[l.length%_y.length],collapsed:!1};return u(e=>[...e,r]),r},Ha=(e,t)=>{n(n=>{let r=new Set(e),i=n.filter(e=>r.has(e.id));if(i.length===0)return n;let a=n.filter(e=>!r.has(e.id)),o=i.map(e=>({...e,group:t??void 0,pinned:!t&&e.pinned})),s=n.findIndex(e=>r.has(e.id)),c=n.slice(0,s).filter(e=>!r.has(e.id)).length,l=t?a.reduce((e,n,r)=>n.group===t?r:e,-1):-1,u=l>=0?l+1:c;return[...a.slice(0,u),...o,...a.slice(u)]})},Ua=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,name:t.trim()||n.name}:n)),Wa=(e,t)=>u(n=>n.map(n=>n.id===e?{...n,color:t}:n)),Ga=e=>{u(t=>t.map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t))},Ka=e=>{u(t=>t.filter(t=>t.id!==e)),n(t=>t.map(t=>t.group===e?{...t,group:void 0}:t))},Ja=e=>{let t=X.current.tabs.filter(t=>t.group===e);u(t=>t.filter(t=>t.id!==e)),t.length>0&&Pa(t.map(e=>e.id))},Ya=e=>{let t=l.find(t=>t.id===e);if(!t)return;let r=X.current.tabs.filter(t=>t.group===e&&!t.hidden);if(r.length===0)return;let i={id:yy(),name:t.name,color:t.color,collapsed:!1},o=r.map(e=>({...ky(Cy(e)),history:[...e.history],index:e.index,fresh:!1,view:e.view,group:i.id}));u(e=>[...e,i]),n(t=>{let n=t.reduce((t,n,r)=>n.group===e?r:t,-1),r=[...t];return r.splice(n+1,0,...o),r}),a(o[0].id);for(let e of o)wy(e)===`files`&&Q(e.id,Ty(e),!0)},Xa=e=>{let t=l.find(t=>t.id===e);if(!t)return;let n=X.current.tabs.filter(t=>t.group===e&&!t.hidden);n.length!==0&&(f(e=>[...e,{name:t.name,color:t.color,tabs:n.map(Cy)}]),u(t=>t.filter(t=>t.id!==e)),Pa(n.map(e=>e.id)))},Za=e=>{let t=d[e];if(!t)return;let r={id:yy(),name:t.name,color:t.color,collapsed:!1},i=t.tabs.map(e=>({...ky(e),fresh:!1,group:r.id}));if(i.length!==0){u(e=>[...e,r]),n(e=>[...e,...i]),f(t=>t.filter((t,n)=>n!==e)),a(i[0].id);for(let e of i){if(wy(e)!==`files`)continue;let t=Ty(e);Q(e.id,t,!0),Ld(t)||bn(t).then(()=>tt(e=>e+1))}}},Qa=(e,t)=>{if(!d[e]||t.length===0)return;let n=new Set(t),r=X.current.tabs.filter(e=>n.has(e.id)&&!e.hidden).map(Cy);r.length!==0&&(f(t=>t.map((t,n)=>n===e?{...t,tabs:[...t.tabs,...r]}:t)),Pa(t))},$a=e=>{let t={...ky(),group:e};n(n=>{let r=n.reduce((t,n,r)=>n.group===e?r:t,-1),i=[...n];return i.splice(r+1,0,t),i}),u(t=>t.map(t=>t.id===e?{...t,collapsed:!1}:t)),a(t.id)},eo=(e,t,r=!1)=>{n(n=>{let i=n.filter(t=>t.group===e),a=n.find(e=>e.id===t);if(i.length===0||!a||a.group===e)return n;let o=n.filter(t=>t.group!==e),s=o.findIndex(e=>e.id===t);if(s<0)return n;let c=r?s+1:s;return[...o.slice(0,c),...i,...o.slice(c)]})},to=e=>{n(t=>{let n=t.find(t=>t.id===e);return n?[...t.filter(t=>t.id!==e),{...n,group:void 0}]:t})},no=e=>{n(t=>{let n=t.filter(t=>t.group===e);return n.length===0?t:[...t.filter(t=>t.group!==e),...n]})},io=(e,t)=>{let n=_;v(null),n&&(n.kind===`rename-group`?Ua(n.group,e):Ha(n.tabs,Va(e,t).id))},ao=n=>{let r=t.filter(e=>!e.hidden),i=r.find(e=>e.id===n);if(!i)return[];let a=r.filter(e=>o.has(e.id)).map(e=>e.id),s=a.includes(n)&&a.length>1?a:[n],c=s.length>1,u=s.every(e=>r.find(t=>t.id===e)?.pinned),f=s.filter(e=>r.find(t=>t.id===e)?.group),p=[{label:e(`new_group`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>v({kind:`new-group`,tabs:s})},...l.map(e=>({label:e.name,icon:(0,$.jsx)(By,{style:{background:e.color}}),checked:s.every(t=>r.find(e=>e.id===t)?.group===e.id),onSelect:()=>Ha(s,e.id)}))];f.length>0&&p.push({label:e(`remove_from_group`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>Ha(s,null)}),d.forEach((t,n)=>{p.push({label:`${t.name} (${t.tabs.length})`,icon:(0,$.jsx)(Vy,{$color:t.color}),onSelect:()=>Qa(n,s),...n===0?{group:e(`saved_groups`)}:{}})});let m=[];return c||m.push({label:e(`duplicate`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>Ra(i.id)}),m.push({label:c?`${e(u?`unpin_tabs`:`pin_tabs`)} (${s.length})`:i.pinned?e(`unpin_tab`):e(`pin_tab`),icon:(0,$.jsx)(Ot,{size:14}),onSelect:()=>Ba(s,!u)}),m.push({label:e(`group`),icon:(0,$.jsx)(Yt,{size:16}),children:p,onSelect:()=>void 0}),m.push({label:c?`${e(`close_tabs`)} (${s.length})`:e(`close_tab`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,danger:!0,onSelect:()=>{for(let e of s)Fa(e)}}),m},oo=(e,t,n)=>{o.has(e)||(s(new Set([e])),c.current=e),h({x:t,y:n,tab:e})},so=t=>{let n=l.find(e=>e.id===t);return n?[{label:e(`new_tab_in_group`),icon:(0,$.jsx)(_t,{size:14}),onSelect:()=>$a(n.id)},{label:e(`duplicate_group`),icon:(0,$.jsx)(pt,{size:14}),onSelect:()=>Ya(n.id)},{label:e(`save_group`),icon:(0,$.jsx)(ln,{size:14}),onSelect:()=>Xa(n.id)},{label:e(`rename_group`),icon:(0,$.jsx)(dn,{size:14}),separatorBefore:!0,onSelect:()=>v({kind:`rename-group`,group:n.id,value:n.name})},{label:n.collapsed?e(`expand_group`):e(`collapse_group`),icon:(0,$.jsx)(dt,{size:12}),onSelect:()=>Ga(n.id)},{label:e(`color`),icon:(0,$.jsx)(V,{size:16}),children:_y.map((t,r)=>({label:e(vy[r]),icon:(0,$.jsx)(By,{style:{background:t}}),checked:n.color===t,onSelect:()=>Wa(n.id,t)})),onSelect:()=>void 0},{label:e(`ungroup`),icon:(0,$.jsx)(nt,{size:14}),separatorBefore:!0,onSelect:()=>Ka(n.id)},{label:e(`delete_group`),icon:(0,$.jsx)(st,{size:14}),danger:!0,onSelect:()=>Ja(n.id)}]:[]},co=(0,Y.useCallback)((e,t=!1)=>{t?Ea(e):wa(Ey(X.current),e??Id(`home`))},[wa,Ea]),lo=(0,Y.useCallback)(e=>{let{tabs:t,activeId:n}=X.current,r=t.filter(e=>!e.hidden);if(r.length<2)return;let i=(Math.max(r.findIndex(e=>e.id===n),0)+e+r.length)%r.length;a(r[i].id)},[]),uo=(0,Y.useCallback)((e,t)=>{X.current.tabs.find(t=>t.id===e)?.splitWith===t&&(n(e=>e.filter(e=>e.id!==t)),Z(e,()=>({splitWith:void 0})),Nt(`primary`))},[Z]),fo=(0,Y.useCallback)(()=>{ae.current!==null&&window.clearTimeout(ae.current),ae.current=null,oe.current=null,ne(!1)},[]),po=(0,Y.useCallback)(()=>{let e=oe.current;fo(),e&&uo(e.hostId,e.paneId)},[fo,uo]);(0,Y.useEffect)(()=>()=>{ae.current!==null&&window.clearTimeout(ae.current),ae.current=null,oe.current=null},[]),(0,Y.useEffect)(()=>{if(!w)return;let e=0,t=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>te(!1))});return()=>{cancelAnimationFrame(t),cancelAnimationFrame(e)}},[w]);let mo=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,r=e.find(e=>e.id===t);if(!r||wy(r)!==`files`)return;if(oe.current?.hostId===t){fo(),te(!0);return}oe.current&&po();let i=r.splitWith?e.find(e=>e.id===r.splitWith):void 0;if(i){if(At()){uo(t,i.id);return}oe.current={hostId:t,paneId:i.id},ne(!0),ae.current=window.setTimeout(()=>{ae.current=null,oe.current=null,uo(t,i.id),ne(!1)},200);return}let a=Ty(r),o={...ky(a),hidden:!0};ne(!1),te(!At()),n(e=>[...e,o]),Z(t,()=>({splitWith:o.id})),Q(o.id,a),Nt(`primary`)},[fo,po,Q,Z,uo]),ho=(0,Y.useCallback)(e=>{bt(e),bi(`yafm.preview.width`,e)},[]),go=(0,Y.useCallback)((e,t,n)=>kt(r=>r.kind===e&&r.info?.path===t?.path&&r.info?.modified===t?.modified&&r.info?.name===t?.name&&r.note===n?r:{kind:e,info:t,note:n}),[]),_o=(0,Y.useCallback)((e,t)=>go(`gallery`,e,t),[go]),vo=(0,Y.useCallback)((e,t)=>go(`recycle`,e,t),[go]),bo=(0,Y.useCallback)(e=>jn({tabId:i,kind:K,text:e}),[i,K]),xo=Jr?jt===`secondary`?z??xt:xt??z:xt,So=Jr&&jt===`secondary`?Jt.secondary:Jt.primary,Co=K===`files`?xo:Tt.kind===K?Tt.info:null,wo=K===`files`?So>1?r(e,So,`k_1_item_selected`,`count_items_selected`):void 0:Tt.kind===K?Tt.note:void 0,To=(0,Y.useMemo)(()=>K===`files`&&G.listing?My(e,G.listing):An?.tabId===i&&An.kind===K?An.text:``,[K,G.listing,i,e,An]),Eo=K===`files`?G.listing?.git??null:null,Do=(0,Y.useRef)(null),Oo=e=>{e.preventDefault();let t=Do.current?.getBoundingClientRect();if(!t)return;let n=Math.max(t.width-7,1);ie(!0);let r=e=>{let r=Math.min(Math.max((e.clientX-t.left)/n,.2),.8);S(r),bi(`yafm.split.ratio`,r)},i=()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i),ie(!1)};window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i)},ko=(e,t,n)=>{t&&Ft({x:e.clientX,y:e.clientY,directory:t,refresh:n})},Ao=(0,Y.useCallback)((e,t)=>{Xt(n=>n[e]===t?n:{...n,[e]:t})},[]),jo=(0,Y.useCallback)(e=>Ao(`primary`,e),[Ao]),Mo=(0,Y.useCallback)(e=>Ao(`secondary`,e),[Ao]);(0,Y.useEffect)(()=>{K!==`files`&&Xt(e=>e.primary===0&&e.secondary===0?e:{primary:0,secondary:0})},[K]);let No=(e,t)=>{Jt[e]!==0&&$t(n=>({...n,[e]:{token:(n[e]?.token??0)+1,x:t.clientX,y:t.clientY}}))},Po=async(e,t=!1)=>{let n=Pt;if(Ft(null),!n)return;let r=e===null?await Dr(n.directory,t):await Or(n.directory,e);if(!r.ok||r.path===null)return;let i=r.path;Ni(),tn(e=>({directory:n.directory,path:i,token:(e?.token??0)+1})),n.refresh()},Fo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ey(X.current));t&&t.index>0&&Ta(t.id,t.history[t.index-1],t.index-1)},[Ta]),Io=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ey(X.current));t&&t.index<t.history.length-1&&Ta(t.id,t.history[t.index+1],t.index+1)},[Ta]),Lo=(0,Y.useCallback)(()=>{let{tabs:e}=X.current,t=e.find(e=>e.id===Ey(X.current));t&&wy(t)===`files`&&t.listing?.parent&&co(t.listing.parent)},[co]),Ro=(0,Y.useRef)(null),zo=(0,Y.useCallback)(()=>{for(let e of X.current.tabs)e.listing&&Q(e.id,e.listing.path,!0)},[Q]),Bo=(0,Y.useCallback)(e=>{e.length!==0&&(Er(t=>{let n=new Set(t.map(e=>e.path)),r=e.filter(e=>!n.has(e.path)&&(n.add(e.path),!0));return r.length>0?[...t,...r]:t}),Ir())},[Ir]),Vo=(0,Y.useCallback)(async e=>{let t=await Br(e);t.length!==0&&Bo(t.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory})))},[Bo]),Ho=(0,Y.useCallback)(e=>{let t=new Set(e);Er(e=>e.filter(e=>!t.has(e.path)))},[]),Uo=(0,Y.useCallback)(async e=>{let t=Hi.current;if(!t)return;let n=await Br(e);if(n.length===0)return;let r=new Set((t.favorites??[]).map(e=>x(e.path))),i=n.filter(e=>!r.has(x(e.path))).map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}));if(i.length===0)return;let a={...t,favorites:[...t.favorites??[],...i]};Ze(a),await En(a),ot(e=>e+1)},[]),Wo=(0,Y.useCallback)(async e=>{let t=Hi.current;if(!t)return;let n=new Set(e.map(x)),r=(t.favorites??[]).filter(e=>!n.has(x(e.path)));if(r.length===(t.favorites??[]).length)return;let i={...t,favorites:r};Ze(i),await En(i),ot(e=>e+1)},[]),Ko=(0,Y.useCallback)(()=>Er([]),[]),qo=(0,Y.useRef)(-1),Jo=(0,Y.useCallback)(e=>{Hn(e.entries.map(e=>({path:e.path,name:e.name,isDirectory:e.isDirectory}))),Zn(e.move),e.entries.length>0&&Ir()},[Ir]),Yo=(0,Y.useCallback)(async()=>{if(H.available)try{let e=await wr();qo.current=e.sequence,Jo(e)}catch{}},[Jo]),Xo=(0,Y.useCallback)(async e=>{e.length!==0&&await kr(e,!1)&&await Yo()},[Yo]),Zo=(0,Y.useRef)(Tr);Zo.current=Tr;let Qo=(0,Y.useRef)(xr);Qo.current=xr;let $o=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{let e=L?.trayAutoShow??Dn().trayAutoShow,t=t=>{e&&vc(t)&&(Qo.current||($o.current=!0),Ir())},n=e=>t(e.dataTransfer),r=e=>t(e.dataTransfer),i=()=>{$o.current&&window.setTimeout(()=>{$o.current&&Zo.current.length===0&&Sr(!1),$o.current=!1},300)},a=()=>i(),o=()=>i(),s=e=>{e.relatedTarget===null&&i()};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragenter`,r),window.addEventListener(`drop`,a),window.addEventListener(`dragend`,o),document.addEventListener(`dragleave`,s),()=>{window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragenter`,r),window.removeEventListener(`drop`,a),window.removeEventListener(`dragend`,o),document.removeEventListener(`dragleave`,s)}},[Ir,L?.trayAutoShow]),(0,Y.useEffect)(()=>{let e=()=>Fr(e=>Dy(e));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]);let es=(0,Y.useCallback)(async()=>{let e=Zo.current;if(e.length>0){let t=await Br(e.map(e=>e.path)),n=new Set(t.filter(e=>e.exists).map(e=>e.path));Er(e=>e.filter(e=>n.has(e.path)))}await Yo()},[Yo]),ts=(0,Y.useCallback)(()=>{es(),ft(e=>e+1),zo()},[es,zo]),ns=(0,Y.useCallback)(e=>{let t=Dy(e);Fr(t),hi(`yafm.tray.position`,t)},[]),rs=(0,Y.useCallback)(()=>{$o.current=!1,xr?Sr(!1):Ir()},[Ir,xr]),is=(0,Y.useCallback)(async(t,n,r)=>{let i=await _r(t,n,r);if(i.cancelled)return;if(!i.ok){Oa(i.error??e(`the_files_could_not_be_transferred`));return}r&&Ho(t),ft(e=>e+1),zo(),Yo();let{tabs:a,activeId:o,activePane:s}=X.current,c=a.find(e=>e.id===Ey({tabs:a,activeId:o,activePane:s}));c&&i.created.length>0&&m(Ty(c),n)&&(Ne.current+=1,je({directory:n,paths:i.created,token:Ne.current}))},[zo,Yo,Ho]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=!1,t=!1,n=!1,r=async()=>{if(e)t=!0;else{e=!0;try{let e=await ra(),t=n&&e.some(e=>{let t=Mn.current.find(t=>t.id===e.id);return!t||t.state!==e.state});Mn.current=e,an(e),t&&fn(!0),n=!0}catch{}finally{e=!1,t&&(t=!1,r())}}};return r(),H.on(e=>{e.type===`app.tasks.changed`&&r()})},[]);let as=(0,Y.useCallback)(()=>{ia().then(()=>ra().then(e=>{Mn.current=e,an(e)},()=>void 0))},[]),os=(0,Y.useCallback)(e=>{aa(e)},[]);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{ca().then(sn,()=>void 0)};return e(),Gi(`fs.busy.changed`,t=>{t?.entries?sn(la(t.entries)):e()})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=!0,t=async()=>{if(document.hasFocus())try{let t=await wr();if(!e||t.sequence===qo.current)return;qo.current=t.sequence,Jo(t)}catch{}},n=()=>void t(),r=window.setInterval(()=>void t(),1500);return window.addEventListener(`focus`,n),t(),()=>{e=!1,window.clearInterval(r),window.removeEventListener(`focus`,n)}},[Jo]);let ss=(0,Y.useCallback)(async e=>{let t=e?await jr():await Vr();t.ok?(ft(e=>e+1),zo()):t.error&&!t.error.startsWith(`Nothing to`)&&Oa(t.error)},[zo]),cs=(0,Y.useRef)(li);(0,Y.useEffect)(()=>{cs.current!==li&&(cs.current=li,zo())},[li,zo]);let ls=(0,Y.useCallback)((e,t)=>{let{tabs:n}=X.current,r=n.find(t=>t.id===e);if(!r||wy(r)!==`files`)return;let i=Ty(r),a=Hi.current?.defaultView??U(),o={mode:r.view?.mode??a.mode,iconSize:r.view?.iconSize||a.iconSize||U().iconSize,gridSize:r.view?.gridSize||a.gridSize||U().gridSize,sort:r.view?.sort??U().sort,sortDescending:r.view?.sortDescending??U().sortDescending,...t};Z(e,()=>({view:o})),Ro.current!==null&&window.clearTimeout(Ro.current),Ro.current=window.setTimeout(()=>{Ro.current=null,Kn(i,o)},250)},[Z]),us=(0,Y.useCallback)(e=>{ls(Ey(X.current),e)},[ls]),ds=(0,Y.useCallback)(e=>{let t=Hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??U(),columns:e}};Ze(n),En(n)},[]),fs=(0,Y.useCallback)(e=>{let t=Hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??U(),showImages:e}};Ze(n),En(n)},[]),ps=(0,Y.useCallback)(e=>{let t=Hi.current;if(!t)return;let n={...t,defaultView:{...t.defaultView??U(),imageStripHeight:e}};Ze(n),En(n)},[]),ms=(0,Y.useCallback)(e=>{let t=Hi.current;if(!t||e.gridSize===void 0)return;let n={...t,defaultView:{...t.defaultView??U(),gridSize:e.gridSize}};Ze(n),En(n)},[]),hs=(0,Y.useCallback)((e,t,n,r)=>{let i=X.current.tabs.find(t=>t.id===e);if(!i||wy(i)!==`files`||!i.listing)return;let a=Ty(i),o=r?{...i.listing.tagColors,...r}:i.listing.tagColors,s=[...new Set([...i.listing.allTags,...n,...Object.keys(o)])].sort((e,t)=>e.localeCompare(t));Z(e,e=>e.listing?{listing:{...e.listing,tags:{...e.listing.tags,[t]:n},tagColors:o,allTags:s}}:e),On(a,t,n,r)},[Z]),gs=(0,Y.useCallback)((e,t)=>{let n=X.current.tabs.find(t=>t.id===e);if(!n)return;let r=Oy(n,Hi.current?.defaultView??U());ls(e,{sort:t,sortDescending:r.sort===t&&!r.sortDescending}),Q(e,Ty(n),!0)},[ls,Q]),_s=(0,Y.useCallback)((e,t,r=!1,i)=>{n(n=>{let a=n.findIndex(t=>t.id===e);if(a<0||e===t)return n;let o=i===void 0?n[a]:{...n[a],group:i??void 0,pinned:!i&&n[a].pinned},s=n.filter((e,t)=>t!==a),c=s.findIndex(e=>e.id===t);return c<0?n:(s.splice(r?c+1:c,0,o),s)})},[]),vs=(0,Y.useCallback)(()=>{In().then(ue,()=>ue([]))},[]),ys=(0,Y.useCallback)(e=>{f(e.savedTabGroups??[]);let t=(e.openTabs??[]).map(Rd).filter(e=>e!==null);if(t.length===0)return!1;let r=new Set(e.pinnedTabs??[]),i=t.map((t,n)=>e.restoreTabs||r.has(n));if(!i.some(Boolean))return!1;let o=t.map((e,t)=>t).filter(e=>i[e]),s=o.map(e=>({...ky(t[e]),fresh:!1,pinned:r.has(e)})),c=new Map(o.map((e,t)=>[e,t])),l=[];for(let t of e.tabGroups??[]){let e=t.tabs.map(e=>c.get(e)).filter(e=>e!==void 0&&!s[e].pinned);if(e.length!==0){l.push({id:t.id,name:t.name,color:t.color,collapsed:t.collapsed});for(let n of e)s[n]={...s[n],group:t.id}}}n(s),u(l);let d=Math.min(Math.max(c.get(e.activeTab??0)??0,0),s.length-1),p=s[d].group;if(p&&l.some(e=>e.id===p&&e.collapsed)){let e=s.findIndex(e=>!e.group||!l.some(t=>t.id===e.group&&t.collapsed));e>=0&&(d=e)}a(s[d].id);let m=s[d];return(wy(m)===`files`?Q(m.id,Ty(m),!0):Promise.resolve()).then(()=>{for(let e of s)e!==m&&wy(e)===`files`&&Q(e.id,Ty(e),!0)}),!0},[Q]),bs=(0,Y.useCallback)(e=>{let t=Wi.current;if(Wi.current=[],t.length===0)return;let n=t.filter(e=>!my.has(e));for(let e of t)n.includes(e)||hy(e);if(n.length===0)return;let{tabs:r}=X.current;if(!e&&r.length===1&&r[0].fresh){wa(r[0].id,n[0]),hy(n[0]);for(let e of n.slice(1))Ea(e,!0,!1),hy(e);return}let i=n.map(e=>{let t=Ea(e,!0,!1);return hy(e),t}).at(-1);i&&setTimeout(()=>a(i),0)},[Ea,wa]),xs=(0,Y.useCallback)(()=>{Cn().then(e=>{Ze(e),Je(e.recentLimit);let t=Yr(e.shortcuts);rt(t),ci(qr(t,`openInNewTab`)),ot(e=>e+1),Ui.current||(Ui.current=!0,bs(ys(e)))},()=>{Je(10),Ui.current=!0,bs(!1)})},[bs,ys]),Ss=(0,Y.useCallback)(()=>{sr().then(We,()=>We([]))},[]),Cs=(0,Y.useCallback)(()=>{Wn().then(fe,()=>fe([]))},[]),ws=t.filter(e=>!e.hidden),Ts=ws.map(Cy),Es=Math.max(ws.findIndex(e=>e.id===i),0),Ds=ws.map((e,t)=>e.pinned?t:-1).filter(e=>e>=0),Os=l.map(e=>({id:e.id,name:e.name,color:e.color,collapsed:e.collapsed,tabs:ws.map((t,n)=>t.group===e.id?n:-1).filter(e=>e>=0)})).filter(e=>e.tabs.length>0),ks=JSON.stringify([Ts,Es,Ds,Os,d]);(0,Y.useEffect)(()=>{if(!L)return;let e=(L.pinnedTabs?.length??0)>0||(L.tabGroups?.length??0)>0||(L.savedTabGroups?.length??0)>0;if(!L.restoreTabs&&!e&&Ds.length===0&&Os.length===0&&d.length===0)return;let t=setTimeout(()=>void Sn(Ts,Es,Ds,Os,d),700);return()=>clearTimeout(t)},[ks,L?.restoreTabs]),(0,Y.useEffect)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);n&&n.fresh&&wy(n)===`files`&&Q(n.id,Ty(n),!0),vs(),xs(),Cs(),at().then(he,()=>he(null))},[Q,vs,xs,Cs]),(0,Y.useEffect)(()=>{if(yt().then(A,()=>A(null)),H.available)return Gi(`update.checked`,()=>{yt().then(A,()=>A(null))})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let t=Gi(`share.pair.request`,e=>{e.requestId&&e.code&&b({requestId:e.requestId,deviceName:e.deviceName??``,code:e.code})}),n=Gi(`share.pair.code`,t=>{t.code&&Oa(e(`pairing_code_code`,{code:t.code}))}),r=Gi(`share.pair.result`,t=>{t.ok===!1&&Oa(t.error??e(`pairing_failed`))});return()=>{t(),n(),r()}},[e]),(0,Y.useEffect)(()=>{let e=setInterval(Cs,3e4);return()=>clearInterval(e)},[Cs]),(0,Y.useEffect)(()=>{K===`home`&&(Ss(),Cs())},[K,G.id,Ss,Cs]),(0,Y.useEffect)(()=>{if(H.available)return Gi(`fs.archive.encrypted`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;Nn(t).then(e=>{Object.keys(e).length!==0&&(Iy(Xi.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>{if(n.listing?.path!==t)return n;let r=!1,i=n.listing.entries.map(t=>t.isEncrypted||e[t.name]!==!0?t:(r=!0,{...t,isEncrypted:!0}));return r?{...n,listing:{...n.listing,entries:i}}:n}):n))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=H.on(e=>{e.type===`app.resume`&&window.setTimeout(()=>H.send({type:`app.ready`}),200)});return H.send({type:`app.ready`}),e},[]),(0,Y.useEffect)(()=>{if(H.available)return Gi(`app.navigate`,e=>{if(typeof e?.path!=`string`)return;let t=e.path,{tabs:n}=X.current,r=e.startup===!0;r&&my.has(t)?hy(t):r&&!Ui.current?Wi.current.includes(t)||Wi.current.push(t):(r&&n.length===1&&n[0].fresh?wa(n[0].id,t):Ld(t)?wa(Ey(X.current),t):Ea(t,!0,!1),r&&hy(t))})},[wa,Ea]),(0,Y.useEffect)(()=>{if(H.available)return Gi(`fs.measure`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;vn(t).then(({sizes:e,counts:r})=>{Object.keys(e).length>0&&(Fy(Ji.current,t,e),n(n=>n.some(e=>e.listing?.path===t)?n.map(n=>n.listing?.path===t?{...n,listing:{...n.listing,folderSizes:{...n.listing.folderSizes,...e}}}:n):n)),Object.keys(r).length>0&&(Fy(Yi.current,t,r),n(e=>e.some(e=>e.listing?.path===t)?e.map(e=>e.listing?.path===t?{...e,listing:{...e.listing,counts:{...e.listing.counts,...r}}}:e):e))},()=>void 0)})},[]),(0,Y.useEffect)(()=>{let e=e=>{if(ti(e.target))return;if(e.key===`BrowserBack`){e.preventDefault(),Fo();return}if(e.key===`BrowserForward`){e.preventDefault(),Io();return}if(e.key===`Escape`&&M.open){e.preventDefault(),Ni();return}let t=Ur(e);if(J(R,`closeTab`,t)&&(e.preventDefault(),Fa(Ey(X.current))),J(R,`newTab`,t)&&(e.preventDefault(),Ea()),J(R,`reopenTab`,t)&&(e.preventDefault(),Ia()),J(R,`goBack`,t)&&(e.preventDefault(),Fo()),J(R,`goForward`,t)&&(e.preventDefault(),Io()),J(R,`goUp`,t)&&(e.preventDefault(),Lo()),J(R,`find`,t)&&(e.preventDefault(),K===`files`?Pi():Fi()),J(R,`location`,t)&&(e.preventDefault(),lt(e=>e+1)),J(R,`home`,t)){e.preventDefault();let t=ce.find(e=>e.kind===`home`)?.path;t&&co(t)}J(R,`iconsView`,t)&&(e.preventDefault(),K===`files`&&us({mode:`grid`})),J(R,`detailsView`,t)&&(e.preventDefault(),K===`files`&&us({mode:`list`})),J(R,`nextTab`,t)&&(e.preventDefault(),lo(1)),J(R,`previousTab`,t)&&(e.preventDefault(),lo(-1)),J(R,`hidden`,t)&&(e.preventDefault(),xn().then(()=>{ft(e=>e+1),zo()})),J(R,`undo`,t)&&(e.preventDefault(),ss(!0)),J(R,`redo`,t)&&(e.preventDefault(),ss(!1)),J(R,`statusCenter`,t)&&(e.preventDefault(),hn(null),fn(e=>!e)),J(R,`historyPanel`,t)&&(e.preventDefault(),fn(!1),hn(e=>e===`history`?null:`history`)),J(R,`sharePanel`,t)&&(e.preventDefault(),fn(!1),hn(e=>e===`share`?null:`share`)),J(R,`closedTabsPanel`,t)&&(e.preventDefault(),fn(!1),hn(e=>e===`closedTabs`?null:`closedTabs`)),J(R,`viewMenu`,t)&&(e.preventDefault(),K===`files`&&(fn(!1),hn(e=>e===`view`?null:`view`))),J(R,`fileTray`,t)&&(e.preventDefault(),rs()),J(R,`detailsPanel`,t)&&(e.preventDefault(),(K===`files`||K===`recycle`||K===`gallery`)&&ht(e=>!e)),J(R,`overview`,t)&&(e.preventDefault(),hn(null),fn(!1),Ma(`home`)),J(R,`recycleBin`,t)&&(e.preventDefault(),hn(null),fn(!1),Ma(`recycle`)),J(R,`gallery`,t)&&(e.preventDefault(),hn(null),fn(!1),Ma(`gallery`)),J(R,`settings`,t)&&(e.preventDefault(),hn(null),fn(!1),Ma(`settings`)),J(R,`sidebar`,t)&&(e.preventDefault(),Na()),J(R,`splitView`,t)?(e.preventDefault(),mo()):Object.keys(R).some(e=>e!==`openInNewTab`&&J(R,e,t))||K!==`files`||e.key.length!==1||e.key===` `||e.ctrlKey||e.altKey||e.metaKey||(e.preventDefault(),Ri(e.key))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[R,K,M.open,Fa,Ia,Ea,Fo,Io,Lo,Pi,Fi,Ni,Ri,us,lo,co,ce,zo,ss,mo,Ma,Na,rs]),(0,Y.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Fo()):(e.button===4||e.button===9)&&(e.preventDefault(),Io())},t=e=>{(e.button===3||e.button===4||e.button===8||e.button===9)&&e.preventDefault()};return window.addEventListener(`mousedown`,e),window.addEventListener(`mouseup`,t),window.addEventListener(`auxclick`,t),()=>{window.removeEventListener(`mousedown`,e),window.removeEventListener(`mouseup`,t),window.removeEventListener(`auxclick`,t)}},[Fo,Io]),(0,Y.useEffect)(()=>{if(H.available)return Gi(`app.navigation`,e=>{switch(e?.direction){case`back`:Fo();break;case`forward`:Io()}})},[Fo,Io]);let As=(0,Y.useMemo)(()=>{let e=new Set;for(let n of t){if(wy(n)!==`files`)continue;let t=Ty(n);if(t&&!pe(t)){if(C(t)){let n=D(Ge(t));n&&e.add(n)}else e.add(t)}}return[...e]},[t]),js=As.join(`\0`);(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>H.send({type:`fs.watch`,payload:{paths:As,owner:`app`}});e();let t=window.setInterval(e,15e3);return()=>window.clearInterval(t)},[js,i]);let Ms=wy($r)===`files`?Ty($r):``;(0,Y.useEffect)(()=>{H.available&&H.send({type:`fs.focus`,payload:{path:Ms||null}})},[Ms]);let Ns=(0,Y.useCallback)(()=>{let{tabs:e,activeId:t}=X.current,n=e.find(e=>e.id===t);if(!n||wy(n)!==`files`||n.loading)return;let r=Ty(n);r&&Q(n.id,r,!0)},[Q]),Ps=(0,Y.useRef)(new Map),Fs=(0,Y.useRef)(i);(0,Y.useEffect)(()=>{if(Fs.current===i)return;Fs.current=i;let e=Date.now();e-(Ps.current.get(i)??0)<1e3||(Ps.current.set(i,e),Ns())},[i,Ns]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=()=>{document.visibilityState===`visible`&&Ns()};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[Ns]),(0,Y.useEffect)(()=>{if(!H.available)return;let e=e=>{let{tabs:t,activeId:n}=X.current;for(let r of t){if(wy(r)!==`files`||r.loading||e&&r.id!==n)continue;let t=Ty(r);t&&pe(t)&&Q(r.id,t,!0)}},t=window.setInterval(()=>e(!0),5e3),n=window.setInterval(()=>e(!1),3e4);return()=>{window.clearInterval(t),window.clearInterval(n)}},[Q]);let Is=(0,Y.useCallback)((e,t)=>{let n=!0;for(let r of X.current.tabs){let i=r.listing;if(wy(r)!==`files`||!i||!m(i.path,e))continue;if(!t.every(e=>i.entries.some(t=>m(t.fullPath,e.path)))){n=!1;continue}let a=Oy(r,oi);Z(r.id,e=>{let n=e.listing;if(!n)return{};let i=[...n.entries],o=!1;for(let e of t){let t=i.findIndex(t=>m(t.fullPath,e.path));if(t<0)continue;let s=i[t],c=e.isDirectory?s.size:e.size;if(c===s.size&&s.modified===e.modified&&s.created===e.created&&s.isHidden===e.isHidden&&s.isSystem===e.isSystem)continue;let l={...s,size:c,modified:e.modified,created:e.created,isHidden:e.isHidden,isSystem:e.isSystem};i.splice(t,1),a.sort===`name`?i.splice(t,0,l):(i.splice(zi(i,l,a),0,l),(n.total??0)>i.length&&da.current.add(r.id)),o=!0}return o?{listing:{...n,entries:i,signature:n.signature+1}}:{}})}return n},[Z,oi]);(0,Y.useEffect)(()=>{if(H.available)return Gi(`fs.changed`,e=>{if(typeof e?.path!=`string`)return;let t=e.path;if(e.entries&&e.entries.length>0&&Is(t,e.entries))return;let n=X.current.tabs.filter(e=>wy(e)===`files`&&m(Ty(e),t)),r=X.current.tabs.filter(e=>{let n=Ty(e);return wy(e)===`files`&&n.length>0&&C(n)&&m(Ge(n),t)});if(n.length!==0||r.length!==0){Gn(t);for(let e of r){let n=X.current.tabs.find(t=>t.id===e.id),r=n?Ty(n):``;n&&wy(n)===`files`&&!n.loading&&C(r)&&m(Ge(r),t)&&Q(e.id,r,!0)}n.length!==0&&(ir(t),Qn(t,!0,li,0,void 0,void 0,!0).then(e=>{let t=async t=>{let n=ta.current.get(t);n&&await n;let r=X.current.tabs.find(e=>e.id===t);r&&wy(r)===`files`&&r.listing&&m(r.listing.path,e.path)&&Z(t,()=>({listing:Qi(Py(r.listing,e,Oy(r,oi)))}))};for(let e of n)t(e.id)},()=>void 0))}})},[li,Q,Z,Is,oi,Qi]);let Ls=G.index>0,Rs=G.index<G.history.length-1,zs=(e,t)=>{let n=Oy(e,oi),r=e.listing?.path??e.history[e.index]??``,i=C(r),a=i&&g(r);return(0,$.jsx)(Xc,{platform:me?.platform,busyPaths:on,confirmDelete:L?.confirmDelete??Dn().confirmDelete,cutPaths:br,previewVideoAudio:L?.previewVideoAudio??Dn().previewVideoAudio,previewVideoAutoplay:L?.previewVideoAutoplay??Dn().previewVideoAutoplay,showDetails:!1,onPreviewInfo:t?Ct:wt,onActivate:()=>Nt(t?`primary`:`secondary`),enableShortcuts:!Jr||(t?jt===`primary`:jt===`secondary`),error:e.error,find:e.id===$r.id?{...M,currentPath:Ei<0?null:Ti[Ei]}:void 0,selectMatchesToken:e.id===$r.id?Oe:0,selectRequest:e.id===$r.id?Ae:null,imageStripHeight:gi,listing:e.listing,loading:e.loading,onImageStripHeight:ps,readOnly:i&&!a||pe(e.listing?.path??``),onOpen:(t,n)=>{n?Ea(t):Q(e.id,t)},onOpenFile:(t,n)=>{pe(t)?ai(t).catch(e=>void Oa(le(e))):T(t)?L?.archiveHandler??Dn().archiveHandler?n?Ea(t):Q(e.id,t):yn(t):C(t)?(async()=>{let e=await Ln(t,He.current,jy(t));if(!e.path&&$n(e.error)){let n=Ge(t),r=Vn(n);r&&zn(n);let i=await Aa(n,!!r);i&&(Xn(n,i),e=await Ln(t,He.current,i))}e.path?yn(e.path):e.error&&Oa(e.error)})():yn(t)},onRefresh:()=>{let t=e.listing?.path;t&&Da(t)},onLoadMore:()=>void ga(e.id),onLoadRest:()=>void va(e.id),onEnsureComplete:()=>void ya(e.id),onRename:ka,onSelectionCountChange:t?jo:Mo,onSetTags:(t,n,r)=>hs(e.id,t,n,r),selectionMenuRequest:t?Zt.primary:Zt.secondary,onSort:t=>gs(e.id,t),onPaste:ts,onClipboardChanged:()=>void Yo(),onTransfer:is,onAddToTray:e=>void Vo(e),onAddFavorite:e=>void Uo(e),onRemoveFavorite:e=>void Wo(e),favoritePaths:$e,onExtractArchive:(e,t)=>void qs(e,t),onOpenAsArchive:e=>void Xs(e),onAddToStartMenu:(e,t,n)=>void Ys(e,t,n),openOnSingleClick:L?.openOnSingleClick??Dn().openOnSingleClick,pendingRename:en&&t===(jt===`primary`)&&m(en.directory,e.listing?.path??``)?en.path:null,pendingRenameToken:en?.token??0,refreshToken:ut,shortcuts:R,showCheckboxes:L?.showCheckboxes??Dn().showCheckboxes,showImages:mi,view:n})},Bs=M.open&&(0,$.jsx)(Om,{current:Ei,focusToken:Ee,matchCase:M.matchCase,mode:M.mode,onClose:Ni,onMatchCase:()=>N(e=>({...e,matchCase:!e.matchCase})),onMode:()=>N(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Vi(1),onPrevious:()=>Vi(-1),onQuery:e=>N(t=>({...t,query:e})),onRegex:()=>N(e=>({...e,regex:!e.regex})),query:M.query,regex:M.regex,total:Ti.length,onSelectMatches:Ti.length>0?()=>ke(e=>e+1):void 0}),Vs=K===`files`&&C(Wr),Hs=Vs&&g(Wr),Us=Vs&&G.listing?.archiveEncrypted===!0,Ws=async(e,t,n)=>{let r=Ge(e),i=await tr(r,t,He.current,jy(r),n.deleteAfter,n);if(!i.ok&&$n(i.error)){let e=Vn(r);e&&zn(r);let a=await Aa(r,!!e);a&&(Xn(r,a),i=await tr(r,t,He.current,a,n.deleteAfter,n))}return i.cancelled?{error:null,nested:[]}:{error:i.ok?null:i.error??``,nested:i.ok?i.nestedSkipped??[]:[]}},Gs=async(e,t)=>{let n=D(e);if(!n)return null;let r=t===`named`;if(t===`auto`){let t=m(e,Wr)?G.listing?.entries??[]:(await Qn(e,!1,!1,He.current,jy(e))).entries;r=!(t.length===1&&t[0].isDirectory)}let i=n.includes(`\\`)?`\\`:`/`;return r?`${n.replace(/[\\/]+$/,``)}${i}${Ay(e)}`:n},Ks=async(t,n)=>{let r=[],i=[];for(let{archive:e,target:a}of t){let o=await Ws(e,a,n);i.push(...o.nested),o.error!==null&&r.push(o.error.length>0&&t.length>1?`${se(e)}: ${o.error}`:o.error)}rr();for(let e of new Set([...t.map(e=>e.target),Wr]))Da(e);let a=[];if(r.length>0&&a.push(`${e(`could_not_extract_the_archive`)}\n${r.join(`
`)}`),i.length>0&&a.push(`${e(`some_inner_archives_were_not_extracted`)}\n${i.join(`
`)}`),a.length>0&&Oa(a.join(`

`)),r.length>0)return;let o=n.deleteAfter&&C(Wr)?t.find(e=>m(Ge(Wr),e.archive)):void 0;if(o){let e=D(o.archive)??Wr;Z(G.id,t=>({history:t.history.map((n,r)=>r===t.index?e:n)})),Q(G.id,e,!0)}},qs=async(e,t)=>{let n=e.map(Ge),r={deleteAfter:t.deleteAfter??!1,inPlace:t.inPlace??!1,nested:t.nested};if(t.base===`choose`){let t=n[0]?await Gs(n[0],`here`):null;if(!t)return;zt({paths:e,destination:t,count:n.length,deleteAfter:r.deleteAfter,inPlace:r.inPlace,nested:r.nested??L?.extractNestedArchives??!1});return}let i=[];for(let e of n){let n=await Gs(e,t.base);n&&i.push({archive:e,target:n})}await Ks(i,r)},Js=async(e,t)=>{await qs([e],t)},Ys=async(t,n,r)=>{let i=await zr(t,n,r);i.ok?r&&!i.pinned&&Oa(i.error??e(`the_shortcut_was_added_but_windows_did_not_pin_it`)):Oa(i.error??e(`could_not_add_the_shortcut`))},Xs=async t=>{await qn(t)?(de(t),Q(G.id,t)):Oa(e(`this_file_could_not_be_opened_as_an_archive`))},Zs=async e=>{Vs&&await Js(Wr,e)},Qs=async()=>{Vs&&await Js(Wr,{base:`choose`})},$s=e=>{let t=Number(e);Ve(t),He.current=t,Vs&&Q(G.id,Wr,!0)},ec=K===`home`&&!!L?.overviewBanner,tc=(0,$.jsxs)(Wy,{children:[(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goBack),disabled:!Ls,onClick:e=>{G.index>0&&ri(e)?Ea(G.history[G.index-1]):Fo()},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(gn,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goForward),disabled:!Rs,onClick:e=>{G.index<G.history.length-1&&ri(e)?Ea(G.history[G.index+1]):Io()},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Dt,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goUp),disabled:K!==`files`||!Gr,onClick:e=>{Gr&&(ri(e)?Ea(Gr):co(Gr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(pn,{})}),(0,$.jsx)(Fm,{focusToken:ct,icon:yi,label:K===`files`?void 0:e(Md[K]),onContextMenu:K===`files`?(e,t,n)=>Gt({x:t,y:n,path:e}):void 0,onNavigate:co,path:K===`files`?Wr:Hr}),K===`files`&&(!Vs||Hs)&&(0,$.jsx)(Ky,{onClick:e=>ko(e,Wr,()=>void Q(G.id,Wr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(_t,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.find),onClick:()=>K===`files`?Pi():Fi(),title:e(`search`),type:`button`,children:(0,$.jsx)(vt,{})}),K===`files`&&Jt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ty,{}),(0,$.jsx)(Ky,{onClick:e=>No(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]}),(0,$.jsx)(`span`,{ref:Tn,style:{display:`contents`}}),Vs&&(0,$.jsxs)(qy,{children:[(0,$.jsx)(ty,{}),Us&&(0,$.jsxs)(Jy,{title:e(`this_archive_is_encrypted_and_asks_for_a_password_when_opened`),children:[(0,$.jsx)(Ht,{size:12}),e(`encrypted`)]}),(0,$.jsx)(Ky,{onClick:()=>void Qs(),onContextMenu:e=>{e.preventDefault(),Lt({x:e.clientX,y:e.clientY})},title:e(`extract_archive`),type:`button`,children:(0,$.jsx)(ln,{})}),(0,$.jsx)(O,{icon:(0,$.jsx)(Ye,{size:15}),onChange:$s,options:Sy.map(t=>({...t,label:e(t.label)})),tooltip:`${e(`archive_encoding`)}: ${e(Sy.find(e=>e.value===String(Be))?.label??`auto`)}`,value:String(Be)})]})]}),nc=P.open?{...P,index:I}:null,rc=t=>{let n=Ld(t);return n?e(Md[n]):F(t,di)??ha(pi,t,Bd(t)||e(`files`))},ic=(0,Y.useMemo)(()=>({columns:er,gridSize:dr,iconSize:pr,mode:lr,sort:`name`,sortDescending:!1}),[er,dr,pr,lr]),ac=(0,Y.useMemo)(()=>({...si,columns:[],mode:`grid`}),[si]),oc=(0,Y.useMemo)(()=>K===`recycle`?{columnList:_v,columns:er,defaults:U(),global:!1,onChange:yr,onColumns:gr,onShowImages:vr,resetSizes:{iconSize:18},resetWidths:!1,showImages:ar,view:ic}:K===`gallery`?{columnsPanel:!1,defaults:U(),listIconSize:!1,modeSwitch:!1,onChange:ms,view:ac}:{defaults:U(),onChange:us,onColumns:ds,onShowImages:fs,showImages:mi,view:si},[K,er,ar,ic,gr,vr,yr,ac,ms,si,us,ds,mi,fs]);return(0,$.jsx)(fa,{value:pi,children:(0,$.jsxs)(Ry,{$rounded:ye,children:[(0,$.jsx)(tf,{settings:L,theme:Qe}),(0,$.jsx)(N_,{activeId:G.id,closedTabs:Fn,groups:l.map(e=>({...e,count:ws.filter(t=>t.group===e.id).length})),selectedTabs:o,onClose:Fa,onGroupContextMenu:(e,t,n)=>h({x:t,y:n,group:e}),onNewTab:()=>Ea(),onReorder:_s,onReorderGroup:eo,onReorderGroupToEnd:no,onReorderToEnd:to,savedGroups:d.map(e=>({name:e.name,color:e.color,count:e.tabs.length})),onRestoreSavedGroup:Za,onOpenHistory:e=>Ma(`history`,e),onRestoreClosed:La,onTabContextMenu:oo,onTabSelect:za,onToggleGroup:Ga,onTransferToTab:is,onSelect:a,viewMenu:oc,tasks:nn,onClearTasks:as,onCancelTask:os,activityOpen:un,onActivityOpenChange:fn,panel:mn,onPanelChange:hn,trayCount:Tr.length+Bn.length,trayVisible:xr,onToggleTray:rs,split:Jr,canSplit:K===`files`,onToggleSplit:mo,details:mt,canDetails:K===`files`||K===`recycle`||K===`gallery`,onToggleDetails:()=>ht(e=>!e),currentFolder:K===`files`&&!pe(Wr)?Wr:``,shortcuts:R,tabs:t.filter(e=>!e.hidden).map(n=>{let r=wy(n),i=Ty(n),a=n.splitWith?t.find(e=>e.id===n.splitWith):void 0,o=a?Ty(a):``;return{id:n.id,kind:r,path:a?`${i}  |  ${o}`:i,place:r===`files`?ma(pi,i):void 0,archive:r===`files`&&C(i),split:!!a,pinned:n.pinned,groupId:n.group,title:r===`files`?F(i,di)??ha(pi,i,se(i)||e(`files`)):e(Md[r]),partner:a?{title:F(o,di)??ha(pi,o,se(o)||e(`files`)),place:ma(pi,o)}:void 0}})}),(0,$.jsxs)(zy,{children:[(0,$.jsx)(Xm,{activeKind:K,asideRef:_n,currentPath:K===`files`?Hr:``,drives:k,historyVersion:et,onNavigate:co,onOpenView:Ma,homePath:ce.find(e=>e.kind===`home`)?.path??``,places:ce,recent:Ue,recentLimit:Ke,version:it}),(0,$.jsxs)(Hy,{ref:Di,children:[(0,$.jsxs)(eb,{children:[(0,$.jsxs)(tb,{children:[K!==`files`&&(ec?(0,$.jsx)(Gy,{children:tc}):tc),(0,$.jsx)(Uy,{children:(0,$.jsxs)(Y.Suspense,{fallback:null,children:[K!==`files`&&P.open&&(0,$.jsx)(Om,{current:I,focusToken:Fe,matchCase:P.matchCase,mode:P.mode,onClose:Ii,onMatchCase:()=>Pe(e=>({...e,matchCase:!e.matchCase})),onMode:()=>Pe(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Li(1),onPrevious:()=>Li(-1),onQuery:e=>Pe(t=>({...t,query:e})),onRegex:()=>Pe(e=>({...e,regex:!e.regex})),placeholder:e(`search`),query:P.query,regex:P.regex,total:Re,onSelectMatches:K===`gallery`||K===`recycle`?()=>ke(e=>e+1):void 0}),K===`files`?Jr&&q?(0,$.jsxs)(Xy,{ref:Do,children:[(0,$.jsxs)(Zy,{$eased:!re,style:{flex:Xr?1:ee},children:[(0,$.jsxs)(Yy,{$active:jt===`primary`,onPointerDown:()=>Nt(`primary`),children:[(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goBack),disabled:!Ls,onClick:e=>{let t=G.index-1;t<0||(ri(e)?Ea(G.history[t]):Ta(G.id,G.history[t],t))},onContextMenu:e=>{G.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:G,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(gn,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goForward),disabled:!Rs,onClick:e=>{let t=G.index+1;t>=G.history.length||(ri(e)?Ea(G.history[t]):Ta(G.id,G.history[t],t))},onContextMenu:e=>{G.index>=G.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:G,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Dt,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goUp),disabled:!Gr,onClick:e=>{Gr&&(ri(e)?Ea(Gr):Q(G.id,Gr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(pn,{})}),(0,$.jsx)(Fm,{focusToken:jt===`primary`?ct:void 0,onContextMenu:(e,t,n)=>Gt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ea(e):void Q(G.id,e),path:Wr}),(0,$.jsx)(Ky,{onClick:e=>ko(e,Wr,()=>void Q(G.id,Wr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(_t,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.find),onClick:Pi,title:e(`search`),type:`button`,children:(0,$.jsx)(vt,{})}),Jt.primary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ty,{}),(0,$.jsx)(Ky,{onClick:e=>No(`primary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]})]}),zs(G,!0),jt===`primary`&&Bs]}),(0,$.jsx)(Qy,{$closing:E,onDoubleClick:()=>S(.5),onPointerDown:Oo,title:e(`drag_to_resize_double_click_to_reset`)}),(0,$.jsxs)(Zy,{$eased:!re,$folded:Xr,style:{flex:Xr?0:1-ee},children:[(0,$.jsxs)(Yy,{$active:jt===`secondary`,onPointerDown:()=>Nt(`secondary`),children:[(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goBack),disabled:q.index<=0,onClick:e=>{let t=q.index-1;t<0||(ri(e)?Ea(q.history[t]):Ta(q.id,q.history[t],t))},onContextMenu:e=>{q.index<=0||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:q,direction:`back`}))},title:e(`back`),type:`button`,children:(0,$.jsx)(gn,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goForward),disabled:q.index>=q.history.length-1,onClick:e=>{let t=q.index+1;t>=q.history.length||(ri(e)?Ea(q.history[t]):Ta(q.id,q.history[t],t))},onContextMenu:e=>{q.index>=q.history.length-1||(e.preventDefault(),Ut({x:e.clientX,y:e.clientY,tab:q,direction:`forward`}))},title:e(`forward`),type:`button`,children:(0,$.jsx)(Dt,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.goUp),disabled:!Qr,onClick:e=>{Qr&&(ri(e)?Ea(Qr):Q(q.id,Qr))},title:e(`up_one_level`),type:`button`,children:(0,$.jsx)(pn,{})}),(0,$.jsx)(Fm,{focusToken:jt===`secondary`?ct:void 0,onContextMenu:(e,t,n)=>Gt({x:t,y:n,path:e}),onNavigate:(e,t)=>t?Ea(e):void Q(q.id,e),path:Zr}),(0,$.jsx)(Ky,{onClick:e=>ko(e,Zr,()=>void Q(q.id,Zr,!0)),title:e(`new_folder_or_file`),type:`button`,children:(0,$.jsx)(_t,{})}),(0,$.jsx)(Ky,{"data-shortcut":Kr(R.find),onClick:Pi,title:e(`search`),type:`button`,children:(0,$.jsx)(vt,{})}),Jt.secondary>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(ty,{}),(0,$.jsx)(Ky,{onClick:e=>No(`secondary`,e),title:e(`selection_menu`),type:`button`,children:(0,$.jsx)(cn,{})})]})]}),zs(q,!1),jt===`secondary`&&Bs]})]}):(0,$.jsxs)($.Fragment,{children:[tc,(0,$.jsxs)($y,{children:[zs(G,!0),Bs]})]}):K===`home`?(0,$.jsx)(cy,{platform:me?.platform,drives:k,find:nc,historyVersion:et,onSearchMatches:ze,homePath:ce.find(e=>e.kind===`home`)?.path??``,onDrivesChanged:Cs,onHistoryChanged:()=>tt(e=>e+1),onAddToTray:e=>void Vo(e),onAddFavorite:e=>void Uo(e),onRemoveFavorite:e=>void Wo(e),favoritePaths:$e,onExtractArchive:(e,t)=>void qs(e,t),onOpenAsArchive:e=>void Xs(e),onAddToStartMenu:(e,t,n)=>void Ys(e,t,n),settingsVersion:it,theme:Qe,onOpen:co,onLayoutChanged:xs,onPlacesChanged:ue,onRecentCleared:Ss,places:ce,recent:Ue,recentLimit:Ke,visibilityVersion:ut}):K===`settings`?(0,$.jsx)(ly,{appInfo:me,find:nc,focusSection:_e,onSearchMatches:ze,onSettingsChanged:xs}):K===`gallery`?(0,$.jsx)(uy,{platform:me?.platform,toolbarSlot:wn,onStatusChange:bo,confirmDelete:L?.confirmDelete??Dn().confirmDelete,find:nc,onSearchMatches:ze,openOnSingleClick:L?.openOnSingleClick??Dn().openOnSingleClick,onAddToTray:e=>void Vo(e),onAddFavorite:e=>void Uo(e),onRemoveFavorite:e=>void Wo(e),favoritePaths:$e,onExtractArchive:(e,t)=>void qs(e,t),onOpenAsArchive:e=>void Xs(e),onAddToStartMenu:(e,t,n)=>void Ys(e,t,n),shortcuts:R,showCheckboxes:L?.showCheckboxes??Dn().showCheckboxes,selectMatchesToken:Oe,onPreviewChange:_o,view:si}):K===`history`?(0,$.jsx)(fy,{onOpen:(e,t)=>t?Ea(e):co(e),onStatusChange:bo,toolbarSlot:wn}):(0,$.jsx)(dy,{find:nc,toolbarSlot:wn,columns:er,gridSize:dr,iconSize:pr,imageStripHeight:gi,mode:lr,onImageStripHeight:ps,onStatusChange:bo,onOpenLocation:co,onShowDetails:()=>ht(!0),platform:me?.platform,selectMatchesToken:Oe,showPreview:ar,onPreviewChange:vo})]})},K)]}),(K===`files`||K===`gallery`||K===`recycle`)&&(0,$.jsx)(Go,{emptyNote:e(`nothing_selected`),info:Co,onWidth:ho,open:mt,selectionNote:wo,videoAudio:L?.previewVideoAudio??Dn().previewVideoAudio,videoAutoplay:L?.previewVideoAutoplay??Dn().previewVideoAutoplay,width:gt})]}),(0,$.jsxs)(ob,{children:[(0,$.jsx)(`span`,{children:To}),me?(0,$.jsxs)(nb,{children:[(0,$.jsx)(ad,{}),Eo&&(0,$.jsx)(vu,{git:Eo}),(0,$.jsxs)(`span`,{children:[`v`,me.version,` · `,me.platform]}),me.debug&&(0,$.jsx)(ab,{children:`debug`}),ge?.available&&(0,$.jsxs)(rb,{onClick:e=>{ve(`updates`),Ma(`settings`,ri(e))},title:e(`version_version_is_available`,{version:ge.latest}),type:`button`,children:[(0,$.jsx)(ib,{}),e(`update_available`)]})]}):(0,$.jsxs)(nb,{children:[Eo&&(0,$.jsx)(vu,{git:Eo}),(0,$.jsx)(`span`,{children:e(`browser_preview`)})]})]})]})]}),(0,$.jsx)(wc,{clipboardItems:Bn,clipboardMove:Jn,currentDirectory:K===`files`?Hr:``,items:Tr,onAdd:e=>void Vo(e),onClear:Ko,onClose:()=>Sr(!1),onCopyToClipboard:e=>void Xo(e),onPosition:ns,onRemove:Ho,onTransfer:is,position:Pr,visible:xr}),Pt&&(0,$.jsx)(qa,{creationOnly:!0,directory:Pt.directory,menu:{x:Pt.x,y:Pt.y,paths:[],background:!0},onClose:()=>Ft(null),onCreateFile:e=>void Po(e),onCreateFolder:e=>void Po(null,e),shortcuts:R}),Wt&&(0,$.jsx)(qa,{allowCompression:!0,directory:D(Wt.path)??Wt.path,menu:{x:Wt.x,y:Wt.y,paths:[Wt.path]},onAddToTray:e=>void Vo(e),onAddFavorite:e=>void Uo(e),onRemoveFavorite:e=>void Wo(e),favoritePaths:$e,onExtractArchive:(e,t)=>void qs(e,t),onOpenAsArchive:e=>void Xs(e),onAddToStartMenu:(e,t,n)=>void Ys(e,t,n),onArchiveCreated:e=>{e&&Da(D(Wt.path)??Wt.path)},onClose:()=>Gt(null),onCompressTo:(e,t)=>qt({paths:e,name:t}),onCopy:(e,t)=>void kr(e,t),onDelete:e=>void Rr(e,!1).then(()=>Da(D(Wt.path)??Wt.path)),onOpen:(e,t)=>t?Ea(e):void Q(G.id,e),onOpenFile:e=>void yn(e),onPaste:e=>void Cr(e).then(t=>{t.ok&&Da(e)}),onRefresh:()=>Da(Wt.path),shortcuts:R,target:{path:Wt.path,isDirectory:!0}}),Kt&&(0,$.jsx)(ro,{initialDirectory:D(Wt?.path??Wr)??Wr,initialName:Kt.name,onCancel:()=>qt(null),onCompress:async e=>{let t=await Lr(Kt.paths,e);return t.cancelled?!0:(!t.ok&&t.error&&Oa(t.error),t.ok)}}),Bt&&(0,$.jsx)(Ai,{items:[{label:rc(Bt.tab.history[Bt.tab.index]??``),icon:(0,$.jsx)(zd,{location:Bt.tab.history[Bt.tab.index]??``}),tooltip:Bt.tab.history[Bt.tab.index]??``,disabled:!0,onSelect:()=>void 0},...Bt.tab.history.map((e,t)=>({path:e,index:t})).filter(({index:e})=>Bt.direction===`back`?e<Bt.tab.index:e>Bt.tab.index).sort((e,t)=>Bt.direction===`back`?t.index-e.index:e.index-t.index).slice(0,24).map(({path:e,index:t})=>({label:rc(e),icon:(0,$.jsx)(zd,{location:e}),tooltip:e,onSelect:()=>{let n=Bt.tab;Ut(null),Ta(n.id,e,t)}}))],onClose:()=>Ut(null),x:Bt.x,y:Bt.y}),p&&`tab`in p&&(0,$.jsx)(Ai,{items:ao(p.tab),onClose:()=>h(null),x:p.x,y:p.y}),p&&`group`in p&&(0,$.jsx)(Ai,{items:so(p.group),onClose:()=>h(null),x:p.x,y:p.y}),_&&(0,$.jsx)(yo,{colors:_.kind===`new-group`?_y.map((t,n)=>({value:t,label:e(vy[n])})):void 0,confirmLabel:e(`ok`),initial:_.kind===`rename-group`?_.value:e(`group`),initialColor:_.kind===`new-group`?_y[l.length%_y.length]:void 0,onCancel:()=>v(null),onConfirm:io,title:_.kind===`rename-group`?e(`rename_group`):e(`new_group`)}),(0,$.jsx)($v,{}),It&&(0,$.jsx)(Ai,{items:[{label:e(`extract_here`),onSelect:()=>void Zs({base:`here`})},{label:e(`extract_here_and_free_the_archive_s_space`),onSelect:()=>void Zs({base:`here`,deleteAfter:!0,inPlace:!0})},{label:e(`extract_here_and_unpack_the_inner_archives`),onSelect:()=>void Zs({base:`here`,nested:!0})},{label:e(`extract_here_free_the_space_and_unpack_the_inner_archives`),onSelect:()=>void Zs({base:`here`,deleteAfter:!0,inPlace:!0,nested:!0})},{label:e(`extract_to_a_folder_named_after_the_archive`),separatorBefore:!0,onSelect:()=>void Zs({base:`named`})},{label:e(`auto_extract_to_the_current_folder`),onSelect:()=>void Zs({base:`auto`})},{label:e(`extract_here_and_delete`),separatorBefore:!0,onSelect:()=>void Zs({base:`here`,deleteAfter:!0})},{label:e(`extract_to_a_folder_and_delete_archive`),onSelect:()=>void Zs({base:`named`,deleteAfter:!0})},{label:e(`auto_extract_and_delete_archive`),onSelect:()=>void Zs({base:`auto`,deleteAfter:!0})},{label:e(`extract_to`),separatorBefore:!0,onSelect:()=>void Zs({base:`choose`})}],onClose:()=>Lt(null),x:It.x,y:It.y}),Rt&&(0,$.jsx)(Hd,{count:Rt.count,destination:Rt.destination,inPlace:Rt.inPlace||Rt.deleteAfter,nested:Rt.nested,onCancel:()=>zt(null),onExtract:e=>{let t=Rt.paths;zt(null),Ks(t.map(t=>({archive:Ge(t),target:e.destination})),{deleteAfter:e.deleteAfter,inPlace:e.inPlace,nested:e.nested})}}),Ar&&(0,$.jsx)(nf,{action:Ar.prompt.action,delaySeconds:Ar.prompt.delaySeconds,hits:Ar.prompt.hits,onCancel:()=>{Ar.resolve(!1),Mr(null)},onConfirm:()=>{Ar.resolve(!0),Mr(null)},permanent:Ar.prompt.permanent},Ar.id),(0,$.jsx)(_f,{}),(0,$.jsx)(Sm,{}),(0,$.jsx)(xm,{}),be&&(0,$.jsx)(wf,{request:be}),Se&&(0,$.jsx)(Kp,{conflicts:Se.conflicts,move:Se.move,defaultAction:L?.conflictDefaultAction??Dn().conflictDefaultAction,remember:L?.conflictRememberChoice??Dn().conflictRememberChoice,onResolve:e=>{Se.resolve(e),j(null)}}),y&&(0,$.jsx)(Nv,{code:y.code,deviceName:y.deviceName,onAccept:()=>{ii(y.requestId,!0),b(null)},onReject:()=>{ii(y.requestId,!1),b(null)}}),(0,$.jsx)(cv,{}),(0,$.jsx)(rn,{})]})})}var Ry=z.div`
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
`,zy=z.div`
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
`,By=z.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`,Vy=z.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color:e})=>e};
    border-radius: 50%;
    background: transparent;
`,Hy=z.main`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* Flush with the rail: the slit between them used to show the wallpaper as a bright line. */
    margin-left: 52px;
`,Uy=z.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${kt}
`,Wy=z.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${wt}
`,Gy=z.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`,Ky=ey,qy=z.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`,Jy=z.span`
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
`,Yy=z.div`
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
    ${({$active:e})=>!e&&Pt`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`,Xy=z.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Zy=z.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased:e})=>e&&Nt}
    ${({$folded:e})=>e&&Jt}
`,Qy=z.div`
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
        ${({$closing:e})=>e?It:Ut}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`,$y=z.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,eb=z.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,tb=z.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`,nb=z.span`
    display: inline-flex;
    align-items: center;
    gap: 10px;
`,rb=z.button`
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
`,ib=z.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`,ab=z.span`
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
`,ob=z.footer`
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
`;async function sb(){return H.available?await H.request(`picker.request`,void 0,5e3):null}document.documentElement.dataset.theme=gt()?`dark`:`light`;var cb=typeof CSS<`u`&&(CSS.supports(`backdrop-filter`,`blur(1px)`)||CSS.supports(`-webkit-backdrop-filter`,`blur(1px)`));document.documentElement.classList.toggle(`backdrop-blur`,cb),ze(),Ne(),window.addEventListener(`pagehide`,Ci);var lb=document.getElementById(`root`),ub=new URLSearchParams(window.location.search).get(`picker`),db=ub===`folder`||ub===`file`||ub===`save`?(0,Y.lazy)(()=>sy(()=>import(`./PickerWindow--9RSKTEQ.js`).then(e=>({default:e.PickerWindow})),__vite__mapDeps([14,1,2,3,4,7,6,9,8,15,11,0,5]))):null,fb=db===null?Promise.resolve(null):sb().catch(()=>null);if(lb){let e=e=>{yi(),(0,Ii.createRoot)(lb).render((0,$.jsx)(Y.StrictMode,{children:(0,$.jsx)(Tt,{children:db===null?(0,$.jsx)(Ly,{}):(0,$.jsx)(Y.Suspense,{fallback:null,children:(0,$.jsx)(db,{defaultExtension:e?.defaultExtension??``,extensions:e?.extensions??[],types:e?.types??``,typeIndex:e?.typeIndex??0,initial:e?.initial??``,initialName:e?.initialName??``,lastExtension:e?.lastExtension??``,mode:ub===`folder`?`folder`:`file`,multiple:e?.multiple??!1,save:ub===`save`})})})}))};Promise.all([jn().catch(()=>null),fb]).then(([t,n])=>{t!==null&&($r(t.shortcuts),xe(t.timeFormat,t.timeFormatPattern)),e(n)})}export{qi as A,go as C,ma as D,_a as E,ea as F,Q as I,Ji as L,na as M,Xi as N,pa as O,Yi as P,Gi as R,hs as S,Oa as T,Xc as _,gv as a,Is as b,Om as c,bf as d,_f as f,Ld as g,Vd as h,pv as i,$i as j,Qi as k,xm as l,zd as m,ey as n,Xm as o,nf as p,ty as r,Fm as s,sy as t,Kp as u,hc as v,qa as w,Ds as x,nc as y};